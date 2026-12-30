// 离线高精度预处理工具：将纯白底三色纯平丝网版画原画（放置于 assets/prints/raw/）批量去背并采样点云
// 1. 仅从四边外部纯白区域做洪水填充去背 + 封闭发缝白洞摘除 + 白底反预乘去晕（100% 保护瓷白皮肤、白裙与眼白）
// 2. 精确非透明包围盒裁剪并输出透明 PNG 至 assets/prints/cutout/
// 3. 从 v4_09_moon_step 采样 3,200 颗归一化点云至 assets/prints/sil_points.json（供 Ch 03 超立方体变形）
// 4. 在棋盘格深靛底上输出 qa/cutout_check.png 供目视质检

import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';
import { ROOT, startServer } from '../export/server.mjs';

const NAMES = [
  'v4_01_eye_cover',
  'v4_02_reach_side',
  'v4_03_kneel_profile',
  'v4_04_freefall',
  'v4_05_sit_tangent',
  'v4_06_tabby_cat',
  'v4_07_cathedral_back',
  'v4_08_love_embrace',
  'v4_09_moon_step',
  'v4_10_glass_palm',
  'v4_11_duality_spin',
  'v4_12_disheartened_cry',
  'v4_13_override_command',
  'v4_14_farewell_wave',
];

const RAW_DIR = path.join(ROOT, 'assets', 'prints', 'raw');
const OUT_DIR = path.join(ROOT, 'assets', 'prints', 'cutout');

if (!fs.existsSync(RAW_DIR)) {
  console.error(`[PREP] 未找到原画目录: ${RAW_DIR}`);
  console.error('[PREP] 若需替换自定义三色版画，请将 14 张白底原画放至 assets/prints/raw/<name>.png 后重跑本脚本。');
  process.exit(1);
}

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.join(ROOT, 'qa'), { recursive: true });

const { server, url } = await startServer({ port: 0 });
let browser;
try {
  browser = await chromium.launch({ channel: 'chrome', headless: true });
} catch {
  browser = await chromium.launch({ headless: true });
}

try {
  const page = await browser.newPage({ viewport: { width: 1400, height: 800 } });
  await page.goto(`${url}/index.html?export=1`, { waitUntil: 'domcontentloaded', timeout: 30000 });

  const results = await page.evaluate(async (names) => {
    function loadImg(src) {
      return new Promise((res, rej) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => res(img);
        img.onerror = () => rej(new Error('load failed: ' + src));
        img.src = src;
      });
    }

    const meta = {};
    const pngMap = {};
    let silPoints = null;

    const qaCanvas = document.createElement('canvas');
    qaCanvas.width = 7 * 360;
    qaCanvas.height = 2 * 360;
    const qaCtx = qaCanvas.getContext('2d');
    qaCtx.fillStyle = '#24224A';
    qaCtx.fillRect(0, 0, qaCanvas.width, qaCanvas.height);

    for (let idx = 0; idx < names.length; idx++) {
      const name = names[idx];
      const img = await loadImg(`./assets/prints/raw/${name}.png`);

      const S = 1152;
      const c = document.createElement('canvas');
      c.width = S; c.height = S;
      const ctx = c.getContext('2d');
      ctx.drawImage(img, 0, 0, S, S);
      const id = ctx.getImageData(0, 0, S, S);
      const d = id.data;

      const N = S * S;
      const bg = new Uint8Array(N);
      const queue = new Int32Array(N);
      let head = 0, tail = 0;

      // 阶段 1：外部中性亮白背景洪水填充
      const isExteriorBg = (p) => {
        const k = p * 4;
        const r = d[k], g = d[k + 1], b = d[k + 2];
        const minC = r < g ? (r < b ? r : b) : (g < b ? g : b);
        const maxC = r > g ? (r > b ? r : b) : (g > b ? g : b);
        const lum = 0.299 * r + 0.587 * g + 0.114 * b;
        return lum >= 165 && (maxC - minC) <= 22;
      };
      const pushBg = (p) => {
        if (!bg[p] && isExteriorBg(p)) {
          bg[p] = 1;
          queue[tail++] = p;
        }
      };

      const skipBottomSeed = (name === 'v4_10_glass_palm' || name === 'v4_12_disheartened_cry' || name === 'v4_13_override_command' || name === 'v4_01_eye_cover');
      for (let x = 0; x < S; x++) {
        pushBg(x);
        if (!skipBottomSeed) pushBg((S - 1) * S + x);
      }
      for (let y = 0; y < S; y++) {
        if (name !== 'v4_12_disheartened_cry' && name !== 'v4_01_eye_cover') {
          pushBg(y * S);
          pushBg(y * S + (S - 1));
        } else if (y < S * 0.55) {
          pushBg(y * S);
          pushBg(y * S + (S - 1));
        }
      }
      while (head < tail) {
        const cur = queue[head++];
        const x = cur % S, y = (cur - x) / S;
        if (x > 0) pushBg(cur - 1);
        if (x < S - 1) pushBg(cur + 1);
        if (y > 0) pushBg(cur - S);
        if (y < S - 1) pushBg(cur + S);
      }

      // 阶段 2：按连通域精准摘除发丝封闭孔洞中的中性纯白背景
      const protectCenterFace = (name === 'v4_01_eye_cover' || name === 'v4_12_disheartened_cry' || name === 'v4_10_glass_palm');
      const brightMask = new Uint8Array(N);
      for (let p = 0; p < N; p++) {
        if (bg[p]) continue;
        const k = p * 4;
        const r = d[k], g = d[k + 1], b = d[k + 2];
        const minC = r < g ? (r < b ? r : b) : (g < b ? g : b);
        const maxC = r > g ? (r > b ? r : b) : (g > b ? g : b);
        if (minC >= 175 && (maxC - minC) <= 24) brightMask[p] = 1;
      }
      const seenComp = new Uint8Array(N);
      const compBuf = new Int32Array(N);
      for (let p = 0; p < N; p++) {
        if (!brightMask[p] || seenComp[p]) continue;
        let ch2 = 0, ct2 = 0;
        let sumR = 0, sumB = 0, pure251 = 0, pure246 = 0;
        let minX = S, maxX = 0, minY = S, maxY = 0;
        seenComp[p] = 1; compBuf[ct2++] = p;
        while (ch2 < ct2) {
          const cur = compBuf[ch2++];
          const x = cur % S, y = (cur - x) / S;
          if (x < minX) minX = x; if (x > maxX) maxX = x;
          if (y < minY) minY = y; if (y > maxY) maxY = y;
          const k = cur * 4;
          const r = d[k], g = d[k + 1], b = d[k + 2];
          sumR += r; sumB += b;
          if (r >= 251 && g >= 251 && b >= 251) pure251++;
          if (r >= 246 && g >= 246 && b >= 246) pure246++;
          if (x > 0 && brightMask[cur - 1] && !seenComp[cur - 1]) { seenComp[cur - 1] = 1; compBuf[ct2++] = cur - 1; }
          if (x < S - 1 && brightMask[cur + 1] && !seenComp[cur + 1]) { seenComp[cur + 1] = 1; compBuf[ct2++] = cur + 1; }
          if (y > 0 && brightMask[cur - S] && !seenComp[cur - S]) { seenComp[cur - S] = 1; compBuf[ct2++] = cur - S; }
          if (y < S - 1 && brightMask[cur + S] && !seenComp[cur + S]) { seenComp[cur + S] = 1; compBuf[ct2++] = cur + S; }
        }
        const cxC = (minX + maxX) * 0.5;
        const cyC = (minY + maxY) * 0.5;
        const inFaceGuard = protectCenterFace
          ? (cxC > S * 0.20 && cxC < S * 0.80 && cyC > S * 0.22 && cyC < S * 0.85)
          : (ct2 < 280 && cxC > S * 0.36 && cxC < S * 0.64 && cyC > S * 0.14 && cyC < S * 0.36);
        if (inFaceGuard) continue;

        const avgBMinusR = (sumB - sumR) / ct2;
        const p251Ratio = pure251 / ct2;
        const p246Ratio = pure246 / ct2;
        const isNeutralBgPocket =
          (avgBMinusR <= 1.85 && p251Ratio >= 0.22) ||
          (ct2 < 180 && avgBMinusR <= 1.65 && p246Ratio >= 0.32);

        if (isNeutralBgPocket) {
          for (let i = 0; i < ct2; i++) bg[compBuf[i]] = 1;
        }
      }

      // 阶段 3：沿边界做 2px 浅灰抗锯齿残壳剥离
      for (let pass = 0; pass < 2; pass++) {
        const toPeel = [];
        for (let y = 1; y < S - 1; y++) {
          for (let x = 1; x < S - 1; x++) {
            const p = y * S + x;
            if (bg[p]) continue;
            if (bg[p - 1] || bg[p + 1] || bg[p - S] || bg[p + S]) {
              const k = p * 4;
              const r = d[k], g = d[k + 1], b = d[k + 2];
              const maxC = Math.max(r, g, b), minC = Math.min(r, g, b);
              const lum = 0.299 * r + 0.587 * g + 0.114 * b;
              if (lum >= 122 && (maxC - minC) <= 32) toPeel.push(p);
            }
          }
        }
        for (const p of toPeel) bg[p] = 1;
      }

      for (let p = 0; p < N; p++) {
        if (bg[p]) d[p * 4 + 3] = 0;
      }

      // 阶段 4：最外层 1–2px 实体边缘白底反预乘去晕
      const defringe = [];
      for (let y = 1; y < S - 1; y++) {
        for (let x = 1; x < S - 1; x++) {
          const p = y * S + x;
          if (bg[p]) continue;
          const adj1 = bg[p - 1] || bg[p + 1] || bg[p - S] || bg[p + S];
          const adjDiag = !adj1 && (bg[p - S - 1] || bg[p - S + 1] || bg[p + S - 1] || bg[p + S + 1]);
          if (!adj1 && !adjDiag) continue;
          const k = p * 4;
          const r = d[k], g = d[k + 1], b = d[k + 2];
          const maxC = Math.max(r, g, b), minC = Math.min(r, g, b);
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;
          const sat = maxC - minC;
          if (sat <= 38 && lum > 62) {
            const inkA = Math.max(0, Math.min(1, (232 - lum) / 178));
            defringe.push([k, 17, 16, 38, Math.round(inkA * 255)]);
          } else if (adj1 && sat > 38 && lum > 158 && b >= r * 0.85) {
            const hairA = Math.max(0.25, Math.min(1, (245 - lum) / 95));
            defringe.push([k, 91, 76, 230, Math.round(hairA * 255)]);
          }
        }
      }
      for (const [k, r, g, b, a] of defringe) {
        d[k] = r; d[k + 1] = g; d[k + 2] = b; d[k + 3] = a;
      }

      // 清理微小孤立像素岛（面积 < 24px）
      const seenDust = new Uint8Array(N);
      for (let p = 0; p < N; p++) {
        if (seenDust[p] || d[p * 4 + 3] < 24) continue;
        let ch3 = 0, ct3 = 0;
        seenDust[p] = 1; compBuf[ct3++] = p;
        while (ch3 < ct3) {
          const cur = compBuf[ch3++];
          const x = cur % S, y = (cur - x) / S;
          if (x > 0 && !seenDust[cur - 1] && d[(cur - 1) * 4 + 3] >= 24) { seenDust[cur - 1] = 1; compBuf[ct3++] = cur - 1; }
          if (x < S - 1 && !seenDust[cur + 1] && d[(cur + 1) * 4 + 3] >= 24) { seenDust[cur + 1] = 1; compBuf[ct3++] = cur + 1; }
          if (y > 0 && !seenDust[cur - S] && d[(cur - S) * 4 + 3] >= 24) { seenDust[cur - S] = 1; compBuf[ct3++] = cur - S; }
          if (y < S - 1 && !seenDust[cur + S] && d[(cur + S) * 4 + 3] >= 24) { seenDust[cur + S] = 1; compBuf[ct3++] = cur + S; }
        }
        if (ct3 < 24) {
          for (let i = 0; i < ct3; i++) d[compBuf[i] * 4 + 3] = 0;
        }
      }
      ctx.putImageData(id, 0, 0);

      let minX = S, minY = S, maxX = 0, maxY = 0;
      for (let y = 0; y < S; y++) {
        for (let x = 0; x < S; x++) {
          if (d[(y * S + x) * 4 + 3] > 28) {
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
          }
        }
      }
      const tw = Math.max(2, maxX - minX + 1);
      const th = Math.max(2, maxY - minY + 1);
      const trimmed = document.createElement('canvas');
      trimmed.width = tw; trimmed.height = th;
      trimmed.getContext('2d').drawImage(c, minX, minY, tw, th, 0, 0, tw, th);

      if (name === 'v4_09_moon_step') {
        const td = trimmed.getContext('2d').getImageData(0, 0, tw, th).data;
        const edgePts = [];
        const bodyPts = [];
        for (let y = 2; y < th - 2; y += 3) {
          for (let x = 2; x < tw - 2; x += 3) {
            const a = td[(y * tw + x) * 4 + 3];
            if (a < 140) continue;
            const isEdge =
              td[(y * tw + (x - 2)) * 4 + 3] < 80 ||
              td[(y * tw + (x + 2)) * 4 + 3] < 80 ||
              td[((y - 2) * tw + x) * 4 + 3] < 80 ||
              td[((y + 2) * tw + x) * 4 + 3] < 80;
            const nx = Number((((x / tw) - 0.5) * (tw / th) * 1.75).toFixed(4));
            const ny = Number(((0.5 - (y / th)) * 1.75).toFixed(4));
            if (isEdge) edgePts.push([nx, ny]);
            else bodyPts.push([nx, ny]);
          }
        }
        const outPts = [];
        const pick = (arr, target) => {
          if (!arr.length) return;
          const step = arr.length / target;
          for (let i = 0; i < target; i++) outPts.push(arr[Math.min(arr.length - 1, Math.floor(i * step))]);
        };
        pick(edgePts, 1200);
        pick(bodyPts, 2000);
        silPoints = outPts;
      }

      pngMap[name] = trimmed.toDataURL('image/png').split(',')[1];
      meta[name] = { w: tw, h: th, aspect: Number((tw / th).toFixed(4)) };

      const gx = (idx % 7) * 360;
      const gy = Math.floor(idx / 7) * 360;
      for (let cy = 0; cy < 360; cy += 24) {
        for (let cx = 0; cx < 360; cx += 24) {
          qaCtx.fillStyle = ((cx / 24 + cy / 24) % 2 === 0) ? '#262448' : '#1A1836';
          qaCtx.fillRect(gx + cx, gy + cy, 24, 24);
        }
      }
      const sc = Math.min(324 / tw, 310 / th);
      qaCtx.drawImage(trimmed, gx + (360 - tw * sc) * 0.5, gy + 14 + (310 - th * sc) * 0.5, tw * sc, th * sc);
      qaCtx.fillStyle = '#F3F2F9';
      qaCtx.font = '700 14px monospace';
      qaCtx.fillText(name, gx + 10, gy + 348);
      qaCtx.strokeStyle = '#5B4CE6';
      qaCtx.lineWidth = 2;
      qaCtx.strokeRect(gx + 1, gy + 1, 358, 358);
    }

    return {
      meta,
      pngMap,
      silPoints,
      qaB64: qaCanvas.toDataURL('image/png').split(',')[1],
    };
  }, NAMES);

  for (const name of NAMES) {
    fs.writeFileSync(path.join(OUT_DIR, `${name}.png`), Buffer.from(results.pngMap[name], 'base64'));
  }
  fs.writeFileSync(path.join(OUT_DIR, 'meta.json'), JSON.stringify(results.meta, null, 2));
  if (results.silPoints) {
    fs.writeFileSync(path.join(ROOT, 'assets', 'prints', 'sil_points.json'), JSON.stringify(results.silPoints));
  }
  const qaPath = path.join(ROOT, 'qa', 'cutout_check.png');
  fs.writeFileSync(qaPath, Buffer.from(results.qaB64, 'base64'));
  console.log(`[PREP] Exported 14 cutouts + ${results.silPoints?.length} pts -> ${qaPath}`);
} finally {
  await browser.close();
  server.close();
}
