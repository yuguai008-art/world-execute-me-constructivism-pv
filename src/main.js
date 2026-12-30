// 《world.execute(me);》星辰新构成主义 · 无框动态文字 PV 主引擎
// 纯时间函数渲染（Frame = f(t)），支持 -3.00s → 211.96s 四幕十三章完整预览与确定性 1080p60 导出
import * as THREE from 'three';
import { AudioSync } from './engine/features.js';
import { v4StateAt, v4ContextAt } from './engine/palette.js';
import {
  VW, VH, loadV4PrintBank, createPrintGrain, drawV4ContextPill, drawV4Lyrics,
} from './engine/print_bank.js';
import { renderKineticTypo } from './engine/kinetic_typo.js';
import { createV4Chapters01_03 } from './scenes/ch_01_03.js';
import { createV4Chapters04_06 } from './scenes/ch_04_06.js';
import { createV4Chapters07_09 } from './scenes/ch_07_09.js';
import { createV4Chapters10_13 } from './scenes/ch_10_13.js';

const FULL_END_T = 211.96;
const params = new URLSearchParams(location.search);
const EXPORT_MODE = params.get('export') === '1';
const OUT_W = Number(params.get('w') || (EXPORT_MODE ? 1920 : 1280));
const OUT_H = Number(params.get('h') || (EXPORT_MODE ? 1080 : 720));
const FADE_START = Number(params.get('fadeStart') || -3.0);
const FADE_END = Number(params.get('fadeEnd') || FULL_END_T);
const AUDIO_SRC = params.get('audio') || './assets/audio/song_aligned.wav';
if (EXPORT_MODE) document.body.classList.add('export-mode');

async function boot() {
  // 等待关键网页字体就绪（超时 6 秒自动回退，避免离线环境阻塞启动）
  await Promise.race([
    Promise.all([
      document.fonts.load("400 84px 'Anton'"),
      document.fonts.load("700 22px 'JetBrains Mono'"),
      document.fonts.load("900 32px 'Noto Sans SC'"),
      document.fonts.load("700 28px 'Space Grotesk'"),
      document.fonts.load("600 22px 'Noto Serif SC'"),
      document.fonts.load("600 24px 'Cormorant Garamond'"),
    ]).then(() => document.fonts.ready),
    new Promise((r) => setTimeout(r, 6000)),
  ]);

  // 加载全片 14 张三色纯平丝网版画透明素材
  const NEEDED_KEYS = [
    'v4_01_eye_cover', 'v4_02_reach_side', 'v4_03_kneel_profile', 'v4_04_freefall',
    'v4_05_sit_tangent', 'v4_06_tabby_cat', 'v4_07_cathedral_back', 'v4_08_love_embrace',
    'v4_09_moon_step', 'v4_10_glass_palm', 'v4_11_duality_spin', 'v4_12_disheartened_cry',
    'v4_13_override_command', 'v4_14_farewell_wave',
  ];

  const [features, lyricsData, silPoints, printBank] = await Promise.all([
    fetch('./data/audio_features.json').then((r) => r.json()),
    fetch('./data/lyrics.json').then((r) => r.json()),
    fetch('./assets/prints/sil_points.json').then((r) => r.json()),
    loadV4PrintBank(NEEDED_KEYS),
  ]);

  const audioSync = new AudioSync(features, lyricsData);

  // Layer 1: Three.js 硬件 WebGL2 透明帧缓冲（供需要 3D 辅助层的章节复用）
  const glCanvas = document.createElement('canvas');
  glCanvas.width = OUT_W;
  glCanvas.height = OUT_H;
  const renderer = new THREE.WebGLRenderer({
    canvas: glCanvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
    preserveDrawingBuffer: true,
  });
  renderer.setSize(OUT_W, OUT_H, false);
  renderer.setPixelRatio(1);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;

  // 最终 1920×1080 合成输出画布
  const outCanvas = document.getElementById('out-canvas');
  outCanvas.width = OUT_W;
  outCanvas.height = OUT_H;
  const ctx = outCanvas.getContext('2d', { alpha: false });
  const grain = createPrintGrain(ctx);

  // 禁用极慢 CPU shadowBlur，保持 100+ fps 零卡顿导出与预览
  try {
    const desc = Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype, 'shadowBlur');
    if (desc && desc.set) {
      Object.defineProperty(ctx, 'shadowBlur', {
        set() { desc.set.call(this, 0); },
        get() { return 0; },
        configurable: true,
      });
    }
  } catch {}

  const assets = { printBank, silPoints, grain };
  const bankA = createV4Chapters01_03(THREE, assets);
  const bankB = createV4Chapters04_06(THREE, assets);
  const bankC = createV4Chapters07_09(THREE, assets);

  // 供第四乐章终幕 (Ch 13) 实时倒放前三个乐章伏笔画面的纯净隔离视口渲染器（限制 tPast < 135 杜绝递归）
  function renderPastFrame(targetCtx, tPast, rx, ry, rw, rh) {
    const safeT = Math.max(-0.5, Math.min(134.8, tPast));
    const pAudio = audioSync.sample(safeT);
    const pPal = v4StateAt(safeT);
    const pBank = safeT < 44.452 ? bankA : (safeT < 88.587 ? bankB : bankC);
    const pMeta = pBank.render3D(safeT, pAudio, pPal, renderer) || {};
    const pLight = !!pMeta.isLight;

    targetCtx.save();
    targetCtx.beginPath();
    targetCtx.rect(rx, ry, rw, rh);
    targetCtx.clip();
    targetCtx.translate(rx, ry);
    targetCtx.scale(rw / VW, rh / VH);

    targetCtx.fillStyle = pMeta.bgColor || (pLight ? pPal.paper : pPal.bg);
    targetCtx.fillRect(0, 0, VW, VH);

    if (pBank.renderBack2D) pBank.renderBack2D(targetCtx, safeT, pAudio, pPal, pMeta);
    if (pBank.renderFront2D) pBank.renderFront2D(targetCtx, safeT, pAudio, pPal, pMeta);

    targetCtx.restore();
  }

  const bankD = createV4Chapters10_13(THREE, { ...assets, renderPastFrame });

  function pickBank(t) {
    if (t < 44.452) return bankA;
    if (t < 88.587) return bankB;
    if (t < 135.224) return bankC;
    return bankD;
  }

  function renderFrame(t) {
    const audio = audioSync.sample(t);
    const pal = v4StateAt(t);
    const ctxMeta = v4ContextAt(t);
    const bank = pickBank(t);

    renderer.setClearColor(0x000000, 0);
    renderer.clear();

    const meta = bank.render3D(t, audio, pal, renderer) || {};
    const isLight = !!meta.isLight;

    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = meta.bgColor || (isLight ? pal.paper : pal.bg);
    ctx.fillRect(0, 0, OUT_W, OUT_H);

    ctx.save();
    ctx.setTransform(OUT_W / VW, 0, 0, OUT_H / VH, 0, 0);
    if (bank.renderBack2D) bank.renderBack2D(ctx, t, audio, pal, meta);
    ctx.restore();

    if (meta.has3D !== false) {
      ctx.drawImage(glCanvas, 0, 0, OUT_W, OUT_H);
    }

    ctx.setTransform(OUT_W / VW, 0, 0, OUT_H / VH, 0, 0);
    if (bank.renderFront2D) bank.renderFront2D(ctx, t, audio, pal, meta);

    if (!meta.suppressPill) {
      drawV4ContextPill(ctx, t, ctxMeta, pal, isLight);
    }
    const handledByKinetic = renderKineticTypo(ctx, t);
    if (!meta.suppressLyrics && !handledByKinetic) {
      drawV4Lyrics(ctx, audio, pal, { ...(meta.lyricOpts || {}), isLight });
    }

    // 独立片段试看时的极柔和首尾过渡（整片导出默认不启用）
    if (params.get('previewFade') === '1') {
      if (FADE_START > 0 && t < FADE_START + 0.24) {
        const fi = Math.max(0, Math.min(1, 1 - (t - FADE_START) / 0.24));
        ctx.fillStyle = `rgba(6,5,14,${fi.toFixed(4)})`;
        ctx.fillRect(0, 0, VW, VH);
      }
      if (t > FADE_END - 0.50) {
        const fo = Math.max(0, Math.min(1, (t - (FADE_END - 0.50)) / 0.50));
        ctx.fillStyle = `rgba(6,5,14,${fo.toFixed(4)})`;
        ctx.fillRect(0, 0, VW, VH);
      }
    }

    ctx.restore();
    return meta.sub || 'PV';
  }

  window.__SEEK__ = (t) => renderFrame(t);
  window.__RENDER_FRAME__ = (t) => {
    renderFrame(t);
    return ctx.getImageData(0, 0, OUT_W, OUT_H).data;
  };
  window.__PV_READY__ = true;
  window.__V4_READY__ = true;

  if (EXPORT_MODE) return;

  // 交互式浏览器预览（自动检测本地音频是否存在；无音频时优雅降级为静音 60fps 时钟播放）
  const playBtn = document.getElementById('play-btn');
  const scrubber = document.getElementById('scrubber');
  const timeOut = document.getElementById('time-readout');
  const actOut = document.getElementById('act-readout');
  const audioBadge = document.getElementById('audio-badge');

  let audioEl = null;
  let audioAvailable = false;
  try {
    const headRes = await fetch(AUDIO_SRC, { method: 'HEAD' });
    if (headRes.ok) {
      audioEl = new Audio(AUDIO_SRC);
      audioEl.preload = 'auto';
      audioAvailable = true;
      audioBadge.textContent = 'AUDIO SYNCED';
      audioBadge.classList.add('ready');
    } else {
      audioBadge.textContent = 'SILENT MODE (BYO AUDIO)';
      audioBadge.title = '可将自备合法音频放置于 assets/audio/song_aligned.wav 以开启音画同步';
    }
  } catch {
    audioBadge.textContent = 'SILENT MODE (BYO AUDIO)';
  }

  let playing = false;
  let curT = -3.0;
  let lastPerf = performance.now();

  playBtn.addEventListener('click', async () => {
    if (curT >= FULL_END_T - 0.05) curT = -3.0;
    playing = !playing;
    playBtn.textContent = playing ? 'PAUSE' : 'PLAY';
    lastPerf = performance.now();
    if (audioAvailable && audioEl) {
      if (playing && curT >= 0) {
        audioEl.currentTime = curT;
        await audioEl.play().catch(() => {});
      } else {
        audioEl.pause();
      }
    }
  });

  scrubber.addEventListener('input', () => {
    curT = Number(scrubber.value);
    if (audioAvailable && audioEl) {
      if (curT >= 0) audioEl.currentTime = curT;
      else audioEl.pause();
    }
    actOut.textContent = renderFrame(curT);
    timeOut.textContent = `${curT.toFixed(2)} / ${FULL_END_T.toFixed(2)}s`;
  });

  window.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
      e.preventDefault();
      playBtn.click();
    } else if (e.code === 'ArrowRight') {
      curT = Math.min(FULL_END_T, curT + 2.0);
      if (audioAvailable && audioEl && curT >= 0) audioEl.currentTime = curT;
    } else if (e.code === 'ArrowLeft') {
      curT = Math.max(-3.0, curT - 2.0);
      if (audioAvailable && audioEl && curT >= 0) audioEl.currentTime = curT;
    }
  });

  function loop(now) {
    const dt = Math.min(0.05, (now - lastPerf) / 1000);
    lastPerf = now;
    if (playing) {
      if (curT < 0) {
        curT += dt;
        if (curT >= 0 && audioAvailable && audioEl) {
          audioEl.currentTime = curT;
          audioEl.play().catch(() => {});
        }
      } else if (audioAvailable && audioEl && !audioEl.paused) {
        curT = audioEl.currentTime;
      } else {
        curT += dt;
      }
      if (curT >= FULL_END_T) {
        curT = FULL_END_T;
        playing = false;
        playBtn.textContent = 'PLAY';
        if (audioEl) audioEl.pause();
      }
    }
    actOut.textContent = renderFrame(curT);
    timeOut.textContent = `${curT.toFixed(2)} / ${FULL_END_T.toFixed(2)}s`;
    scrubber.value = String(curT);
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
}

boot().catch((e) => console.error('[PV BOOT ERROR]', e));
