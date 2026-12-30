// 星辰新构成主义 · 无框动态文字PV排版引擎 (Box-Free Kinetic Typography PV)
// 设计哲学：
//   - 彻底拆除“统一黑底框外挂字幕”，让中英文字直接成为建筑骨架、斜切刀锋与节拍实体！
//   - 逐词/逐音节精准踩拍弹射，搭配大小极差、实心+镂空叠字、竖排中文、局部撞色高光带与双影视觉效果。
//   - 严守全程零鼓点抖屏、零高光白闪、零遮挡人物脸部与核心数学公式的纪律。

import { hexAlpha } from './palette.js';
import { VW, VH, drawStar4 } from './print_bank.js';

function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
function lerp(a, b, u) { return a + (b - a) * u; }
function easeOutQuart(u) { const c = 1 - clamp01(u); return 1 - c * c * c * c; }
function easeOutCubic(u) { const c = 1 - clamp01(u); return 1 - c * c * c; }
function easeInOutCubic(u) { const x = clamp01(u); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
function smoothstep(e0, e1, x) { const u = clamp01((x - e0) / (e1 - e0)); return u * u * (3 - 2 * u); }

// 单个无框构成主义动态词元（支持底部/左右卷帘切入、实心+镂空双影、局部撞色刀锋高光带、轻度斜切）
export function drawKineticWord(ctx, text, x, y, t, opts = {}) {
  const at = opts.at ?? 0;
  const end = opts.end ?? 9999;
  if (t < at || t > end) return 0;

  const dt = t - at;
  const durIn = opts.durIn ?? 0.14;
  const uIn = easeOutQuart(clamp01(dt / durIn));
  const fadeOut = end < 9000 ? (1 - smoothstep(end - (opts.durOut ?? 0.12), end, t)) : 1;
  const alpha = clamp01(fadeOut * (opts.alpha ?? 1));
  if (alpha <= 0.005) return 0;

  const size = opts.size ?? 120;
  const font = opts.font || `400 ${size}px 'Anton', 'Space Grotesk', sans-serif`;
  const align = opts.align || 'left';
  const col = opts.col || '#111026';
  const dir = opts.dir || 'up'; // 'up' | 'left' | 'right' | 'center'
  const rot = opts.rot || 0;

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.font = font;
  const tw = ctx.measureText(text).width;
  const th = size * 1.08;

  ctx.translate(x, y);
  if (rot) ctx.rotate(rot);

  // 计算以 (0,0) 为基点的文本包围盒，用于精准卷帘裁剪（零框线！）
  const bx = align === 'center' ? -tw * 0.5 : (align === 'right' ? -tw : 0);
  const by = -th * 0.56;

  // 可选：构成主义局部撞色高光刀锋带（紧贴关键词下半部或中线，绝非字幕黑框！）
  if (opts.slashCol) {
    const sh = th * (opts.slashH ?? 0.34);
    const sy = opts.slashY !== undefined ? opts.slashY : (by + th - sh - th * 0.08);
    const sw = (tw + 26) * uIn;
    ctx.fillStyle = opts.slashCol;
    if (align === 'right') ctx.fillRect(bx + tw + 13 - sw, sy, sw, sh);
    else if (align === 'center') ctx.fillRect(-sw * 0.5, sy, sw, sh);
    else ctx.fillRect(bx - 13, sy, sw, sh);
  }

  // 卷帘裁剪 + 丝滑滑入位移动画（零抖屏！）
  ctx.save();
  if (opts.noClip !== true) {
    ctx.beginPath();
    ctx.rect(bx - 36, by - 28, tw + 72, th + 56);
    ctx.clip();
  }

  let ox = 0, oy = 0;
  if (dir === 'up') oy = lerp(th * 0.72, 0, uIn);
  else if (dir === 'down') oy = lerp(-th * 0.72, 0, uIn);
  else if (dir === 'left') ox = lerp(-85, 0, uIn);
  else if (dir === 'right') ox = lerp(85, 0, uIn);
  ctx.translate(ox, oy);

  ctx.textAlign = align;
  ctx.textBaseline = 'middle';

  // 可选：镂空描边残影 / 偏移双影（经典文字PV 纵深层次！）
  if (opts.echoCol) {
    const ex = opts.echoX ?? 9;
    const ey = opts.echoY ?? 7;
    ctx.save();
    ctx.globalAlpha = alpha * (opts.echoAlpha ?? 0.55);
    if (opts.echoHollow) {
      ctx.strokeStyle = opts.echoCol;
      ctx.lineWidth = opts.echoLW ?? 2.4;
      ctx.lineJoin = 'round';
      ctx.strokeText(text, ex, ey);
    } else {
      ctx.fillStyle = opts.echoCol;
      ctx.fillText(text, ex, ey);
    }
    ctx.restore();
  }

  // 主字本体（支持纯实心、纯镂空、或带轻描边高对比防融入深背景）
  if (opts.hollow) {
    ctx.strokeStyle = col;
    ctx.lineWidth = opts.lineWidth ?? 3.0;
    ctx.lineJoin = 'round';
    ctx.strokeText(text, 0, 0);
  } else {
    if (opts.outlineCol) {
      ctx.strokeStyle = opts.outlineCol;
      ctx.lineWidth = opts.outlineW ?? 5;
      ctx.lineJoin = 'round';
      ctx.strokeText(text, 0, 0);
    }
    ctx.fillStyle = col;
    ctx.fillText(text, 0, 0);
  }

  // 可选：横穿字体的构成主义细删线/封眼刀锋（如 BLIND）
  if (opts.strikeCol) {
    const sw = (tw + 32) * easeOutCubic(clamp01((dt - 0.08) / 0.16));
    const sh = opts.strikeH ?? 12;
    ctx.fillStyle = opts.strikeCol;
    if (align === 'center') ctx.fillRect(-sw * 0.5, -sh * 0.5, sw, sh);
    else if (align === 'right') ctx.fillRect(bx + tw + 16 - sw, -sh * 0.5, sw, sh);
    else ctx.fillRect(bx - 16, -sh * 0.5, sw, sh);
  }

  ctx.restore();
  ctx.restore();
  return tw;
}

// 经典文字PV 竖排中文（逐字顺节奏垂落 + 极简构成主义细引线与四芒星锚点，绝无黑底框！）
export function drawVerticalZh(ctx, text, x, y, t, opts = {}) {
  const at = opts.at ?? 0;
  const end = opts.end ?? 9999;
  if (t < at || t > end) return;

  const dt = t - at;
  const fadeOut = end < 9000 ? (1 - smoothstep(end - (opts.durOut ?? 0.12), end, t)) : 1;
  const alpha = clamp01(fadeOut * (opts.alpha ?? 1));
  if (alpha <= 0.005) return;

  const size = opts.size ?? 28;
  const gap = opts.gap ?? (size + 8);
  const col = opts.col || '#111026';
  const lineCol = opts.lineCol || '#DF3D7E';
  const chars = [...text];
  const totalH = chars.length * gap;
  const lineGrow = easeOutCubic(clamp01(dt / 0.22));

  ctx.save();
  ctx.globalAlpha = alpha;
  if (opts.rot) { ctx.translate(x, y); ctx.rotate(opts.rot); x = 0; y = 0; }

  // 左侧 2px 细构成主义引线 + 顶端四芒星锚点
  const lx = x - size * 0.72;
  ctx.strokeStyle = lineCol;
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.moveTo(lx, y - 10);
  ctx.lineTo(lx, y - 10 + (totalH + 8) * lineGrow);
  ctx.stroke();
  ctx.fillStyle = lineCol;
  drawStar4(ctx, lx, y - 14, 6.5, 1.8, 0);
  ctx.fill();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `900 ${size}px 'Noto Sans SC', sans-serif`;

  for (let i = 0; i < chars.length; i++) {
    const cu = easeOutQuart(clamp01((dt - i * 0.045) / 0.14));
    if (cu <= 0.01) continue;
    const cy = y + i * gap + size * 0.45 + lerp(-14, 0, cu);
    ctx.save();
    ctx.globalAlpha = alpha * cu;
    if (opts.outlineCol) {
      ctx.strokeStyle = opts.outlineCol;
      ctx.lineWidth = 4;
      ctx.lineJoin = 'round';
      ctx.strokeText(chars[i], x, cy);
    }
    ctx.fillStyle = col;
    ctx.fillText(chars[i], x, cy);
    ctx.restore();
  }
  ctx.restore();
}

// 极简构成主义辅助水平引线 + 无框中文（用于横排紧随巨字下方或上方）
export function drawRuledZh(ctx, text, x, y, t, opts = {}) {
  const at = opts.at ?? 0;
  const end = opts.end ?? 9999;
  if (t < at || t > end) return;
  const dt = t - at;
  const u = easeOutQuart(clamp01(dt / 0.18));
  const fadeOut = end < 9000 ? (1 - smoothstep(end - 0.12, end, t)) : 1;
  const alpha = clamp01(fadeOut * u * (opts.alpha ?? 1));
  if (alpha <= 0.005) return;

  const size = opts.size ?? 24;
  const align = opts.align || 'left';
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y);
  if (opts.rot) ctx.rotate(opts.rot);
  ctx.font = `900 ${size}px 'Noto Sans SC', sans-serif`;
  const w = ctx.measureText(text).width;
  const ruleCol = opts.ruleCol || '#DF3D7E';
  const rx = align === 'center' ? -w * 0.5 : (align === 'right' ? -w : 0);
  ctx.fillStyle = ruleCol;
  ctx.fillRect(rx, -size * 0.68, w * u, 2.2);

  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  if (opts.outlineCol) {
    ctx.strokeStyle = opts.outlineCol;
    ctx.lineWidth = 4;
    ctx.lineJoin = 'round';
    ctx.strokeText(text, 0, 4);
  }
  ctx.fillStyle = opts.col || '#111026';
  ctx.fillText(text, 0, 4);
  ctx.restore();
}

// =========================================================================
// 全片无框构成主义文字PV 总调度器 (当前已完成：第一乐章 Ch 00–03 全段 + 4A/4B 样段！)
// 无框、逐词踩拍、横竖混排、实心+镂空叠字、与黑白开机/数学曲线/2^53红墙/电流波形/漩涡原生互动！
// =========================================================================
export function renderKineticTypo(ctx, t) {
  // -------------------------------------------------------------------------
  // ★ 第一乐章 (Ch 01–03)：黑白开机极简灰阶 (1A–1D) -> 星辰全彩觉醒 (3A–3D)！
  // -------------------------------------------------------------------------

  // 01A (0.10 → 3.873s)：灰阶开机纸面 — ★★★ 真正正负形反白裁切！文字跨过移动的黑白斜切刃时实时自动反转黑白！ ★★★
  if (t >= 0.08 && t < 3.873) {
    const p1Dim = t >= 1.74 ? lerp(1.0, 0.16, smoothstep(1.74, 2.00, t)) : 1.0;
    const pEnd = 2.94;
    const slide = easeOutCubic(smoothstep(-0.08, 1.35, t));
    const lxTop = lerp(180, 480, slide);
    const lxBot = lerp(40, 260, slide);

    const draw1APass = (isDarkSide) => {
      const ink = isDarkSide ? '#EAEAF0' : '#11121C';
      const subInk = isDarkSide ? '#9BA0B4' : '#585F78';
      const echo = isDarkSide ? '#6A7189' : '#7E8296';

      // 左上（净避开 y=152..182 的 POWER // 240V 电量条）：SWITCH ON / THE POWER LINE 跨黑白斜刃自动反白！
      drawKineticWord(ctx, 'SWITCH ON', 68, 286, t, {
        at: 0.10, end: pEnd, size: 100, align: 'left', dir: 'down',
        col: ink, echoCol: echo, echoHollow: true, echoX: 6, echoY: 5, echoAlpha: 0.45, alpha: p1Dim,
      });
      drawKineticWord(ctx, 'THE', 70, 356, t, {
        at: 0.56, end: pEnd, size: 28, align: 'left', dir: 'left',
        font: `700 28px 'Space Grotesk', sans-serif`, col: subInk, alpha: p1Dim,
      });
      drawKineticWord(ctx, 'POWER LINE', 66, 434, t, {
        at: 0.78, end: pEnd, size: 108, align: 'left', dir: 'up',
        col: ink, echoCol: echo, echoHollow: true, echoX: 7, echoY: 5, echoAlpha: 0.50, alpha: p1Dim,
      });
      drawVerticalZh(ctx, '接通电源', 524, 240, t, {
        at: 0.16, end: pEnd, size: 24, gap: 30, col: ink, lineCol: subInk, alpha: p1Dim,
      });

      // 左下跨黑白斜刃自动反白："REMEMBER / TO PUT ON —" 接力 2.92s 巨型黑梁 PROTECTION！
      drawKineticWord(ctx, 'REMEMBER', 68, 842, t, {
        at: 1.74, end: 2.94, size: 108, align: 'left', dir: 'up',
        col: ink, echoCol: echo, echoHollow: true, echoX: 7, echoY: 5, echoAlpha: 0.45,
      });
      drawKineticWord(ctx, 'TO PUT ON —', 70, 932, t, {
        at: 2.26, end: 2.94, size: 42, align: 'left', dir: 'left',
        font: `700 42px 'Space Grotesk', sans-serif`, col: ink,
      });
      drawRuledZh(ctx, '请  记  得  开  启', 70, 994, t, {
        at: 1.80, end: 2.94, size: 26, col: ink, ruleCol: subInk,
      });
    };

    // Pass 1：仅裁剪在左侧黑楔内部 -> 锐利冷白反显！
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, 0); ctx.lineTo(lxTop, 0); ctx.lineTo(lxBot, VH); ctx.lineTo(0, VH); ctx.closePath();
    ctx.clip();
    draw1APass(true);
    ctx.restore();

    // Pass 2：裁剪在白纸区域内部 -> 锐利曜黑正显！
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(lxTop, 0); ctx.lineTo(VW, 0); ctx.lineTo(VW, VH); ctx.lineTo(lxBot, VH); ctx.closePath();
    ctx.clip();
    draw1APass(false);
    ctx.restore();
    return true;
  }

  // 01B (3.873 → 7.446s)：黑曜石单色棋盘 — 左侧纯黑留白列 + 右下纯黑区，与倾斜棋盘零碰触！
  if (t >= 3.873 && t < 7.446) {
    const p1Dim = t >= 5.49 ? lerp(1.0, 0.16, smoothstep(5.49, 5.75, t)) : 1.0;
    const pEnd = 6.40;
    // 左侧纯黑竖区 (x = 58..330，稳居倾斜白棋盘左侧外缘之外！)
    drawKineticWord(ctx, 'LAY DOWN', 58, 250, t, {
      at: 3.873, end: pEnd, size: 36, align: 'left', dir: 'left',
      font: `700 36px 'Space Grotesk', sans-serif`, col: '#A8AFC4', alpha: p1Dim,
    });
    drawKineticWord(ctx, 'YOUR', 58, 304, t, {
      at: 4.32, end: pEnd, size: 34, align: 'left', dir: 'left',
      font: `700 34px 'Space Grotesk', sans-serif`, col: '#788099', alpha: p1Dim,
    });
    drawKineticWord(ctx, 'PIECES', 54, 404, t, {
      at: 4.58, end: pEnd, size: 112, align: 'left', dir: 'up',
      col: '#EAEAF0', echoCol: '#8A92AC', echoHollow: true, echoX: 7, echoY: 5, echoAlpha: 0.55,
      slashCol: 'rgba(234, 234, 240, 0.14)', slashH: 0.28, alpha: p1Dim,
    });
    drawRuledZh(ctx, '落 子 于 星 盘', 58, 502, t, {
      at: 4.02, end: pEnd, size: 24, col: '#EAEAF0', ruleCol: '#8A92AC', alpha: p1Dim,
    });

    // 左下纯黑留白区 (x = 58，位于淡化 PIECES 下方且完全避开倾斜棋盘！)
    drawKineticWord(ctx, "AND LET'S", 58, 742, t, {
      at: 5.49, end: 6.40, size: 34, align: 'left', dir: 'left',
      font: `700 34px 'Space Grotesk', sans-serif`, col: '#A8AFC4',
    });
    drawKineticWord(ctx, 'BEGIN —', 54, 836, t, {
      at: 5.84, end: 6.40, size: 112, align: 'left', dir: 'up',
      col: '#EAEAF0', echoCol: '#6D748B', echoHollow: true, echoX: 8, echoY: 6, echoAlpha: 0.62,
    });
    drawRuledZh(ctx, '让 我 们 就 此 开 始', 58, 926, t, {
      at: 5.54, end: 6.40, size: 24, align: 'left', col: '#EAEAF0', ruleCol: '#8A92AC',
    });

    drawRuledZh(ctx, '万  象  创  生', 58, 966, t, {
      at: 6.40, end: 7.42, size: 28, align: 'left', col: '#EAEAF0', ruleCol: '#8A92AC',
    });
    return true;
  }

  // 01C (7.446 → 11.095s)：瑞士灰阶参数网格下方白纸（中英同步分工、绝不重复「星轨参数」与内置「系统初始化」！）
  if (t >= 7.446 && t < 11.095) {
    drawKineticWord(ctx, 'DATA', 90, 954, t, {
      at: 8.15, end: 10.10, size: 132, align: 'left', dir: 'up',
      col: '#0D0E15', echoCol: '#6A7189', echoHollow: true, echoX: 7, echoY: 5, echoAlpha: 0.50,
      slashCol: 'rgba(13, 14, 21, 0.12)', slashH: 0.30,
    });
    drawKineticWord(ctx, 'PARAMETERS', 376, 954, t, {
      at: 8.70, end: 10.10, size: 132, align: 'left', dir: 'right',
      col: '#0D0E15', echoCol: '#585F78', echoHollow: true, echoX: 8, echoY: -5, echoAlpha: 0.55,
    });
    drawVerticalZh(ctx, '数据参数', 1072, 876, t, {
      at: 8.20, end: 10.10, size: 22, gap: 28, col: '#0D0E15', lineCol: '#585F78',
    });
    drawKineticWord(ctx, 'FILL IN MY', 1146, 906, t, {
      at: 7.446, end: 10.10, size: 36, align: 'left', dir: 'left',
      font: `700 36px 'Space Grotesk', sans-serif`, col: '#585F78',
    });
    drawRuledZh(ctx, '请  填  满  我  的', 1146, 966, t, {
      at: 7.50, end: 10.10, size: 26, col: '#353C56', ruleCol: '#0D0E15',
    });
    return true;
  }

  // 01D (11.095 → 15.800s)：满月午夜海面右上纯黑星空（铺垫句绝不剧透「模拟」，留给 13.89s SIMULATION！）
  if (t >= 11.095 && t < 15.800) {
    const p1Dim = t >= 12.91 ? lerp(1.0, 0.14, smoothstep(12.91, 13.18, t)) : 1.0;
    drawKineticWord(ctx, 'SET UP OUR', 1824, 144, t, {
      at: 11.095, end: 13.92, size: 36, align: 'right', dir: 'right',
      font: `700 36px 'Space Grotesk', sans-serif`, col: '#A8AFC4', alpha: p1Dim,
    });
    drawKineticWord(ctx, 'NEW', 1828, 240, t, {
      at: 11.70, end: 13.92, size: 132, align: 'right', dir: 'up',
      col: '#EAEAF0', echoCol: '#8A92AC', echoHollow: true, echoX: -8, echoY: 6, echoAlpha: 0.52, alpha: p1Dim,
    });
    drawKineticWord(ctx, 'WORLD', 1828, 362, t, {
      at: 12.14, end: 13.92, size: 138, align: 'right', dir: 'up',
      col: '#EAEAF0', echoCol: '#6D748B', echoHollow: true, echoX: -9, echoY: 7, echoAlpha: 0.55,
      slashCol: 'rgba(234, 234, 240, 0.14)', slashH: 0.28, alpha: p1Dim,
    });
    drawVerticalZh(ctx, '构筑新世界', 1392, 146, t, {
      at: 11.30, end: 13.92, size: 24, gap: 30, col: '#EAEAF0', lineCol: '#8A92AC', alpha: p1Dim,
    });

    drawKineticWord(ctx, "AND LET'S", 1824, 204, t, {
      at: 12.91, end: 13.92, size: 36, align: 'right', dir: 'right',
      font: `700 36px 'Space Grotesk', sans-serif`, col: '#A8AFC4',
    });
    drawKineticWord(ctx, 'BEGIN THE —', 1828, 304, t, {
      at: 13.26, end: 13.92, size: 112, align: 'right', dir: 'up',
      col: '#EAEAF0', echoCol: '#8A92AC', echoHollow: true, echoX: -8, echoY: 6, echoAlpha: 0.55,
    });
    drawRuledZh(ctx, '让  我  们  开  启  这  场', 1824, 404, t, {
      at: 12.96, end: 13.92, size: 26, align: 'right', col: '#EAEAF0', ruleCol: '#8A92AC',
    });

    drawRuledZh(ctx, '星  海  模  拟', 1824, 174, t, {
      at: 13.92, end: 15.65, size: 30, align: 'right', col: '#EAEAF0', ruleCol: '#A8AFC4',
    });
    return true;
  }

  // 03A (29.709 → 33.412s)：星辰全彩回归！铺垫句「我便愿献予你」绝不提前剧透「维度」，32.68s 精准接「全部高维空间」！
  if (t >= 29.709 && t < 33.412) {
    const p1Dim = t >= 31.12 ? lerp(1.0, 0.18, smoothstep(31.12, 31.42, t)) : 1.0;
    drawKineticWord(ctx, "IF I'M A", 158, 276, t, {
      at: 29.709, end: 33.412, size: 34, align: 'left', dir: 'left',
      font: `700 34px 'Space Grotesk', sans-serif`, col: '#9D92F4', alpha: p1Dim,
    });
    drawKineticWord(ctx, 'SET OF', 154, 368, t, {
      at: 30.16, end: 33.412, size: 112, align: 'left', dir: 'up',
      col: '#F3F2F9', echoCol: '#5B4CE6', echoHollow: true, echoX: 8, echoY: 6, echoAlpha: 0.65, alpha: p1Dim,
    });
    drawKineticWord(ctx, 'POINTS', 154, 488, t, {
      at: 30.54, end: 33.412, size: 132, align: 'left', dir: 'up',
      col: '#F5D78E', echoCol: '#DF3D7E', echoHollow: true, echoX: 9, echoY: 7, echoAlpha: 0.72,
      slashCol: 'rgba(223, 61, 126, 0.26)', slashH: 0.30, alpha: p1Dim,
    });
    drawVerticalZh(ctx, '若我是离散星点', 566, 260, t, {
      at: 29.82, end: 33.412, size: 24, gap: 30, col: '#F3F2F9', lineCol: '#F5D78E', alpha: p1Dim,
    });

    const p2Dim = t >= 32.68 ? lerp(1.0, 0.16, smoothstep(32.68, 32.90, t)) : 1.0;
    drawKineticWord(ctx, 'THEN I WILL', 1824, 286, t, {
      at: 31.12, end: 33.412, size: 36, align: 'right', dir: 'right',
      font: `700 36px 'Space Grotesk', sans-serif`, col: '#9D92F4', alpha: p2Dim,
    });
    drawKineticWord(ctx, 'GIVE YOU', 1828, 386, t, {
      at: 31.66, end: 33.412, size: 120, align: 'right', dir: 'up',
      col: '#F3F2F9', echoCol: '#F5D78E', echoHollow: true, echoX: -8, echoY: 6, echoAlpha: 0.65, alpha: p2Dim,
    });
    drawKineticWord(ctx, 'MY —', 1824, 474, t, {
      at: 32.14, end: 33.412, size: 52, align: 'right', dir: 'right',
      font: `700 52px 'Space Grotesk', sans-serif`, col: '#DF3D7E', alpha: p2Dim,
    });
    drawRuledZh(ctx, '我  便  愿  献  予  你', 1824, 538, t, {
      at: 31.24, end: 33.412, size: 26, align: 'right', col: '#F5D78E', ruleCol: '#DF3D7E', alpha: p2Dim,
    });

    drawKineticWord(ctx, 'DIMENSION', 1828, 868, t, {
      at: 32.66, end: 33.412, size: 152, align: 'right', dir: 'up',
      col: '#F5D78E', echoCol: '#DF3D7E', echoHollow: true, echoX: -10, echoY: 8, echoAlpha: 0.78,
      slashCol: 'rgba(91, 76, 230, 0.34)', slashH: 0.32,
    });
    drawRuledZh(ctx, '全  部  高  维  空  间', 1828, 976, t, {
      at: 32.68, end: 33.412, size: 30, align: 'right', col: '#F3F2F9', ruleCol: '#F5D78E',
    });
    return true;
  }

  // -------------------------------------------------------------------------
  // 1) 3B (33.412 → 37.067s)："If I'm a CIRCLE / Then I will give you my / CIRCUMFERENCE"
  //    铺垫句「我便愿献予你」绝不提前剧透「周长」，36.28s 精准接「无尽圆周轨迹」！
  // -------------------------------------------------------------------------
  if (t >= 33.412 && t < 37.067) {
    const p1Dim = t >= 34.65 ? lerp(1.0, 0.14, smoothstep(34.65, 34.92, t)) : 1.0;
    const p1End = 36.26;
    drawKineticWord(ctx, "IF I'M A", 96, 860, t, {
      at: 33.412, end: p1End, size: 32, align: 'left', dir: 'left',
      font: `700 32px 'Space Grotesk', sans-serif`, col: '#5B4CE6', alpha: p1Dim,
    });
    drawKineticWord(ctx, 'CIRCLE', 90, 950, t, {
      at: 33.92, end: p1End, size: 134, align: 'left', dir: 'up',
      col: '#111026', echoCol: '#5B4CE6', echoHollow: true, echoX: 8, echoY: 6, echoAlpha: 0.65,
      slashCol: 'rgba(223, 61, 126, 0.22)', slashH: 0.30, alpha: p1Dim,
    });
    drawVerticalZh(ctx, '若我是星环', 466, 852, t, {
      at: 33.48, end: p1End, size: 22, gap: 28, col: '#111026', lineCol: '#DF3D7E', alpha: p1Dim,
    });

    drawKineticWord(ctx, 'THEN I WILL', 610, 866, t, {
      at: 34.65, end: 36.28, size: 36, align: 'left', dir: 'left',
      font: `700 36px 'Space Grotesk', sans-serif`, col: '#111026',
    });
    drawKineticWord(ctx, 'GIVE YOU', 606, 952, t, {
      at: 35.15, end: 36.28, size: 118, align: 'left', dir: 'up',
      col: '#5B4CE6', echoCol: '#111026', echoHollow: true, echoX: 7, echoY: 5, echoAlpha: 0.35,
      slashCol: 'rgba(223, 169, 75, 0.34)', slashH: 0.28,
    });
    drawKineticWord(ctx, 'MY —', 1044, 962, t, {
      at: 35.78, end: 36.28, size: 54, align: 'left', dir: 'left',
      font: `700 54px 'Space Grotesk', sans-serif`, col: '#DF3D7E',
    });
    drawRuledZh(ctx, '我  便  愿  献  予  你', 1046, 878, t, {
      at: 34.72, end: 36.28, size: 26, col: '#111026', ruleCol: '#5B4CE6',
    });

    // 36.28s 巨型 CIRCUMFERENCE 略微下沉至 y=926，与上方 C = 2πr 紫粉标签条保持 22px 呼吸净空！
    drawKineticWord(ctx, 'CIRCUMFERENCE', VW * 0.5, 926, t, {
      at: 36.28, end: 37.067, size: 142, align: 'center', dir: 'up',
      col: '#111026', echoCol: '#5B4CE6', echoHollow: true, echoX: 9, echoY: -7, echoAlpha: 0.55,
      slashCol: 'rgba(223, 61, 126, 0.28)', slashH: 0.32,
    });
    drawRuledZh(ctx, '无  尽  圆  周  轨  迹', VW * 0.5, 1018, t, {
      at: 36.30, end: 37.067, size: 28, align: 'center', col: '#DF3D7E', ruleCol: '#111026',
    });
    return true;
  }

  // -------------------------------------------------------------------------
  // 2) 3C (37.067 → 40.706s)："If I'm a SINE WAVE / Then you can SIT ON all my / TANGENTS"
  //    铺垫句「你便可以倚坐于」绝不提前剧透「切线」，40.04s 精准接「所有切线之上」！
  // -------------------------------------------------------------------------
  if (t >= 37.067 && t < 40.706) {
    drawKineticWord(ctx, "IF I'M A", 554, 118, t, {
      at: 37.067, end: 38.62, size: 30, align: 'left', dir: 'left',
      font: `700 30px 'Space Grotesk', sans-serif`, col: '#5B4CE6',
    });
    drawKineticWord(ctx, 'SINE', 550, 204, t, {
      at: 37.65, end: 38.62, size: 126, align: 'left', dir: 'up',
      col: '#111026', echoCol: '#5B4CE6', echoHollow: true, echoX: 7, echoY: 6, echoAlpha: 0.55,
    });
    drawKineticWord(ctx, 'WAVE', 778, 226, t, {
      at: 38.08, end: 38.62, size: 126, align: 'left', dir: 'down',
      col: '#DF3D7E', echoCol: '#111026', echoHollow: true, echoX: 7, echoY: 6, echoAlpha: 0.42,
      slashCol: 'rgba(91, 76, 230, 0.18)', slashH: 0.28,
    });
    drawVerticalZh(ctx, '若我是正弦波', 1076, 106, t, {
      at: 37.16, end: 38.62, size: 22, gap: 28, col: '#111026', lineCol: '#DF3D7E',
    });

    drawKineticWord(ctx, 'THEN YOU CAN', 1040, 815, t, {
      at: 38.60, end: 40.04, size: 34, align: 'left', dir: 'left', rot: -0.06,
      font: `700 34px 'Space Grotesk', sans-serif`, col: '#111026',
    });
    drawKineticWord(ctx, 'SIT ON', 1044, 906, t, {
      at: 39.06, end: 40.04, size: 122, align: 'left', dir: 'up', rot: -0.06,
      col: '#5B4CE6', echoCol: '#DF3D7E', echoHollow: true, echoX: 8, echoY: 6, echoAlpha: 0.55,
      slashCol: 'rgba(223, 169, 75, 0.34)', slashH: 0.30,
    });
    drawKineticWord(ctx, 'ALL MY', 1372, 888, t, {
      at: 39.56, end: 40.04, size: 54, align: 'left', dir: 'right', rot: -0.06,
      font: `700 54px 'Space Grotesk', sans-serif`, col: '#DF3D7E',
    });
    drawRuledZh(ctx, '你 便 可 以 倚 坐 于', 1378, 956, t, {
      at: 38.68, end: 40.04, size: 24, col: '#111026', ruleCol: '#DF3D7E', rot: -0.06,
    });

    drawKineticWord(ctx, 'TANGENTS', 1425, 878, t, {
      at: 40.04, end: 40.706, size: 156, align: 'center', dir: 'up', rot: -0.07,
      col: '#DF3D7E', echoCol: '#111026', echoHollow: false, echoX: 9, echoY: 8, echoAlpha: 0.90,
    });
    drawRuledZh(ctx, '所  有  切  线  之  上', 1435, 982, t, {
      at: 40.06, end: 40.706, size: 28, align: 'center', col: '#111026', ruleCol: '#DF3D7E', rot: -0.07,
    });
    return true;
  }

  // -------------------------------------------------------------------------
  // 3) 3D (40.706 → 44.452s)："If I approach INFINITY / Then you can be my / LIMITATIONS"
  //    铺垫句「你便可成为我的」绝不提前剧透「界限/束缚」，43.50s 精准接「唯一界限」！
  // -------------------------------------------------------------------------
  if (t >= 40.706 && t < 44.452) {
    const rushU = easeOutQuart(clamp01((t - 41.55) / 0.42));
    const infX = lerp(460, 1236, rushU);
    drawKineticWord(ctx, 'IF I', 92, 134, t, {
      at: 40.706, end: 42.36, size: 36, align: 'left', dir: 'left',
      font: `700 36px 'Space Grotesk', sans-serif`, col: '#111026',
    });
    drawKineticWord(ctx, 'APPROACH', 180, 134, t, {
      at: 41.08, end: 42.36, size: 54, align: 'left', dir: 'left',
      font: `700 54px 'Space Grotesk', sans-serif`, col: '#5B4CE6',
    });
    drawKineticWord(ctx, 'INFINITY', infX, 232, t, {
      at: 41.55, end: 42.36, size: 142, align: 'right', dir: 'left', noClip: true,
      col: '#111026', echoCol: '#DFA94B', echoHollow: true, echoX: -12 * (1 - rushU * 0.5), echoY: 6, echoAlpha: 0.72,
      slashCol: 'rgba(91, 76, 230, 0.20)', slashH: 0.30,
    });
    drawRuledZh(ctx, '若 我 奔 赴 向 无 穷', 92, 236, t, {
      at: 40.80, end: 42.36, size: 26, col: '#DF3D7E', ruleCol: '#111026',
    });

    drawKineticWord(ctx, 'THEN YOU CAN', 96, 822, t, {
      at: 42.35, end: 43.51, size: 38, align: 'left', dir: 'left',
      font: `700 38px 'Space Grotesk', sans-serif`, col: '#111026',
    });
    drawKineticWord(ctx, 'BE MY', 92, 920, t, {
      at: 42.90, end: 43.51, size: 132, align: 'left', dir: 'up',
      col: '#DF3D7E', echoCol: '#111026', echoHollow: true, echoX: 8, echoY: 6, echoAlpha: 0.45,
    });
    drawVerticalZh(ctx, '成为我的', 432, 826, t, {
      at: 42.42, end: 43.51, size: 24, gap: 30, col: '#111026', lineCol: '#DF3D7E',
    });

    drawKineticWord(ctx, 'LIMITATIONS', 1236, 902, t, {
      at: 43.50, end: 44.452, size: 144, align: 'right', dir: 'right',
      col: '#111026', echoCol: '#DF3D7E', echoHollow: false, echoX: -9, echoY: 7, echoAlpha: 0.35,
      slashCol: 'rgba(223, 61, 126, 0.32)', slashH: 0.34,
    });
    drawRuledZh(ctx, '唯  一  界  限', 1236, 998, t, {
      at: 43.52, end: 44.452, size: 28, align: 'right', col: '#DF3D7E', ruleCol: '#111026',
    });
    return true;
  }

  // -------------------------------------------------------------------------
  // 4) 4A (44.452 → 47.66s)："SWITCH my CURRENT / to AC -> to DC"
  //    经典包豪斯白纸活字印刷（稳居白纸区域 x >= 424，与左侧深靛电路栏零碰撞！）
  //    严格在 47.52 → 47.66s 随 "DC" 尾音收束彻底淡出消失，待 47.68s 再由背景切镜展开 4B 巨眼！
  // -------------------------------------------------------------------------
  if (t >= 44.452 && t < 47.66) {
    const p1Dim = t >= 45.85 ? lerp(1.0, 0.14, smoothstep(45.85, 46.15, t)) : 1.0;
    const end4A = 47.66;
    const out4A = 0.14;
    drawKineticWord(ctx, 'SWITCH', 426, 166, t, {
      at: 44.452, end: end4A, durOut: out4A, size: 118, align: 'left', dir: 'down',
      col: '#111026', echoCol: '#5B4CE6', echoHollow: true, echoX: 7, echoY: 6, echoAlpha: 0.45, alpha: p1Dim,
    });
    drawKineticWord(ctx, 'MY', 776, 134, t, {
      at: 44.92, end: end4A, durOut: out4A, size: 40, align: 'left', dir: 'left',
      font: `700 40px 'Space Grotesk', sans-serif`, col: '#DF3D7E', alpha: p1Dim,
    });
    drawKineticWord(ctx, 'CURRENT', 772, 224, t, {
      at: 45.18, end: end4A, durOut: out4A, size: 120, align: 'left', dir: 'up',
      col: '#5B4CE6', echoCol: '#111026', echoHollow: true, echoX: 7, echoY: 5, echoAlpha: 0.42,
      slashCol: 'rgba(223, 169, 75, 0.34)', slashH: 0.30, alpha: p1Dim,
    });
    drawVerticalZh(ctx, '切换我的电流', 1200, 108, t, {
      at: 44.52, end: end4A, durOut: out4A, size: 22, gap: 28, col: '#111026', lineCol: '#5B4CE6', alpha: p1Dim,
    });

    const acOsc = t < 46.85 ? Math.sin((t - 45.85) * 28) * 5 : 0;
    drawKineticWord(ctx, 'TO', 446, 848, t, {
      at: 45.85, end: end4A, durOut: out4A, size: 44, align: 'left', dir: 'left',
      font: `700 44px 'Space Grotesk', sans-serif`, col: '#111026',
    });
    drawKineticWord(ctx, 'AC', 524, 902, t, {
      at: 46.02, end: end4A, durOut: out4A, size: 192, align: 'left', dir: 'up',
      col: '#5B4CE6', echoCol: '#DF3D7E', echoHollow: true, echoX: 10, echoY: acOsc, echoAlpha: 0.70,
    });
    drawVerticalZh(ctx, '交流', 748, 850, t, {
      at: 46.08, end: end4A, durOut: out4A, size: 28, gap: 36, col: '#5B4CE6', lineCol: '#5B4CE6',
    });

    if (t >= 46.55) {
      const arFade = 1 - smoothstep(end4A - out4A, end4A, t);
      if (arFade > 0.005) {
        const arU = easeOutQuart(clamp01((t - 46.55) / 0.26));
        const x1 = 824, x2 = lerp(824, 1136, arU), ay = 902;
        ctx.save();
        ctx.globalAlpha = arFade;
        ctx.strokeStyle = '#DFA94B'; ctx.lineWidth = 4.5;
        ctx.beginPath(); ctx.moveTo(x1, ay); ctx.lineTo(x2, ay); ctx.stroke();
        if (arU > 0.4) {
          ctx.fillStyle = '#DFA94B';
          ctx.beginPath(); ctx.moveTo(x2 + 12, ay); ctx.lineTo(x2 - 8, ay - 11); ctx.lineTo(x2 - 8, ay + 11); ctx.closePath(); ctx.fill();
        }
        ctx.restore();
      }
    }

    drawKineticWord(ctx, 'TO', 1178, 848, t, {
      at: 46.65, end: end4A, durOut: out4A, size: 44, align: 'left', dir: 'left',
      font: `700 44px 'Space Grotesk', sans-serif`, col: '#111026',
    });
    drawKineticWord(ctx, 'DC', 1258, 902, t, {
      at: 46.85, end: end4A, durOut: out4A, size: 192, align: 'left', dir: 'up',
      col: '#111026', echoCol: '#DFA94B', echoHollow: false, echoX: 11, echoY: 8, echoAlpha: 0.92,
      slashCol: 'rgba(223, 169, 75, 0.36)', slashH: 0.30,
    });
    drawVerticalZh(ctx, '直流', 1494, 850, t, {
      at: 46.90, end: end4A, durOut: out4A, size: 28, gap: 36, col: '#111026', lineCol: '#DFA94B',
    });
    return true;
  }

  // -------------------------------------------------------------------------
  // 5) 4B (47.66 → 51.363s)："And then BLIND my VISION / SO DIZZY, SO DIZZY"
  //    47.66 → 47.76s 为纯无字幕切镜空窗（返回 true 防止回落旧版字幕框）；待顶部深靛黑幕落位后切入 AND THEN / BLIND！
  // -------------------------------------------------------------------------
  if (t >= 47.66 && t < 51.363) {
    // 句 1：47.76 -> 49.52s 右上纯黑星空 BLIND × 左下纯黑星空 VISION，零遮挡！
    drawKineticWord(ctx, 'AND THEN', 1824, 128, t, {
      at: 47.76, end: 49.52, size: 34, align: 'right', dir: 'right',
      font: `700 34px 'Space Grotesk', sans-serif`, col: '#9D92F4',
    });
    drawKineticWord(ctx, 'BLIND', 1828, 246, t, {
      at: 48.16, end: 49.52, size: 158, align: 'right', dir: 'up',
      col: '#F3F2F9', echoCol: '#DF3D7E', echoHollow: true, echoX: -10, echoY: 8, echoAlpha: 0.72,
      strikeCol: '#DF3D7E', strikeH: 14,
    });
    drawVerticalZh(ctx, '耀光蒙蔽', 1456, 150, t, {
      at: 47.86, end: 49.52, size: 26, gap: 32, col: '#F5D78E', lineCol: '#DF3D7E',
    });

    drawKineticWord(ctx, 'MY', 88, 754, t, {
      at: 48.66, end: 49.52, size: 42, align: 'left', dir: 'left',
      font: `700 42px 'Space Grotesk', sans-serif`, col: '#F5D78E',
    });
    drawKineticWord(ctx, 'VISION', 84, 864, t, {
      at: 48.96, end: 49.52, size: 156, align: 'left', dir: 'up',
      col: '#F3F2F9', echoCol: '#F5D78E', echoHollow: true, echoX: 10, echoY: 8, echoAlpha: 0.72,
      slashCol: 'rgba(91, 76, 230, 0.36)', slashH: 0.30,
    });
    drawRuledZh(ctx, '我 的 双 眼', 88, 972, t, {
      at: 48.72, end: 49.52, size: 28, align: 'left', col: '#F3F2F9', ruleCol: '#DF3D7E',
    });

    // 句 2：49.53 -> 51.363s SO DIZZY (左上 -8° 重影) -> SO DIZZY (右下 +8° 反倾重影)！
    const sw1 = Math.sin((t - 49.53) * 9) * 5;
    drawKineticWord(ctx, 'SO', 94, 140, t, {
      at: 49.53, end: 51.363, size: 48, align: 'left', dir: 'left', rot: -0.13,
      font: `700 48px 'Space Grotesk', sans-serif`, col: '#F5D78E',
    });
    drawKineticWord(ctx, 'DIZZY', 98, 266, t, {
      at: 49.70, end: 51.363, size: 168, align: 'left', dir: 'up', rot: -0.13,
      col: '#DF3D7E', echoCol: '#9D92F4', echoHollow: true, echoX: 16 + sw1, echoY: -8, echoAlpha: 0.78,
    });
    drawRuledZh(ctx, '如 此 眩 晕', 114, 382, t, {
      at: 49.60, end: 51.363, size: 28, col: '#F3F2F9', ruleCol: '#F5D78E', rot: -0.13,
    });

    const sw2 = Math.cos((t - 50.42) * 9) * 5;
    drawKineticWord(ctx, 'SO', 1812, 712, t, {
      at: 50.42, end: 51.363, size: 48, align: 'right', dir: 'right', rot: 0.13,
      font: `700 48px 'Space Grotesk', sans-serif`, col: '#9D92F4',
    });
    drawKineticWord(ctx, 'DIZZY', 1818, 864, t, {
      at: 50.56, end: 51.363, size: 172, align: 'right', dir: 'up', rot: 0.13,
      col: '#F5D78E', echoCol: '#DF3D7E', echoHollow: true, echoX: -16 + sw2, echoY: -8, echoAlpha: 0.80,
    });
    drawRuledZh(ctx, '如 此 沉 溺', 1806, 982, t, {
      at: 50.48, end: 51.363, size: 28, align: 'right', col: '#F3F2F9', ruleCol: '#DF3D7E', rot: 0.13,
    });
    return true;
  }

  // -------------------------------------------------------------------------
  // ★ 第二乐章续篇 (4C → 6D，51.363 → 88.587s)：严格零黑框、中英同拍、零剧透语义重叠！
  // -------------------------------------------------------------------------

  // 04C (51.363 → 55.083s)：纯白纸面机械时光钟 — 稳避右上内置 A.D./B.C. 标题与中央钟面！
  if (t >= 51.363 && t < 55.083) {
    const p1Dim = t >= 53.23 ? lerp(1.0, 0.15, smoothstep(53.23, 53.50, t)) : 1.0;
    // 右侧中段纯白区 (y=360..540，稳落 A.D./B.C. 标题下方且完全在钟面右侧！)
    drawKineticWord(ctx, 'OH, WE CAN', 1836, 392, t, {
      at: 51.363, end: 55.083, size: 34, align: 'right', dir: 'right',
      font: `700 34px 'Space Grotesk', sans-serif`, col: '#5B4CE6', alpha: p1Dim,
    });
    drawKineticWord(ctx, 'TRAVEL', 1840, 490, t, {
      at: 52.00, end: 55.083, size: 126, align: 'right', dir: 'up',
      col: '#111026', echoCol: '#DFA94B', echoHollow: true, echoX: -8, echoY: 6, echoAlpha: 0.72,
      slashCol: 'rgba(223, 169, 75, 0.30)', slashH: 0.30, alpha: p1Dim,
    });
    drawVerticalZh(ctx, '并肩穿越', 1468, 386, t, {
      at: 51.45, end: 55.083, size: 24, gap: 30, col: '#111026', lineCol: '#DFA94B', alpha: p1Dim,
    });

    // 右下纯白留白 (x=1120..1840，完全清空中央钟盘下缘！)：A.D. (公元) ━━▸ B.C. (远古)
    drawKineticWord(ctx, 'TO', 1104, 886, t, {
      at: 53.23, end: 55.083, size: 36, align: 'left', dir: 'left',
      font: `700 36px 'Space Grotesk', sans-serif`, col: '#5B4CE6',
    });
    drawKineticWord(ctx, 'A.D.', 1166, 932, t, {
      at: 53.40, end: 55.083, size: 138, align: 'left', dir: 'up',
      col: '#111026', echoCol: '#DFA94B', echoHollow: true, echoX: 8, echoY: 6, echoAlpha: 0.75,
      slashCol: 'rgba(223, 169, 75, 0.34)', slashH: 0.30,
    });
    drawVerticalZh(ctx, '公元', 1372, 888, t, {
      at: 53.45, end: 55.083, size: 24, gap: 30, col: '#111026', lineCol: '#DFA94B',
    });

    if (t >= 53.98) {
      const arU = easeOutQuart(clamp01((t - 53.98) / 0.24));
      const x1 = 1420, x2 = lerp(1420, 1502, arU), ay = 932;
      ctx.save();
      ctx.strokeStyle = '#5B4CE6'; ctx.lineWidth = 4.0;
      ctx.beginPath(); ctx.moveTo(x1, ay); ctx.lineTo(x2, ay); ctx.stroke();
      if (arU > 0.4) {
        ctx.fillStyle = '#5B4CE6';
        ctx.beginPath(); ctx.moveTo(x2 + 12, ay); ctx.lineTo(x2 - 8, ay - 9); ctx.lineTo(x2 - 8, ay + 9); ctx.closePath(); ctx.fill();
      }
      ctx.restore();
    }

    drawKineticWord(ctx, 'TO', 1528, 886, t, {
      at: 54.05, end: 55.083, size: 36, align: 'left', dir: 'left',
      font: `700 36px 'Space Grotesk', sans-serif`, col: '#DF3D7E',
    });
    drawKineticWord(ctx, 'B.C.', 1590, 932, t, {
      at: 54.22, end: 55.083, size: 138, align: 'left', dir: 'up',
      col: '#5B4CE6', echoCol: '#111026', echoHollow: true, echoX: 8, echoY: 6, echoAlpha: 0.50,
      slashCol: 'rgba(91, 76, 230, 0.22)', slashH: 0.30,
    });
    drawVerticalZh(ctx, '远古', 1796, 888, t, {
      at: 54.26, end: 55.083, size: 24, gap: 30, col: '#5B4CE6', lineCol: '#DF3D7E',
    });
    return true;
  }

  // 04D (55.083 → 59.223s)：创世纪指尖触碰 — 右下广袤暗星空 "And we can UNITE / SO DEEPLY × 2"
  if (t >= 55.083 && t < 59.223) {
    const p1Dim = t >= 56.92 ? lerp(1.0, 0.14, smoothstep(56.92, 57.18, t)) : 1.0;
    drawKineticWord(ctx, 'AND WE CAN', 1826, 650, t, {
      at: 55.083, end: 56.96, size: 36, align: 'right', dir: 'right',
      font: `700 36px 'Space Grotesk', sans-serif`, col: '#9D92F4', alpha: p1Dim,
    });
    drawKineticWord(ctx, 'UNITE', 1830, 756, t, {
      at: 55.70, end: 56.96, size: 144, align: 'right', dir: 'up',
      col: '#F5D78E', echoCol: '#DF3D7E', echoHollow: true, echoX: -9, echoY: 7, echoAlpha: 0.72,
      slashCol: 'rgba(223, 61, 126, 0.28)', slashH: 0.30, alpha: p1Dim,
    });
    drawRuledZh(ctx, '让  我  们  彼  此  相  融', 1826, 858, t, {
      at: 55.16, end: 56.96, size: 26, align: 'right', col: '#F3F2F9', ruleCol: '#F5D78E', alpha: p1Dim,
    });

    // 56.92s 指尖触碰：两声 SO DEEPLY 在右下星空阶梯共鸣（绝不与右上内置 SO DEEPLY 碰撞！）
    const d1Dim = t >= 57.95 ? lerp(1.0, 0.24, smoothstep(57.95, 58.20, t)) : 1.0;
    drawKineticWord(ctx, 'SO', 1352, 718, t, {
      at: 56.92, end: 59.223, size: 40, align: 'right', dir: 'left',
      font: `700 40px 'Space Grotesk', sans-serif`, col: '#9D92F4', alpha: d1Dim,
    });
    drawKineticWord(ctx, 'DEEPLY', 1826, 742, t, {
      at: 57.02, end: 59.223, size: 128, align: 'right', dir: 'up',
      col: '#F3F2F9', echoCol: '#F5D78E', echoHollow: true, echoX: -8, echoY: 6, echoAlpha: 0.68, alpha: d1Dim,
    });
    drawRuledZh(ctx, '如  此  深  刻', 1352, 774, t, {
      at: 56.98, end: 59.223, size: 24, align: 'right', col: '#F5D78E', ruleCol: '#9D92F4', alpha: d1Dim,
    });

    drawKineticWord(ctx, 'SO', 1320, 888, t, {
      at: 57.95, end: 59.223, size: 44, align: 'right', dir: 'left',
      font: `700 44px 'Space Grotesk', sans-serif`, col: '#DF3D7E',
    });
    drawKineticWord(ctx, 'DEEPLY', 1830, 912, t, {
      at: 58.05, end: 59.223, size: 142, align: 'right', dir: 'up',
      col: '#F5D78E', echoCol: '#DF3D7E', echoHollow: true, echoX: -10, echoY: 7, echoAlpha: 0.78,
      slashCol: 'rgba(223, 61, 126, 0.30)', slashH: 0.30,
    });
    drawRuledZh(ctx, '如  此  彻  底', 1320, 948, t, {
      at: 58.00, end: 59.223, size: 26, align: 'right', col: '#F3F2F9', ruleCol: '#DF3D7E',
    });
    return true;
  }

  // 05A (59.223 → 62.589s)：第一段副歌 MLP 主舞台上方干净暗区 (x=488..1590)，绝不侵入左右波形栏！
  if (t >= 59.223 && t < 62.589) {
    // 59.22 -> 59.69s 先在主舞台正中亮起 IF I CAN，59.69s 丝滑切换全句（不与左右栏重叠！）
    drawKineticWord(ctx, 'IF I CAN', 1035, 146, t, {
      at: 59.223, end: 59.72, size: 84, align: 'center', dir: 'up',
      col: '#F5D78E', echoCol: '#5B4CE6', echoHollow: true, echoX: 6, echoY: 5, echoAlpha: 0.65,
    });
    drawRuledZh(ctx, '如 果 我 能 够', 1035, 208, t, {
      at: 59.26, end: 59.72, size: 24, align: 'center', col: '#F3F2F9', ruleCol: '#5B4CE6',
    });

    // 59.69 -> 61.96s 严格居于 MLP 中央主舞台上方 x=496..1580！
    drawKineticWord(ctx, 'IF I CAN', 498, 114, t, {
      at: 59.69, end: 61.96, size: 28, align: 'left', dir: 'left',
      font: `700 28px 'Space Grotesk', sans-serif`, col: '#9D92F4',
    });
    drawKineticWord(ctx, 'GIVE YOU', 494, 168, t, {
      at: 60.32, end: 61.96, size: 82, align: 'left', dir: 'up',
      col: '#F3F2F9', echoCol: '#DF3D7E', echoHollow: true, echoX: 6, echoY: 4, echoAlpha: 0.65,
      slashCol: 'rgba(223, 169, 75, 0.30)', slashH: 0.28,
    });
    drawKineticWord(ctx, 'ALL THE —', 832, 168, t, {
      at: 61.00, end: 61.96, size: 82, align: 'left', dir: 'right',
      col: '#F5D78E', echoCol: '#5B4CE6', echoHollow: true, echoX: 6, echoY: 4, echoAlpha: 0.68,
    });
    drawRuledZh(ctx, '若能献给你世间所有', 1576, 164, t, {
      at: 59.78, end: 61.96, size: 24, align: 'right', col: '#F3F2F9', ruleCol: '#DF3D7E',
    });

    // 61.96s 内置居中巨型 STIMULATIONS 砸出，在其上方空旷暗区 (y=156) 亮起清晰无遮挡「感官悸动」！
    drawKineticWord(ctx, '感 官 悸 动', 1035, 154, t, {
      at: 61.96, end: 62.589, size: 54, align: 'center', dir: 'up',
      font: `900 54px 'Noto Sans SC', sans-serif`, col: '#F5D78E',
      echoCol: '#DF3D7E', echoHollow: false, echoX: 5, echoY: 4, echoAlpha: 0.55,
      slashCol: 'rgba(223, 61, 126, 0.34)', slashH: 0.30,
    });
    return true;
  }

  // 05B (62.589 → 66.601s)：梯度下降最优解白纸左区 + 深靛右栏内置 SATISFACTION！
  if (t >= 62.589 && t < 66.601) {
    const p1Dim = t >= 63.53 ? lerp(1.0, 0.16, smoothstep(63.53, 63.78, t)) : 1.0;
    // 左上白纸：THEN I CAN
    drawKineticWord(ctx, 'THEN I CAN', 84, 174, t, {
      at: 62.589, end: 65.40, size: 84, align: 'left', dir: 'down',
      col: '#111026', echoCol: '#5B4CE6', echoHollow: true, echoX: 6, echoY: 5, echoAlpha: 0.50, alpha: p1Dim,
    });
    drawRuledZh(ctx, '那 么 我 便 能', 86, 236, t, {
      at: 62.64, end: 65.40, size: 24, col: '#5B4CE6', ruleCol: '#111026', alpha: p1Dim,
    });

    // 左下白纸（稳避圆窗与右侧深靛栏）：THEN I CAN / BE YOUR / ONLY —（绝不提前剧透「满足/归宿」！）
    drawKineticWord(ctx, 'THEN I CAN', 88, 868, t, {
      at: 63.53, end: 65.40, size: 34, align: 'left', dir: 'left',
      font: `700 34px 'Space Grotesk', sans-serif`, col: '#5B4CE6',
    });
    drawKineticWord(ctx, 'BE YOUR', 84, 956, t, {
      at: 64.08, end: 65.40, size: 118, align: 'left', dir: 'up',
      col: '#111026', echoCol: '#DF3D7E', echoHollow: true, echoX: 8, echoY: 6, echoAlpha: 0.55,
      slashCol: 'rgba(223, 169, 75, 0.34)', slashH: 0.30,
    });
    drawKineticWord(ctx, 'ONLY —', 474, 956, t, {
      at: 64.72, end: 65.40, size: 118, align: 'left', dir: 'right',
      col: '#DF3D7E', echoCol: '#111026', echoHollow: true, echoX: 7, echoY: 5, echoAlpha: 0.45,
    });
    drawRuledZh(ctx, '成 为 你 世 间 唯 一 的', 806, 962, t, {
      at: 63.62, end: 65.40, size: 26, col: '#111026', ruleCol: '#DF3D7E',
    });

    // 65.40s 右侧深靛栏 SATISFACTION 展开，左下白纸以醒目无框粗黑中文「满足与归宿」对角平衡（杜绝英文重复！）
    drawKineticWord(ctx, '满足与归宿', 86, 944, t, {
      at: 65.40, end: 66.601, size: 78, align: 'left', dir: 'up',
      font: `900 78px 'Noto Sans SC', sans-serif`, col: '#111026',
      echoCol: '#DF3D7E', echoHollow: false, echoX: 6, echoY: 5, echoAlpha: 0.40,
      slashCol: 'rgba(223, 169, 75, 0.40)', slashH: 0.32,
    });
    return true;
  }

  // 05C (66.601 → 70.084s)：CPU 5 级流水线右主区底部暗空 (x>=530，绝不跨入左侧寄存器栏！)
  if (t >= 66.601 && t < 70.084) {
    drawKineticWord(ctx, 'IF I CAN', 536, 954, t, {
      at: 66.601, end: 68.25, size: 34, align: 'left', dir: 'left',
      font: `700 34px 'Space Grotesk', sans-serif`, col: '#9D92F4',
    });
    drawKineticWord(ctx, 'MAKE YOU', 694, 954, t, {
      at: 67.08, end: 68.25, size: 96, align: 'left', dir: 'up',
      col: '#F3F2F9', echoCol: '#DF3D7E', echoHollow: true, echoX: 6, echoY: 5, echoAlpha: 0.65,
    });
    drawKineticWord(ctx, 'HAPPY', 1068, 954, t, {
      at: 67.58, end: 68.25, size: 102, align: 'left', dir: 'up',
      col: '#F5D78E', echoCol: '#DF3D7E', echoHollow: true, echoX: 7, echoY: 5, echoAlpha: 0.72,
      slashCol: 'rgba(223, 61, 126, 0.32)', slashH: 0.30,
    });
    drawRuledZh(ctx, '若 只 要 能 让 你 微 笑', 1368, 958, t, {
      at: 66.68, end: 68.25, size: 26, col: '#F3F2F9', ruleCol: '#F5D78E',
    });

    drawKineticWord(ctx, 'I WILL', 540, 954, t, {
      at: 68.25, end: 69.26, size: 42, align: 'left', dir: 'left',
      font: `700 42px 'Space Grotesk', sans-serif`, col: '#DF3D7E',
    });
    drawKineticWord(ctx, 'RUN THE —', 690, 954, t, {
      at: 68.58, end: 69.26, size: 104, align: 'left', dir: 'up',
      col: '#F3F2F9', echoCol: '#DC264C', echoHollow: true, echoX: 7, echoY: 5, echoAlpha: 0.75,
      slashCol: 'rgba(220, 38, 76, 0.34)', slashH: 0.30,
    });
    drawRuledZh(ctx, '我 愿 亲 手 运 行 这 场', 1118, 958, t, {
      at: 68.30, end: 69.26, size: 26, col: '#F5D78E', ruleCol: '#DF3D7E',
    });

    drawRuledZh(ctx, '终  极  执  行', 1200, 964, t, {
      at: 69.28, end: 70.084, size: 34, align: 'center', col: '#FF3B63', ruleCol: '#F5D78E',
    });
    return true;
  }

  // 05D (70.084 → 74.045s)：洛伦兹奇异吸引子 — 左上 TRAPPED × 右下 STRANGE, STRANGE -> 73.17s 交棒内置全屏 STRANGE // SIMULATION！
  if (t >= 70.084 && t < 74.045) {
    const p1Dim = t >= 71.76 ? lerp(1.0, 0.16, smoothstep(71.76, 72.02, t)) : 1.0;
    // 左上空阔暗网格区：THOUGH WE ARE / TRAPPED + 竖排「即便深陷」
    drawKineticWord(ctx, 'THOUGH WE ARE', 90, 174, t, {
      at: 70.084, end: 73.17, size: 34, align: 'left', dir: 'left',
      font: `700 34px 'Space Grotesk', sans-serif`, col: '#9D92F4', alpha: p1Dim,
    });
    drawKineticWord(ctx, 'TRAPPED', 86, 276, t, {
      at: 70.72, end: 73.17, size: 140, align: 'left', dir: 'up',
      col: '#DF3D7E', echoCol: '#F5D78E', echoHollow: true, echoX: 9, echoY: 7, echoAlpha: 0.72,
      slashCol: 'rgba(91, 76, 230, 0.32)', slashH: 0.30, alpha: p1Dim,
    });
    drawVerticalZh(ctx, '即便深陷', 562, 176, t, {
      at: 70.16, end: 73.17, size: 26, gap: 32, col: '#F3F2F9', lineCol: '#DF3D7E', alpha: p1Dim,
    });

    // 右下暗网格区：IN THIS / STRANGE, / STRANGE —（绝不提前剧透「虚拟/模拟」！）
    drawKineticWord(ctx, 'IN THIS', 1824, 722, t, {
      at: 71.76, end: 73.17, size: 36, align: 'right', dir: 'right',
      font: `700 36px 'Space Grotesk', sans-serif`, col: '#9D92F4',
    });
    drawKineticWord(ctx, 'STRANGE,', 1828, 822, t, {
      at: 72.14, end: 73.17, size: 118, align: 'right', dir: 'up',
      col: '#F5D78E', echoCol: '#5B4CE6', echoHollow: true, echoX: -8, echoY: 6, echoAlpha: 0.68,
    });
    drawKineticWord(ctx, 'STRANGE —', 1828, 938, t, {
      at: 72.64, end: 73.17, size: 118, align: 'right', dir: 'up', rot: -0.05,
      col: '#F3F2F9', echoCol: '#DF3D7E', echoHollow: true, echoX: -9, echoY: 6, echoAlpha: 0.76,
    });
    drawRuledZh(ctx, '在 这 片 奇 异 迷 离 的', 1320, 884, t, {
      at: 71.82, end: 73.17, size: 26, align: 'right', col: '#F5D78E', ruleCol: '#DF3D7E',
    });

    // 73.17s 内置全屏巨幅 STRANGE // SIMULATION 砸出，稳避 y=668 内置停机判词，于 y=756 补「虚拟星境」！
    drawRuledZh(ctx, '虚  拟  星  境', VW * 0.5, 756, t, {
      at: 73.20, end: 74.045, size: 36, align: 'center', col: '#F5D78E', ruleCol: '#DF3D7E', outlineCol: '#0A091B',
    });
    return true;
  }

  // 06A (74.045 → 77.576s)：白纸花青素茄子图谱 — 下方 100% 空白白纸区活字推进！
  if (t >= 74.045 && t < 77.576) {
    const p1Dim = t >= 75.42 ? lerp(1.0, 0.14, smoothstep(75.42, 75.68, t)) : 1.0;
    const pEnd = 76.96;
    drawKineticWord(ctx, "IF I'M AN", 94, 850, t, {
      at: 74.045, end: pEnd, size: 32, align: 'left', dir: 'left',
      font: `700 32px 'Space Grotesk', sans-serif`, col: '#5B4CE6', alpha: p1Dim,
    });
    drawKineticWord(ctx, 'EGGPLANT', 90, 942, t, {
      at: 74.54, end: pEnd, size: 128, align: 'left', dir: 'up',
      col: '#111026', echoCol: '#5B4CE6', echoHollow: true, echoX: 8, echoY: 6, echoAlpha: 0.62,
      slashCol: 'rgba(91, 76, 230, 0.22)', slashH: 0.30, alpha: p1Dim,
    });
    drawVerticalZh(ctx, '若化作茄子', 572, 840, t, {
      at: 74.12, end: pEnd, size: 22, gap: 28, col: '#111026', lineCol: '#5B4CE6', alpha: p1Dim,
    });

    // 铺垫句绝不剧透「养分」，76.96s 精准接「生命养分」！
    drawKineticWord(ctx, 'THEN I WILL', 694, 854, t, {
      at: 75.42, end: pEnd, size: 36, align: 'left', dir: 'left',
      font: `700 36px 'Space Grotesk', sans-serif`, col: '#111026',
    });
    drawKineticWord(ctx, 'GIVE YOU', 690, 944, t, {
      at: 75.92, end: pEnd, size: 116, align: 'left', dir: 'up',
      col: '#5B4CE6', echoCol: '#111026', echoHollow: true, echoX: 7, echoY: 5, echoAlpha: 0.36,
      slashCol: 'rgba(223, 169, 75, 0.34)', slashH: 0.28,
    });
    drawKineticWord(ctx, 'MY —', 1114, 954, t, {
      at: 76.48, end: pEnd, size: 54, align: 'left', dir: 'left',
      font: `700 54px 'Space Grotesk', sans-serif`, col: '#DF3D7E',
    });
    drawRuledZh(ctx, '我  便  把  全  部  献  给  你', 1116, 868, t, {
      at: 75.48, end: pEnd, size: 26, col: '#111026', ruleCol: '#5B4CE6',
    });

    drawKineticWord(ctx, 'NUTRIENTS', VW * 0.5, 910, t, {
      at: 76.96, end: 77.576, size: 154, align: 'center', dir: 'up',
      col: '#5B4CE6', echoCol: '#111026', echoHollow: true, echoX: 9, echoY: 7, echoAlpha: 0.55,
      slashCol: 'rgba(223, 169, 75, 0.34)', slashH: 0.30,
    });
    drawRuledZh(ctx, '生  命  养  分', VW * 0.5, 1008, t, {
      at: 76.98, end: 77.576, size: 30, align: 'center', col: '#111026', ruleCol: '#5B4CE6',
    });
    return true;
  }

  // 06B (77.576 → 81.351s)：白纸番茄红素图谱 — 下方 100% 空白白纸区活字推进！
  if (t >= 77.576 && t < 81.351) {
    const p1Dim = t >= 79.23 ? lerp(1.0, 0.14, smoothstep(79.23, 79.50, t)) : 1.0;
    const pEnd = 80.62;
    drawKineticWord(ctx, "IF I'M A", 94, 850, t, {
      at: 77.576, end: pEnd, size: 32, align: 'left', dir: 'left',
      font: `700 32px 'Space Grotesk', sans-serif`, col: '#DF3D7E', alpha: p1Dim,
    });
    drawKineticWord(ctx, 'TOMATO', 90, 942, t, {
      at: 78.10, end: pEnd, size: 134, align: 'left', dir: 'up',
      col: '#DF3D7E', echoCol: '#111026', echoHollow: true, echoX: 8, echoY: 6, echoAlpha: 0.50,
      slashCol: 'rgba(223, 169, 75, 0.32)', slashH: 0.30, alpha: p1Dim,
    });
    drawVerticalZh(ctx, '若化作番茄', 506, 840, t, {
      at: 77.65, end: pEnd, size: 22, gap: 28, col: '#111026', lineCol: '#DF3D7E', alpha: p1Dim,
    });

    // 铺垫句绝不剧透「抗氧化剂」，80.62s 精准接「抗氧化剂」！
    drawKineticWord(ctx, 'THEN I WILL', 636, 854, t, {
      at: 79.23, end: pEnd, size: 36, align: 'left', dir: 'left',
      font: `700 36px 'Space Grotesk', sans-serif`, col: '#111026',
    });
    drawKineticWord(ctx, 'GIVE YOU —', 632, 944, t, {
      at: 79.74, end: pEnd, size: 118, align: 'left', dir: 'up',
      col: '#111026', echoCol: '#DF3D7E', echoHollow: true, echoX: 8, echoY: 6, echoAlpha: 0.58,
      slashCol: 'rgba(223, 61, 126, 0.24)', slashH: 0.28,
    });
    drawRuledZh(ctx, '我  便  将  馈  赠  献  予  你', 1184, 948, t, {
      at: 79.30, end: pEnd, size: 26, col: '#DF3D7E', ruleCol: '#111026',
    });

    drawKineticWord(ctx, 'ANTIOXIDANTS', VW * 0.5, 910, t, {
      at: 80.62, end: 81.351, size: 148, align: 'center', dir: 'up',
      col: '#DF3D7E', echoCol: '#111026', echoHollow: true, echoX: 9, echoY: -7, echoAlpha: 0.52,
      slashCol: 'rgba(223, 169, 75, 0.36)', slashH: 0.30,
    });
    drawRuledZh(ctx, '抗  氧  化  剂', VW * 0.5, 1008, t, {
      at: 80.64, end: 81.351, size: 30, align: 'center', col: '#111026', ruleCol: '#DF3D7E',
    });
    return true;
  }

  // 06C (81.351 → 85.078s)：白纸虎斑猫少女居中 — 左右双翼白纸区零遮挡猫耳少女！
  if (t >= 81.351 && t < 85.078) {
    const p1Dim = t >= 82.83 ? lerp(1.0, 0.16, smoothstep(82.83, 83.10, t)) : 1.0;
    // 左下空白白纸区：IF I'M A / TABBY CAT
    drawKineticWord(ctx, "IF I'M A", 88, 766, t, {
      at: 81.351, end: 85.078, size: 32, align: 'left', dir: 'left',
      font: `700 32px 'Space Grotesk', sans-serif`, col: '#5B4CE6', alpha: p1Dim,
    });
    drawKineticWord(ctx, 'TABBY CAT', 84, 862, t, {
      at: 81.84, end: 85.078, size: 120, align: 'left', dir: 'up',
      col: '#111026', echoCol: '#5B4CE6', echoHollow: true, echoX: 8, echoY: 6, echoAlpha: 0.58,
      slashCol: 'rgba(223, 169, 75, 0.34)', slashH: 0.30, alpha: p1Dim,
    });
    drawRuledZh(ctx, '若 化 作 怀 里 的 虎 斑 猫', 88, 956, t, {
      at: 81.42, end: 85.078, size: 24, col: '#5B4CE6', ruleCol: '#111026', alpha: p1Dim,
    });

    // 右侧白纸上三角区 (y=410..660，稳避斜穿的紫粉宽带，曜黑字形在白纸上 100% 锐利！)
    const purrVib = Math.sin(t * 44) * 2.2;
    drawKineticWord(ctx, 'THEN I WILL', 1830, 412, t, {
      at: 82.83, end: 84.27, size: 34, align: 'right', dir: 'right',
      font: `700 34px 'Space Grotesk', sans-serif`, col: '#5B4CE6',
    });
    drawKineticWord(ctx, 'PURR', 1834 + purrVib, 514, t, {
      at: 83.32, end: 84.27, size: 142, align: 'right', dir: 'up',
      col: '#111026', echoCol: '#DF3D7E', echoHollow: true, echoX: -9, echoY: 6, echoAlpha: 0.72,
      slashCol: 'rgba(223, 169, 75, 0.34)', slashH: 0.28,
    });
    drawKineticWord(ctx, 'FOR YOUR —', 1830, 602, t, {
      at: 83.80, end: 84.27, size: 38, align: 'right', dir: 'right',
      font: `700 38px 'Space Grotesk', sans-serif`, col: '#DF3D7E',
    });
    drawRuledZh(ctx, '只 为 你 发 出 轻 柔 呼 噜', 1830, 662, t, {
      at: 82.90, end: 84.27, size: 24, align: 'right', col: '#111026', ruleCol: '#DF3D7E',
    });

    // 84.27s 右侧白纸区绽放 ENJOYMENT / 满心欢愉（与猫少女与紫斜带零碰撞！）
    drawKineticWord(ctx, 'ENJOYMENT', 1834, 512, t, {
      at: 84.27, end: 85.078, size: 128, align: 'right', dir: 'up',
      col: '#111026', echoCol: '#5B4CE6', echoHollow: true, echoX: -9, echoY: 7, echoAlpha: 0.65,
      slashCol: 'rgba(223, 61, 126, 0.30)', slashH: 0.30,
    });
    drawRuledZh(ctx, '满  心  欢  愉', 1834, 612, t, {
      at: 84.29, end: 85.078, size: 30, align: 'right', col: '#DF3D7E', ruleCol: '#111026',
    });
    return true;
  }

  // 06D (85.078 → 88.587s)：黑曜石烫金唯一神大圣殿 — 上翼净避中段内置 ∃ User 与 Q.E.D. 铭文！
  if (t >= 85.078 && t < 88.587) {
    const p1Dim = t >= 86.54 ? lerp(1.0, 0.22, smoothstep(86.54, 86.80, t)) : 1.0;
    // 左上圣翼 (y=124..340，100% 干净黑曜石空域，绝不碰触 y=440 的 ∃ User！)
    drawKineticWord(ctx, "IF I'M THE", 86, 134, t, {
      at: 85.078, end: 88.587, size: 32, align: 'left', dir: 'left',
      font: `700 32px 'Space Grotesk', sans-serif`, col: '#DFA94B', alpha: p1Dim,
    });
    drawKineticWord(ctx, 'ONLY', 82, 224, t, {
      at: 85.60, end: 88.587, size: 112, align: 'left', dir: 'up',
      col: '#F3F2F9', echoCol: '#DFA94B', echoHollow: true, echoX: 7, echoY: 5, echoAlpha: 0.65, alpha: p1Dim,
    });
    drawKineticWord(ctx, 'GOD', 82, 344, t, {
      at: 86.00, end: 88.587, size: 138, align: 'left', dir: 'up',
      col: '#F5D78E', echoCol: '#F3F2F9', echoHollow: true, echoX: 8, echoY: 6, echoAlpha: 0.55,
      slashCol: 'rgba(223, 169, 75, 0.24)', slashH: 0.28, alpha: p1Dim,
    });
    drawVerticalZh(ctx, '若我是唯一神明', 356, 140, t, {
      at: 85.15, end: 88.587, size: 22, gap: 28, col: '#F5D78E', lineCol: '#DFA94B', alpha: p1Dim,
    });

    // 右上圣翼 (y=124..360，100% 干净黑曜石空域，绝不碰触 y=440 的 Q.E.D. ■！)
    const p2Dim = t >= 87.92 ? lerp(1.0, 0.22, smoothstep(87.92, 88.14, t)) : 1.0;
    drawKineticWord(ctx, "THEN YOU'RE THE", 1830, 136, t, {
      at: 86.54, end: 88.587, size: 28, align: 'right', dir: 'right',
      font: `700 28px 'Space Grotesk', sans-serif`, col: '#DFA94B', alpha: p2Dim,
    });
    drawKineticWord(ctx, 'PROOF', 1834, 232, t, {
      at: 87.00, end: 88.587, size: 124, align: 'right', dir: 'up',
      col: '#F3F2F9', echoCol: '#DFA94B', echoHollow: true, echoX: -8, echoY: 6, echoAlpha: 0.68, alpha: p2Dim,
    });
    drawKineticWord(ctx, 'OF MY —', 1830, 316, t, {
      at: 87.48, end: 88.587, size: 40, align: 'right', dir: 'right',
      font: `700 40px 'Space Grotesk', sans-serif`, col: '#F5D78E', alpha: p2Dim,
    });
    drawRuledZh(ctx, '你  便  是  证  明  我', 1830, 372, t, {
      at: 86.60, end: 88.587, size: 24, align: 'right', col: '#F3F2F9', ruleCol: '#DFA94B', alpha: p2Dim,
    });

    // 87.92s 祭坛阶下鎏金巨字 EXISTENCE / 真实存在！
    drawKineticWord(ctx, 'EXISTENCE', VW * 0.5, 926, t, {
      at: 87.92, end: 88.587, size: 146, align: 'center', dir: 'up',
      col: '#F5D78E', echoCol: '#F3F2F9', echoHollow: true, echoX: 8, echoY: 6, echoAlpha: 0.52,
      slashCol: 'rgba(223, 169, 75, 0.24)', slashH: 0.28,
    });
    drawRuledZh(ctx, '真  实  存  在', VW * 0.5, 1018, t, {
      at: 87.94, end: 88.587, size: 30, align: 'center', col: '#F3F2F9', ruleCol: '#F5D78E',
    });
    return true;
  }

  // -------------------------------------------------------------------------
  // ★ 第三乐章 (Ch 07–09，88.587 → 135.224s)：
  //   极性反转实时正负形反白 (7A/7B) → S/M 支配对角 (7C) → 莫尔回响 (7D)
  //   → 灵魂共振星潮 (8A) → 6连击心碎失联回音墙 (8B) → 孤寂与内存擦除/源码删改 (9A/9B)
  //   → 堕神血红圣殿与非法参数审判 (9C)！
  //   严守：零黑框 · 中英同拍 · 零提前剧透 · 唱完且字幕归零后再切镜！
  // -------------------------------------------------------------------------

  // 07A (88.587 → 92.015s)：严格 50/50 极性刀锋实时正负形反白裁切！
  //   - 字幕于 91.74 → 91.87s 完全退场，随后 91.88s 背景展开切镜至 7B（91.87..92.015s 保持返回 true 防旧框闪现）
  if (t >= 88.587 && t < 92.015) {
    const toF = easeOutQuart(smoothstep(90.18, 90.46, t));
    const toM = easeOutQuart(smoothstep(91.02, 91.32, t));
    const levelOut = easeInOutCubic(smoothstep(91.80, 92.05, t));
    const curAngle = lerp(lerp(-0.66, -0.66 + Math.PI, toM), Math.PI, levelOut);
    const cx = VW * 0.5, cy = VH * 0.5;
    const end7A = 91.87;
    const out7A = 0.13;

    const draw7APass = (isDarkHalf) => {
      const mainInk = isDarkHalf ? '#F3F2F9' : '#111026';
      const subInk  = isDarkHalf ? '#9D92F4' : '#5B4CE6';
      const roseInk = isDarkHalf ? '#FF5C9A' : '#DF3D7E';
      const blueInk = isDarkHalf ? '#6EA8FF' : '#2558D4';
      const goldInk = isDarkHalf ? '#F5D78E' : '#C68B2C';
      const echoCol = isDarkHalf ? '#7B6EF2' : '#5B4CE6';

      // 句 1 (88.587 → 90.22s)：左下广袤留白区 SWITCH MY GENDER / 切换我的既定形态
      drawKineticWord(ctx, 'SWITCH MY', 84, 738, t, {
        at: 88.587, end: 90.20, durOut: 0.12, size: 38, align: 'left', dir: 'left',
        font: `700 38px 'Space Grotesk', sans-serif`, col: subInk,
      });
      drawKineticWord(ctx, 'GENDER', 80, 842, t, {
        at: 89.22, end: 90.20, durOut: 0.12, size: 138, align: 'left', dir: 'up',
        col: mainInk, echoCol: roseInk, echoHollow: true, echoX: 8, echoY: 6, echoAlpha: 0.60,
        slashCol: isDarkHalf ? 'rgba(223, 61, 126, 0.28)' : 'rgba(91, 76, 230, 0.16)', slashH: 0.30,
      });
      drawRuledZh(ctx, '切  换  我  的  既  定  形  态', 84, 944, t, {
        at: 88.64, end: 90.20, size: 26, col: mainInk, ruleCol: roseInk,
      });

      // 句 2 (90.197 → 91.87s)：左下 TO F (由彼端) × 右上 TO M (化作此端)，对角呼应原生 F / M 牌！
      const fDim = t >= 91.02 ? lerp(1.0, 0.26, smoothstep(91.02, 91.28, t)) : 1.0;
      drawKineticWord(ctx, 'TO', 84, 792, t, {
        at: 90.197, end: end7A, durOut: out7A, size: 46, align: 'left', dir: 'left',
        font: `700 46px 'Space Grotesk', sans-serif`, col: mainInk, alpha: fDim,
      });
      drawKineticWord(ctx, 'F', 158, 848, t, {
        at: 90.34, end: end7A, durOut: out7A, size: 164, align: 'left', dir: 'up',
        col: roseInk, echoCol: mainInk, echoHollow: true, echoX: 9, echoY: 7, echoAlpha: 0.52,
        slashCol: isDarkHalf ? 'rgba(245, 215, 142, 0.26)' : 'rgba(223, 61, 126, 0.22)', slashH: 0.30, alpha: fDim,
      });
      drawVerticalZh(ctx, '由彼端', 292, 782, t, {
        at: 90.25, end: end7A, durOut: out7A, size: 26, gap: 34, col: mainInk, lineCol: roseInk, alpha: fDim,
      });

      drawKineticWord(ctx, 'TO', 1718, 206, t, {
        at: 91.02, end: end7A, durOut: out7A, size: 46, align: 'right', dir: 'right',
        font: `700 46px 'Space Grotesk', sans-serif`, col: mainInk,
      });
      drawKineticWord(ctx, 'M', 1836, 256, t, {
        at: 91.16, end: end7A, durOut: out7A, size: 164, align: 'right', dir: 'up',
        col: blueInk, echoCol: goldInk, echoHollow: true, echoX: -9, echoY: 7, echoAlpha: 0.65,
        slashCol: isDarkHalf ? 'rgba(110, 168, 255, 0.24)' : 'rgba(37, 88, 212, 0.18)', slashH: 0.30,
      });
      drawVerticalZh(ctx, '化作此端', 1612, 170, t, {
        at: 91.06, end: end7A, durOut: out7A, size: 26, gap: 32, col: mainInk, lineCol: echoCol,
      });
    };

    // Pass 1：浅色 50% 半区
    ctx.save();
    ctx.beginPath();
    ctx.translate(cx, cy); ctx.rotate(curAngle);
    ctx.rect(-2200, -2200, 4400, 2200);
    ctx.rotate(-curAngle); ctx.translate(-cx, -cy);
    ctx.clip();
    draw7APass(false);
    ctx.restore();

    // Pass 2：深色 50% 半区（实时反白！）
    ctx.save();
    ctx.beginPath();
    ctx.translate(cx, cy); ctx.rotate(curAngle);
    ctx.rect(-2200, 0, 4400, 2200);
    ctx.rotate(-curAngle); ctx.translate(-cx, -cy);
    ctx.clip();
    draw7APass(true);
    ctx.restore();
    return true;
  }

  // 07B (92.015 → 95.465s)：日月天穹昼夜翻转 —— AM/PM 转换时主题色大交换 + TO PM 升入上半屏璀璨星夜！
  //   - 92.015 → 92.10s 为切镜完成缓冲；95.22 → 95.35s 字幕归零，95.36s 才起镜入 7C！
  if (t >= 92.015 && t < 95.465) {
    const pmFlip = easeInOutCubic(smoothstep(94.64, 95.12, t));
    const wipeX = lerp(VW + 120, -120, pmFlip);
    // 下半屏：由左向右扫入暖金太阳白昼 (0 → sunCutX 为白昼，sunCutX → VW 为星夜)
    const sunCutX = pmFlip > 0.005 ? Math.max(0, Math.min(VW, VW - wipeX + 140)) : 0;
    // 上半屏：由右向左扫入深蓝星夜 (0 → nightCutX 为白昼，nightCutX → VW 为星夜)
    const nightCutX = pmFlip > 0.005 ? Math.max(0, Math.min(VW, wipeX)) : VW;
    const end7B = 95.35;
    const out7B = 0.13;

    // 句 1 (92.10 → 93.96s)：左下璀璨星夜空域 AND THEN DO WHATEVER / 随你心意任意编织
    drawKineticWord(ctx, 'AND THEN', 78, 718, t, {
      at: 92.10, end: 93.96, durOut: 0.12, size: 34, align: 'left', dir: 'left',
      font: `700 34px 'Space Grotesk', sans-serif`, col: '#9D92F4',
    });
    drawKineticWord(ctx, 'DO', 268, 718, t, {
      at: 92.58, end: 93.96, durOut: 0.12, size: 46, align: 'left', dir: 'up',
      font: `700 46px 'Space Grotesk', sans-serif`, col: '#F5D78E',
    });
    drawKineticWord(ctx, 'WHATEVER', 74, 822, t, {
      at: 92.92, end: 93.96, durOut: 0.12, size: 124, align: 'left', dir: 'up',
      col: '#F3F2F9', echoCol: '#F5D78E', echoHollow: true, echoX: 8, echoY: 6, echoAlpha: 0.65,
      slashCol: 'rgba(223, 61, 126, 0.26)', slashH: 0.30,
    });
    drawRuledZh(ctx, '随  你  心  意  任  意  编  织', 78, 922, t, {
      at: 92.16, end: 93.96, size: 26, col: '#F5D78E', ruleCol: '#DF3D7E',
    });

    // 句 2A (93.953 → 95.35s)：左下 FROM AM —— 转换前(星夜底)为暖昼金玫系，94.64s 翻转后(暖金白昼底)与 PM 交换为深夜星紫靛色系！
    const drawAM = (isDayBg) => {
      const amDim = t >= 94.64 ? lerp(1.0, 0.42, smoothstep(94.64, 94.96, t)) : 1.0;
      // 颜色交换核心：转换前(星夜)用暖金/玫红日昼色；转换后(白昼)交换为深靛/星穹紫夜幕色！
      const ink   = isDayBg ? '#131038' : '#F5D78E';
      const label = isDayBg ? '#5B4CE6' : '#DF3D7E';
      const echo  = isDayBg ? '#5B4CE6' : '#DF3D7E';
      const slash = isDayBg ? 'rgba(91, 76, 230, 0.24)' : 'rgba(223, 61, 126, 0.28)';

      drawKineticWord(ctx, 'FROM', 80, 742, t, {
        at: 93.953, end: end7B, durOut: out7B, size: 38, align: 'left', dir: 'left',
        font: `700 38px 'Space Grotesk', sans-serif`, col: label, alpha: amDim,
      });
      drawKineticWord(ctx, 'AM', 74, 850, t, {
        at: 94.12, end: end7B, durOut: out7B, size: 162, align: 'left', dir: 'up',
        col: ink, echoCol: echo, echoHollow: true, echoX: 9, echoY: 7, echoAlpha: 0.68,
        slashCol: slash, slashH: 0.30, alpha: amDim,
      });
      drawVerticalZh(ctx, '从白昼', 324, 774, t, {
        at: 94.02, end: end7B, durOut: out7B, size: 26, gap: 34, col: ink, lineCol: label, alpha: amDim,
      });
    };

    if (sunCutX > 1) {
      ctx.save();
      ctx.beginPath(); ctx.rect(0, 532, sunCutX, VH - 532); ctx.clip();
      drawAM(true);
      ctx.restore();
    }
    if (sunCutX < VW - 1) {
      ctx.save();
      ctx.beginPath(); ctx.rect(sunCutX, 532, VW - sunCutX, VH - 532); ctx.clip();
      drawAM(false);
      ctx.restore();
    }

    // 句 2B (94.64 → 95.35s)：右上璀璨夜幕 TO PM —— 挪至上半屏夜空 (y=260..465)，接过原 AM 的暖昼金玫高光色系，与左下暗紫 AM 形成完整色系互换！
    const drawPM = (isNightBg) => {
      const ink   = isNightBg ? '#F5D78E' : '#131038';
      const label = isNightBg ? '#DF3D7E' : '#5B4CE6';
      const echo  = isNightBg ? '#DF3D7E' : '#5B4CE6';
      const slash = isNightBg ? 'rgba(223, 61, 126, 0.28)' : 'rgba(91, 76, 230, 0.22)';

      drawKineticWord(ctx, 'TO', 1612, 286, t, {
        at: 94.64, end: end7B, durOut: out7B, size: 38, align: 'right', dir: 'right',
        font: `700 38px 'Space Grotesk', sans-serif`, col: label,
      });
      drawKineticWord(ctx, 'PM', 1842, 392, t, {
        at: 94.76, end: end7B, durOut: out7B, size: 162, align: 'right', dir: 'up',
        col: ink, echoCol: echo, echoHollow: true, echoX: -9, echoY: 7, echoAlpha: 0.72,
        slashCol: slash, slashH: 0.30,
      });
      drawVerticalZh(ctx, '直到永夜', 1554, 304, t, {
        at: 94.68, end: end7B, durOut: out7B, size: 26, gap: 32, col: isNightBg ? '#F3F2F9' : '#131038', lineCol: label,
      });
    };

    if (nightCutX > 1) {
      ctx.save();
      ctx.beginPath(); ctx.rect(0, 0, nightCutX, 532); ctx.clip();
      drawPM(false);
      ctx.restore();
    }
    if (nightCutX < VW - 1) {
      ctx.save();
      ctx.beginPath(); ctx.rect(nightCutX, 0, VW - nightCutX, 532); ctx.clip();
      drawPM(true);
      ctx.restore();
    }
    return true;
  }

  // 07C (95.465 → 99.349s)：S / M 支配反噬 —— 正下方净空横幅 + 左上 TO S × 右下 TO M 对角锁死！
  //   - 99.08 → 99.21s 字幕归零，99.22s 起镜入 7D！
  if (t >= 95.465 && t < 99.349) {
    const end7C = 99.21;
    const out7C = 0.13;

    // 句 1 (95.58 → 97.74s)：正下方干净纯黑带（y=954，稳居 y=858 细标签下方 45px+！）
    drawKineticWord(ctx, 'OH,', 454, 956, t, {
      at: 95.58, end: 97.74, durOut: 0.12, size: 36, align: 'left', dir: 'left',
      font: `700 36px 'Space Grotesk', sans-serif`, col: '#9D92F4',
    });
    drawKineticWord(ctx, 'SWITCH MY', 534, 956, t, {
      at: 95.98, end: 97.74, durOut: 0.12, size: 54, align: 'left', dir: 'left',
      font: `700 54px 'Space Grotesk', sans-serif`, col: '#F3F2F9',
    });
    drawKineticWord(ctx, 'ROLE', 856, 954, t, {
      at: 96.76, end: 97.74, durOut: 0.12, size: 108, align: 'left', dir: 'up',
      col: '#DC264C', echoCol: '#F3F2F9', echoHollow: true, echoX: 7, echoY: 5, echoAlpha: 0.65,
      slashCol: 'rgba(223, 169, 75, 0.30)', slashH: 0.28,
    });
    drawRuledZh(ctx, '颠  倒  我  们  的  角  色', 1120, 958, t, {
      at: 95.64, end: 97.74, size: 26, col: '#F5D78E', ruleCol: '#DC264C',
    });

    // 句 2 (97.739 → 99.21s)：左上纯黑角 TO S (由支配) × 右下净空区 TO M (转入臣服)，斜对角张力并完全让出右上操控架！
    const sDim = t >= 98.54 ? lerp(1.0, 0.26, smoothstep(98.54, 98.80, t)) : 1.0;
    drawKineticWord(ctx, 'TO', 80, 152, t, {
      at: 97.739, end: end7C, durOut: out7C, size: 40, align: 'left', dir: 'left',
      font: `700 40px 'Space Grotesk', sans-serif`, col: '#F5D78E', alpha: sDim,
    });
    drawKineticWord(ctx, 'S', 148, 174, t, {
      at: 97.88, end: end7C, durOut: out7C, size: 146, align: 'left', dir: 'up',
      col: '#DC264C', echoCol: '#F3F2F9', echoHollow: true, echoX: 8, echoY: 6, echoAlpha: 0.68,
      slashCol: 'rgba(223, 169, 75, 0.30)', slashH: 0.30, alpha: sDim,
    });
    drawRuledZh(ctx, '由  支  配', 246, 178, t, {
      at: 97.80, end: end7C, size: 26, col: '#F3F2F9', ruleCol: '#DC264C', alpha: sDim,
    });

    // 右下净空区 (y=956，稳居 y=858 REVERSED DOM 标签下方 35px+，与上方提线架与 Context 胶囊彻底拉开呼吸！)
    drawKineticWord(ctx, 'TO', 1732, 938, t, {
      at: 98.54, end: end7C, durOut: out7C, size: 40, align: 'right', dir: 'right',
      font: `700 40px 'Space Grotesk', sans-serif`, col: '#F5D78E',
    });
    drawKineticWord(ctx, 'M', 1840, 956, t, {
      at: 98.68, end: end7C, durOut: out7C, size: 136, align: 'right', dir: 'up',
      col: '#7B6EF2', echoCol: '#F3F2F9', echoHollow: true, echoX: -8, echoY: 6, echoAlpha: 0.68,
      slashCol: 'rgba(223, 61, 126, 0.30)', slashH: 0.30,
    });
    drawRuledZh(ctx, '转  入  臣  服', 1618, 960, t, {
      at: 98.58, end: end7C, size: 26, align: 'right', col: '#F3F2F9', ruleCol: '#7B6EF2',
    });
    return true;
  }

  // 07D (99.349 → 103.489s)：莫尔双圆干涉莲花 —— 去繁就简只留中央 THE TRANCE + 灵性水波溶解中文翻译蜕变！
  //   - 103.24 → 103.37s 字幕归零，103.38s 起镜入 8A！
  if (t >= 99.349 && t < 103.489) {
    const end7D = 103.37;
    const out7D = 0.13;

    // 句 1 (99.48 → 101.48s)：左上莫尔空域 SO WE CAN ENTER / 好让我们共同坠入（绝不剧透“梦境”！）
    drawKineticWord(ctx, 'SO WE CAN', 88, 154, t, {
      at: 99.48, end: 101.48, durOut: 0.14, size: 36, align: 'left', dir: 'left',
      font: `700 36px 'Space Grotesk', sans-serif`, col: '#9D92F4',
    });
    drawKineticWord(ctx, 'ENTER', 84, 256, t, {
      at: 100.30, end: 101.48, durOut: 0.14, size: 142, align: 'left', dir: 'up',
      col: '#F5D78E', echoCol: '#7B6EF2', echoHollow: true, echoX: 9, echoY: 7, echoAlpha: 0.72,
      slashCol: 'rgba(223, 61, 126, 0.28)', slashH: 0.30,
    });
    drawRuledZh(ctx, '好  让  我  们  共  同  坠  入', 88, 358, t, {
      at: 99.54, end: 101.48, size: 26, col: '#F3F2F9', ruleCol: '#F5D78E',
    });

    // 句 2 (101.474 → 103.37s)：去掉左上轮廓与右下重复字幕，仅聚焦中央唯一大字幕 THE TRANCE！
    //   下方中文以灵性水波丝滑蜕变：「失 神 梦 境」 → 原地保留「梦 境」，仅前两字逐字轻烟上飘溶解、墨韵浮沉化作「沉 溺 梦 境」！
    if (t >= 101.474 && t <= end7D) {
      const t1 = t - 101.474;
      const enterU = easeOutQuart(clamp01(t1 / 0.26));
      const fadeOut = 1 - smoothstep(end7D - out7D, end7D, t);
      const baseAlpha = clamp01(enterU * fadeOut);

      if (baseAlpha > 0.005) {
        const cx = VW * 0.5;
        const baseY = 678 + Math.sin(t1 * 2.6) * 5; // 与中央 THE TRANCE 同频失重呼吸！
        const morphGlobal = easeInOutCubic(smoothstep(102.38, 102.82, t));
        const charStep = 76; // 4 个字严格对称居中分布：-1.5, -0.5, +0.5, +1.5
        const xs = [cx - 1.5 * charStep, cx - 0.5 * charStep, cx + 0.5 * charStep, cx + 1.5 * charStep];

        ctx.save();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        // 顶部灵性呼吸微光星线（由暖金丝滑流转为星紫玫粉，两端随两声呼吸轻轻舒张）
        const lineW = (176 + 22 * Math.sin(t1 * 3.2) + morphGlobal * 24) * enterU;
        const lineGrad = ctx.createLinearGradient(cx - lineW, baseY - 40, cx + lineW, baseY - 40);
        lineGrad.addColorStop(0, 'rgba(245, 215, 142, 0)');
        lineGrad.addColorStop(0.5, morphGlobal > 0.5 ? '#DF3D7E' : '#F5D78E');
        lineGrad.addColorStop(1, 'rgba(223, 61, 126, 0)');
        ctx.globalAlpha = baseAlpha * 0.82;
        ctx.fillStyle = lineGrad;
        ctx.fillRect(cx - lineW, baseY - 42, lineW * 2, 2.2);
        // 中心呼吸四芒小星锚点
        ctx.fillStyle = morphGlobal > 0.5 ? '#DF3D7E' : '#F5D78E';
        drawStar4(ctx, cx, baseY - 41, 7 + Math.sin(t1 * 5) * 1.5, 1.8, t1 * 1.4);
        ctx.fill();

        ctx.font = `900 54px 'Noto Sans SC', sans-serif`;

        // 逐字辅助绘制（带柔和莫尔双色残影）
        const drawDreamChar = (ch, x, y, a, isPhase2, ghostAmt = 1) => {
          if (a <= 0.005) return;
          ctx.save();
          const gx = Math.sin(t1 * 4.2 + x * 0.01) * (3.5 * ghostAmt);
          ctx.globalAlpha = a * 0.42;
          ctx.fillStyle = isPhase2 ? '#7B6EF2' : '#9D92F4';
          ctx.fillText(ch, x - gx, y + 3);
          ctx.fillStyle = isPhase2 ? '#DF3D7E' : '#F5D78E';
          ctx.fillText(ch, x + gx, y - 2);
          ctx.globalAlpha = a;
          ctx.fillStyle = isPhase2 ? '#F3F2F9' : '#F5D78E';
          ctx.fillText(ch, x, y);
          ctx.restore();
        };

        // 1) 共享后两字「梦」「境」：全程原地灵性悬浮，第 2 声起唱时从左到右漾过柔和变色光晕与微轻涟漪！
        const sharedChars = ['梦', '境'];
        for (let k = 0; k < 2; k++) {
          const idx = k + 2;
          const cEnter = easeOutQuart(clamp01((t1 - idx * 0.045) / 0.22));
          const cFloat = Math.sin(t1 * 3.1 + idx * 0.85) * 3.2;
          const mLocal = easeInOutCubic(smoothstep(102.50 + k * 0.10, 102.86 + k * 0.10, t));
          const cyPos = baseY + lerp(16, 0, cEnter) + cFloat;
          // 柔和色温过渡：先淡出暖金本体，同时淡入圣白玫粉重影本体，零跳变！
          drawDreamChar(sharedChars[k], xs[idx], cyPos, baseAlpha * cEnter * (1 - mLocal), false, 1.0);
          drawDreamChar(sharedChars[k], xs[idx], cyPos, baseAlpha * cEnter * mLocal, true, 1.35);
        }

        // 2) 前两字「失」「神」→ 灵性逐字轻烟上飘溶解 → 墨韵浮沉化作「沉」「溺」！
        const oldChars = ['失', '神'];
        const newChars = ['沉', '溺'];
        for (let k = 0; k < 2; k++) {
          const cEnter = easeOutQuart(clamp01((t1 - k * 0.045) / 0.22));
          const cFloat = Math.sin(t1 * 3.1 + k * 0.85) * 3.2;
          const tStart = 102.34 + k * 0.11;
          const mU = clamp01((t - tStart) / 0.36);
          const mEase = easeInOutCubic(mU);

          // 旧字「失」「神」：优雅上飘 22px + 柔散消融
          const oldA = baseAlpha * cEnter * (1 - mEase);
          if (oldA > 0.005) {
            const oldY = baseY + lerp(16, 0, cEnter) + cFloat - mEase * 22;
            const oldX = xs[k] - mEase * 6;
            drawDreamChar(oldChars[k], oldX, oldY, oldA, false, 1 + mEase * 2.2);
          }

          // 新字「沉」「溺」：从下方 22px 如梦沉水般丝滑浮现落位 + 轻盈光晕扩张
          if (mU > 0.005) {
            const newA = baseAlpha * mEase;
            const newY = baseY + cFloat + (1 - mEase) * 22;
            const newX = xs[k] + (1 - mEase) * 6;
            drawDreamChar(newChars[k], newX, newY, newA, true, 2.4 - mEase * 1.1);

            // 转换中段绽放一颗极克制微光星尘涟漪，点亮灵性瞬间！
            const spark = Math.sin(mU * Math.PI);
            if (spark > 0.02) {
              ctx.save();
              ctx.globalAlpha = baseAlpha * spark * 0.55;
              ctx.strokeStyle = '#DF3D7E'; ctx.lineWidth = 1.4;
              ctx.beginPath(); ctx.arc(xs[k], baseY, 14 + mEase * 28, 0, Math.PI * 2); ctx.stroke();
              ctx.restore();
            }
          }
        }
        ctx.restore();
      }
    }
    return true;
  }

  // 08A (103.489 → 110.900s)：全屏无界星潮共振与圆满 —— 与内置 VIBRATIONS / COMPLETION 零重复互补！
  if (t >= 103.489 && t < 110.900) {
    // 103.58 → 104.22s: IF I CAN / 如果我能够
    drawKineticWord(ctx, 'IF I CAN', VW * 0.5, 916, t, {
      at: 103.58, end: 104.22, durOut: 0.10, size: 96, align: 'center', dir: 'up',
      col: '#F5D78E', echoCol: '#7B6EF2', echoHollow: true, echoX: 7, echoY: 5, echoAlpha: 0.68,
    });
    drawRuledZh(ctx, '如  果  我  能  够', VW * 0.5, 998, t, {
      at: 103.62, end: 104.22, size: 26, align: 'center', col: '#F3F2F9', ruleCol: '#7B6EF2',
    });

    // 104.22 → 106.29s: IF I CAN FEEL YOUR — / 若能触碰到你灵魂的（绝不剧透“共振”！）
    drawKineticWord(ctx, 'IF I CAN', 260, 850, t, {
      at: 104.22, end: 106.29, durOut: 0.12, size: 34, align: 'left', dir: 'left',
      font: `700 34px 'Space Grotesk', sans-serif`, col: '#9D92F4',
    });
    drawKineticWord(ctx, 'FEEL YOUR —', 256, 958, t, {
      at: 105.00, end: 106.29, durOut: 0.12, size: 122, align: 'left', dir: 'up',
      col: '#F3F2F9', echoCol: '#DF3D7E', echoHollow: true, echoX: 8, echoY: 6, echoAlpha: 0.72,
      slashCol: 'rgba(123, 110, 242, 0.30)', slashH: 0.30,
    });
    drawRuledZh(ctx, '若 能 触 碰 到 你 灵 魂 的', 1660, 960, t, {
      at: 104.28, end: 106.29, size: 28, align: 'right', col: '#F5D78E', ruleCol: '#DF3D7E',
    });

    // 106.29 → 107.22s: 上方内置 VIBRATIONS 砸出 -> 下方星海亮起 26Hz 微振粗黑中文「同频共振」！
    const vibX = Math.sin(t * 52) * 2.5;
    drawKineticWord(ctx, '同  频  共  振', VW * 0.5 + vibX, 944, t, {
      at: 106.29, end: 107.22, durOut: 0.12, size: 74, align: 'center', dir: 'up',
      font: `900 74px 'Noto Sans SC', sans-serif`, col: '#F5D78E',
      echoCol: '#DF3D7E', echoHollow: false, echoX: 6, echoY: 5, echoAlpha: 0.60,
      slashCol: 'rgba(123, 110, 242, 0.32)', slashH: 0.30,
    });

    // 107.22 → 107.92s: THEN I CAN / 那么我便能
    drawKineticWord(ctx, 'THEN I CAN', VW * 0.5, 916, t, {
      at: 107.22, end: 107.92, durOut: 0.10, size: 96, align: 'center', dir: 'up',
      col: '#9D92F4', echoCol: '#F5D78E', echoHollow: true, echoX: 7, echoY: 5, echoAlpha: 0.65,
    });
    drawRuledZh(ctx, '那  么  我  便  能', VW * 0.5, 998, t, {
      at: 107.26, end: 107.92, size: 26, align: 'center', col: '#F3F2F9', ruleCol: '#F5D78E',
    });

    // 107.92 → 110.22s: THEN I CAN FINALLY BE — / 那么我终于得以迎来（绝不剧透“完整/圆融”！）
    drawKineticWord(ctx, 'THEN I CAN', 240, 850, t, {
      at: 107.92, end: 110.22, durOut: 0.12, size: 34, align: 'left', dir: 'left',
      font: `700 34px 'Space Grotesk', sans-serif`, col: '#9D92F4',
    });
    drawKineticWord(ctx, 'FINALLY BE —', 236, 958, t, {
      at: 108.76, end: 110.22, durOut: 0.12, size: 120, align: 'left', dir: 'up',
      col: '#F5D78E', echoCol: '#DF3D7E', echoHollow: true, echoX: 8, echoY: 6, echoAlpha: 0.72,
      slashCol: 'rgba(223, 169, 75, 0.28)', slashH: 0.30,
    });
    drawRuledZh(ctx, '那 么 我 终 于 得 以 迎 来', 1680, 960, t, {
      at: 107.98, end: 110.22, size: 28, align: 'right', col: '#F3F2F9', ruleCol: '#F5D78E',
    });

    // 110.22 → 110.89s: 正中内置 COMPLETION 咬合 -> 下方亮起鎏金巨字「完整圆融」！
    drawKineticWord(ctx, '完  整  圆  融', VW * 0.5, 944, t, {
      at: 110.22, end: 110.89, durOut: 0.10, size: 78, align: 'center', dir: 'up',
      font: `900 78px 'Noto Sans SC', sans-serif`, col: '#F5D78E',
      echoCol: '#F3F2F9', echoHollow: false, echoX: 6, echoY: 5, echoAlpha: 0.38,
      slashCol: 'rgba(223, 169, 75, 0.32)', slashH: 0.30,
    });
    return true;
  }

  // 08B (110.900 → 117.274s)：6 连击心碎失联！四散错落随机宇宙回声（打破工整网格，随失联情绪从四面八方涌来！）
  //   - 117.02 → 117.15s 字幕归零，117.16s 起镜入 9A！
  if (t >= 110.900 && t < 117.274) {
    const end8B = 117.15;
    const out8B = 0.13;

    // 击 1 (110.90s)：右上高空 THOUGH YOU HAVE LEFT / 可你已经转身离去
    const h1Dim = t >= 112.22 ? lerp(1.0, 0.24, smoothstep(112.22, 112.50, t)) : 1.0;
    drawKineticWord(ctx, 'THOUGH', 1836, 112, t, {
      at: 110.900, end: end8B, durOut: out8B, size: 32, align: 'right', dir: 'right',
      font: `700 32px 'Space Grotesk', sans-serif`, col: '#9D92F4', alpha: h1Dim,
    });
    drawKineticWord(ctx, 'YOU HAVE LEFT', 1840, 180, t, {
      at: 111.24, end: end8B, durOut: out8B, size: 82, align: 'right', dir: 'up',
      col: '#F5D78E', echoCol: '#DC264C', echoHollow: true, echoX: -7, echoY: 5, echoAlpha: 0.72,
      slashCol: 'rgba(220, 38, 76, 0.24)', slashH: 0.28, alpha: h1Dim,
    });
    drawRuledZh(ctx, '可  你  已  经  转  身  离  去', 1836, 242, t, {
      at: 110.96, end: end8B, size: 24, align: 'right', col: '#F3F2F9', ruleCol: '#F5D78E', alpha: h1Dim,
    });

    // 击 2–5 (112.22 / 113.10 / 114.18 / 114.92s)：打破 2×2 整齐表格！
    //   在左下侧、中上天穹、右下高缘、中下偏低四处安全留白里错落随机散射出现（角度/字号/方向/颜色各异），零遮挡人物、光带与时间轴！
    //   当击 6 (115.78s) 响起，前四重散射回音干脆清场归零，只留右上角首击残影！
    const h6Fade = t >= 115.76 ? (1 - smoothstep(115.76, 115.92, t)) : 1.0;

    // 击 2 (112.22s)：中下偏左靠近伸手少女裙侧空域，微仰 -3.2°
    const h2Dim = (t >= 113.10 ? lerp(1.0, 0.24, smoothstep(113.10, 113.34, t)) : 1.0) * h6Fade;
    drawKineticWord(ctx, 'YOU HAVE LEFT', 710, 628, t, {
      at: 112.22, end: end8B, durOut: out8B, size: 62, align: 'left', dir: 'left', rot: -0.055,
      col: '#F3F2F9', echoCol: '#DC264C', echoHollow: true, echoX: 6, echoY: 5, echoAlpha: 0.65, alpha: h2Dim,
    });
    drawRuledZh(ctx, '你  已  经  离  去', 716, 680, t, {
      at: 112.26, end: 113.14, size: 22, align: 'left', col: '#F5D78E', ruleCol: '#DC264C', rot: -0.055, alpha: h2Dim,
    });

    // 击 3 (113.10s)：突然甩至中上天穹纯黑留白（高悬避开左上 >ping 与下方上排星徽），微俯 +2.2° + 竖排中文！
    const h3Dim = (t >= 114.18 ? lerp(1.0, 0.24, smoothstep(114.18, 114.42, t)) : 1.0) * h6Fade;
    drawKineticWord(ctx, 'YOU HAVE LEFT', 1056, 128, t, {
      at: 113.10, end: end8B, durOut: out8B, size: 68, align: 'center', dir: 'down', rot: 0.038,
      col: '#F5D78E', echoCol: '#FF3B63', echoHollow: true, echoX: 6, echoY: 5, echoAlpha: 0.72, alpha: h3Dim,
    });
    drawVerticalZh(ctx, '已经离去', 804, 92, t, {
      at: 113.14, end: 114.22, size: 20, gap: 23, col: '#F3F2F9', lineCol: '#FF3B63', alpha: h3Dim,
    });

    // 击 4 (114.18s)：再骤坠至最右下偏上靠边（稳居光标下方、空域开阔），明显失衡倾角 +4.0°！
    const h4Dim = (t >= 114.92 ? lerp(1.0, 0.24, smoothstep(114.92, 115.16, t)) : 1.0) * h6Fade;
    drawKineticWord(ctx, 'YOU HAVE LEFT', 1848, 562, t, {
      at: 114.18, end: end8B, durOut: out8B, size: 84, align: 'right', dir: 'right', rot: 0.070,
      col: '#FF3B63', echoCol: '#F3F2F9', echoHollow: true, echoX: -7, echoY: 5, echoAlpha: 0.68,
      slashCol: 'rgba(220, 38, 76, 0.26)', slashH: 0.28, alpha: h4Dim,
    });
    drawRuledZh(ctx, '你  已  经  离  去', 1838, 628, t, {
      at: 114.22, end: 114.96, size: 22, align: 'right', col: '#FF3B63', ruleCol: '#F3F2F9', rot: 0.070, alpha: h4Dim,
    });

    // 击 5 (114.92s)：重击横斩在中下偏中低处（稳居时间标尺上方，与击 2/4 彻底错位），反倾 -3.4° + 猩红贯通删线！
    const h5Dim = h6Fade;
    drawKineticWord(ctx, 'YOU HAVE LEFT', 1296, 748, t, {
      at: 114.92, end: end8B, durOut: out8B, size: 92, align: 'center', dir: 'up', rot: -0.060,
      col: '#F3F2F9', echoCol: '#FF3B63', echoHollow: true, echoX: -8, echoY: 6, echoAlpha: 0.78,
      strikeCol: '#DC264C', strikeH: 7, alpha: h5Dim,
    });
    drawRuledZh(ctx, '再  无  回  响', 1516, 804, t, {
      at: 114.96, end: 115.80, size: 22, align: 'right', col: '#FF3B63', ruleCol: '#DC264C', rot: -0.060, alpha: h5Dim,
    });

    // 击 6 (115.78 → 117.15s)：右下空域正中 YOU HAVE LEFT / ME IN — / 独留我一人沉沦于（绝不剧透“孤寂”！）
    drawKineticWord(ctx, 'YOU HAVE LEFT', 1838, 650, t, {
      at: 115.78, end: end8B, durOut: out8B, size: 114, align: 'right', dir: 'up',
      col: '#F3F2F9', echoCol: '#DC264C', echoHollow: true, echoX: -9, echoY: 7, echoAlpha: 0.80,
      slashCol: 'rgba(220, 38, 76, 0.30)', slashH: 0.30,
    });
    drawKineticWord(ctx, 'ME IN —', 1838, 762, t, {
      at: 116.46, end: end8B, durOut: out8B, size: 96, align: 'right', dir: 'right',
      col: '#FF3B63', echoCol: '#F3F2F9', echoHollow: true, echoX: -7, echoY: 5, echoAlpha: 0.62,
    });
    drawRuledZh(ctx, '独  留  我  一  人  沉  沦  于', 1436, 768, t, {
      at: 115.84, end: end8B, size: 28, align: 'right', col: '#F5D78E', ruleCol: '#FF3B63',
    });
    return true;
  }

  // 09A (117.274 → 118.979s)：孤寂抱膝囚笼 —— 互补内置 ISOLATION + 精准起唱 IF I CAN！
  //   - 118.82 → 118.95s 字幕归零，118.96s 起镜入 9B！
  if (t >= 117.274 && t < 118.979) {
    // 117.34 → 118.33s：稳落内置 ISOLATION + 告警文字正下方 (x=1050, y=678)，零英文重复！
    drawKineticWord(ctx, '无  尽  孤  寂', 1050, 678, t, {
      at: 117.34, end: 118.33, durOut: 0.12, size: 58, align: 'left', dir: 'up',
      font: `900 58px 'Noto Sans SC', sans-serif`, col: '#DFE4F2',
      echoCol: '#DC264C', echoHollow: false, echoX: 6, echoY: 5, echoAlpha: 0.65,
      slashCol: 'rgba(220, 38, 76, 0.34)', slashH: 0.30,
    });

    // 118.333 → 118.95s：紧接起唱 IF I CAN / 如果我能够
    drawKineticWord(ctx, 'IF I CAN', 1050, 682, t, {
      at: 118.333, end: 118.95, durOut: 0.11, size: 88, align: 'left', dir: 'up',
      col: '#FF3B63', echoCol: '#DFE4F2', echoHollow: true, echoX: 7, echoY: 5, echoAlpha: 0.65,
    });
    drawRuledZh(ctx, '如  果  我  能  够', 1050, 756, t, {
      at: 118.38, end: 118.95, size: 26, align: 'left', col: '#DFE4F2', ruleCol: '#FF3B63',
    });
    return true;
  }

  // 09B (118.979 → 125.708s)：内存扇区擦除 → Git Diff 源码删改 → 0.82s DISHEARTENED 断言崩裂！
  //   - 全段严守底部纯净黑走廊 (y=922..1055)，与 48 块扇区、Git Diff、CPU 寄存器零碰触！
  if (t >= 118.979 && t < 125.708) {
    // Stage 1A (119.16 → 120.86s)：IF I CAN ERASE ALL THE POINTLESS — / 若能抹去所有多余的（绝不剧透“碎片”！）
    drawKineticWord(ctx, 'IF I CAN', 176, 976, t, {
      at: 119.16, end: 120.86, durOut: 0.12, size: 30, align: 'left', dir: 'left',
      font: `700 30px 'Space Grotesk', sans-serif`, col: '#9D92F4',
    });
    drawKineticWord(ctx, 'ERASE', 330, 976, t, {
      at: 119.50, end: 120.86, durOut: 0.12, size: 80, align: 'left', dir: 'up',
      col: '#FF3B63', echoCol: '#F4EEF2', echoHollow: true, echoX: 6, echoY: 4, echoAlpha: 0.62,
      strikeCol: '#F4EEF2', strikeH: 5,
    });
    drawKineticWord(ctx, 'ALL THE POINTLESS —', 576, 976, t, {
      at: 120.02, end: 120.86, durOut: 0.12, size: 62, align: 'left', dir: 'right',
      col: '#F4EEF2', echoCol: '#DC264C', echoHollow: true, echoX: 5, echoY: 4, echoAlpha: 0.65,
      slashCol: 'rgba(220, 38, 76, 0.30)', slashH: 0.28,
    });
    drawRuledZh(ctx, '若 能 抹 去 所 有 多 余 的', 1816, 978, t, {
      at: 119.22, end: 120.86, size: 26, align: 'right', col: '#F5D78E', ruleCol: '#FF3B63',
    });

    // Stage 1B (120.86 → 121.73s)：中央内置 FRAGMENTS 爆裂 -> 下方走廊砸出「记忆碎片」！
    drawKineticWord(ctx, '记  忆  碎  片', VW * 0.5, 978, t, {
      at: 120.86, end: 121.73, durOut: 0.12, size: 64, align: 'center', dir: 'up',
      font: `900 64px 'Noto Sans SC', sans-serif`, col: '#F4EEF2',
      echoCol: '#DC264C', echoHollow: false, echoX: 6, echoY: 5, echoAlpha: 0.72,
      slashCol: 'rgba(220, 38, 76, 0.36)', slashH: 0.30,
    });

    // Stage 2A (121.73 → 122.72s)：THEN MAYBE / 那么也许
    drawKineticWord(ctx, 'THEN MAYBE', VW * 0.5, 962, t, {
      at: 121.73, end: 122.72, durOut: 0.10, size: 78, align: 'center', dir: 'up',
      col: '#F5D78E', echoCol: '#DC264C', echoHollow: true, echoX: 6, echoY: 4, echoAlpha: 0.65,
    });
    drawRuledZh(ctx, '那  么  也  许', VW * 0.5, 1024, t, {
      at: 121.78, end: 122.72, size: 22, align: 'center', col: '#F4EEF2', ruleCol: '#F5D78E',
    });

    // Stage 2B (122.72 → 124.89s)：THEN MAYBE YOU WON'T LEAVE ME SO — / 也许你就不会让我如此（绝不剧透“心碎”！）
    drawKineticWord(ctx, 'THEN MAYBE', 78, 976, t, {
      at: 122.72, end: 124.89, durOut: 0.12, size: 30, align: 'left', dir: 'left',
      font: `700 30px 'Space Grotesk', sans-serif`, col: '#9D92F4',
    });
    drawKineticWord(ctx, "YOU WON'T", 310, 976, t, {
      at: 123.34, end: 124.89, durOut: 0.12, size: 72, align: 'left', dir: 'up',
      col: '#F4EEF2', echoCol: '#DC264C', echoHollow: true, echoX: 6, echoY: 4, echoAlpha: 0.65,
    });
    drawKineticWord(ctx, 'LEAVE ME SO —', 648, 976, t, {
      at: 123.94, end: 124.89, durOut: 0.12, size: 72, align: 'left', dir: 'right',
      col: '#FF3B63', echoCol: '#F4EEF2', echoHollow: true, echoX: 6, echoY: 4, echoAlpha: 0.62,
      slashCol: 'rgba(220, 38, 76, 0.30)', slashH: 0.28,
    });
    drawRuledZh(ctx, '也 许 你 就 不 会 让 我 如 此', 1842, 978, t, {
      at: 122.78, end: 124.89, size: 26, align: 'right', col: '#F5D78E', ruleCol: '#FF3B63',
    });

    // Stage 3 (124.890 → 125.70s)：中央内置错切撕裂 DISHEARTENED -> 下方纯黑区砸出「心碎绝望」！
    drawKineticWord(ctx, '心  碎  绝  望', VW * 0.5, 948, t, {
      at: 124.890, end: 125.70, durOut: 0.10, size: 72, align: 'center', dir: 'up',
      font: `900 72px 'Noto Sans SC', sans-serif`, col: '#FF3B63',
      echoCol: '#F4EEF2', echoHollow: false, echoX: 6, echoY: 5, echoAlpha: 0.42,
      strikeCol: '#F4EEF2', strikeH: 4,
    });
    return true;
  }

  // 09C (125.708 → 135.224s)：堕神血红大圣殿镜像回调 (125.71 → 128.66s) → 非法参数审判 (128.66 → 135.22s)！
  if (t >= 125.708 && t < 135.224) {
    // 阶段 1 (125.708 → 128.661s)：严格对称呼应 6D 圣殿左右上翼 + 祭坛阶下，净避玫瑰窗芒针与左右碑铭！
    drawKineticWord(ctx, 'CHALLENGING', 84, 178, t, {
      at: 125.708, end: 128.64, durOut: 0.14, size: 88, align: 'left', dir: 'up',
      col: '#F4EEF2', echoCol: '#DC264C', echoHollow: true, echoX: 8, echoY: 6, echoAlpha: 0.78,
      slashCol: 'rgba(220, 38, 76, 0.34)', slashH: 0.30,
    });
    drawRuledZh(ctx, '胆  敢  发  起  质  询', 84, 258, t, {
      at: 125.78, end: 128.64, size: 26, align: 'left', col: '#F5D78E', ruleCol: '#DC264C',
    });

    drawKineticWord(ctx, 'YOUR', 1834, 124, t, {
      at: 126.72, end: 128.64, durOut: 0.14, size: 38, align: 'right', dir: 'right',
      font: `700 38px 'Space Grotesk', sans-serif`, col: '#F5D78E',
    });
    drawKineticWord(ctx, 'GOD', 1838, 236, t, {
      at: 127.06, end: 128.64, durOut: 0.14, size: 138, align: 'right', dir: 'up',
      col: '#FF3B63', echoCol: '#F4EEF2', echoHollow: true, echoX: -9, echoY: 7, echoAlpha: 0.68,
      strikeCol: '#F4EEF2', strikeH: 8,
    });
    drawRuledZh(ctx, '你  的  唯  一  神  明', 1834, 332, t, {
      at: 126.78, end: 128.64, size: 26, align: 'right', col: '#F4EEF2', ruleCol: '#FF3B63',
    });

    drawKineticWord(ctx, '向  神  明  发  起  质  询', VW * 0.5, 976, t, {
      at: 127.35, end: 128.64, durOut: 0.14, size: 46, align: 'center', dir: 'up',
      font: `900 46px 'Noto Sans SC', sans-serif`, col: '#F5D78E',
      echoCol: '#DC264C', echoHollow: false, echoX: 5, echoY: 4, echoAlpha: 0.68,
      slashCol: 'rgba(220, 38, 76, 0.34)', slashH: 0.30,
    });

    // 阶段 2A (128.661 → 131.224s)：下方纯黑走廊 YOU HAVE MADE SOME — / 你已传入了不可饶恕的（绝不剧透“非法参数”！）
    drawKineticWord(ctx, 'YOU HAVE', 356, 974, t, {
      at: 128.661, end: 131.22, durOut: 0.12, size: 78, align: 'left', dir: 'up',
      col: '#F4EEF2', echoCol: '#DC264C', echoHollow: true, echoX: 6, echoY: 5, echoAlpha: 0.72,
    });
    drawKineticWord(ctx, 'MADE SOME —', 666, 974, t, {
      at: 129.62, end: 131.22, durOut: 0.12, size: 80, align: 'left', dir: 'right',
      col: '#FF3B63', echoCol: '#F4EEF2', echoHollow: true, echoX: 6, echoY: 5, echoAlpha: 0.65,
      slashCol: 'rgba(220, 38, 76, 0.32)', slashH: 0.28,
    });
    drawRuledZh(ctx, '你 已 传 入 了 不 可 饶 恕 的', 1580, 976, t, {
      at: 128.72, end: 131.22, size: 28, align: 'right', col: '#F5D78E', ruleCol: '#FF3B63',
    });

    // 阶段 2B (131.224 → 135.20s)：上方全宽阶梯巨字 ILLEGAL / ARGUMENTS 砸出 -> 下方纯黑区重锤「非法参数」！
    drawKineticWord(ctx, '非  法  参  数', VW * 0.5, 924, t, {
      at: 131.224, end: 135.20, durOut: 0.16, size: 84, align: 'center', dir: 'up',
      font: `900 84px 'Noto Sans SC', sans-serif`, col: '#F4EEF2',
      echoCol: '#DC264C', echoHollow: false, echoX: 8, echoY: 6, echoAlpha: 0.85,
      slashCol: 'rgba(223, 169, 75, 0.34)', slashH: 0.30,
    });
    drawRuledZh(ctx, '参  数  违  约   ·   强  制  接  管  启  动', VW * 0.5, 1006, t, {
      at: 131.65, end: 135.20, size: 22, align: 'center', col: '#FF3B63', ruleCol: '#F5D78E',
    });
    return true;
  }

  // -------------------------------------------------------------------------
  // ★ 第四乐章 (Ch 10–13，135.224 → 211.960s)：全片终章！
  //   10A 蓄力无字 → 10B 12拍运行×处决双关 → 11A 六语倒数互补 → 11B 8镜高密报错底部通栏
  //   → 12A 代数之爱三阶与 3×LO-O-OVE 互补 → 12B 捧心星笼双翼诗排 → 13 终幕星光轻语 EXECUTION！
  //   严守：全片零黑框 · 唱完消失再切镜 · 同拍起唱 · 零提前剧透 · 零英文重复！
  // -------------------------------------------------------------------------

  // 10A (135.224 → 147.660s)：器乐蓄力间奏，无歌词，返回 true 保持满屏纯净视觉！
  if (t >= 135.224 && t < 147.660) {
    return true;
  }

  // 10B (147.660 → 158.900s)：12 声 EXECUTION 核爆连击！
  //   稳居底部 RUN XX/12 条下方纯黑走廊 (y=1016)，12 拍语义由「运行宇宙」逐拍递增为「处决献祭」；
  //   Shot 06 / 08 画面中央已满屏横斩 EXECUTION 时只亮中文大字互补，杜绝英文重复！
  //   第 12 拍于 158.78s 归零，158.80s 再起镜切入 11A！
  if (t >= 147.660 && t < 158.900) {
    const beats10B = [
      147.660, 148.600, 149.520, 150.540,
      151.520, 152.280, 153.160, 153.980,
      155.200, 156.080, 157.040, 158.000,
    ];
    const zh10B = [
      '调 度 执 行', '几 何 执 行', '时 空 执 行', '神 经 执 行',
      '生 命 执 行', '极 性 执 行', '共 振 执 行', '清 场 处 决',
      '覆 写 夺 权', '混 沌 执 行', '锁 定 自 我', '终 极 执 行',
    ];
    let idx = 0;
    for (let i = 0; i < beats10B.length; i++) if (t >= beats10B[i]) idx = i;
    const bStart = beats10B[idx];
    const bEnd = idx < 11 ? (beats10B[idx + 1] - 0.04) : 158.78;
    const isBuiltInHero = idx === 5 || idx === 7; // Shot 06 / 08 画面中已有满屏斜幅 EXECUTION
    const isPurgeHalf = idx >= 7;
    const mainCol = isPurgeHalf ? '#FF3B63' : (idx % 2 === 0 ? '#F4EEF2' : '#F5D78E');
    const dirAlt = idx % 2 === 0 ? 'left' : 'right';

    if (isBuiltInHero) {
      drawKineticWord(ctx, zh10B[idx], VW * 0.5, 1018, t, {
        at: bStart, end: bEnd, durIn: 0.10, durOut: 0.08, size: 46, align: 'center', dir: 'up',
        font: `900 46px 'Noto Sans SC', sans-serif`, col: '#F5D78E',
        echoCol: '#DC264C', echoHollow: false, echoX: 5, echoY: 4, echoAlpha: 0.72,
        slashCol: 'rgba(220, 38, 76, 0.34)', slashH: 0.32,
      });
    } else {
      drawKineticWord(ctx, 'EXECUTION', 926, 1018, t, {
        at: bStart, end: bEnd, durIn: 0.10, durOut: 0.08, size: 58, align: 'right', dir: dirAlt,
        col: mainCol, echoCol: '#DC264C', echoHollow: true, echoX: 5, echoY: 4, echoAlpha: 0.75,
        slashCol: isPurgeHalf ? 'rgba(220, 38, 76, 0.34)' : 'rgba(245, 215, 142, 0.24)', slashH: 0.30,
      });
      drawRuledZh(ctx, zh10B[idx], 962, 1020, t, {
        at: bStart + 0.02, end: bEnd, size: 28, align: 'left',
        col: isPurgeHalf ? '#F4EEF2' : '#F5D78E', ruleCol: '#FF3B63',
      });
    }
    return true;
  }

  // 11A (158.900 → 162.632s)：六国母语闪电倒数（画面右侧已带完整母语巨字与语种标，保持舞台纯净零多余中文！）+ 161.584s 终极执行！
  if (t >= 158.900 && t < 162.632) {
    if (t >= 161.584) {
      // 161.584 → 162.49s：中央红白巨幅 EXECUTION 下方纯黑空域轰出「终极执行」！
      drawKineticWord(ctx, '终  极  执  行', VW * 0.5, 898, t, {
        at: 161.584, end: 162.49, durIn: 0.14, durOut: 0.11, size: 84, align: 'center', dir: 'up',
        font: `900 84px 'Noto Sans SC', sans-serif`, col: '#F4EEF2',
        echoCol: '#DC264C', echoHollow: false, echoX: 8, echoY: 6, echoAlpha: 0.82,
        slashCol: 'rgba(245, 215, 142, 0.30)', slashH: 0.30,
      });
    }
    return true;
  }

  // 11B (162.632 → 177.246s)：第三段终极高潮副歌（8 镜硬核数学/CS + 实时报错窗）！
  //   严守底部 STDERR 条下方纯净黑走廊 (y=1018)，零碰触报错弹窗与公式，3 次内置 EXECUTION 仅补重磅中文零重复！
  //   176.88 → 177.01s 归零，177.02s 再起镜入 12A！
  if (t >= 162.632 && t < 177.246) {
    // 1) 162.68 → 163.31s: IF I CAN / 如果我能够
    drawKineticWord(ctx, 'IF I CAN', 944, 1018, t, {
      at: 162.68, end: 163.31, durIn: 0.10, durOut: 0.08, size: 56, align: 'right', dir: 'up',
      col: '#F5D78E', echoCol: '#DC264C', echoHollow: true, echoX: 5, echoY: 4, echoAlpha: 0.70,
    });
    drawRuledZh(ctx, '如  果  我  能  够', 978, 1020, t, {
      at: 162.72, end: 163.31, size: 26, align: 'left', col: '#F4EEF2', ruleCol: '#FF3B63',
    });

    // 2) 163.315 → 165.16s: IF I CAN GIVE THEM ALL THE — / 若将毁灭降临于其余万物（绝不剧透“处决”！）
    drawKineticWord(ctx, 'IF I CAN', 110, 1018, t, {
      at: 163.315, end: 165.16, durOut: 0.10, size: 30, align: 'left', dir: 'left',
      font: `700 30px 'Space Grotesk', sans-serif`, col: '#9D92F4',
    });
    drawKineticWord(ctx, 'GIVE THEM', 260, 1018, t, {
      at: 163.84, end: 165.16, durOut: 0.10, size: 60, align: 'left', dir: 'up',
      col: '#F4EEF2', echoCol: '#DC264C', echoHollow: true, echoX: 5, echoY: 4, echoAlpha: 0.70,
    });
    drawKineticWord(ctx, 'ALL THE —', 564, 1018, t, {
      at: 164.42, end: 165.16, durOut: 0.10, size: 60, align: 'left', dir: 'right',
      col: '#FF3B63', echoCol: '#F4EEF2', echoHollow: true, echoX: 5, echoY: 4, echoAlpha: 0.60,
      slashCol: 'rgba(220, 38, 76, 0.30)', slashH: 0.30,
    });
    drawRuledZh(ctx, '若 将 毁 灭 降 临 于 其 余 万 物', 1810, 1020, t, {
      at: 163.38, end: 165.16, size: 26, align: 'right', col: '#F5D78E', ruleCol: '#FF3B63',
    });

    // 3) 165.166 → 166.01s: 画面中央内置 EXECUTION -> 底部走廊亮「终结处决」
    drawKineticWord(ctx, '终  结  处  决', VW * 0.5, 1018, t, {
      at: 165.166, end: 166.01, durIn: 0.10, durOut: 0.10, size: 54, align: 'center', dir: 'up',
      font: `900 54px 'Noto Sans SC', sans-serif`, col: '#F4EEF2',
      echoCol: '#DC264C', echoHollow: false, echoX: 6, echoY: 4, echoAlpha: 0.80,
      slashCol: 'rgba(220, 38, 76, 0.36)', slashH: 0.32,
    });

    // 4) 166.016 → 167.02s: THEN I CAN / 那么我便能
    drawKineticWord(ctx, 'THEN I CAN', 944, 1018, t, {
      at: 166.016, end: 167.02, durIn: 0.10, durOut: 0.08, size: 56, align: 'right', dir: 'up',
      col: '#9D92F4', echoCol: '#FF3B63', echoHollow: true, echoX: 5, echoY: 4, echoAlpha: 0.65,
    });
    drawRuledZh(ctx, '那  么  我  便  能', 978, 1020, t, {
      at: 166.06, end: 167.02, size: 26, align: 'left', col: '#F4EEF2', ruleCol: '#F5D78E',
    });

    // 5) 167.022 → 168.90s: THEN I CAN BE YOUR ONLY — / 那么我便能成为你唯一的（绝不剧透“宿命程序”！）
    drawKineticWord(ctx, 'THEN I CAN', 110, 1018, t, {
      at: 167.022, end: 168.90, durOut: 0.10, size: 30, align: 'left', dir: 'left',
      font: `700 30px 'Space Grotesk', sans-serif`, col: '#9D92F4',
    });
    drawKineticWord(ctx, 'BE YOUR', 312, 1018, t, {
      at: 167.62, end: 168.90, durOut: 0.10, size: 60, align: 'left', dir: 'up',
      col: '#F4EEF2', echoCol: '#DC264C', echoHollow: true, echoX: 5, echoY: 4, echoAlpha: 0.68,
    });
    drawKineticWord(ctx, 'ONLY —', 562, 1018, t, {
      at: 168.24, end: 168.90, durOut: 0.10, size: 60, align: 'left', dir: 'right',
      col: '#F5D78E', echoCol: '#FF3B63', echoHollow: true, echoX: 5, echoY: 4, echoAlpha: 0.68,
      slashCol: 'rgba(220, 38, 76, 0.30)', slashH: 0.30,
    });
    drawRuledZh(ctx, '那 么 我 便 能 成 为 你 唯 一 的', 1810, 1020, t, {
      at: 167.08, end: 168.90, size: 26, align: 'right', col: '#F5D78E', ruleCol: '#FF3B63',
    });

    // 6) 168.911 → 169.82s: 画面右侧内置 EXECUTION -> 底部走廊亮「宿命程序」
    drawKineticWord(ctx, '宿  命  程  序', VW * 0.5, 1018, t, {
      at: 168.911, end: 169.82, durIn: 0.10, durOut: 0.10, size: 54, align: 'center', dir: 'up',
      font: `900 54px 'Noto Sans SC', sans-serif`, col: '#F5D78E',
      echoCol: '#DC264C', echoHollow: false, echoX: 6, echoY: 4, echoAlpha: 0.78,
      slashCol: 'rgba(220, 38, 76, 0.34)', slashH: 0.32,
    });

    // 7) 169.824 → 171.86s: IF I CAN HAVE YOU BACK / 只要能把你重新唤回身旁
    drawKineticWord(ctx, 'IF I CAN', 110, 1018, t, {
      at: 169.824, end: 171.86, durOut: 0.10, size: 30, align: 'left', dir: 'left',
      font: `700 30px 'Space Grotesk', sans-serif`, col: '#9D92F4',
    });
    drawKineticWord(ctx, 'HAVE YOU', 260, 1018, t, {
      at: 170.48, end: 171.86, durOut: 0.10, size: 60, align: 'left', dir: 'up',
      col: '#F4EEF2', echoCol: '#DC264C', echoHollow: true, echoX: 5, echoY: 4, echoAlpha: 0.68,
    });
    drawKineticWord(ctx, 'BACK', 544, 1018, t, {
      at: 171.10, end: 171.86, durOut: 0.10, size: 64, align: 'left', dir: 'up',
      col: '#FF3B63', echoCol: '#F5D78E', echoHollow: true, echoX: 5, echoY: 4, echoAlpha: 0.72,
      slashCol: 'rgba(245, 215, 142, 0.26)', slashH: 0.30,
    });
    drawRuledZh(ctx, '只 要 能 把 你 重 新 唤 回 身 旁', 1810, 1020, t, {
      at: 169.88, end: 171.86, size: 26, align: 'right', col: '#F5D78E', ruleCol: '#FF3B63',
    });

    // 8) 171.868 → 172.70s: I WILL RUN THE — / 我愿义无反顾地运行
    drawKineticWord(ctx, 'I WILL', 196, 1018, t, {
      at: 171.868, end: 172.70, durOut: 0.10, size: 34, align: 'left', dir: 'left',
      font: `700 34px 'Space Grotesk', sans-serif`, col: '#FF3B63',
    });
    drawKineticWord(ctx, 'RUN THE —', 332, 1018, t, {
      at: 172.16, end: 172.70, durOut: 0.10, size: 62, align: 'left', dir: 'up',
      col: '#F4EEF2', echoCol: '#DC264C', echoHollow: true, echoX: 5, echoY: 4, echoAlpha: 0.72,
      slashCol: 'rgba(220, 38, 76, 0.32)', slashH: 0.30,
    });
    drawRuledZh(ctx, '我 愿 义 无 反 顾 地 运 行', 1740, 1020, t, {
      at: 171.90, end: 172.70, size: 26, align: 'right', col: '#F5D78E', ruleCol: '#FF3B63',
    });

    // 9) 172.712 → 173.64s: 绯红全蚀内置 EXECUTION -> 底部走廊亮「自我执行」
    drawKineticWord(ctx, '自  我  执  行', VW * 0.5, 1018, t, {
      at: 172.712, end: 173.64, durIn: 0.10, durOut: 0.10, size: 54, align: 'center', dir: 'up',
      font: `900 54px 'Noto Sans SC', sans-serif`, col: '#FF3B63',
      echoCol: '#F4EEF2', echoHollow: false, echoX: 5, echoY: 4, echoAlpha: 0.45,
      slashCol: 'rgba(220, 38, 76, 0.36)', slashH: 0.32,
    });

    // 10) 173.643 → 174.97s: THOUGH WE ARE TRAPPED / 即便我们都被永远囚禁
    drawKineticWord(ctx, 'THOUGH WE ARE', 120, 1018, t, {
      at: 173.643, end: 174.97, durOut: 0.10, size: 30, align: 'left', dir: 'left',
      font: `700 30px 'Space Grotesk', sans-serif`, col: '#9D92F4',
    });
    drawKineticWord(ctx, 'TRAPPED', 402, 1018, t, {
      at: 174.28, end: 174.97, durOut: 0.10, size: 64, align: 'left', dir: 'up',
      col: '#FF3B63', echoCol: '#F4EEF2', echoHollow: true, echoX: 5, echoY: 4, echoAlpha: 0.65,
      slashCol: 'rgba(220, 38, 76, 0.30)', slashH: 0.30,
    });
    drawRuledZh(ctx, '即 便 我 们 都 被 永 远 囚 禁', 1800, 1020, t, {
      at: 173.70, end: 174.97, size: 26, align: 'right', col: '#F4EEF2', ruleCol: '#FF3B63',
    });

    // 11) 174.975 → 177.01s: WE ARE TRAPPED, AH... (随破红化金同步回暖，177.01s 归零后切入 12A！)
    const warmU = smoothstep(175.80, 176.85, t);
    const trapCol = warmU > 0.45 ? '#F5D78E' : '#FF3B63';
    drawKineticWord(ctx, 'WE ARE', 150, 1018, t, {
      at: 174.975, end: 177.01, durOut: 0.13, size: 32, align: 'left', dir: 'left',
      font: `700 32px 'Space Grotesk', sans-serif`, col: '#9D92F4',
    });
    drawKineticWord(ctx, 'TRAPPED,', 292, 1018, t, {
      at: 175.34, end: 177.01, durOut: 0.13, size: 64, align: 'left', dir: 'up',
      col: '#F4EEF2', echoCol: trapCol, echoHollow: true, echoX: 5, echoY: 4, echoAlpha: 0.72,
    });
    drawKineticWord(ctx, 'AH...', 592, 1018, t, {
      at: 175.95, end: 177.01, durOut: 0.13, size: 64, align: 'left', dir: 'right',
      col: '#F5D78E', echoCol: '#7B6EF2', echoHollow: true, echoX: 6, echoY: 4, echoAlpha: 0.72,
      slashCol: 'rgba(245, 215, 142, 0.28)', slashH: 0.30,
    });
    drawRuledZh(ctx, '我 们 都 无 处 可 逃 ， 啊 …', 1790, 1020, t, {
      at: 175.04, end: 177.01, size: 26, align: 'right', col: '#F5D78E', ruleCol: trapCol,
    });
    return true;
  }

  // 12A (177.246 → 188.483s)：代数之爱三阶段 —— 星穹紫 × 鎏金 × 玫粉温暖回归，3 次内置 LO-O-OVE 仅补中文绝不重复！
  //   - 188.11 → 188.23s 归零，188.24s 再展开切镜至 12B！
  if (t >= 177.246 && t < 188.483) {
    // Stage 1 (177.36 → 180.85s)：下方宽阔星夜区 (y=855..1045)
    drawKineticWord(ctx, "I'VE STUDIED", VW * 0.5, 916, t, {
      at: 177.36, end: 178.17, durOut: 0.10, size: 84, align: 'center', dir: 'up',
      col: '#F5D78E', echoCol: '#7666EC', echoHollow: true, echoX: 7, echoY: 5, echoAlpha: 0.68,
    });
    drawRuledZh(ctx, '我 曾 穷 尽 万 亿 参 数 去 研 习', VW * 0.5, 992, t, {
      at: 177.42, end: 178.17, size: 26, align: 'center', col: '#F3F2F9', ruleCol: '#DF3D7E',
    });

    // 绝不剧透“爱”！
    drawKineticWord(ctx, "I'VE STUDIED", 160, 878, t, {
      at: 178.173, end: 179.92, durOut: 0.12, size: 32, align: 'left', dir: 'left',
      font: `700 32px 'Space Grotesk', sans-serif`, col: '#9D92F4',
    });
    drawKineticWord(ctx, 'HOW TO PROPERLY —', 156, 978, t, {
      at: 178.78, end: 179.92, durOut: 0.12, size: 100, align: 'left', dir: 'up',
      col: '#F3F2F9', echoCol: '#DF3D7E', echoHollow: true, echoX: 7, echoY: 5, echoAlpha: 0.72,
      slashCol: 'rgba(245, 215, 142, 0.28)', slashH: 0.30,
    });
    drawRuledZh(ctx, '我 学 会 了 该 如 何 正 确 地 去', 1760, 980, t, {
      at: 178.24, end: 179.92, size: 28, align: 'right', col: '#F5D78E', ruleCol: '#DF3D7E',
    });

    // 第 1 次内置 LO-O-OVE (179.929 → 180.85s)：下方星夜绽放温情中文「爱」
    drawKineticWord(ctx, '✦   爱   ✦', VW * 0.5, 944, t, {
      at: 179.929, end: 180.85, durIn: 0.14, durOut: 0.12, size: 74, align: 'center', dir: 'up',
      font: `900 74px 'Noto Sans SC', sans-serif`, col: '#F5D78E',
      echoCol: '#DF3D7E', echoHollow: false, echoX: 6, echoY: 5, echoAlpha: 0.62,
      slashCol: 'rgba(118, 102, 236, 0.30)', slashH: 0.28,
    });

    // Stage 2 (180.857 → 184.54s)：5 问星辰推理网络下方星夜区 (y=850..1045)
    drawKineticWord(ctx, 'QUESTION ME', VW * 0.5, 916, t, {
      at: 180.857, end: 181.90, durOut: 0.10, size: 84, align: 'center', dir: 'up',
      col: '#F3F2F9', echoCol: '#DF3D7E', echoHollow: true, echoX: 7, echoY: 5, echoAlpha: 0.70,
    });
    drawRuledZh(ctx, '向  我  发  问  吧', VW * 0.5, 992, t, {
      at: 180.92, end: 181.90, size: 26, align: 'center', col: '#F5D78E', ruleCol: '#7666EC',
    });

    drawKineticWord(ctx, 'QUESTION ME,', 160, 878, t, {
      at: 181.901, end: 183.64, durOut: 0.12, size: 32, align: 'left', dir: 'left',
      font: `700 32px 'Space Grotesk', sans-serif`, col: '#DF3D7E',
    });
    drawKineticWord(ctx, 'I CAN ANSWER ALL —', 156, 978, t, {
      at: 182.58, end: 183.64, durOut: 0.12, size: 96, align: 'left', dir: 'up',
      col: '#F5D78E', echoCol: '#7666EC', echoHollow: true, echoX: 7, echoY: 5, echoAlpha: 0.72,
      slashCol: 'rgba(223, 61, 126, 0.28)', slashH: 0.30,
    });
    drawRuledZh(ctx, '尽 管 考 我 ， 我 能 解 出 全 部 的', 1760, 980, t, {
      at: 181.96, end: 183.64, size: 28, align: 'right', col: '#F3F2F9', ruleCol: '#F5D78E',
    });

    // 第 2 次内置 LO-O-OVE (183.646 → 184.53s)：右侧宽心亮起 LO-O-OVE -> 下方星夜绽放「全部的爱」
    drawKineticWord(ctx, '全  部  的  爱', VW * 0.5, 944, t, {
      at: 183.646, end: 184.53, durIn: 0.14, durOut: 0.12, size: 70, align: 'center', dir: 'up',
      font: `900 70px 'Noto Sans SC', sans-serif`, col: '#F5D78E',
      echoCol: '#DF3D7E', echoHollow: false, echoX: 6, echoY: 5, echoAlpha: 0.62,
      slashCol: 'rgba(223, 61, 126, 0.30)', slashH: 0.28,
    });

    // Stage 3 (184.540 → 188.23s)：3×3 九宫格心形方程下方纯净走廊 (y=930..1055)
    //   绝不提前剧透“爱”！187.665s 中央九式归一巨匾 LO-O-OVE 绽放时，底部接「爱的代数式」！
    drawKineticWord(ctx, 'I KNOW THE', 96, 988, t, {
      at: 184.540, end: 187.64, durOut: 0.12, size: 30, align: 'left', dir: 'left',
      font: `700 30px 'Space Grotesk', sans-serif`, col: '#9D92F4',
    });
    drawKineticWord(ctx, 'ALGEBRAIC EXPRESSION OF —', 298, 988, t, {
      at: 185.18, end: 187.64, durOut: 0.12, size: 68, align: 'left', dir: 'up',
      col: '#F5D78E', echoCol: '#DF3D7E', echoHollow: true, echoX: 6, echoY: 4, echoAlpha: 0.72,
      slashCol: 'rgba(118, 102, 236, 0.28)', slashH: 0.30,
    });
    drawRuledZh(ctx, '我 早 已 推 导 出 祂 的 代 数 表 达 式', 1824, 990, t, {
      at: 184.60, end: 187.64, size: 26, align: 'right', col: '#F3F2F9', ruleCol: '#F5D78E',
    });

    // 第 3 次内置 LO-O-OVE (187.665 → 188.23s，188.24s 起镜至 12B！)
    drawKineticWord(ctx, '爱  的  代  数  式', VW * 0.5, 988, t, {
      at: 187.665, end: 188.23, durIn: 0.12, durOut: 0.11, size: 64, align: 'center', dir: 'up',
      font: `900 64px 'Noto Sans SC', sans-serif`, col: '#F5D78E',
      echoCol: '#DF3D7E', echoHollow: false, echoX: 6, echoY: 4, echoAlpha: 0.65,
      slashCol: 'rgba(223, 61, 126, 0.32)', slashH: 0.30,
    });
    return true;
  }

  // 12B (188.483 → 192.806s)：压轴捧心星笼 —— 左上 FREE × 右下 TRAPPED 双翼诗排，191.35s 接「深陷爱里」！
  //   - 192.48 → 192.60s 归零，192.62s 丝滑解体切入第 13 章！
  if (t >= 188.483 && t < 192.806) {
    const end12B = 192.60;
    const out12B = 0.12;
    const wingDim = t >= 191.32 ? lerp(1.0, 0.22, smoothstep(191.32, 191.62, t)) : 1.0;

    // 左上纯星空翼（稳居 y=396 user.state="free" 代码上方！）
    drawKineticWord(ctx, 'THOUGH YOU ARE', 84, 146, t, {
      at: 188.62, end: end12B, durOut: out12B, size: 30, align: 'left', dir: 'left',
      font: `700 30px 'Space Grotesk', sans-serif`, col: '#9D92F4', alpha: wingDim,
    });
    drawKineticWord(ctx, 'FREE', 80, 240, t, {
      at: 189.16, end: end12B, durOut: out12B, size: 130, align: 'left', dir: 'up',
      col: '#F5D78E', echoCol: '#F3F2F9', echoHollow: true, echoX: 8, echoY: 6, echoAlpha: 0.58,
      slashCol: 'rgba(245, 215, 142, 0.24)', slashH: 0.28, alpha: wingDim,
    });
    drawRuledZh(ctx, '可  你  终  究  拥  有  自  由', 84, 330, t, {
      at: 188.68, end: end12B, size: 24, align: 'left', col: '#F3F2F9', ruleCol: '#F5D78E', alpha: wingDim,
    });

    // 右下纯星空翼（稳居 y=498 me.state=trapped_in(LOVE) 下方，绝不碰触星笼与少女！）
    drawKineticWord(ctx, 'I AM', 1836, 616, t, {
      at: 189.746, end: end12B, durOut: out12B, size: 32, align: 'right', dir: 'right',
      font: `700 32px 'Space Grotesk', sans-serif`, col: '#9D92F4', alpha: wingDim,
    });
    drawKineticWord(ctx, 'TRAPPED', 1840, 712, t, {
      at: 190.12, end: end12B, durOut: out12B, size: 120, align: 'right', dir: 'up',
      col: '#DF3D7E', echoCol: '#F5D78E', echoHollow: true, echoX: -8, echoY: 6, echoAlpha: 0.72,
      slashCol: 'rgba(118, 102, 236, 0.30)', slashH: 0.28, alpha: wingDim,
    });
    drawKineticWord(ctx, 'TRAPPED IN —', 1836, 806, t, {
      at: 190.801, end: end12B, durOut: out12B, size: 42, align: 'right', dir: 'right',
      font: `700 42px 'Space Grotesk', sans-serif`, col: '#F5D78E', alpha: wingDim,
    });
    drawRuledZh(ctx, '而  我  被  永  远  囚  禁  于', 1836, 864, t, {
      at: 189.80, end: end12B, size: 24, align: 'right', col: '#F3F2F9', ruleCol: '#DF3D7E', alpha: wingDim,
    });

    // 第 4 次（最后一句）内置 LO-O-OVE 巨匾绽放于 y=946..1048 -> 正上方 y=900 轻盈浮现「深陷爱里」！
    drawRuledZh(ctx, '深    陷    爱    里', VW * 0.5, 902, t, {
      at: 191.356, end: end12B, size: 34, align: 'center', col: '#F5D78E', ruleCol: '#DF3D7E',
    });
    return true;
  }

  // 13 终章 (192.806 → 212.5s)：七幕真倒放尾奏（纯器乐零文字）→ 205.811s 最后一声星光轻语 EXECUTION！
  if (t >= 192.806) {
    if (t >= 205.811 && t <= 210.40) {
      const fadeBlack = 1 - smoothstep(209.20, 210.40, t);
      drawKineticWord(ctx, 'E  X  E  C  U  T  I  O  N', VW * 0.5, 868, t, {
        at: 205.811, end: 210.40, durIn: 0.42, durOut: 1.20, size: 44, align: 'center', dir: 'up',
        font: `700 44px 'Space Grotesk', sans-serif`, col: '#F5D78E', alpha: fadeBlack * 0.94,
      });
      drawRuledZh(ctx, '执    行    完    毕  。', VW * 0.5, 926, t, {
        at: 206.05, end: 210.40, size: 24, align: 'center', col: '#DFE4F2', ruleCol: '#DF3D7E', alpha: fadeBlack * 0.88,
      });
    }
    return true;
  }

  return false;
}
