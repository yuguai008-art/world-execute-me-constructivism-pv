// 高速 GPU 零拷贝 WebCodecs 1080p60 导出器 & 多格抽帧审片器
// 特性：
//   1. `--sheet <out.png> --times t1,t2,...`：秒级渲染任意时间戳多格高清联络图
//   2. 默认导出 1920x1080 @ 60fps MP4（Chrome WebCodecs H.264 硬件编码 + 本地 WebSocket 落盘）
//   3. 优雅兼容「自备音频 (BYO Audio)」：自动检测 `--audio` 或 `assets/audio/song_aligned.wav`；
//      若本地无音频文件或传入 `--noAudio`，则自动降级封装为纯视频 1080p60 MP4，不报错中断！
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { spawn, spawnSync } from 'node:child_process';
import { chromium } from 'playwright-core';
import { ROOT, startServer } from './server.mjs';

const argv = process.argv.slice(2);
const arg = (name, def = null) => {
  const i = argv.indexOf('--' + name);
  return i >= 0 ? argv[i + 1] : def;
};
const hasFlag = (name) => argv.includes('--' + name);

const SHEET = arg('sheet', null);
const W = Number(arg('width', SHEET ? 640 : 1920));
const H = Number(arg('height', SHEET ? 360 : 1080));
const FPS = Number(arg('fps', 60));
const START_T = Number(arg('start', -3.0));
const END_T = Number(arg('end', 211.96));
const PREVIEW_FADE = arg('previewFade', '0') === '1';
const OUT_FILE = path.resolve(ROOT, arg('out', 'out/WORLD_EXECUTE_ME_CONSTRUCTIVISM_1080p60.mp4'));
const BITRATE = Number(arg('bitrate', 18_000_000));
const AUDIO_ARG = arg('audio', 'assets/audio/song_aligned.wav');
const AUDIO_OFFSET = Number(arg('audioOffset', 0));
const NO_AUDIO = hasFlag('noAudio');

fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
fs.mkdirSync(path.join(ROOT, 'out'), { recursive: true });
fs.mkdirSync(path.join(ROOT, 'qa'), { recursive: true });

// 跨平台浏览器启动：优先调用本机已安装的 Chrome（带完整 H.264 硬件编码器），不可用时优雅回退 Chromium
async function launchBrowser(extraArgs = []) {
  const baseArgs = [
    '--enable-webgl',
    '--enable-webgl2',
    '--ignore-gpu-blocklist',
    ...extraArgs,
  ];
  if (process.platform === 'win32') {
    baseArgs.unshift('--use-gl=angle', '--use-angle=d3d11');
  }
  try {
    return await chromium.launch({ channel: 'chrome', headless: true, args: baseArgs });
  } catch {
    return await chromium.launch({ headless: true, args: baseArgs });
  }
}

// ---------------------------------------------------------------------------
// 模式 A：多格抽帧审片联络图 (`--sheet`)
// ---------------------------------------------------------------------------
if (SHEET) {
  const defaultTimes = '1.25,21.40,47.48,74.20,91.48,95.12,102.56,115.35,137.80,158.90,183.95,188.04';
  const times = (arg('times', defaultTimes)).split(',').map(Number);
  const cols = Number(arg('cols', 4));
  const rows = Math.ceil(times.length / cols);
  const outPath = path.resolve(ROOT, SHEET);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });

  const { server, url } = await startServer({ port: 0 });
  const browser = await launchBrowser();
  try {
    const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
    page.on('pageerror', (e) => console.error('[PV PAGEERROR]', e.message));
    page.on('console', (m) => { if (m.type() === 'error') console.error('[PV CONSOLE]', m.text()); });

    await page.goto(`${url}/index.html?export=1&w=${W}&h=${H}`, { waitUntil: 'networkidle', timeout: 60000 });
    await page.waitForFunction(() => window.__PV_READY__ === true, null, { timeout: 60000 });

    // 通过 ffmpeg pipe:1 + Node WriteStream 写出 PNG（跨平台兼容严格写权限环境）
    const ff = spawn('ffmpeg', [
      '-y', '-hide_banner', '-loglevel', 'error',
      '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`, '-framerate', '1', '-i', 'pipe:0',
      '-vf', `tile=${cols}x${rows}:padding=6:color=0x0d0d1a`,
      '-frames:v', '1', '-f', 'image2pipe', '-vcodec', 'png', 'pipe:1',
    ], { cwd: ROOT, stdio: ['pipe', 'pipe', 'pipe'] });
    const outStream = fs.createWriteStream(outPath);
    ff.stdout.pipe(outStream);
    let ffErr = '';
    ff.stderr.on('data', (d) => { ffErr += d.toString(); });
    const ffDone = new Promise((res, rej) => {
      outStream.on('error', rej);
      ff.on('close', (c) => (c === 0 ? outStream.end(res) : rej(new Error(`ffmpeg ${c}: ${ffErr}`))));
    });

    for (const t of times) {
      const b64 = await page.evaluate((ts) => {
        const rgba = window.__RENDER_FRAME__(ts);
        let bin = '';
        const step = 0x8000;
        for (let i = 0; i < rgba.length; i += step) {
          bin += String.fromCharCode.apply(null, rgba.subarray(i, i + step));
        }
        return btoa(bin);
      }, t);
      const raw = Buffer.from(b64, 'base64');
      if (!ff.stdin.write(raw)) await new Promise((r) => ff.stdin.once('drain', r));
    }
    ff.stdin.end();
    await ffDone;
    console.log(`[PV-SHEET] Rendered ${times.length} frames (${W}x${H}) -> ${outPath}`);
  } finally {
    await browser.close();
    server.close();
  }
  process.exit(0);
}

// ---------------------------------------------------------------------------
// 模式 B：GPU 零拷贝 WebCodecs 1080p60 MP4 导出
// ---------------------------------------------------------------------------
const FIRST_FRAME = Math.round(START_T * FPS);
const LAST_FRAME = Math.round(END_T * FPS);
const TOTAL_FRAMES = LAST_FRAME - FIRST_FRAME;
const DURATION_SEC = TOTAL_FRAMES / FPS;
const H264_TMP = path.join(ROOT, 'out', `.pv_stream_${Date.now()}.h264`);

const WS_GUID = '258EAFA5-E914-47DA-95CA-C5AB0DC85B11';
const SAVED_FRAME = Buffer.from([0x81, 0x05, 0x53, 0x41, 0x56, 0x45, 0x44]);
function unmaskInPlace(buf, mask) {
  for (let i = 0; i < buf.length; i++) buf[i] ^= mask[i & 3];
}

const h264Stream = fs.createWriteStream(H264_TMP);
let totalBytes = 0;
let streamDoneResolve;
const streamDone = new Promise((res) => { streamDoneResolve = res; });

function wsUpgradeHandler(req, socket) {
  const accept = crypto.createHash('sha1').update(req.headers['sec-websocket-key'] + WS_GUID).digest('base64');
  socket.write(
    'HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\n' +
    `Sec-WebSocket-Accept: ${accept}\r\n\r\n`
  );
  socket.setNoDelay(true);
  let buf = Buffer.alloc(0);
  socket.on('data', (chunk) => {
    buf = buf.length ? Buffer.concat([buf, chunk]) : chunk;
    while (buf.length >= 2) {
      const opcode = buf[0] & 0x0f;
      const masked = !!(buf[1] & 0x80);
      let len = buf[1] & 0x7f;
      let off = 2;
      if (len === 126) { if (buf.length < 4) return; len = buf.readUInt16BE(2); off = 4; }
      else if (len === 127) { if (buf.length < 10) return; len = Number(buf.readBigUInt64BE(2)); off = 10; }
      const maskLen = masked ? 4 : 0;
      if (buf.length < off + maskLen + len) return;
      const mask = masked ? buf.subarray(off, off + 4) : null;
      const payload = Buffer.from(buf.subarray(off + maskLen, off + maskLen + len));
      buf = buf.subarray(off + maskLen + len);
      if (mask) unmaskInPlace(payload, mask);
      if (opcode === 8) { socket.end(); return; }
      if (opcode === 1 && payload.toString('utf8') === 'DONE') {
        h264Stream.end(() => { socket.write(SAVED_FRAME); streamDoneResolve(); });
        return;
      }
      if (opcode === 2 || opcode === 0) {
        h264Stream.write(payload);
        totalBytes += payload.length;
      }
    }
  });
}

const t0 = Date.now();
console.log(`[PV-EXPORT] Starting ${W}x${H}@${FPS}fps GPU render: ${START_T}s -> ${END_T}s (${TOTAL_FRAMES} frames / ${DURATION_SEC.toFixed(2)}s)`);

const { server, url } = await startServer({ port: 0, onUpgrade: wsUpgradeHandler });
const browser = await launchBrowser([
  '--disable-background-timer-throttling',
  '--disable-renderer-backgrounding',
]);

try {
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  page.on('pageerror', (e) => console.error('[PV PAGEERROR]', e.message));
  page.on('console', (m) => {
    const txt = m.text();
    if (txt.startsWith('[PROGRESS]') || m.type() === 'error') console.log(txt);
  });

  const fadeParam = PREVIEW_FADE ? `&previewFade=1&fadeStart=${START_T}&fadeEnd=${END_T}` : '';
  await page.goto(`${url}/index.html?export=1&w=${W}&h=${H}${fadeParam}`, { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForFunction(() => window.__PV_READY__ === true, null, { timeout: 60000 });

  await page.evaluate(
    async ({ wsUrl, firstFrame, lastFrame, fps, width, height, bitrate }) => {
      const ws = new WebSocket(wsUrl);
      ws.binaryType = 'arraybuffer';
      await new Promise((res, rej) => { ws.onopen = res; ws.onerror = () => rej(new Error('WS failed')); });

      const canvas = document.getElementById('out-canvas');
      let encErr = null;
      const encoder = new VideoEncoder({
        output: (chunk) => {
          const arr = new Uint8Array(chunk.byteLength);
          chunk.copyTo(arr);
          ws.send(arr);
        },
        error: (e) => { encErr = e; },
      });

      encoder.configure({
        codec: 'avc1.640032',
        width, height, bitrate, framerate: fps,
        avc: { format: 'annexb' },
        hardwareAcceleration: 'prefer-hardware',
        bitrateMode: 'variable',
      });

      const total = lastFrame - firstFrame;
      const startMs = performance.now();
      for (let f = firstFrame; f < lastFrame; f++) {
        if (encErr) throw encErr;
        while (encoder.encodeQueueSize > 10 || ws.bufferedAmount > 8 * 1024 * 1024) {
          await new Promise((r) => setTimeout(r, 2));
        }
        const t = f / fps;
        window.__SEEK__(t);
        const frameIdx = f - firstFrame;
        const tsUs = Math.round((frameIdx * 1_000_000) / fps);
        const vf = new VideoFrame(canvas, { timestamp: tsUs, duration: Math.round(1_000_000 / fps) });
        encoder.encode(vf, { keyFrame: frameIdx % (fps * 2) === 0 });
        vf.close();

        if ((frameIdx + 1) % 300 === 0 || f === lastFrame - 1) {
          const el = (performance.now() - startMs) / 1000;
          const rate = (frameIdx + 1) / Math.max(0.01, el);
          const eta = (total - frameIdx - 1) / Math.max(0.1, rate);
          console.log(`[PROGRESS] ${frameIdx + 1}/${total} (${(((frameIdx + 1) / total) * 100).toFixed(1)}%) | ${rate.toFixed(1)} fps | ETA ${eta.toFixed(0)}s`);
        }
      }
      await encoder.flush();
      encoder.close();
      const saved = new Promise((res) => { ws.onmessage = () => res(); });
      ws.send('DONE');
      await saved;
      ws.close();
    },
    { wsUrl: url.replace(/^http/, 'ws') + '/ws', firstFrame: FIRST_FRAME, lastFrame: LAST_FRAME, fps: FPS, width: W, height: H, bitrate: BITRATE }
  );

  await streamDone;
} finally {
  await browser.close();
  server.close();
}

const encSec = (Date.now() - t0) / 1000;
console.log(`[PV-EXPORT] GPU H.264 encode DONE in ${encSec.toFixed(1)}s (${(TOTAL_FRAMES / encSec).toFixed(1)} fps) | ${(totalBytes / 1024 / 1024).toFixed(1)} MB`);

// 检查本地是否提供合法音频：若存在则精确对齐混流，若缺失则自动降级封装为纯视频 MP4
const audioPath = path.resolve(ROOT, AUDIO_ARG);
const useAudio = !NO_AUDIO && fs.existsSync(audioPath);

let ffArgs;
if (useAudio) {
  const effectiveStart = START_T + AUDIO_OFFSET;
  const audioFilters = [];
  if (effectiveStart < 0) {
    const padMs = Math.round(-effectiveStart * 1000);
    audioFilters.push(`adelay=${padMs}|${padMs}`);
  } else if (effectiveStart > 0) {
    audioFilters.push(`atrim=start=${effectiveStart.toFixed(4)},asetpts=PTS-STARTPTS`);
  }
  audioFilters.push(`atrim=duration=${DURATION_SEC.toFixed(4)}`);
  if (PREVIEW_FADE) {
    if (START_T > 0) audioFilters.push('afade=t=in:st=0:d=0.12');
    const fadeStart = Math.max(0, DURATION_SEC - 0.55);
    audioFilters.push(`afade=t=out:st=${fadeStart.toFixed(3)}:d=0.55`);
  }
  console.log(`[PV-EXPORT] Muxing video + audio: ${audioPath}`);
  ffArgs = [
    '-y', '-hide_banner', '-loglevel', 'error',
    '-r', String(FPS), '-f', 'h264', '-i', H264_TMP,
    '-i', audioPath,
    '-af', audioFilters.join(','),
    '-c:v', 'copy',
    '-c:a', 'aac', '-b:a', '256k', '-ar', '44100', '-ac', '2',
    '-shortest',
    '-movflags', 'frag_keyframe+empty_moov+default_base_moof',
    '-f', 'mp4', 'pipe:1',
  ];
} else {
  if (!NO_AUDIO) {
    console.log(`[PV-EXPORT] Notice: Audio file not found at "${audioPath}".`);
    console.log('[PV-EXPORT] Exporting VIDEO-ONLY MP4. To mux audio, place your own legal copy at assets/audio/song_aligned.wav or pass --audio <path>.');
  }
  ffArgs = [
    '-y', '-hide_banner', '-loglevel', 'error',
    '-r', String(FPS), '-f', 'h264', '-i', H264_TMP,
    '-c:v', 'copy',
    '-movflags', 'frag_keyframe+empty_moov+default_base_moof',
    '-f', 'mp4', 'pipe:1',
  ];
}

// 通过 pipe:1 + Node WriteStream 落盘，兼容 Windows/受限环境
const muxFf = spawn('ffmpeg', ffArgs, { cwd: ROOT, stdio: ['ignore', 'pipe', 'pipe'] });
const mp4Out = fs.createWriteStream(OUT_FILE);
muxFf.stdout.pipe(mp4Out);
let muxErr = '';
muxFf.stderr.on('data', (d) => { muxErr += d.toString(); });
await new Promise((res, rej) => {
  mp4Out.on('error', rej);
  muxFf.on('close', (c) => (c === 0 ? mp4Out.end(res) : rej(new Error(`ffmpeg mux ${c}: ${muxErr}`))));
});

try { fs.unlinkSync(H264_TMP); } catch {}

const probe = spawnSync('ffprobe', [
  '-v', 'error', '-show_entries', 'stream=index,codec_name,codec_type,width,height,r_frame_rate,sample_rate,channels:format=duration,size,bit_rate',
  '-of', 'default=noprint_wrappers=1', OUT_FILE,
], { encoding: 'utf8' });
if (probe.stdout) {
  console.log('[PV-EXPORT] === FINAL MP4 VERIFICATION ===\n' + probe.stdout);
}
console.log(`[PV-EXPORT] ALL DONE in ${((Date.now() - t0) / 1000).toFixed(1)}s -> ${OUT_FILE}`);
