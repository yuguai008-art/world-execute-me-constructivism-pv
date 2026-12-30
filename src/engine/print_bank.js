// 三色丝网版画印版仓库与星辰新构成主义辅助绘制器
// 特性：
// - 懒编译 + 永久缓存各姿态的多套纯平印版（starlight / mono / override / solid），60fps 渲染零耗时
// - 提供丝网错位微呼吸绘制、粗纸颗粒覆层、构成主义四角印刷裁切标与状态胶囊

import { reprintThreeInk } from './inks.js';
import { hexAlpha } from './palette.js';

export const VW = 1920;
export const VH = 1080;

export const PRINT_PRESETS = {
  starlight:  { dark: '#111026', light: '#F3F2F9', theme: '#5B4CE6', accentA: '#DF3D7E', accentB: '#DFA94B' },
  mono:       { dark: '#090A14', light: '#DFE4F2', theme: '#353C56' },
  override:   { dark: '#0B060C', light: '#F4EEF2', theme: '#DC264C', accentA: '#FF3B63', accentB: '#DC264C' },
  solidDark:  { solid: '#111026' },
  solidLight: { solid: '#F3F2F9' },
  solidTint:  { solid: '#CFC8F6' },
  solidRose:  { solid: '#DF3D7E' },
};

function hash2(x, y) {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

// 生成全局复用的细腻丝网印刷粗纸纹（极克制，只加版画质感不脏画面）
export function createPrintGrain(ctx) {
  const g = document.createElement('canvas');
  g.width = 256; g.height = 256;
  const gctx = g.getContext('2d');
  const id = gctx.createImageData(256, 256);
  const d = id.data;
  for (let y = 0; y < 256; y++) {
    for (let x = 0; x < 256; x++) {
      const n = hash2(x, y);
      const i = (y * 256 + x) * 4;
      const v = n > 0.5 ? 255 : 16;
      d[i] = v; d[i + 1] = v; d[i + 2] = Math.min(255, v + 12);
      d[i + 3] = Math.floor(Math.abs(n - 0.5) * 16);
    }
  }
  gctx.putImageData(id, 0, 0);
  return ctx.createPattern(g, 'repeat');
}

function loadImg(src) {
  return new Promise((res) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => res(img);
    img.onerror = () => res(null);
    img.src = src;
  });
}

function imgToCanvas(img) {
  if (!img || !img.naturalWidth) return null;
  const c = document.createElement('canvas');
  c.width = img.naturalWidth;
  c.height = img.naturalHeight;
  c.getContext('2d').drawImage(img, 0, 0);
  return c;
}

// 创建 14 姿态三色印版管理器
export async function loadV4PrintBank(keys) {
  const rawMap = {};
  const cache = {};

  await Promise.all(keys.map(async (k) => {
    const img = await loadImg(`./assets/prints/cutout/${k}.png`);
    if (img && img.decode) await img.decode().catch(() => {});
    rawMap[k] = imgToCanvas(img);
    cache[k] = {};
  }));

  function get(key, presetName = 'starlight', keepAccents = true) {
    const base = rawMap[key];
    if (!base) return null;
    const ck = `${presetName}_${keepAccents ? 1 : 0}`;
    if (!cache[key][ck]) {
      if (presetName === 'raw') {
        cache[key][ck] = base;
      } else {
        const pal = PRINT_PRESETS[presetName] || PRINT_PRESETS.starlight;
        cache[key][ck] = reprintThreeInk(base, pal, { keepAccents: presetName === 'mono' ? false : keepAccents });
      }
    }
    return cache[key][ck];
  }

  // 在 (cx, cy) 以最大包围盒 (maxW, maxH) 居中绘制指定印版，支持微幅丝网双版错位偏移影
  function draw(ctx, key, presetName, cx, cy, maxW, maxH, opts = {}) {
    const sp = get(key, presetName, opts.keepAccents !== false);
    if (!sp) return null;
    const sc = Math.min(maxW / sp.width, maxH / sp.height) * (opts.scale ?? 1);
    const dw = sp.width * sc;
    const dh = sp.height * sc;
    const a = opts.alpha ?? 1;
    if (a <= 0.004) return null;

    ctx.save();
    ctx.translate(cx, cy);
    if (opts.rot) ctx.rotate(opts.rot);
    if (opts.flipX) ctx.scale(-1, 1);

    if (opts.offsetPreset) {
      const offSp = get(key, opts.offsetPreset, false);
      if (offSp) {
        const ox = opts.ox ?? -14;
        const oy = opts.oy ?? 10;
        ctx.globalAlpha = a * (opts.offsetAlpha ?? 0.55);
        ctx.drawImage(offSp, -dw * 0.5 + ox, -dh * 0.5 + oy, dw, dh);
      }
    }

    ctx.globalAlpha = a;
    ctx.drawImage(sp, -dw * 0.5, -dh * 0.5, dw, dh);
    ctx.restore();
    return { dw, dh, left: cx - dw * 0.5, top: cy - dh * 0.5, right: cx + dw * 0.5, bottom: cy + dh * 0.5 };
  }

  return { get, draw, rawMap };
}

// 绘制极简锐利四芒星
export function drawStar4(ctx, cx, cy, ro, ri, rot = 0) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rot);
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    const r = i % 2 === 0 ? ro : ri;
    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.restore();
}

// 绘制构成主义印刷裁切角标
export function drawCropMarks(ctx, labelLeft, isLight = false, alpha = 1) {
  const fg = isLight ? 'rgba(17, 16, 38, 0.52)' : 'rgba(243, 242, 249, 0.42)';
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = fg;
  ctx.fillStyle = fg;
  ctx.lineWidth = 1.6;
  const m = 30, len = 18;
  for (const [x, y, dx, dy] of [
    [m, m, 1, 1],
    [VW - m, m, -1, 1],
    [m, VH - m, 1, -1],
    [VW - m, VH - m, -1, -1],
  ]) {
    ctx.beginPath();
    ctx.moveTo(x, y + dy * len);
    ctx.lineTo(x, y);
    ctx.lineTo(x + dx * len, y);
    ctx.stroke();
  }
  if (labelLeft) {
    ctx.font = `600 13px 'JetBrains Mono', monospace`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(labelLeft, 62, 42);
  }
  ctx.restore();
}

// 右上角 Context 胶囊（自动适配暗夜与冷月白纸双极性）
export function drawV4ContextPill(ctx, t, meta, pal, isLight = false) {
  ctx.save();
  ctx.font = `600 13px 'JetBrains Mono', monospace`;
  const textW = ctx.measureText(meta.label).width;
  const pw = textW + 44;
  const ph = 30;
  const px = VW - pw - 36;
  const py = 28;

  const isOverride = meta.mode === 'override';
  const isClearing = meta.mode === 'clearing';

  let bg = isLight ? 'rgba(17, 16, 38, 0.08)' : 'rgba(15, 14, 34, 0.76)';
  let border = isLight ? 'rgba(17, 16, 38, 0.28)' : 'rgba(243, 242, 249, 0.22)';
  let dotCol = meta.mode === 'boot' ? '#8A8FA6' : pal.gold;
  let txtCol = isLight ? '#111026' : '#F3F2F9';

  if (isOverride) {
    bg = 'rgba(220, 38, 76, 0.20)';
    border = '#DC264C';
    dotCol = '#FF3B63';
    txtCol = '#FF5277';
  } else if (isClearing) {
    bg = 'rgba(220, 38, 76, 0.14)';
    border = 'rgba(220, 38, 76, 0.65)';
    dotCol = '#DC264C';
    txtCol = '#F4B0BE';
  } else if (meta.mode === 'cleared' || meta.mode === 'exit') {
    dotCol = '#5E6478';
    txtCol = '#848A9E';
  }

  ctx.beginPath();
  ctx.roundRect(px, py, pw, ph, 15);
  ctx.fillStyle = bg;
  ctx.fill();
  ctx.lineWidth = 1.2;
  ctx.strokeStyle = border;
  ctx.stroke();

  ctx.fillStyle = dotCol;
  drawStar4(ctx, px + 18, py + ph * 0.5, 5.5, 1.8, 0);
  ctx.fill();

  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = txtCol;
  ctx.fillText(meta.label, px + 32, py + ph * 0.5 + 0.5);
  ctx.restore();
}

function wrapTwoLines(ctx, text, maxW) {
  if (ctx.measureText(text).width <= maxW) return [text];
  const words = text.split(' ');
  if (words.length <= 1) return [text];
  let bestIdx = 1, bestDiff = Infinity;
  for (let i = 1; i < words.length; i++) {
    const w1 = ctx.measureText(words.slice(0, i).join(' ')).width;
    const w2 = ctx.measureText(words.slice(i).join(' ')).width;
    const diff = Math.abs(w1 - w2) + Math.max(0, Math.max(w1, w2) - maxW) * 4;
    if (diff < bestDiff) { bestDiff = diff; bestIdx = i; }
  }
  return [words.slice(0, bestIdx).join(' '), words.slice(bestIdx).join(' ')];
}

// 兜底大字幕引擎（当某时间戳未被 kinetic_typo.js 接管时作为备用排版器）
export function drawV4Lyrics(ctx, audio, pal, opts = {}) {
  const { line, t } = audio;
  if (!line || opts.suppress) return;

  const dt = Math.max(0, t - line.start);
  const dur = Math.max(0.15, line.end - line.start);
  const progress = Math.max(0, Math.min(1, dt / dur));
  const fadeOut = progress > 0.90 ? 1 - (progress - 0.90) / 0.10 : 1;
  const enterRaw = Math.min(1, dt / 0.16);
  const wipe = 1 - Math.pow(1 - enterRaw, 4);
  const alpha = Math.max(0, Math.min(1, fadeOut * Math.min(1, dt / 0.10) * (opts.alpha ?? 1)));
  if (alpha <= 0.005) return;

  const isLight = opts.isLight ?? false;
  const layout = opts.layout || (opts.forceSmall ? 'compactBar' : 'lowerHero');
  const rawText = (line.text || '').trim();
  const zhText = (line.zh || '').trim();
  const isEmp = !!line.emphasis && !opts.noEmpBoost;
  const isDanger = /EXECUTION|ILLEGAL|ISOLATION|DISHEARTENED|TRAPPED|LEFT|HERESY/i.test(rawText) || pal.mode === 'override';
  const accent = opts.accent || (isDanger ? '#DC264C' : (isEmp ? '#DFA94B' : (isLight ? '#5B4CE6' : '#DFA94B')));

  if (layout === 'poeticFinal') {
    const y = opts.y ?? VH - 110;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = `700 48px 'Space Grotesk', sans-serif`;
    ctx.fillStyle = '#F5D78E';
    ctx.fillText(rawText.toUpperCase(), VW * 0.5, y - 14);
    if (zhText) {
      ctx.font = `600 22px 'Noto Serif SC', serif`;
      ctx.fillStyle = 'rgba(243, 242, 249, 0.78)';
      ctx.fillText(zhText, VW * 0.5, y + 28);
    }
    ctx.restore();
    return;
  }

  const plateBg = isLight
    ? '#111026'
    : (isDanger ? 'rgba(18, 5, 11, 0.92)' : 'rgba(11, 9, 26, 0.90)');
  const shadowCol = isLight
    ? accent
    : hexAlpha(accent, isEmp ? 0.85 : 0.42);
  const enCol = isEmp
    ? (isDanger ? '#FF3B63' : '#F5D78E')
    : '#F3F2F9';
  const zhCol = isEmp
    ? '#F3F2F9'
    : (isDanger ? '#F4B0BE' : '#F5D78E');

  ctx.save();
  ctx.globalAlpha = alpha;

  if (layout === 'leftStack' || layout === 'rightStack') {
    const isLeft = layout === 'leftStack';
    const anchorX = opts.x ?? (isLeft ? 76 : VW - 76);
    const anchorY = opts.y ?? 210;
    const maxW = opts.maxW ?? 680;
    const enUpper = rawText.toUpperCase();
    let enFs = isEmp ? 78 : 50;
    const enFont = (sz) => (isEmp ? `400 ${sz}px 'Anton', 'Space Grotesk', sans-serif` : `700 ${sz}px 'Space Grotesk', sans-serif`);
    ctx.font = enFont(enFs);
    let lines = wrapTwoLines(ctx, enUpper, maxW - 56);
    const widest = () => Math.max(...lines.map((l) => ctx.measureText(l).width));
    while (widest() > maxW - 56 && enFs > 32) {
      enFs -= 3;
      ctx.font = enFont(enFs);
      lines = wrapTwoLines(ctx, enUpper, maxW - 56);
    }

    const enMaxW = widest();
    const zhFs = isEmp ? 26 : 23;
    ctx.font = `700 ${zhFs}px 'Noto Sans SC', sans-serif`;
    const zhW = zhText ? ctx.measureText(zhText).width : 0;

    const padX = 28;
    const barW = 8;
    const boxW = Math.min(maxW, Math.max(enMaxW, zhW) + padX * 2 + barW + 14);
    const lineH = Math.round(enFs * 1.12);
    const enBlockH = lines.length * lineH;
    const zhBlockH = zhText ? (zhFs + 18) : 0;
    const boxH = enBlockH + zhBlockH + 34;

    const bx = isLeft ? anchorX : (anchorX - boxW);
    const by = Math.max(74, Math.min(VH - boxH - 28, anchorY - boxH * 0.5));

    ctx.save();
    ctx.beginPath();
    if (isLeft) ctx.rect(bx - 4, by - 4, (boxW + 18) * wipe, boxH + 18);
    else ctx.rect(bx + boxW + 14 - (boxW + 18) * wipe, by - 4, (boxW + 18) * wipe, boxH + 18);
    ctx.clip();

    ctx.fillStyle = shadowCol;
    ctx.fillRect(bx + 7, by + 7, boxW, boxH);

    ctx.fillStyle = plateBg;
    ctx.fillRect(bx, by, boxW, boxH);
    ctx.strokeStyle = isLight ? '#111026' : hexAlpha(accent, 0.78);
    ctx.lineWidth = 2.0;
    ctx.strokeRect(bx, by, boxW, boxH);

    ctx.fillStyle = accent;
    ctx.fillRect(isLeft ? bx : bx + boxW - barW, by, barW, boxH);

    ctx.textAlign = isLeft ? 'left' : 'right';
    ctx.textBaseline = 'middle';
    const tx = isLeft ? (bx + barW + padX) : (bx + boxW - barW - padX);
    ctx.font = enFont(enFs);
    ctx.fillStyle = enCol;
    for (let i = 0; i < lines.length; i++) {
      ctx.fillText(lines[i], tx, by + 20 + lineH * (i + 0.5));
    }

    if (zhText) {
      const sepY = by + 20 + enBlockH + 6;
      ctx.fillStyle = hexAlpha(accent, 0.45);
      ctx.fillRect(bx + (isLeft ? barW + 16 : 16), sepY, boxW - barW - 32, 1.5);
      ctx.font = `700 ${zhFs}px 'Noto Sans SC', sans-serif`;
      ctx.fillStyle = zhCol;
      ctx.fillText(zhText, tx, sepY + 10 + zhFs * 0.5);
    }

    ctx.restore();
    ctx.restore();
    return;
  }

  const isCompact = layout === 'compactBar';
  const isTop = layout === 'topHero';
  const cx = opts.x ?? VW * 0.5;
  const cy = opts.y ?? (isTop ? 132 : (isCompact ? VH - 62 : VH - 128));
  const maxW = opts.maxW ?? (isCompact ? 1180 : 1380);

  const enUpper = (isEmp || !isCompact) ? rawText.toUpperCase() : rawText;
  let enFs = isCompact ? (isEmp ? 44 : 36) : (isEmp ? 82 : 52);
  const enFont = (sz) => (isEmp && !isCompact
    ? `400 ${sz}px 'Anton', 'Space Grotesk', sans-serif`
    : `700 ${sz}px 'Space Grotesk', sans-serif`);
  ctx.font = enFont(enFs);
  while (ctx.measureText(enUpper).width > maxW - 96 && enFs > 28) {
    enFs -= 2;
    ctx.font = enFont(enFs);
  }
  const enW = ctx.measureText(enUpper).width;

  const zhFs = isCompact ? 20 : (isEmp ? 26 : 24);
  ctx.font = `700 ${zhFs}px 'Noto Sans SC', sans-serif`;
  const zhW = zhText ? ctx.measureText(zhText).width : 0;

  const padX = isCompact ? 34 : 46;
  const boxW = Math.min(maxW, Math.max(enW, zhW) + padX * 2 + 24);
  const boxH = isCompact
    ? (zhText ? 76 : 52)
    : (enFs + (zhText ? zhFs + 34 : 26));
  const bx = cx - boxW * 0.5;
  const by = Math.max(66, Math.min(VH - boxH - 18, cy - boxH * 0.5));

  const clipW = (boxW + 96) * wipe;
  ctx.save();
  ctx.beginPath();
  ctx.rect(cx - clipW * 0.5, by - 8, clipW, boxH + 22);
  ctx.clip();

  const shOff = isCompact ? 5 : 8;
  ctx.fillStyle = shadowCol;
  ctx.fillRect(bx + shOff, by + shOff, boxW, boxH);

  ctx.fillStyle = plateBg;
  ctx.fillRect(bx, by, boxW, boxH);
  ctx.strokeStyle = isLight ? '#111026' : hexAlpha(accent, 0.82);
  ctx.lineWidth = isCompact ? 1.8 : 2.2;
  ctx.strokeRect(bx, by, boxW, boxH);

  ctx.fillStyle = accent;
  ctx.fillRect(bx, by, boxW, isCompact ? 3 : 4);
  ctx.fillRect(bx, by, isCompact ? 6 : 8, boxH);
  ctx.fillRect(bx + boxW - (isCompact ? 6 : 8), by, isCompact ? 6 : 8, boxH);

  if (!isCompact) {
    ctx.fillStyle = accent;
    drawStar4(ctx, bx - 22, by + boxH * 0.5, 11, 2.8, 0); ctx.fill();
    drawStar4(ctx, bx + boxW + 22, by + boxH * 0.5, 11, 2.8, 0); ctx.fill();
  }

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const enY = zhText ? (by + (isCompact ? 26 : 16 + enFs * 0.50)) : (by + boxH * 0.52);
  ctx.font = enFont(enFs);
  ctx.fillStyle = enCol;
  ctx.fillText(enUpper, cx, enY);

  if (zhText) {
    const zhY = by + boxH - (isCompact ? 17 : 18 + zhFs * 0.35);
    ctx.font = `700 ${zhFs}px 'Noto Sans SC', sans-serif`;
    ctx.fillStyle = zhCol;
    ctx.fillText(zhText, cx, zhY);
  }

  ctx.restore();
  ctx.restore();
}
