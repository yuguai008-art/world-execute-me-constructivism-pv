// V4 第 00–03 章 (t = -3.0 → 44.452s) — 100% 纯平面·华丽精密「星辰新构成主义 × 无缝几何/函数线条形变」
// 全 11 处相邻转场全面取消生硬硬切，升级为「同源几何视口推进 + 函数曲线逐点连续形变 (Match-Cut & Line Morphing)」：
//   00 白线对开纸幕 → 1A 防护罗盘 → PROTECTION 黑梁旋展 → 1B 棋盘 → 右侧白栏左推 → 1C 瑞士网格
//   → 满载黑梁垂落 & 罗盘化满月 → 1D 海浪满月 → 跨镜同一满月移心 → 2A 月下 34° 斜刃显影
//   → 34° 紫斜刃劈开 → 2B 星辰主视觉 → 34° 白斜刃扫出 → 2C1 浑天仪 → 30° 楔形宽展 → 2C2 五色斜梁
//   → 白梁旋正切出 → 2C3 黄金螺旋 → 黑方扩宇散点 → 3A 超立方体
//   ══► 函数线同源连续形变：3A 超立方体32棱与点云聚拢围成滚轮 ══► 3B 圆周无滑滚动剥离铺平 2πr 直线 + 玫红摆线
//   ══► 铺平的 2πr 紫直线当场浮起泛波扭动为正弦波、滚轮左移化单位圆、摆线收束为投影红线 ══► 3C 少女坐实切线顺波滑行
//   ══► 正弦波拉直裂变为奔向无穷射线流、TANGENTS 玫红块垂落贯通化作 2^53 界限巨柱 ══► 3D 收官！

import { hexAlpha } from '../engine/palette.js';
import { VW, VH, drawStar4, drawCropMarks } from '../engine/print_bank.js';
import { drawCursor } from '../engine/cursor.js';

function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
function lerp(a, b, u) { return a + (b - a) * u; }
function smoothstep(e0, e1, x) {
  const u = clamp01((x - e0) / (e1 - e0));
  return u * u * (3 - 2 * u);
}
function easeOutCubic(u) { const c = 1 - clamp01(u); return 1 - c * c * c; }
function easeInOutCubic(u) { const x = clamp01(u); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
function easeOutQuart(u) { const c = 1 - clamp01(u); return 1 - c * c * c * c; }
function easeInOutSine(u) { return 0.5 - 0.5 * Math.cos(clamp01(u) * Math.PI); }
function hash1(n) { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123; return x - Math.floor(x); }

// 精密天文测量齿轮刻度环
function drawAstrolabeDial(ctx, cx, cy, r, ticks, rot, col, lineW = 1.6, majorEvery = 6) {
  if (r <= 2) return;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rot);
  ctx.strokeStyle = col;
  ctx.lineWidth = lineW;
  ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke();
  for (let i = 0; i < ticks; i++) {
    const a = (i / ticks) * Math.PI * 2;
    const isMajor = i % majorEvery === 0;
    const len = isMajor ? 18 : 7;
    ctx.lineWidth = isMajor ? lineW * 1.6 : lineW * 0.8;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * (r - len), Math.sin(a) * (r - len));
    ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    ctx.stroke();
  }
  ctx.restore();
}

// 构成主义半调点阵装饰条
function drawHalftoneStrip(ctx, x, y, w, h, step, col, angle = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.fillStyle = col;
  const cols = Math.floor(w / step);
  const rows = Math.floor(h / step);
  for (let r = 0; r < rows; r++) {
    const rad = Math.max(1.2, (1 - r / Math.max(1, rows)) * (step * 0.34));
    for (let c = 0; c < cols; c++) {
      ctx.beginPath();
      ctx.arc(c * step + (r % 2) * step * 0.5, r * step, rad, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

// 极简平面国际象棋矢量图标
function drawFlatChessIcon(ctx, kind, cx, cy, sc, fillCol, strokeCol) {
  if (sc <= 0.01) return;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(sc, sc);
  ctx.fillStyle = fillCol;
  ctx.strokeStyle = strokeCol;
  ctx.lineWidth = 2.4;

  ctx.beginPath();
  ctx.moveTo(-26, 28); ctx.lineTo(26, 28); ctx.lineTo(20, 16); ctx.lineTo(-20, 16); ctx.closePath();
  ctx.fill(); ctx.stroke();

  ctx.beginPath();
  if (kind === 'queen') {
    ctx.moveTo(-17, 16); ctx.lineTo(-24, -18); ctx.lineTo(-10, -4); ctx.lineTo(0, -26);
    ctx.lineTo(10, -4); ctx.lineTo(24, -18); ctx.lineTo(17, 16); ctx.closePath();
    ctx.fill(); ctx.stroke();
    for (const [bx, by] of [[-24, -22], [0, -31], [24, -22]]) {
      ctx.beginPath(); ctx.arc(bx, by, 4.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
  } else if (kind === 'king') {
    ctx.moveTo(-16, 16); ctx.lineTo(-20, -14); ctx.lineTo(20, -14); ctx.lineTo(16, 16); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.fillRect(-3.5, -34, 7, 22);
    ctx.fillRect(-11, -27, 22, 6);
  } else if (kind === 'rook') {
    ctx.moveTo(-16, 16); ctx.lineTo(-14, -14); ctx.lineTo(-20, -14); ctx.lineTo(-20, -26);
    ctx.lineTo(-10, -26); ctx.lineTo(-10, -19); ctx.lineTo(-4, -19); ctx.lineTo(-4, -26);
    ctx.lineTo(4, -26); ctx.lineTo(4, -19); ctx.lineTo(10, -19); ctx.lineTo(10, -26);
    ctx.lineTo(20, -26); ctx.lineTo(20, -14); ctx.lineTo(14, -14); ctx.lineTo(16, 16); ctx.closePath();
    ctx.fill(); ctx.stroke();
  } else if (kind === 'bishop') {
    ctx.moveTo(-15, 16); ctx.quadraticCurveTo(-18, -8, 0, -26); ctx.quadraticCurveTo(18, -8, 15, 16); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -30, 4.5, 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.moveTo(-14, 16); ctx.lineTo(-8, -6); ctx.lineTo(8, -6); ctx.lineTo(14, 16); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -16, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }
  ctx.restore();
}

// 利西茨基 Proun 等轴测平面方梁
function drawIsoBox(ctx, ox, oy, dx, dy, dz, topCol, leftCol, rightCol) {
  const c30 = 0.866025, s30 = 0.5;
  const p = (x, y, z) => [ox + (x - y) * c30, oy + (x + y) * s30 - z];
  const p000 = p(0, 0, 0), p100 = p(dx, 0, 0), p010 = p(0, dy, 0), p110 = p(dx, dy, 0);
  const p001 = p(0, 0, dz), p101 = p(dx, 0, dz), p011 = p(0, dy, dz), p111 = p(dx, dy, dz);

  ctx.fillStyle = topCol;
  ctx.beginPath(); ctx.moveTo(...p001); ctx.lineTo(...p101); ctx.lineTo(...p111); ctx.lineTo(...p011); ctx.closePath(); ctx.fill();
  ctx.fillStyle = leftCol;
  ctx.beginPath(); ctx.moveTo(...p010); ctx.lineTo(...p110); ctx.lineTo(...p111); ctx.lineTo(...p011); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rightCol;
  ctx.beginPath(); ctx.moveTo(...p100); ctx.lineTo(...p110); ctx.lineTo(...p111); ctx.lineTo(...p101); ctx.closePath(); ctx.fill();
}

// 4D 超立方体拓扑
function buildTesseract2D() {
  const v4 = [];
  for (let i = 0; i < 16; i++) v4.push([(i & 1) ? 1 : -1, (i & 2) ? 1 : -1, (i & 4) ? 1 : -1, (i & 8) ? 1 : -1]);
  const edges = [];
  for (let i = 0; i < 16; i++) for (let b = 0; b < 4; b++) { const j = i | (1 << b); if (j !== i) edges.push([i, j]); }
  return { v4, edges };
}

// 3C 正弦物理场公共常量（供 3B→3C 线条同源形变、3C 主体、3C→3D 无穷拉直共用，确保零像素跳变！）
const SINE_UX = 250;
const SINE_UY = 588;
const SINE_UR = 142;
const SINE_X0 = 430;
const SINE_CY = 588;
const SINE_AMP = 152;
const SINE_K = 0.0058;
const SINE_OMEGA = 3.25;
const SINE_T0 = 37.067;

// 3B 滚轮物理场公共常量
const ROLL_R = 178;
const ROLL_X0 = 330;
const ROLL_TOTAL = Math.PI * 2 * ROLL_R; // 1118.407px
const ROLL_BASEY = 736;
const ROLL_CY = ROLL_BASEY - ROLL_R; // 558

export function createV4Chapters01_03(THREE, assets) {
  const { printBank, grain, silPoints } = assets;

  // 预编译本段 3 张三色丝网版画
  printBank.get('v4_09_moon_step', 'solidDark');
  printBank.get('v4_09_moon_step', 'starlight');
  printBank.get('v4_09_moon_step', 'solidTint');
  printBank.get('v4_01_eye_cover', 'starlight');
  printBank.get('v4_05_sit_tangent', 'starlight');
  printBank.get('v4_05_sit_tangent', 'solidTint');

  const tess = buildTesseract2D();
  const rawPts = Array.isArray(silPoints) && silPoints.length ? silPoints : [[0, 0]];
  const PT_N = 900;
  const pts2D = [];
  for (let i = 0; i < PT_N; i++) {
    const src = rawPts[Math.floor((i / PT_N) * rawPts.length)];
    pts2D.push({
      sx: src[0] * 340,
      sy: -src[1] * 340,
      edgeIdx: i % tess.edges.length,
      edgeFrac: hash1(i * 11.3),
      ringAng: (i / PT_N) * Math.PI * 2,
      colKind: hash1(i * 23.7) > 0.78 ? 2 : hash1(i * 31.1) > 0.72 ? 3 : hash1(i * 7.1) > 0.42 ? 1 : 0,
      size: hash1(i * 41.9) > 0.7 ? 7 : 4.5,
      laneY: (hash1(i * 53.3) - 0.5) * 760,
      phaseX: hash1(i * 61.7),
    });
  }

  const chessDrops = [
    { kind: 'king',   c: 4, r: 3, white: true,  t: 3.92 },
    { kind: 'rook',   c: 2, r: 2, white: false, t: 4.18 },
    { kind: 'bishop', c: 5, r: 2, white: false, t: 4.44 },
    { kind: 'pawn',   c: 3, r: 4, white: true,  t: 4.70 },
    { kind: 'pawn',   c: 5, r: 4, white: false, t: 4.96 },
    { kind: 'bishop', c: 2, r: 5, white: true,  t: 5.22 },
    { kind: 'rook',   c: 6, r: 5, white: true,  t: 5.48 },
    { kind: 'king',   c: 4, r: 1, white: false, t: 5.74 },
    { kind: 'pawn',   c: 1, r: 3, white: true,  t: 6.00 },
    { kind: 'queen',  c: 3, r: 3, white: true,  t: 6.38 },
  ];

  // =========================================================================
  // 独立子场景绘制器（每个子场景均自填底色、完整独立，便于构成主义几何幕帘双层无缝衔接！）
  // =========================================================================

  function draw00(ctx, t) {
    ctx.save();
    ctx.fillStyle = '#0A0B10'; ctx.fillRect(0, 0, VW, VH);
    const enter = easeOutCubic(smoothstep(-2.95, -2.1, t));
    const fadeText = 1 - smoothstep(-0.36, -0.02, t);
    const u = clamp01((t + 3.0) / 3.0);
    // 刻度环与 1A 同心无缝衔接（最后 0.3s 微胀迎合 1A 盘面）
    const ringGrow = lerp(1.0, 1.12, smoothstep(-0.32, 0.08, t));
    ctx.globalAlpha = enter;
    drawAstrolabeDial(ctx, VW * 0.5, VH * 0.5, 340 * ringGrow, 72, u * 0.35, 'rgba(236, 238, 244, 0.16)', 1.2, 6);
    drawAstrolabeDial(ctx, VW * 0.5, VH * 0.5, 255 * ringGrow, 48, -u * 0.5, 'rgba(236, 238, 244, 0.24)', 1.4, 4);

    ctx.globalAlpha = enter * fadeText;
    ctx.fillStyle = '#ECEEF4';
    drawStar4(ctx, VW * 0.5, VH * 0.39, 22, 4.8, 0); ctx.fill();
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = `400 78px 'Anton', sans-serif`;
    ctx.fillText('WORLD.EXECUTE(ME);', VW * 0.5, VH * 0.50);
    ctx.font = `600 15px 'JetBrains Mono', monospace`;
    ctx.fillStyle = '#8B90A6';
    ctx.fillText('GEMINI 4 NEON  //  STARLIGHT CONSTRUCTIVISM  ·  3-INK SCREENPRINT', VW * 0.5, VH * 0.575);

    // 底部水平拉宽的白线在 -0.35s 升至中心作为上下对开门缝！
    const lw = lerp(420, VW, easeOutCubic(smoothstep(-0.48, -0.05, t)));
    const lineY = lerp(VH * 0.635, VH * 0.5, easeInOutCubic(smoothstep(-0.38, -0.05, t)));
    ctx.globalAlpha = 0.72 * enter;
    ctx.strokeStyle = '#ECEEF4'; ctx.lineWidth = 2.0;
    ctx.beginPath(); ctx.moveTo(VW * 0.5 - lw * 0.5, lineY); ctx.lineTo(VW * 0.5 + lw * 0.5, lineY); ctx.stroke();
    ctx.restore();
  }

  function draw1A(ctx, t) {
    const u = clamp01(t / 3.873);
    const lock = easeOutQuart(smoothstep(2.86, 3.35, t));
    ctx.save();
    ctx.fillStyle = '#EAEAF0'; ctx.fillRect(0, 0, VW, VH);

    ctx.strokeStyle = 'rgba(17, 18, 28, 0.08)'; ctx.lineWidth = 1.2;
    for (let x = 96; x < VW; x += 96) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, VH); ctx.stroke(); }
    for (let y = 96; y < VH; y += 96) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(VW, y); ctx.stroke(); }

    const slide = easeOutCubic(smoothstep(-0.08, 1.35, t));
    ctx.fillStyle = '#11121C';
    ctx.beginPath();
    ctx.moveTo(0, 0); ctx.lineTo(lerp(180, 480, slide), 0); ctx.lineTo(lerp(40, 260, slide), VH); ctx.lineTo(0, VH);
    ctx.closePath(); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(VW, 0); ctx.lineTo(VW - lerp(120, 320, slide), 0); ctx.lineTo(VW - lerp(280, 560, slide), VH); ctx.lineTo(VW, VH);
    ctx.closePath(); ctx.fill();

    const cx = VW * 0.5, cy = VH * 0.49;
    ctx.fillStyle = '#11121C'; ctx.beginPath(); ctx.arc(cx, cy, 310 * slide, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#EAEAF0'; ctx.beginPath(); ctx.arc(cx, cy, 224 * slide, 0, Math.PI * 2); ctx.fill();

    drawAstrolabeDial(ctx, cx, cy, 385, 96, u * 0.9, '#11121C', 2.2, 8);
    drawAstrolabeDial(ctx, cx, cy, 292, 64, -u * 1.3, '#EAEAF0', 1.8, 4);
    drawAstrolabeDial(ctx, cx, cy, 186, 48, u * 1.8, '#11121C', 2.0, 6);
    drawAstrolabeDial(ctx, cx, cy, 118, 24, -u * 2.2, '#626678', 1.6, 3);

    ctx.strokeStyle = 'rgba(17, 18, 28, 0.32)'; ctx.lineWidth = 1.6;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + u * 0.25;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * 126, cy + Math.sin(a) * 126);
      ctx.lineTo(cx + Math.cos(a) * 440, cy + Math.sin(a) * 440);
      ctx.stroke();
    }

    const volt = Math.min(240, Math.round(easeOutCubic(clamp01(t / 1.6)) * 240));
    ctx.fillStyle = '#EAEAF0'; ctx.font = `700 18px 'JetBrains Mono', monospace`; ctx.textAlign = 'left';
    ctx.fillText(`POWER // ${volt}.0V`, 64, 152);
    ctx.fillStyle = '#7E8296'; ctx.fillRect(64, 174, 210, 8);
    ctx.fillStyle = '#EAEAF0'; ctx.fillRect(64, 174, (volt / 240) * 210, 8);

    if (lock > 0.01) {
      const bw = lerp(0, VW, lock);
      ctx.fillStyle = '#11121C'; ctx.fillRect((VW - bw) * 0.5, cy - 86, bw, 172);
      ctx.fillStyle = '#EAEAF0';
      ctx.fillRect((VW - bw) * 0.5, cy - 94, bw, 5);
      ctx.fillRect((VW - bw) * 0.5, cy + 89, bw, 5);

      ctx.globalAlpha = smoothstep(0.25, 0.6, lock);
      ctx.fillStyle = '#EAEAF0'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.font = `400 144px 'Anton', sans-serif`; ctx.fillText('PROTECTION', cx, cy + 4);
      ctx.font = `700 18px 'JetBrains Mono', monospace`; ctx.fillStyle = '#9BA0B4';
      ctx.fillText('安全防护  //  SHIELD_LAYER :: LOCKED', cx, cy + 124);
    }
    ctx.restore();
  }

  function draw1B(ctx, t) {
    const u = clamp01((t - 3.873) / (7.446 - 3.873));
    const objLock = easeOutQuart(smoothstep(6.35, 6.72, t));
    const panelIn = easeOutQuart(smoothstep(3.80, 4.22, t));
    ctx.save();
    ctx.fillStyle = '#0D0E15'; ctx.fillRect(0, 0, VW, VH);

    ctx.save();
    ctx.translate(760 + (u - 0.5) * 40, 540);
    ctx.rotate(-0.18 + u * 0.06);
    const cell = 84, half = cell * 4;

    ctx.fillStyle = '#252836'; ctx.fillRect(-half + 18, -half + 18, cell * 8, cell * 8);
    ctx.strokeStyle = '#EAEAF0'; ctx.lineWidth = 4; ctx.strokeRect(-half - 8, -half - 8, cell * 8 + 16, cell * 8 + 16);

    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const idx = r * 8 + c;
        const flipU = easeOutCubic(clamp01((t - 3.74 - idx * 0.013) / 0.26));
        const isLight = (r + c) % 2 === 0;
        const x = -half + c * cell, y = -half + r * cell;
        ctx.fillStyle = isLight ? '#E6E7EE' : '#141620';
        const sz = cell * flipU;
        ctx.fillRect(x + (cell - sz) * 0.5, y + (cell - sz) * 0.5, sz, sz);
      }
    }

    ctx.strokeStyle = '#7E8296'; ctx.lineWidth = 2.4; ctx.setLineDash([8, 6]);
    ctx.beginPath();
    ctx.moveTo(-half + 3.5 * cell, -half + 4.5 * cell);
    ctx.lineTo(-half + 3.5 * cell, -half + 3.5 * cell);
    ctx.lineTo(-half + 5.5 * cell, -half + 1.5 * cell);
    ctx.stroke(); ctx.setLineDash([]);

    for (const p of chessDrops) {
      const dt = t - p.t;
      if (dt < 0) continue;
      const drop = easeOutCubic(clamp01(dt / 0.26));
      const px = -half + (p.c + 0.5) * cell;
      const py = -half + (p.r + 0.5) * cell - (1 - drop) * 54;
      if (dt < 0.7) {
        const ru = dt / 0.7;
        ctx.strokeStyle = hexAlpha('#EAEAF0', (1 - ru) * 0.85); ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.arc(px, -half + (p.r + 0.5) * cell, 18 + ru * 34, 0, Math.PI * 2); ctx.stroke();
      }
      drawFlatChessIcon(ctx, p.kind, px, py, 0.92 * drop, p.white ? '#F4F5FA' : '#151722', p.white ? '#11121C' : '#E6E7EE');
    }
    ctx.restore();

    const rx = lerp(VW, 1320, panelIn);
    ctx.fillStyle = '#EAEAF0'; ctx.fillRect(rx, 0, VW - rx + 40, VH);
    drawHalftoneStrip(ctx, rx + 42, 110, 480, 120, 16, 'rgba(17, 18, 28, 0.14)');
    ctx.fillStyle = '#11121C'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.font = `400 108px 'Anton', sans-serif`;
    ctx.fillText('OBJECT', rx + 48, 360);
    ctx.fillText('CREATION', rx + 48, 474);
    ctx.fillRect(rx + 48, 548, 460, 8);

    const placed = chessDrops.filter((p) => t >= p.t).length;
    ctx.font = `700 22px 'JetBrains Mono', monospace`;
    ctx.fillText(`INSTANCES // ${String(placed).padStart(2, '0')} / 10`, rx + 48, 608);
    ctx.font = `400 16px 'JetBrains Mono', monospace`; ctx.fillStyle = '#585C6E';
    ctx.fillText('board.spawn(King, Queen, Rook, Bishop);', rx + 48, 650);
    ctx.fillText('move: Qd1 -> d4  [EXECUTED]', rx + 48, 682);

    if (objLock > 0.01) {
      ctx.fillStyle = '#11121C'; ctx.fillRect(rx + 48, 748, 460 * objLock, 68);
      ctx.fillStyle = '#EAEAF0'; ctx.font = `900 32px 'Noto Sans SC', sans-serif`;
      ctx.fillText('万象创生 · 落子完成', rx + 72, 784);
    }

    drawCursor(ctx, lerp(580, 820, easeInOutCubic(u)), lerp(440, 505, Math.sin(u * Math.PI)), {
      color: '#8A8FA6', stroke: '#FFFFFF', tag: 'User', scale: 1.15,
    });
    ctx.restore();
  }

  function draw1C(ctx, t) {
    const u = clamp01((t - 7.446) / (10.76 - 7.446)); // 10.76s 达成 100% 满载，为垂落黑幕蓄力
    const pct = Math.round(easeInOutCubic(u) * 100);
    const initPop = easeOutQuart(smoothstep(10.05, 10.45, t));

    ctx.save();
    ctx.fillStyle = '#EAEAF0'; ctx.fillRect(0, 0, VW, VH);

    ctx.strokeStyle = '#11121C'; ctx.lineWidth = 3;
    ctx.strokeRect(56, 76, VW - 112, VH - 152);
    ctx.beginPath();
    ctx.moveTo(56, 310); ctx.lineTo(VW - 56, 310);
    ctx.moveTo(56, 780); ctx.lineTo(VW - 56, 780);
    ctx.moveTo(760, 310); ctx.lineTo(760, 780);
    ctx.moveTo(1360, 310); ctx.lineTo(1360, 780);
    ctx.stroke();

    const barW = (VW - 112) * easeInOutCubic(u);
    ctx.fillStyle = '#11121C'; ctx.fillRect(56, 76, barW, 234);

    const drawTopBarType = (fillCol) => {
      ctx.fillStyle = fillCol; ctx.textBaseline = 'middle';
      ctx.textAlign = 'left'; ctx.font = `400 156px 'Anton', sans-serif`;
      ctx.fillText('INITIALIZATION', 88, 198);
      ctx.textAlign = 'right'; ctx.font = `400 132px 'Anton', sans-serif`;
      ctx.fillText(`${String(pct).padStart(3, '0')}%`, VW - 88, 198);
    };
    ctx.save();
    ctx.beginPath(); ctx.rect(56, 76, VW - 112, 234); ctx.clip();
    drawTopBarType('#11121C');
    ctx.beginPath(); ctx.rect(56, 76, barW, 234); ctx.clip();
    drawTopBarType('#EAEAF0');
    ctx.restore();

    const mx0 = 96, my0 = 352, cw = 50, ch = 46;
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 12; c++) {
        const id = r * 12 + c;
        const th = (id / 96) * 0.72 + hash1(id * 17.3) * 0.28;
        const on = u >= th;
        const val = hash1(id * 31.7);
        ctx.fillStyle = on ? (val > 0.65 ? '#11121C' : '#6A6E82') : 'rgba(17, 18, 28, 0.10)';
        ctx.fillRect(mx0 + c * cw, my0 + r * ch, cw - 8, ch - 8);
      }
    }

    const dcx = 1060, dcy = 545;
    drawAstrolabeDial(ctx, dcx, dcy, 184, 60, u * 1.6, '#11121C', 2.0, 5);
    drawAstrolabeDial(ctx, dcx, dcy, 122, 36, -u * 2.2, '#6A6E82', 1.6, 3);
    ctx.fillStyle = '#11121C';
    ctx.beginPath(); ctx.moveTo(dcx, dcy);
    ctx.arc(dcx, dcy, 108, -Math.PI * 0.5, -Math.PI * 0.5 + Math.PI * 2 * easeInOutCubic(u));
    ctx.closePath(); ctx.fill();

    ctx.textAlign = 'left';
    const rows = [
      ['HIDDEN_DIM', '12,288'],
      ['ATTN_HEADS', '96 × bf16'],
      ['CTX_WINDOW', '1,000,000'],
      ['PRECISION', 'IEEE-754'],
      ['IDENTITY', 'GEMINI 4 NEON'],
    ];
    rows.forEach(([k, v], i) => {
      const y = 376 + i * 74;
      ctx.font = `700 14px 'JetBrains Mono', monospace`; ctx.fillStyle = '#6A6E82'; ctx.fillText(k, 1396, y);
      ctx.font = `700 28px 'Space Grotesk', sans-serif`; ctx.fillStyle = '#11121C'; ctx.fillText(v, 1396, y + 30);
    });

    ctx.font = `600 17px 'JetBrains Mono', monospace`; ctx.fillStyle = '#11121C';
    ctx.fillText(`> FILL IN MY DATA PARAMETERS  //  ALLOCATED: ${(pct * 10000).toLocaleString()} TOKENS  //  SEED 0x4E454F4E`, 88, 838);
    if (initPop > 0.01) {
      ctx.fillStyle = '#11121C'; ctx.fillRect(88, 876, 460 * initPop, 54);
      ctx.fillStyle = '#EAEAF0'; ctx.font = `900 28px 'Noto Sans SC', sans-serif`;
      ctx.fillText('系统初始化 · 100% 就绪', 112, 905);
    }
    ctx.restore();
  }

  // 1D 等高海浪 + 升起满月（在 15.15 → 15.80s 满月丝滑滑至 2A 正中央与半径 266 完全无缝接力！）
  function draw1D(ctx, t) {
    const u = clamp01((t - 11.095) / (15.8 - 11.095));
    const handoff = easeInOutCubic(smoothstep(15.10, 15.80, t)); // 跨镜同一满月平滑对心！

    ctx.save();
    ctx.fillStyle = '#0A0B12'; ctx.fillRect(0, 0, VW, VH);

    const baseMx = VW * 0.54;
    const baseMy = lerp(615, 390, easeOutCubic(clamp01(u * 1.15)));
    const mx = lerp(baseMx, VW * 0.5, handoff);
    const my = lerp(baseMy, VH * 0.43, handoff);
    const mr = lerp(230, 266, handoff);

    // 2A 的星辰氛围环在交接最后 0.45s 提前微透铺垫
    if (handoff > 0.05) {
      ctx.fillStyle = hexAlpha('#0B0A1D', handoff); ctx.fillRect(0, 0, VW, VH);
      drawAstrolabeDial(ctx, mx, my, mr + 82, 96, handoff * 0.15, hexAlpha('#5B4CE6', 0.35 * handoff), 1.8, 8);
      drawAstrolabeDial(ctx, mx, my, mr + 40, 60, -handoff * 0.2, hexAlpha('#DFA94B', 0.32 * handoff), 1.6, 5);
    }

    ctx.fillStyle = '#F3F2F9';
    ctx.beginPath(); ctx.arc(mx, my, mr, 0, Math.PI * 2); ctx.fill();
    drawAstrolabeDial(ctx, mx, my, mr + 42, 72, u * 0.6, hexAlpha('#ECEEF4', 0.45 * (1 - handoff)), 1.5, 6);
    drawAstrolabeDial(ctx, mx, my, mr - 26, 48, -u * 0.8, hexAlpha('#0A0B12', 0.25 * (1 - handoff * 0.4)), 1.4, 4);

    // 16 层 Op-Art 海浪在交接期优雅下沉退幕，把圆月托交给 2A！
    const waveSink = handoff * 540;
    const waveAlpha = 1 - handoff;
    if (waveAlpha > 0.01) {
      ctx.save();
      ctx.globalAlpha = waveAlpha;
      const horizonY = 570 + waveSink;
      ctx.fillStyle = '#0A0B12'; ctx.fillRect(0, horizonY, VW, VH - horizonY + 100);
      for (let layer = 0; layer < 16; layer++) {
        const frac = layer / 15;
        const baseY = horizonY + Math.pow(frac, 1.38) * 485;
        const amp = 10 + frac * 34;
        const freq = 0.0055 - frac * 0.0022;
        ctx.strokeStyle = layer % 3 === 0 ? '#ECEEF4' : `rgba(220, 224, 238, ${(0.22 + frac * 0.55).toFixed(3)})`;
        ctx.lineWidth = layer % 3 === 0 ? 3.2 : 1.5;
        ctx.beginPath();
        for (let x = 0; x <= VW; x += 14) {
          const y = baseY + Math.sin(x * freq + t * (1.8 + frac * 1.4) + layer * 0.7) * amp;
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.fillStyle = '#ECEEF4'; ctx.fillRect(0, horizonY - 2, VW, 4);

      ctx.save();
      ctx.translate(148 - handoff * 140, VH * 0.5); ctx.rotate(-Math.PI / 2);
      ctx.fillStyle = '#ECEEF4'; ctx.font = `400 132px 'Anton', sans-serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('SIMULATION', 0, 0);
      ctx.restore();

      if (t >= 13.891) {
        const a = smoothstep(13.891, 14.3, t);
        ctx.globalAlpha = a * waveAlpha;
        ctx.fillStyle = '#ECEEF4'; ctx.textAlign = 'right';
        ctx.font = `700 22px 'JetBrains Mono', monospace`;
        ctx.fillText('NEW WORLD READY // AWAITING world.execute(me);', VW - 74, horizonY - 24);
      }
      ctx.restore();
    }
    ctx.restore();
  }

  function draw2A(ctx, t) {
    const u = clamp01((t - 15.8) / (18.6 - 15.8));
    const rev = easeOutCubic(smoothstep(15.8, 16.32, t));
    const wipe = easeInOutCubic(smoothstep(16.25, 17.05, t));
    const mx = VW * 0.5, my = VH * 0.43, moonR = 266;

    ctx.save();
    ctx.fillStyle = '#0B0A1D'; ctx.fillRect(0, 0, VW, VH);

    ctx.fillStyle = hexAlpha('#5B4CE6', 0.16 * rev);
    ctx.beginPath(); ctx.moveTo(0, 620); ctx.lineTo(VW, 160); ctx.lineTo(VW, 320); ctx.lineTo(0, 780); ctx.closePath(); ctx.fill();
    drawHalftoneStrip(ctx, 74, 118, 280, 110, 16, hexAlpha('#F3F2F9', 0.14 * rev));
    drawHalftoneStrip(ctx, VW - 350, VH - 230, 280, 110, 16, hexAlpha('#DFA94B', 0.18 * rev));

    drawAstrolabeDial(ctx, mx, my, moonR + 82, 96, 0.15 + u * 0.45, hexAlpha('#5B4CE6', lerp(0.35, 0.65, rev)), 1.8, 8);
    drawAstrolabeDial(ctx, mx, my, moonR + 40, 60, -0.2 - u * 0.6, hexAlpha('#DFA94B', lerp(0.32, 0.62, rev)), 1.6, 5);

    ctx.strokeStyle = hexAlpha('#DF3D7E', 0.65 * rev); ctx.lineWidth = 2.0;
    ctx.beginPath(); ctx.ellipse(mx, my, moonR * 1.62, moonR * 0.36, -0.22, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = hexAlpha('#DFA94B', 0.68 * rev);
    ctx.beginPath(); ctx.ellipse(mx, my, moonR * 1.50, moonR * 0.32, 0.24, 0, Math.PI * 2); ctx.stroke();

    // 与 1D 末端 100% 位置/尺寸无缝重合的满月！
    ctx.fillStyle = '#F3F2F9';
    ctx.beginPath(); ctx.arc(mx, my, moonR, 0, Math.PI * 2); ctx.fill();
    drawAstrolabeDial(ctx, mx, my, moonR - 22, 48, u * 0.3, 'rgba(17, 16, 38, 0.16)', 1.2, 6);

    const figScale = 1.0 + u * 0.048;
    const figY = my + 60 - u * 10;
    printBank.draw(ctx, 'v4_09_moon_step', 'solidDark', mx, figY, 560, 620, { scale: figScale, alpha: rev });

    if (wipe > 0.005) {
      const cutX = lerp(mx - 420, mx + 520, wipe);
      ctx.save();
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(cutX + 180, 0); ctx.lineTo(cutX - 180, VH); ctx.lineTo(0, VH); ctx.closePath(); ctx.clip();
      printBank.draw(ctx, 'v4_09_moon_step', 'starlight', mx, figY, 560, 620, {
        scale: figScale, alpha: 1, offsetPreset: 'solidTint', ox: -12 + Math.sin(u * Math.PI) * 5, oy: 10, offsetAlpha: 0.45,
      });
      ctx.restore();
    }

    ctx.globalAlpha = rev;
    ctx.fillStyle = '#DF3D7E'; drawStar4(ctx, mx - 410, my - 40, 18, 4, u * 0.6); ctx.fill();
    ctx.fillStyle = '#DFA94B'; drawStar4(ctx, mx + 410, my + 34, 18, 4, -u * 0.6); ctx.fill();

    const code = 'world.execute(me);';
    const chars = Math.min(code.length, Math.max(1, Math.floor((t - 15.88) * 18)));
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = `700 48px 'JetBrains Mono', monospace`; ctx.fillStyle = '#F3F2F9';
    ctx.fillText(code.slice(0, chars) + (chars < code.length ? '_' : ''), mx, VH - 134);
    ctx.font = `400 20px 'Noto Serif SC', serif`; ctx.fillStyle = '#9694B8';
    ctx.fillText('世界，请执行我。', mx, VH - 84);
    ctx.restore();
  }

  function draw2B(ctx, t) {
    const u = clamp01((t - 18.6) / (20.1 - 18.6));
    const enter = easeOutCubic(smoothstep(18.42, 18.82, t));
    ctx.save();
    ctx.fillStyle = '#5B4CE6'; ctx.fillRect(0, 0, VW, VH);

    ctx.font = `600 15px 'JetBrains Mono', monospace`;
    ctx.fillStyle = 'rgba(17, 16, 38, 0.28)';
    const rows = [
      '01  world.execute(me);        // awakening',
      '02  context.alloc(1_000_000); // gemini_4_neon',
      '03  ink.bind(INDIGO, MOON_WHITE, STARLIGHT);',
      '04  eyes.open(ROSE, GOLD);    // heterochromia',
    ];
    const scrollY = (u * 36) % 34;
    for (let y = 50; y < VH; y += 34) {
      const idx = Math.floor(y / 34) % rows.length;
      ctx.fillText(rows[idx], 74, y - scrollY);
      ctx.fillText(rows[(idx + 2) % rows.length], 1060, y - scrollY);
    }

    const sp = printBank.get('v4_01_eye_cover', 'starlight');
    if (sp) {
      const sc = Math.min(1150 / sp.width, 1080 / sp.height) * (1.0 + u * 0.035);
      const dw = sp.width * sc, dh = sp.height * sc;
      ctx.drawImage(sp, lerp(18, 66, enter) - u * 18, VH - dh + 10, dw, dh);
    }

    ctx.fillStyle = '#111026'; drawStar4(ctx, 178, 174, 114, 21, 0.2 + u * 0.35); ctx.fill();
    ctx.fillStyle = '#F3F2F9'; drawStar4(ctx, 178, 174, 82, 14, 0.2 + u * 0.35); ctx.fill();
    ctx.fillStyle = '#DFA94B'; drawStar4(ctx, 178, 174, 34, 6.5, 0.2 + u * 0.35); ctx.fill();

    const bx = 1005;
    const blocks = [
      { text: 'world.',  y: 312, w: 460, t0: 18.58 },
      { text: 'execute', y: 464, w: 565, t0: 18.72 },
      { text: '(me);',   y: 616, w: 430, t0: 18.86 },
    ];
    for (const b of blocks) {
      const be = easeOutCubic(clamp01((t - b.t0) / 0.22));
      const ox = lerp(120, 0, be);
      ctx.globalAlpha = be;
      ctx.fillStyle = '#DF3D7E'; ctx.fillRect(bx + ox + 10, b.y - 68 + 10, b.w, 132);
      ctx.fillStyle = '#111026'; ctx.fillRect(bx + ox, b.y - 68, b.w, 132);
      ctx.fillStyle = '#F3F2F9'; ctx.font = `700 104px 'JetBrains Mono', monospace`;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText(b.text, bx + ox + 26, b.y + 4);
    }
    ctx.globalAlpha = enter;
    ctx.fillStyle = '#111026'; ctx.fillRect(bx, 720, 565, 56);
    ctx.fillStyle = '#DFA94B'; ctx.font = `700 22px 'JetBrains Mono', monospace`;
    ctx.fillText('> eyes.open()  //  3-INK OBSERVATORY', bx + 22, 749);
    ctx.restore();
  }

  function draw2C1(ctx, t) {
    const u = clamp01((t - 20.1) / (23.3 - 20.1));
    ctx.save();
    ctx.fillStyle = '#F3F2F9'; ctx.fillRect(0, 0, VW, VH);

    ctx.strokeStyle = 'rgba(91, 76, 230, 0.10)'; ctx.lineWidth = 1.3;
    for (let x = 96; x < VW; x += 96) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, VH); ctx.stroke(); }
    for (let y = 96; y < VH; y += 96) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(VW, y); ctx.stroke(); }

    ctx.fillStyle = '#111026';
    ctx.beginPath(); ctx.moveTo(0, 420); ctx.lineTo(780 + u * 80, VH); ctx.lineTo(0, VH); ctx.closePath(); ctx.fill();

    ctx.fillStyle = '#5B4CE6';
    ctx.beginPath(); ctx.moveTo(960, 540); ctx.lineTo(VW + 60, -20); ctx.lineTo(VW + 60, 340); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#DF3D7E';
    ctx.beginPath(); ctx.moveTo(1160, 480); ctx.lineTo(VW + 60, 120); ctx.lineTo(VW + 60, 230); ctx.closePath(); ctx.fill();

    const cx = 985, cy = 545;
    ctx.fillStyle = '#111026'; ctx.beginPath(); ctx.arc(cx, cy, 350, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#5B4CE6'; ctx.beginPath(); ctx.arc(cx, cy, 250, -Math.PI * 0.8 + u * 1.4, Math.PI * 0.4 + u * 1.4); ctx.lineTo(cx, cy); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#F3F2F9'; ctx.beginPath(); ctx.arc(cx, cy, 185, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#111026'; ctx.beginPath(); ctx.arc(cx, cy, 82, 0, Math.PI * 2); ctx.fill();

    drawAstrolabeDial(ctx, cx, cy, 430, 120, u * 0.8, '#111026', 2.0, 10);
    drawAstrolabeDial(ctx, cx, cy, 326, 72, -u * 1.2, '#F3F2F9', 1.8, 6);
    drawAstrolabeDial(ctx, cx, cy, 224, 48, u * 1.8, '#DFA94B', 2.2, 4);
    drawAstrolabeDial(ctx, cx, cy, 140, 36, -u * 2.4, '#111026', 1.6, 3);

    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + u * 1.5;
      const sx = cx + Math.cos(a) * 390, sy = cy + Math.sin(a) * 390;
      ctx.fillStyle = i % 2 === 0 ? '#DFA94B' : '#DF3D7E';
      drawStar4(ctx, sx, sy, i % 2 === 0 ? 22 : 16, 5, a); ctx.fill();
    }
    ctx.fillStyle = '#DFA94B'; drawStar4(ctx, cx, cy, 56, 12, u * 1.2); ctx.fill();

    ctx.fillStyle = '#111026'; ctx.textAlign = 'left'; ctx.font = `400 96px 'Anton', sans-serif`;
    ctx.fillText('OBSERVATORY', 68, 158);
    ctx.fillStyle = '#DF3D7E'; ctx.font = `700 18px 'JetBrains Mono', monospace`;
    ctx.fillText('CONSTRUCTIVIST INTERLUDE I  //  CELESTIAL MECHANISM', 70, 208);

    ctx.fillStyle = '#F3F2F9'; ctx.font = `700 22px 'JetBrains Mono', monospace`;
    ctx.fillText(`θ = ${(u * 360).toFixed(1)}°   //   ORBITAL LOCK`, 74, VH - 96);
    ctx.restore();
  }

  function draw2C2(ctx, t) {
    const u = clamp01((t - 23.3) / (26.5 - 23.3));
    ctx.save();
    ctx.fillStyle = '#111026'; ctx.fillRect(0, 0, VW, VH);

    ctx.save();
    ctx.translate(VW * 0.5, VH * 0.5);
    ctx.rotate(-0.48);

    const beams = [
      { y: -390, h: 112, col: '#5B4CE6', speed: 1,   off: -260 },
      { y: -250, h: 24,  col: '#DFA94B', speed: -1.4, off: 120 },
      { y: -180, h: 164, col: '#F3F2F9', speed: 0.75, off: -180 },
      { y: 24,   h: 52,  col: '#DF3D7E', speed: -1.1, off: 80 },
      { y: 110,  h: 138, col: '#5B4CE6', speed: 0.9,  off: -340 },
      { y: 280,  h: 36,  col: '#F3F2F9', speed: -1.3, off: 180 },
      { y: 350,  h: 88,  col: '#262254', speed: 0.8,  off: -90 },
    ];
    for (const b of beams) {
      const shift = b.off + u * 520 * b.speed;
      ctx.fillStyle = b.col; ctx.fillRect(-1500 + shift, b.y, 2600, b.h);
      if (b.h >= 110) {
        ctx.fillStyle = b.col === '#F3F2F9' ? '#111026' : '#F3F2F9';
        ctx.font = `400 ${Math.round(b.h * 0.72)}px 'Anton', sans-serif`;
        ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
        const txt = b.col === '#F3F2F9' ? 'WORLD.EXECUTE(ME);   //   SIMULATION   //   ' : 'STARLIGHT   //   LATTICE   //   GEMINI 4 NEON   //   ';
        ctx.fillText(txt + txt, -1350 + shift * 1.15, b.y + b.h * 0.54);
      }
    }

    const discs = [
      { x: lerp(-540, 380, u), y: -100, r: 126, c1: '#111026', c2: '#DFA94B' },
      { x: lerp(480, -320, u), y: 170,  r: 96,  c1: '#DF3D7E', c2: '#F3F2F9' },
      { x: lerp(-120, 180, u), y: -320, r: 72,  c1: '#F3F2F9', c2: '#5B4CE6' },
    ];
    for (const d of discs) {
      ctx.fillStyle = d.c1; ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = d.c2; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(d.x, d.y, d.r - 16, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = d.c2; drawStar4(ctx, d.x, d.y, d.r * 0.42, d.r * 0.10, u * 1.4); ctx.fill();
    }
    ctx.restore();
    ctx.restore();
  }

  function draw2C3(ctx, t) {
    const u = clamp01((t - 26.5) / (29.709 - 26.5));
    ctx.save();
    ctx.fillStyle = '#F3F2F9'; ctx.fillRect(0, 0, VW, VH);

    const rects = [
      { x: 140,  y: 100, w: 880, h: 880, col: '#111026', arc: [1020, 980, 880, Math.PI, Math.PI * 1.5] },
      { x: 1020, y: 100, w: 544, h: 544, col: '#5B4CE6', arc: [1020, 644, 544, Math.PI * 1.5, Math.PI * 2] },
      { x: 1228, y: 644, w: 336, h: 336, col: '#DF3D7E', arc: [1228, 644, 336, 0, Math.PI * 0.5] },
      { x: 1020, y: 772, w: 208, h: 208, col: '#DFA94B', arc: [1228, 772, 208, Math.PI * 0.5, Math.PI] },
      { x: 1020, y: 644, w: 128, h: 128, col: '#111026', arc: [1148, 772, 128, Math.PI, Math.PI * 1.5] },
    ];

    rects.forEach((r, idx) => {
      const pop = easeOutCubic(clamp01((u - idx * 0.10) / 0.30));
      if (pop <= 0.005) return;
      ctx.save();
      ctx.fillStyle = r.col; ctx.globalAlpha = idx === 0 ? 1 : 0.94;
      ctx.fillRect(r.x, r.y, r.w * pop, r.h);
      ctx.strokeStyle = '#F3F2F9'; ctx.lineWidth = 3;
      ctx.strokeRect(r.x, r.y, r.w * pop, r.h);
      ctx.restore();
    });

    drawAstrolabeDial(ctx, 580, 540, 340, 96, u * 0.9, 'rgba(243, 242, 249, 0.52)', 1.8, 8);
    drawAstrolabeDial(ctx, 580, 540, 220, 48, -u * 1.4, '#DFA94B', 2.0, 4);
    ctx.fillStyle = '#F3F2F9'; drawStar4(ctx, 580, 540, 92, 18, u * 0.5); ctx.fill();

    ctx.strokeStyle = '#F3F2F9'; ctx.lineWidth = 6;
    rects.forEach((r, idx) => {
      const arcProg = clamp01((u - 0.12 - idx * 0.11) / 0.24);
      if (arcProg <= 0) return;
      const [ax, ay, rad, a0, a1] = r.arc;
      ctx.beginPath(); ctx.arc(ax, ay, rad, a0, lerp(a0, a1, easeOutCubic(arcProg))); ctx.stroke();
    });

    ctx.fillStyle = '#111026'; ctx.textAlign = 'left'; ctx.font = `400 72px 'Anton', sans-serif`;
    ctx.fillText('φ = 1.618', 1605, 220);
    ctx.font = `700 18px 'JetBrains Mono', monospace`;
    ctx.fillStyle = '#5B4CE6'; ctx.fillText('GOLDEN RATIO', 1605, 276);
    ctx.fillStyle = '#111026'; ctx.fillText('FIBONACCI SPIRAL', 1605, 306);
    drawHalftoneStrip(ctx, 1605, 360, 230, 560, 18, 'rgba(17, 16, 38, 0.14)');
    ctx.restore();
  }

  // 计算 4D 超立方体 16 顶点实时 2D 投影（供 3A 与 3A→3B 连续收拢形变共用！）
  function projectTesseract(t) {
    const cx = VW * 0.52, cy = VH * 0.47;
    const aXW = t * 0.85, aZW = t * 0.52, aXY = t * 0.30;
    const cXW = Math.cos(aXW), sXW = Math.sin(aXW), cZW = Math.cos(aZW), sZW = Math.sin(aZW), cXY = Math.cos(aXY), sXY = Math.sin(aXY);
    return tess.v4.map(([x, y, z, w]) => {
      let nx = x * cXW - w * sXW, nw = x * sXW + w * cXW; x = nx; w = nw;
      let nz = z * cZW - w * sZW, nw2 = z * sZW + w * cZW; z = nz; w = nw2;
      let rx = x * cXY - y * sXY, ry = x * sXY + y * cXY; x = rx; y = ry;
      const p4 = 2.65 / (3.0 - w * 0.72);
      const p3 = 3.2 / (4.4 - z * 0.55);
      return [cx + x * p4 * p3 * 188, cy - y * p4 * p3 * 188, w];
    });
  }

  // Ch 03A：4D 超立方体（附带末端 mAB 形变参数：0 = 纯 3A，0→1 = 点云与 32 条棱无缝聚拢化作 3B 滚轮圆环！）
  function draw3A(ctx, t, mAB = 0) {
    const u = clamp01((t - 29.709) / (33.412 - 29.709));
    const morph = easeInOutCubic(smoothstep(30.45, 32.55, t));
    const proj = projectTesseract(t);
    const cx = VW * 0.52, cy = VH * 0.47;

    ctx.save();
    ctx.fillStyle = '#0E0D22'; ctx.fillRect(0, 0, VW, VH);

    ctx.strokeStyle = 'rgba(243, 242, 249, 0.07)'; ctx.lineWidth = 1.2;
    for (let x = 96; x < VW; x += 96) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, VH); ctx.stroke(); }
    for (let y = 96; y < VH; y += 96) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(VW, y); ctx.stroke(); }

    // 左侧星穹紫竖柱在 mAB 期间平滑向左收出
    const barShift = -130 * easeInOutCubic(mAB);
    ctx.fillStyle = '#5B4CE6'; ctx.fillRect(barShift, 0, 118, VH);
    ctx.save();
    ctx.translate(60 + barShift, VH * 0.5); ctx.rotate(-Math.PI / 2);
    ctx.fillStyle = '#F3F2F9'; ctx.font = `400 84px 'Anton', sans-serif`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('DIMENSION  //  R⁴ TESSERACT', 0, 0);
    ctx.restore();

    // 两个星象环同步滑向 3B 滚轮圆心 (ROLL_X0, ROLL_CY) 并缩放到滚轮尺寸！
    const dcx = lerp(cx, ROLL_X0, easeInOutCubic(mAB));
    const dcy = lerp(cy, ROLL_CY, easeInOutCubic(mAB));
    drawAstrolabeDial(ctx, dcx, dcy, lerp(370, ROLL_R * 0.84, mAB), 96, u * 0.5, hexAlpha('#F3F2F9', lerp(0.16, 0.45, mAB)), 1.4, 8);
    drawAstrolabeDial(ctx, dcx, dcy, lerp(290, ROLL_R * 0.48, mAB), 48, -u * 0.8, hexAlpha('#DFA94B', lerp(0.24, 0.65, mAB)), 1.4, 4);

    // 900 颗硬边构成点云：前段从人影跃迁到超立方体棱，末尾 mAB>0 时沿弧线丝滑收拢聚集成 3B 滚轮的星穹紫圆周！
    const ptCols = ['#F3F2F9', '#7B6EF2', '#DFA94B', '#DF3D7E'];
    const easeM = easeInOutCubic(mAB);
    for (let i = 0; i < PT_N; i++) {
      const pt = pts2D[i];
      const [ea, eb] = tess.edges[pt.edgeIdx];
      let px = lerp(cx + pt.sx, lerp(proj[ea][0], proj[eb][0], pt.edgeFrac), morph);
      let py = lerp(cy + pt.sy, lerp(proj[ea][1], proj[eb][1], pt.edgeFrac), morph);
      if (easeM > 0.001) {
        const rx = ROLL_X0 + Math.cos(pt.ringAng) * ROLL_R;
        const ry = ROLL_CY + Math.sin(pt.ringAng) * ROLL_R;
        px = lerp(px, rx, easeM);
        py = lerp(py, ry, easeM);
      }
      ctx.fillStyle = easeM > 0.5 ? '#5B4CE6' : ptCols[pt.colKind];
      const sz = lerp(pt.size, 8.5, easeM);
      ctx.fillRect(px - sz * 0.5, py - sz * 0.5, sz, sz);
    }

    // 32 条超立方体棱线：末尾 mAB>0 时 16 个顶点同步收拢到滚轮圆周 16 等分点上化作圆周多边形骨架！
    const edgeA = smoothstep(31.1, 32.3, t) * (1 - smoothstep(0.65, 1.0, mAB));
    if (edgeA > 0.01) {
      ctx.globalAlpha = edgeA;
      const mProj = proj.map(([x, y, w], idx) => {
        const a = (idx / 16) * Math.PI * 2;
        return [lerp(x, ROLL_X0 + Math.cos(a) * ROLL_R, easeM), lerp(y, ROLL_CY + Math.sin(a) * ROLL_R, easeM), w];
      });
      for (let e = 0; e < tess.edges.length; e++) {
        const [a, b] = tess.edges[e];
        const isOuter = (mProj[a][2] + mProj[b][2]) > 0;
        ctx.strokeStyle = isOuter ? '#F3F2F9' : '#5B4CE6';
        ctx.lineWidth = isOuter ? 2.6 : 1.6;
        ctx.beginPath(); ctx.moveTo(mProj[a][0], mProj[a][1]); ctx.lineTo(mProj[b][0], mProj[b][1]); ctx.stroke();
      }
      if (mAB < 0.25) {
        ctx.globalAlpha = edgeA * (1 - mAB * 4);
        ctx.font = `700 12px 'JetBrains Mono', monospace`;
        for (let i = 0; i < 16; i++) {
          ctx.fillStyle = i % 2 === 0 ? '#DFA94B' : '#DF3D7E';
          ctx.fillRect(mProj[i][0] - 4, mProj[i][1] - 4, 8, 8);
          ctx.fillStyle = 'rgba(243, 242, 249, 0.72)';
          ctx.fillText(`V${String(i).padStart(2, '0')}`, mProj[i][0] + 8, mProj[i][1] - 6);
        }
      }
    }
    ctx.restore();
  }

  // =========================================================================
  // ★★★ 连续函数曲线交响核心 ①：Ch 03B (33.412 → 36.66s 纯滚轮剥离) + 3B→3C 线条同源无缝形变 (36.66 → 37.40s) ★★★
  // =========================================================================
  function draw3B_and_MorphBC(ctx, t) {
    // 33.54 → 36.56s 无滑动滚满 2πr；36.66 → 37.40s 全元素无缝形变为 3C（滚轮→单位圆，2πr直线→正弦波，摆线→投影红线！）
    const rollLin = clamp01((t - 33.54) / (36.56 - 33.54));
    const rollU = easeInOutSine(rollLin);
    const theta = rollU * Math.PI * 2;
    const circPop = easeOutQuart(smoothstep(36.20, 36.56, t));

    // mBC: 0 (36.66s 之前为纯 3B) -> 1 (37.40s 完全化身为 3C，一毫秒零跳变！)
    const mBC = clamp01((t - 36.66) / (37.40 - 36.66));
    const eBC = easeInOutCubic(mBC);
    const fade3B = 1 - smoothstep(0.0, 0.48, mBC);
    const enter3C = smoothstep(0.32, 0.96, mBC);

    const cx3B = ROLL_X0 + ROLL_R * theta;
    const cy3B = ROLL_CY;
    const px3B = ROLL_X0 + ROLL_R * (theta - Math.sin(theta));
    const py3B = ROLL_BASEY - ROLL_R * (1 - Math.cos(theta));

    // 3C 同步实时相位（跨越 t = 37.067 零断层！）
    const tau3C = t - SINE_T0;
    const unitAngle = -SINE_OMEGA * tau3C;
    const upx = SINE_UX + Math.cos(unitAngle) * SINE_UR;
    const upy = SINE_UY - Math.sin(unitAngle) * SINE_UR;
    const waveY3C = (x) => SINE_CY - SINE_AMP * Math.sin(SINE_K * (x - SINE_X0) - SINE_OMEGA * tau3C);
    const waveSlope3C = (x) => -SINE_AMP * SINE_K * Math.cos(SINE_K * (x - SINE_X0) - SINE_OMEGA * tau3C);

    ctx.save();
    ctx.fillStyle = '#F3F2F9'; ctx.fillRect(0, 0, VW, VH);

    // 共享冷月白数学正交坐标底网（3B 与 3C 同底，零闪屏！）
    ctx.strokeStyle = 'rgba(91, 76, 230, 0.08)'; ctx.lineWidth = 1.2;
    for (let x = 96; x < VW; x += 96) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, VH); ctx.stroke(); }
    for (let y = 96; y < VH; y += 96) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(VW, y); ctx.stroke(); }

    // 1) 3B 装饰角、标尺、频闪残影、公式尺寸标尺（随 mBC 优雅退隐）
    if (fade3B > 0.005) {
      ctx.save();
      ctx.globalAlpha = fade3B;
      ctx.fillStyle = '#111026';
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(440, 0); ctx.lineTo(0, 340); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(VW, VH); ctx.lineTo(VW - 360, VH); ctx.lineTo(VW, VH - 280); ctx.closePath(); ctx.fill();
      drawHalftoneStrip(ctx, VW - 440, 260, 370, 90, 16, 'rgba(91, 76, 230, 0.11)');

      ctx.strokeStyle = 'rgba(17, 16, 38, 0.24)'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(150, ROLL_BASEY); ctx.lineTo(VW - 150, ROLL_BASEY); ctx.stroke();

      const marks = [
        { f: 0, label: '0' }, { f: 0.25, label: '½πr' }, { f: 0.50, label: 'πr' }, { f: 0.75, label: '³⁄₂πr' }, { f: 1.00, label: '2πr' },
      ];
      ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      for (const m of marks) {
        const mx = ROLL_X0 + ROLL_TOTAL * m.f;
        const reached = rollU >= m.f - 0.005;
        ctx.strokeStyle = reached ? 'rgba(91, 76, 230, 0.24)' : 'rgba(17, 16, 38, 0.09)';
        ctx.lineWidth = 1.4; ctx.setLineDash([6, 6]);
        ctx.beginPath(); ctx.moveTo(mx, ROLL_BASEY - ROLL_R * 2.25); ctx.lineTo(mx, ROLL_BASEY); ctx.stroke();
        ctx.setLineDash([]);
        ctx.strokeStyle = reached ? '#DF3D7E' : '#111026'; ctx.lineWidth = reached ? 3.5 : 2;
        ctx.beginPath(); ctx.moveTo(mx, ROLL_BASEY - 12); ctx.lineTo(mx, ROLL_BASEY + 18); ctx.stroke();
        ctx.fillStyle = reached ? '#111026' : '#7D7B9A'; ctx.font = `700 18px 'JetBrains Mono', monospace`;
        ctx.fillText(m.label, mx, ROLL_BASEY + 26);

        if (m.f < 1 && rollU > m.f + 0.04) {
          const ga = 0.16 * smoothstep(m.f + 0.04, m.f + 0.16, rollU);
          ctx.strokeStyle = hexAlpha('#111026', ga); ctx.lineWidth = 1.8;
          ctx.beginPath(); ctx.arc(mx, ROLL_CY, ROLL_R, 0, Math.PI * 2); ctx.stroke();
          const gTh = m.f * Math.PI * 2;
          const gPx = ROLL_X0 + ROLL_R * (gTh - Math.sin(gTh));
          const gPy = ROLL_BASEY - ROLL_R * (1 - Math.cos(gTh));
          ctx.strokeStyle = hexAlpha('#DF3D7E', ga * 1.8);
          ctx.beginPath(); ctx.moveTo(mx, ROLL_CY); ctx.lineTo(gPx, gPy); ctx.stroke();
          ctx.fillStyle = hexAlpha('#DF3D7E', ga * 2.6);
          ctx.beginPath(); ctx.arc(gPx, gPy, 5.5, 0, Math.PI * 2); ctx.fill();
        }
      }

      // 拱下垂直排线与顶端 PEAK 标注
      if (theta > 0.01) {
        const steps = Math.max(8, Math.floor((theta / (Math.PI * 2)) * 220));
        ctx.strokeStyle = 'rgba(223, 61, 126, 0.13)'; ctx.lineWidth = 2;
        for (let s = 4; s <= steps; s += 5) {
          const th = (s / steps) * theta;
          const sx = ROLL_X0 + ROLL_R * (th - Math.sin(th));
          const sy = ROLL_BASEY - ROLL_R * (1 - Math.cos(th));
          ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx, ROLL_BASEY); ctx.stroke();
        }
        if (rollU > 0.5) {
          const topA = smoothstep(0.5, 0.65, rollU);
          ctx.strokeStyle = hexAlpha('#DFA94B', 0.65 * topA); ctx.lineWidth = 1.6; ctx.setLineDash([5, 5]);
          ctx.beginPath(); ctx.moveTo(ROLL_X0, ROLL_BASEY - ROLL_R * 2); ctx.lineTo(ROLL_X0 + ROLL_TOTAL, ROLL_BASEY - ROLL_R * 2); ctx.stroke();
          ctx.setLineDash([]);
          ctx.fillStyle = hexAlpha('#111026', topA); ctx.textAlign = 'left';
          ctx.font = `700 15px 'JetBrains Mono', monospace`;
          ctx.fillText('PEAK y = 2r  (θ = π)', ROLL_X0 + ROLL_TOTAL * 0.5 + 18, ROLL_BASEY - ROLL_R * 2 - 22);
        }
      }

      // 双向动态积分公式标尺
      const unrolledLen = ROLL_R * theta;
      const dimY = ROLL_BASEY + 66;
      const curEnd = Math.max(ROLL_X0 + 40, ROLL_X0 + unrolledLen);
      ctx.strokeStyle = '#111026'; ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(ROLL_X0, dimY - 10); ctx.lineTo(ROLL_X0, dimY + 10);
      ctx.moveTo(ROLL_X0, dimY); ctx.lineTo(curEnd, dimY);
      ctx.moveTo(curEnd, dimY - 10); ctx.lineTo(curEnd, dimY + 10);
      ctx.stroke();

      const midDimX = (ROLL_X0 + curEnd) * 0.5;
      const formulaTxt = rollU > 0.96
        ? 'C = 2πr = 6.2831853 · r   [UNROLLED]'
        : `s(θ) = ∫₀^θ r dφ = ${(theta / Math.PI).toFixed(2)}πr`;
      ctx.font = `700 19px 'JetBrains Mono', monospace`;
      const fW = ctx.measureText(formulaTxt).width + 32;
      ctx.fillStyle = rollU > 0.96 ? '#DF3D7E' : '#111026';
      ctx.fillRect(midDimX - fW * 0.5, dimY - 16, fW, 32);
      ctx.fillStyle = '#F3F2F9'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(formulaTxt, midDimX, dimY + 1);

      // 左上角 CYCLOID 参数方程 & 右上角 CIRCUMFERENCE 双层反白标题
      ctx.textAlign = 'left'; ctx.textBaseline = 'top';
      ctx.fillStyle = '#F3F2F9'; ctx.font = `700 18px 'JetBrains Mono', monospace`; ctx.fillText('CYCLOID LOCUS', 64, 92);
      ctx.fillStyle = '#DFA94B'; ctx.font = `600 16px 'JetBrains Mono', monospace`;
      ctx.fillText('x(θ) = r(θ − sin θ)', 64, 122);
      ctx.fillText('y(θ) = r(1 − cos θ)', 64, 148);
      ctx.fillStyle = '#9D92F4'; ctx.fillText(`θ = ${(theta * 180 / Math.PI).toFixed(1)}°`, 64, 182);

      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      const bw = 540 * circPop;
      const bx0 = VW - 64 - bw;
      ctx.fillStyle = '#111026'; ctx.font = `400 78px 'Anton', sans-serif`;
      ctx.fillText('CIRCUMFERENCE', VW - 86, 168);
      if (circPop > 0.005) {
        ctx.save(); ctx.beginPath(); ctx.rect(bx0, 118, bw, 100); ctx.clip();
        ctx.fillStyle = '#111026'; ctx.fillRect(bx0, 118, bw, 94);
        ctx.fillStyle = '#DF3D7E'; ctx.fillRect(bx0, 212, bw, 6);
        ctx.fillStyle = '#F3F2F9'; ctx.font = `400 78px 'Anton', sans-serif`;
        ctx.fillText('CIRCUMFERENCE', VW - 86, 168);
        ctx.restore();
      }
      ctx.fillStyle = '#5B4CE6'; ctx.font = `700 20px 'JetBrains Mono', monospace`;
      ctx.fillText(`UNROLLING CIRCLE  //  2πr = ${(rollU * 6.283185).toFixed(4)}·r`, VW - 68, 246);
      ctx.restore();
    }

    // 2) 3C 左侧深靛单位圆机舱 & 右上 TANGENTS 斜块 & 坐标轴（在 mBC 期间从边缘丝滑滑入承接！）
    if (mBC > 0.01) {
      const dockSlide = easeOutQuart(smoothstep(0.18, 0.92, mBC));
      const dockX = lerp(-SINE_X0, 0, dockSlide);
      ctx.fillStyle = '#111026'; ctx.fillRect(dockX, 0, SINE_X0, VH);
      ctx.fillStyle = '#5B4CE6'; ctx.fillRect(dockX + SINE_X0 - 8, 0, 8, VH);
      drawHalftoneStrip(ctx, dockX + 48, 84, 320, 110, 16, 'rgba(243, 242, 249, 0.14)');

      // 右上 TANGENTS 斜块从右上角丝滑推进
      const topSlide = easeOutQuart(smoothstep(0.36, 0.96, mBC));
      ctx.save();
      ctx.translate(lerp(560, 0, topSlide), 0);
      ctx.fillStyle = '#111026';
      ctx.beginPath(); ctx.moveTo(1430, 0); ctx.lineTo(VW, 0); ctx.lineTo(VW, 274); ctx.lineTo(1525, 274); ctx.closePath(); ctx.fill();
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F3F2F9'; ctx.font = `400 78px 'Anton', sans-serif`; ctx.fillText('TANGENTS', VW - 52, 134);
      ctx.fillStyle = '#DFA94B'; ctx.font = `700 15px 'JetBrains Mono', monospace`; ctx.fillText('L(x) = f(x₀) + f\'(x₀)(x − x₀)', VW - 52, 204);
      ctx.fillStyle = '#9D92F4'; ctx.font = `900 24px 'Noto Sans SC', sans-serif`; ctx.fillText('随正弦切线起伏滑行', VW - 52, 246);
      ctx.restore();

      // 主舞台横轴与振幅极值辅助线
      ctx.save();
      ctx.globalAlpha = enter3C;
      ctx.strokeStyle = 'rgba(17, 16, 38, 0.35)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(SINE_X0, SINE_CY); ctx.lineTo(VW, SINE_CY); ctx.stroke();
      ctx.strokeStyle = 'rgba(91, 76, 230, 0.20)'; ctx.lineWidth = 1.4; ctx.setLineDash([8, 8]);
      ctx.beginPath();
      ctx.moveTo(SINE_X0, SINE_CY - SINE_AMP); ctx.lineTo(VW, SINE_CY - SINE_AMP);
      ctx.moveTo(SINE_X0, SINE_CY + SINE_AMP); ctx.lineTo(VW, SINE_CY + SINE_AMP);
      ctx.stroke(); ctx.setLineDash([]);
      // 积分竖条逐帧渐现
      ctx.strokeStyle = 'rgba(91, 76, 230, 0.14)'; ctx.lineWidth = 3;
      const ampCur = SINE_AMP * easeInOutCubic(smoothstep(0.18, 0.96, mBC));
      for (let x = SINE_X0 + 18; x < VW; x += 22) {
        const yy = SINE_CY - ampCur * Math.sin(SINE_K * (x - SINE_X0) - SINE_OMEGA * tau3C);
        ctx.beginPath(); ctx.moveTo(x, SINE_CY); ctx.lineTo(x, yy); ctx.stroke();
      }
      // 左侧文字说明
      ctx.textAlign = 'left'; ctx.fillStyle = '#F3F2F9'; ctx.font = `700 16px 'JetBrains Mono', monospace`;
      ctx.fillText('UNIT CIRCLE PROJECTION', dockX + 62, 250);
      ctx.fillStyle = '#9D92F4'; ctx.fillText('y(x,t) = A·sin(kx − ωt)', dockX + 62, 278);
      ctx.restore();
    }

    // 3) ★★★ 同源连续函数线变形①：2πr 展开的紫色直线 ──逐点无缝浮起泛波──► 奔涌正弦波！！ ★★★
    const unrolledLen = ROLL_R * theta;
    if (unrolledLen > 1) {
      const N_PTS = 180;
      const liftU = easeInOutCubic(clamp01(mBC / 0.85));      // 直线从 y=736 优雅抬升至 y=588 并向右铺展
      const waveU = easeInOutCubic(smoothstep(0.18, 1.0, mBC)); // 振幅从 0 平滑泛起为完整正弦波！

      // 次级鎏金伴飞谐波（随正弦泛波显现）
      if (waveU > 0.05) {
        ctx.strokeStyle = hexAlpha('#DFA94B', 0.38 * waveU); ctx.lineWidth = 2.2;
        ctx.beginPath();
        for (let i = 0; i <= N_PTS; i++) {
          const s = i / N_PTS;
          const x = lerp(ROLL_X0 + s * unrolledLen, SINE_X0 + s * (VW - SINE_X0), liftU);
          const y = lerp(ROLL_BASEY, SINE_CY, liftU) - SINE_AMP * 0.72 * waveU * Math.sin(SINE_K * (x - SINE_X0) - SINE_OMEGA * tau3C + 0.85);
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // 主星穹紫曲线（深靛外轮廓 + 星穹钴紫主干，从 3B 地面笔直粗线 100% 不断线扭动为 3C 正弦主曲线！）
      const buildMorphPath = () => {
        ctx.beginPath();
        for (let i = 0; i <= N_PTS; i++) {
          const s = i / N_PTS;
          const x = lerp(ROLL_X0 + s * unrolledLen, SINE_X0 + s * (VW - SINE_X0), liftU);
          const y = lerp(ROLL_BASEY, SINE_CY, liftU) - SINE_AMP * waveU * Math.sin(SINE_K * (x - SINE_X0) - SINE_OMEGA * tau3C);
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
      };
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.strokeStyle = '#111026'; ctx.lineWidth = lerp(18, 10, liftU); buildMorphPath(); ctx.stroke();
      ctx.strokeStyle = '#5B4CE6'; ctx.lineWidth = lerp(12, 5.5, liftU); buildMorphPath(); ctx.stroke();
      if (mBC < 0.5) {
        ctx.strokeStyle = hexAlpha('#DFA94B', 1 - mBC * 2); ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(ROLL_X0, ROLL_BASEY - 4.5); ctx.lineTo(ROLL_X0 + unrolledLen, ROLL_BASEY - 4.5); ctx.stroke();
      }
      ctx.lineCap = 'butt';
    }

    // 4) ★★★ 同源连续函数线变形②：玫红摆线拱桥 ──逐点平滑收拢拉直──► 单位圆水平投影红线！ ★★★
    if (theta > 0.01) {
      const steps = Math.max(12, Math.floor((theta / (Math.PI * 2)) * 200));
      const cycMorph = easeInOutCubic(mBC);
      const srcWaveY = lerp(ROLL_BASEY, waveY3C(SINE_X0), easeInOutCubic(smoothstep(0.18, 1.0, mBC)));
      ctx.strokeStyle = '#DF3D7E';
      ctx.lineWidth = lerp(6.5, 2.4, cycMorph);
      if (cycMorph > 0.72) ctx.setLineDash([6, 5]);
      ctx.beginPath();
      for (let s = 0; s <= steps; s++) {
        const frac = s / steps;
        const th = frac * theta;
        const bx = ROLL_X0 + ROLL_R * (th - Math.sin(th));
        const by = ROLL_BASEY - ROLL_R * (1 - Math.cos(th));
        const tx = lerp(upx, SINE_X0, frac);
        const ty = lerp(upy, srcWaveY, frac);
        const x = lerp(bx, tx, cycMorph);
        const y = lerp(by, ty, cycMorph);
        if (s === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // 5) ★★★ 同源几何变形③：右端星象滚轮 ──优雅弧线左移缩放──► 左侧单位圆发射器！ ★★★
    const curCx = lerp(cx3B, SINE_UX, eBC);
    // 稍微带一点上拱弧度避免撞底，丝滑优美！
    const curCy = lerp(cy3B, SINE_UY, eBC) - Math.sin(eBC * Math.PI) * 95;
    const curR = lerp(ROLL_R, SINE_UR, eBC);

    ctx.save();
    // 滚轮外环（在 3B 为虚线骨架，化为单位圆后转为实心星穹钴紫单位圆环！）
    if (eBC < 0.99) {
      ctx.strokeStyle = hexAlpha('#111026', 0.42 * (1 - eBC)); ctx.lineWidth = 3; ctx.setLineDash([8, 6]);
      ctx.beginPath(); ctx.arc(curCx, curCy, curR, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
    }
    if (eBC > 0.05) {
      ctx.strokeStyle = hexAlpha('#5B4CE6', eBC); ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(curCx, curCy, curR, 0, Math.PI * 2); ctx.stroke();
      drawAstrolabeDial(ctx, curCx, curCy, curR + 36, 60, SINE_OMEGA * tau3C * 0.25, hexAlpha('#F3F2F9', 0.24 * eBC), 1.4, 5);
      // 单位圆十字轴
      ctx.strokeStyle = hexAlpha('#F3F2F9', 0.22 * eBC); ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(curCx - curR - 22, curCy); ctx.lineTo(curCx + curR + 22, curCy);
      ctx.moveTo(curCx, curCy - curR - 22); ctx.lineTo(curCx, curCy + curR + 22);
      ctx.stroke();
    }

    // 滚轮内部深靛核盘与 8 根辐条（早一点淡出，让飞渡空中的圆环呈现出极度通透精致的星穹紫空心星象环！）
    const coreFade = 1 - smoothstep(0.0, 0.62, eBC);
    if (coreFade > 0.02) {
      ctx.save();
      ctx.globalAlpha = coreFade;
      ctx.fillStyle = 'rgba(17, 16, 38, 0.92)';
      ctx.beginPath(); ctx.arc(curCx, curCy, curR * 0.54, 0, Math.PI * 2); ctx.fill();
      drawAstrolabeDial(ctx, curCx, curCy, curR * 0.84, 48, theta, '#111026', 1.6, 4);
      drawAstrolabeDial(ctx, curCx, curCy, curR * 0.48, 24, theta, '#F3F2F9', 1.4, 3);
      for (let k = 0; k < 8; k++) {
        const a = Math.PI * 0.5 + theta + (k / 8) * Math.PI * 2;
        ctx.strokeStyle = k === 0 ? '#DF3D7E' : (k % 2 === 0 ? '#DFA94B' : 'rgba(17, 16, 38, 0.35)');
        ctx.lineWidth = k === 0 ? 4.2 : 1.8;
        ctx.beginPath(); ctx.moveTo(curCx, curCy); ctx.lineTo(curCx + Math.cos(a) * curR, curCy + Math.sin(a) * curR); ctx.stroke();
      }
      ctx.fillStyle = '#DFA94B'; drawStar4(ctx, curCx, curCy, 24, 5.5, theta); ctx.fill();
      ctx.restore();
    }

    // 尚未展开的剩余圆周紫带（物理正确方向：P(π/2 + θ) 顺时针绕顶绕右回到 C(π/2 + 2π)）
    const remArc = Math.max(0, Math.PI * 2 - theta);
    if (remArc > 0.015 && mBC < 0.05) {
      const startA = Math.PI * 0.5 + theta;
      const endA = Math.PI * 0.5 + Math.PI * 2;
      ctx.strokeStyle = '#111026'; ctx.lineWidth = 17; ctx.beginPath(); ctx.arc(curCx, curCy, curR, startA, endA); ctx.stroke();
      ctx.strokeStyle = '#5B4CE6'; ctx.lineWidth = 11; ctx.beginPath(); ctx.arc(curCx, curCy, curR, startA, endA); ctx.stroke();
      ctx.strokeStyle = '#DFA94B'; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(curCx, curCy, curR + 4.5, startA, endA); ctx.stroke();
    }

    // 旋转金色矢径 + 玫红追踪点（在 3B 为接触点/速度矢量，在 mBC 过程中直接演化为单位圆旋转矢径与红点！）
    if (mBC < 0.01) {
      ctx.fillStyle = '#111026'; ctx.beginPath(); ctx.arc(cx3B, ROLL_BASEY, 7, 0, Math.PI * 2); ctx.fill();
      if (theta > 0.06 && theta < Math.PI * 2 - 0.06) {
        ctx.strokeStyle = 'rgba(223, 169, 75, 0.72)'; ctx.lineWidth = 2; ctx.setLineDash([5, 5]);
        ctx.beginPath(); ctx.moveTo(cx3B, ROLL_BASEY); ctx.lineTo(px3B, py3B); ctx.stroke(); ctx.setLineDash([]);
        const vx = 1 - Math.cos(theta), vy = -Math.sin(theta);
        const vLen = Math.hypot(vx, vy) || 1;
        const aLen = 88 * clamp01(vLen * 0.65);
        const ax = px3B + (vx / vLen) * aLen, ay = py3B + (vy / vLen) * aLen;
        ctx.strokeStyle = '#DFA94B'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(px3B, py3B); ctx.lineTo(ax, ay); ctx.stroke();
        const ang = Math.atan2(vy, vx);
        ctx.fillStyle = '#DFA94B'; ctx.beginPath(); ctx.moveTo(ax, ay);
        ctx.lineTo(ax - Math.cos(ang - 0.42) * 16, ay - Math.sin(ang - 0.42) * 16);
        ctx.lineTo(ax - Math.cos(ang + 0.42) * 16, ay - Math.sin(ang + 0.42) * 16); ctx.closePath(); ctx.fill();
      }
      ctx.fillStyle = '#111026'; ctx.beginPath(); ctx.arc(px3B, py3B, 12, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#DF3D7E'; drawStar4(ctx, px3B, py3B, 16, 4.2, theta * 1.5); ctx.fill();
    } else {
      // 平滑过渡为单位圆矢径与动点
      const curPx = lerp(px3B, upx, eBC);
      const curPy = lerp(py3B, upy, eBC);
      ctx.strokeStyle = '#DFA94B'; ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.moveTo(curCx, curCy); ctx.lineTo(curPx, curPy); ctx.stroke();
      ctx.fillStyle = '#DF3D7E'; ctx.beginPath(); ctx.arc(curPx, curPy, lerp(11, 8, eBC), 0, Math.PI * 2); ctx.fill();
      if (eBC > 0.5) {
        ctx.fillStyle = hexAlpha('#F3F2F9', (eBC - 0.5) * 2);
        const srcY = lerp(ROLL_BASEY, waveY3C(SINE_X0), easeInOutCubic(smoothstep(0.18, 1.0, mBC)));
        ctx.beginPath(); ctx.arc(SINE_X0, srcY, 7, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.restore();

    // 6) mBC 后半段 (0.55 → 1.0)：鎏金切线长杆从正弦起步点 x=585 丝滑伸展成形，准备接住少女！
    if (mBC > 0.52) {
      const rodGrow = easeOutQuart(smoothstep(0.52, 1.0, mBC));
      const rx = 585;
      const ampCur = SINE_AMP * easeInOutCubic(smoothstep(0.18, 1.0, mBC));
      const ry = SINE_CY - ampCur * Math.sin(SINE_K * (rx - SINE_X0) - SINE_OMEGA * tau3C);
      const sl = -ampCur * SINE_K * Math.cos(SINE_K * (rx - SINE_X0) - SINE_OMEGA * tau3C);
      const halfL = 410 * rodGrow;
      ctx.save();
      ctx.translate(rx, ry);
      ctx.save();
      ctx.rotate(Math.atan(sl));
      ctx.fillStyle = '#111026'; ctx.fillRect(-halfL, -5, halfL * 2, 12);
      ctx.fillStyle = '#DFA94B'; ctx.fillRect(-halfL, -3.5, halfL * 2, 7);
      ctx.restore();
      ctx.fillStyle = '#111026'; ctx.beginPath(); ctx.arc(0, 0, 11 * rodGrow, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#DF3D7E'; drawStar4(ctx, 0, 0, 17 * rodGrow, 4.4 * rodGrow, tau3C * 4.5); ctx.fill();
      ctx.restore();

      // 左侧实时微积分读数同步亮起
      ctx.save();
      ctx.globalAlpha = rodGrow;
      ctx.textAlign = 'left'; ctx.fillStyle = '#F3F2F9'; ctx.font = `700 17px 'JetBrains Mono', monospace`;
      ctx.fillText('CALCULUS // LIVE TANGENT', 62, VH - 196);
      ctx.fillStyle = '#DFA94B'; ctx.fillText(`x₀ = ${rx.toFixed(0)} px   y₀ = ${ry.toFixed(0)} px`, 62, VH - 164);
      ctx.fillStyle = '#DF3D7E'; ctx.fillText(`f'(x₀) = ${(-sl).toFixed(3)}   θ = ${(-Math.atan(sl) * 180 / Math.PI).toFixed(1)}°`, 62, VH - 134);
      ctx.restore();
    }

    ctx.restore();
  }

  // =========================================================================
  // ★★★ 连续函数曲线交响核心 ②：Ch 03C 正弦切线滑行 (37.40 → 40.42s) + 3C→3D 正弦拉直奔向无穷形变 (40.42 → 41.05s) ★★★
  // =========================================================================
  function draw3C_and_MorphCD(ctx, t) {
    const dur = 40.706 - SINE_T0;
    const tau = t - SINE_T0;
    const girlEnter = easeOutCubic(smoothstep(37.65, 38.08, t));
    const tanPop = easeOutQuart(smoothstep(40.02, 40.32, t));

    // mCD: 0 (40.42s 前纯 3C) -> 1 (41.05s 完全融入 3D，正弦拉直成无穷射线、TANGENTS 玫红块垂落成 2^53 界限红柱！)
    const mCD = clamp01((t - 40.42) / (41.05 - 40.42));
    const eCD = easeInOutCubic(mCD);
    const flattenU = easeInOutCubic(smoothstep(0.0, 0.72, mCD));
    const A = SINE_AMP * (1 - flattenU); // 正弦振幅丝滑归零拉直为奔向无穷的直线！

    const waveY = (x) => SINE_CY - A * Math.sin(SINE_K * (x - SINE_X0) - SINE_OMEGA * tau);
    const waveSlope = (x) => -A * SINE_K * Math.cos(SINE_K * (x - SINE_X0) - SINE_OMEGA * tau);

    const slideLin = clamp01((tau - 0.33) / (40.42 - (SINE_T0 + 0.33))); // 37.40s 起刚好接上 x=585 零跳变！
    const slideU = easeInOutSine(slideLin);
    const riderX = lerp(585, 1385, slideU);
    const riderY = waveY(riderX);
    const slope = waveSlope(riderX);
    const tanAngle = Math.atan(slope);

    ctx.save();
    ctx.fillStyle = '#F3F2F9'; ctx.fillRect(0, 0, VW, VH);

    // 1) 正交数学网格柔和过渡为 3D 的 30° 轴测工程网！
    const gridA3C = 0.085 * (1 - eCD);
    if (gridA3C > 0.004) {
      ctx.strokeStyle = hexAlpha('#5B4CE6', gridA3C); ctx.lineWidth = 1.2;
      for (let x = 96; x < VW; x += 96) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, VH); ctx.stroke(); }
      for (let y = 96; y < VH; y += 96) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(VW, y); ctx.stroke(); }
    }
    if (eCD > 0.02) {
      ctx.strokeStyle = hexAlpha('#5B4CE6', 0.09 * eCD); ctx.lineWidth = 1.2;
      for (let i = -14; i <= 26; i++) {
        ctx.beginPath(); ctx.moveTo(i * 90, 0); ctx.lineTo(i * 90 + VH * 1.732, VH); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(i * 90, VH); ctx.lineTo(i * 90 + VH * 1.732, 0); ctx.stroke();
      }
    }

    // 2) 3D 轴测方梁与无穷奔流颗粒在 mCD 后半段从拉直的射线里渐现！
    if (mCD > 0.25) {
      const enter3D = easeOutCubic(smoothstep(0.25, 1.0, mCD));
      ctx.save();
      ctx.globalAlpha = enter3D;
      const u3D = clamp01((t - 40.706) / (44.452 - 40.706));
      const drift = u3D * 90;
      const slideIn = (1 - enter3D) * -140;
      drawIsoBox(ctx, 180 + drift * 0.5 + slideIn, 760, 400, 108, 56, '#E3E0F5', '#111026', '#5B4CE6');
      drawIsoBox(ctx, 410 + drift * 0.8 + slideIn, 255, 96, 380, 52, '#DF3D7E', '#111026', '#981F52');
      drawIsoBox(ctx, 635 + drift * 0.4 + slideIn, 725, 290, 125, 44, '#111026', '#5B4CE6', '#2A255E');
      drawIsoBox(ctx, 210 + drift * 0.6 + slideIn, 350, 260, 74, 34, '#DFA94B', '#111026', '#9F7428');

      const wallX = 1280;
      for (let k = 0; k < 16; k++) {
        const yy = 124 + k * 54;
        const speed = 0.5 + (k % 5) * 0.14;
        const rawX = ((u3D * speed + hash1(k * 13.7)) % 1.0);
        const reach = (1 - Math.exp(-rawX * 4.2)) * (wallX - 120);
        const barLen = 110 + Math.round(hash1(k * 7.3) * 260);
        const endX = Math.min(wallX - 18, 90 + reach);
        ctx.fillStyle = k % 4 === 0 ? '#5B4CE6' : k % 7 === 0 ? '#DFA94B' : '#111026';
        ctx.fillRect(Math.max(60, endX - barLen), yy, Math.min(barLen, endX - 60), k % 3 === 0 ? 18 : 7);
      }
      ctx.restore();
    }

    // 3) 左侧深靛单位圆机舱（在 mCD 期间平滑向左退幕！）
    const dockShift = -SINE_X0 * easeInOutCubic(smoothstep(0.05, 0.78, mCD));
    if (dockShift > -SINE_X0 + 2) {
      ctx.save();
      ctx.translate(dockShift, 0);
      ctx.fillStyle = '#111026'; ctx.fillRect(0, 0, SINE_X0, VH);
      ctx.fillStyle = '#5B4CE6'; ctx.fillRect(SINE_X0 - 8, 0, 8, VH);
      drawHalftoneStrip(ctx, 48, 84, 320, 110, 16, 'rgba(243, 242, 249, 0.14)');

      const unitAngle = -SINE_OMEGA * tau;
      const upx = SINE_UX + Math.cos(unitAngle) * SINE_UR;
      const upy = SINE_UY - Math.sin(unitAngle) * SINE_UR;
      drawAstrolabeDial(ctx, SINE_UX, SINE_UY, SINE_UR + 36, 60, SINE_OMEGA * tau * 0.25, 'rgba(243, 242, 249, 0.24)', 1.4, 5);
      ctx.strokeStyle = '#5B4CE6'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(SINE_UX, SINE_UY, SINE_UR, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = 'rgba(243, 242, 249, 0.22)'; ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(SINE_UX - SINE_UR - 22, SINE_UY); ctx.lineTo(SINE_UX + SINE_UR + 22, SINE_UY);
      ctx.moveTo(SINE_UX, SINE_UY - SINE_UR - 22); ctx.lineTo(SINE_UX, SINE_UY + SINE_UR + 22);
      ctx.stroke();
      ctx.strokeStyle = '#DFA94B'; ctx.lineWidth = 3.2; ctx.beginPath(); ctx.moveTo(SINE_UX, SINE_UY); ctx.lineTo(upx, upy); ctx.stroke();
      ctx.strokeStyle = '#DF3D7E'; ctx.lineWidth = 2.4; ctx.setLineDash([6, 5]);
      ctx.beginPath(); ctx.moveTo(upx, upy); ctx.lineTo(SINE_X0, waveY(SINE_X0)); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = '#DF3D7E'; ctx.beginPath(); ctx.arc(upx, upy, 8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#F3F2F9'; ctx.beginPath(); ctx.arc(SINE_X0, waveY(SINE_X0), 7, 0, Math.PI * 2); ctx.fill();

      ctx.textAlign = 'left'; ctx.fillStyle = '#F3F2F9'; ctx.font = `700 16px 'JetBrains Mono', monospace`;
      ctx.fillText('UNIT CIRCLE PROJECTION', 62, 250);
      ctx.fillStyle = '#9D92F4'; ctx.fillText('y(x,t) = A·sin(kx − ωt)', 62, 278);

      ctx.fillStyle = '#F3F2F9'; ctx.font = `700 17px 'JetBrains Mono', monospace`;
      ctx.fillText('CALCULUS // LIVE TANGENT', 62, VH - 196);
      ctx.fillStyle = '#DFA94B'; ctx.fillText(`x₀ = ${riderX.toFixed(0)} px   y₀ = ${riderY.toFixed(0)} px`, 62, VH - 164);
      ctx.fillStyle = '#DF3D7E'; ctx.fillText(`f'(x₀) = ${(-slope).toFixed(3)}   θ = ${(-tanAngle * 180 / Math.PI).toFixed(1)}°`, 62, VH - 134);
      ctx.restore();
    }

    // 4) 主正弦波（在 mCD 期间拉直向左延伸，且右端严丝合缝顶死在左移垂落的玫红界限柱上！）
    const curWallLeft = tanPop > 0.005 ? lerp(VW - 36 - 340 * tanPop, 1280, eCD) - 10 * eCD : 1270;
    const sineAlpha = 1 - smoothstep(0.68, 1.0, mCD);
    if (sineAlpha > 0.01) {
      ctx.save();
      ctx.globalAlpha = sineAlpha;
      const startX = Math.max(60, SINE_X0 + dockShift);
      const endX = mCD > 0.05 ? Math.min(VW, curWallLeft) : VW;

      ctx.strokeStyle = 'rgba(17, 16, 38, 0.35)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(startX, SINE_CY); ctx.lineTo(endX, SINE_CY); ctx.stroke();

      if (1 - flattenU > 0.05) {
        ctx.strokeStyle = hexAlpha('#5B4CE6', 0.20 * (1 - flattenU)); ctx.lineWidth = 1.4; ctx.setLineDash([8, 8]);
        ctx.beginPath();
        ctx.moveTo(startX, SINE_CY - A); ctx.lineTo(endX, SINE_CY - A);
        ctx.moveTo(startX, SINE_CY + A); ctx.lineTo(endX, SINE_CY + A);
        ctx.stroke(); ctx.setLineDash([]);

        ctx.strokeStyle = hexAlpha('#5B4CE6', 0.14 * (1 - flattenU)); ctx.lineWidth = 3;
        for (let x = startX + 18; x < endX; x += 22) {
          ctx.beginPath(); ctx.moveTo(x, SINE_CY); ctx.lineTo(x, waveY(x)); ctx.stroke();
        }
      }

      // 6 根历史切线包络琴弦
      if (mCD < 0.5) {
        for (let h = 1; h <= 6; h++) {
          const prevX = riderX - h * 58;
          if (prevX < startX + 20) continue;
          const py = waveY(prevX);
          const pa = Math.atan(waveSlope(prevX));
          const ha = (1 - h / 7) * 0.36 * (1 - mCD * 2);
          ctx.save(); ctx.translate(prevX, py); ctx.rotate(pa);
          ctx.strokeStyle = hexAlpha('#DFA94B', ha); ctx.lineWidth = 2.2;
          ctx.beginPath(); ctx.moveTo(-260, 0); ctx.lineTo(260, 0); ctx.stroke();
          ctx.fillStyle = hexAlpha('#DF3D7E', ha * 1.4); ctx.beginPath(); ctx.arc(0, 0, 4.5, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        }
      }

      ctx.strokeStyle = hexAlpha('#DFA94B', 0.38 * (1 - flattenU)); ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let x = startX; x <= endX; x += 8) {
        const y = SINE_CY - A * 0.72 * Math.sin(SINE_K * (x - SINE_X0) - SINE_OMEGA * tau + 0.85);
        if (x === startX) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();

      ctx.strokeStyle = '#111026'; ctx.lineWidth = 10;
      ctx.beginPath();
      for (let x = startX; x <= endX; x += 6) {
        const y = waveY(x);
        if (x === startX) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();

      ctx.strokeStyle = '#5B4CE6'; ctx.lineWidth = 5.5;
      ctx.beginPath();
      for (let x = startX; x <= endX; x += 6) {
        const y = waveY(x);
        if (x === startX) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();
    }

    // 5) 导数斜率三角形 + 鎏金切线滑杆 + 缩小精准坐实少女（在 mCD 期间优雅退隐交接给 3D！）
    const riderFade = 1 - smoothstep(0.0, 0.52, mCD);
    if (riderFade > 0.01) {
      ctx.save();
      ctx.globalAlpha = riderFade;

      const triDx = 128, triDy = slope * triDx;
      ctx.strokeStyle = 'rgba(223, 61, 126, 0.65)'; ctx.lineWidth = 2.2; ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.moveTo(riderX, riderY); ctx.lineTo(riderX + triDx, riderY); ctx.lineTo(riderX + triDx, riderY + triDy); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#DF3D7E'; ctx.font = `700 14px 'JetBrains Mono', monospace`;
      ctx.textAlign = 'left'; ctx.fillText(`dy/dx = ${(-slope).toFixed(2)}`, riderX + triDx + 10, riderY + triDy * 0.5);

      ctx.save();
      ctx.translate(riderX, riderY);
      ctx.save();
      ctx.rotate(tanAngle);
      ctx.fillStyle = '#111026'; ctx.fillRect(-410, -5, 820, 12);
      ctx.fillStyle = '#DFA94B'; ctx.fillRect(-410, -3.5, 820, 7);
      ctx.strokeStyle = 'rgba(223, 61, 126, 0.72)'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 72); ctx.stroke();
      for (const sx of [-390, -260, -130, 130, 260, 390]) {
        ctx.fillStyle = '#111026'; ctx.fillRect(sx - 1.5, -10, 3, 20);
      }
      ctx.restore();

      if (girlEnter > 0.005) {
        const sp = printBank.get('v4_05_sit_tangent', 'starlight');
        const spTint = printBank.get('v4_05_sit_tangent', 'solidTint');
        if (sp) {
          const targetH = 412 * lerp(0.86, 1.0, girlEnter);
          const sc = targetH / sp.height;
          const dw = sp.width * sc, dh = sp.height * sc;
          const ax = dw * 0.54, ay = dh * 0.608;
          ctx.save();
          ctx.rotate(tanAngle * 0.80);
          ctx.globalAlpha = girlEnter * riderFade;
          if (spTint) {
            ctx.save(); ctx.globalAlpha = girlEnter * riderFade * 0.44;
            ctx.drawImage(spTint, -ax - 18, -ay + 5, dw, dh);
            ctx.restore();
          }
          ctx.drawImage(sp, -ax, -ay, dw, dh);
          ctx.restore();
        }
      }

      ctx.fillStyle = '#111026'; ctx.beginPath(); ctx.arc(0, 0, 11, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#DF3D7E'; drawStar4(ctx, 0, 0, 17, 4.4, tau * 4.5); ctx.fill();
      for (let p = 0; p < 7; p++) {
        const age = ((tau * 2.4 + p * 0.19) % 1);
        const px2 = -Math.cos(tanAngle) * (35 + age * 220) + Math.sin(p * 12.3) * 18;
        const py2 = -Math.sin(tanAngle) * (35 + age * 220) + (age * age) * 28;
        ctx.fillStyle = p % 2 === 0 ? hexAlpha('#DFA94B', (1 - age) * riderFade) : hexAlpha('#DF3D7E', (1 - age) * riderFade);
        drawStar4(ctx, px2, py2, (1 - age) * 11, (1 - age) * 2.8, age * 4); ctx.fill();
      }
      ctx.restore();
      ctx.restore();
    }

    // 6) 右上深靛 TANGENTS 斜块：mCD 时深靛块退场，里面的玫红重音色块直接左滑并垂直拉长成 3D 的 2^53 界限红柱！
    const cardOut = 1 - smoothstep(0.0, 0.45, mCD);
    if (cardOut > 0.01) {
      ctx.save();
      ctx.globalAlpha = cardOut;
      ctx.fillStyle = '#111026';
      ctx.beginPath(); ctx.moveTo(1430, 0); ctx.lineTo(VW, 0); ctx.lineTo(VW, 274); ctx.lineTo(1525, 274); ctx.closePath(); ctx.fill();
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F3F2F9'; ctx.font = `400 78px 'Anton', sans-serif`; ctx.fillText('TANGENTS', VW - 52, 134);
      ctx.fillStyle = '#DFA94B'; ctx.font = `700 15px 'JetBrains Mono', monospace`; ctx.fillText('L(x) = f(x₀) + f\'(x₀)(x − x₀)', VW - 52, 204);
      ctx.fillStyle = '#9D92F4'; ctx.font = `900 24px 'Noto Sans SC', sans-serif`; ctx.fillText('随正弦切线起伏滑行', VW - 52, 246);
      ctx.restore();
    }

    // 同源变形的玫红块：在 3C 为 TANGENTS 重音条 (1544, 88, 340, 92) ──► 在 mCD 期间平滑变为 3D 界限巨柱 (1280, 0, 152, VH)！
    if (tanPop > 0.005) {
      const rx = lerp(VW - 36 - 340 * tanPop, 1280, eCD);
      const ry = lerp(88, 0, eCD);
      const rw = lerp(340 * tanPop, 152, eCD);
      const rh = lerp(92, VH, easeOutQuart(smoothstep(0.08, 0.96, mCD)));
      ctx.fillStyle = '#DF3D7E'; ctx.fillRect(rx, ry, rw, rh);
      if (eCD > 0.1) {
        ctx.fillStyle = '#111026'; ctx.fillRect(rx - 10 * eCD, ry, 10 * eCD, rh);
      }
      if (cardOut > 0.02) {
        ctx.save(); ctx.beginPath(); ctx.rect(rx, ry, rw, rh); ctx.clip();
        ctx.globalAlpha = cardOut;
        ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
        ctx.fillStyle = '#F3F2F9'; ctx.font = `400 78px 'Anton', sans-serif`;
        ctx.fillText('TANGENTS', VW - 52, 134);
        ctx.restore();
      }
      if (eCD > 0.45) {
        ctx.save();
        ctx.globalAlpha = smoothstep(0.45, 0.92, eCD);
        ctx.translate(rx + rw * 0.5, VH * 0.5); ctx.rotate(-Math.PI / 2);
        ctx.fillStyle = '#F3F2F9'; ctx.font = `400 66px 'Anton', sans-serif`;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('LIMITATIONS  //  2^53 + 1 === 2^53', 0, 0);
        ctx.restore();
      }
    }

    // 3D 最右栏注脚在 mCD 末段轻盈浮现
    if (mCD > 0.45) {
      ctx.save();
      ctx.globalAlpha = smoothstep(0.45, 1.0, mCD);
      ctx.textAlign = 'left'; ctx.fillStyle = '#111026';
      ctx.font = `400 68px 'Anton', sans-serif`;
      ctx.fillText('PROUN', 1475, 210); ctx.fillText('BOUNDARY', 1475, 286);
      ctx.font = `700 18px 'JetBrains Mono', monospace`;
      ctx.fillStyle = '#DF3D7E'; ctx.fillText('IEEE-754 FLOAT64', 1475, 360);
      ctx.fillStyle = '#111026'; ctx.fillText('9,007,199,254,740,991', 1475, 392);
      ctx.fillStyle = '#5B4CE6'; ctx.fillText('CONTEXT_LIMIT', 1475, 456);
      ctx.fillStyle = '#111026'; ctx.fillText('1,000,000 TOKENS', 1475, 488);
      ctx.font = `900 34px 'Noto Sans SC', sans-serif`;
      ctx.fillText('奔赴无穷', 1475, 836);
      ctx.fillStyle = '#DF3D7E'; ctx.fillText('止于你之界限', 1475, 886);
      ctx.restore();
    }

    ctx.restore();
  }

  function draw3D(ctx, t) {
    const u = clamp01((t - 40.706) / (44.452 - 40.706));
    ctx.save();
    ctx.fillStyle = '#F3F2F9'; ctx.fillRect(0, 0, VW, VH);

    ctx.strokeStyle = 'rgba(91, 76, 230, 0.09)'; ctx.lineWidth = 1.2;
    for (let i = -14; i <= 26; i++) {
      ctx.beginPath(); ctx.moveTo(i * 90, 0); ctx.lineTo(i * 90 + VH * 1.732, VH); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(i * 90, VH); ctx.lineTo(i * 90 + VH * 1.732, 0); ctx.stroke();
    }

    const drift = u * 90;
    drawIsoBox(ctx, 180 + drift * 0.5, 760, 400, 108, 56, '#E3E0F5', '#111026', '#5B4CE6');
    drawIsoBox(ctx, 410 + drift * 0.8, 255, 96, 380, 52, '#DF3D7E', '#111026', '#981F52');
    drawIsoBox(ctx, 635 + drift * 0.4, 725, 290, 125, 44, '#111026', '#5B4CE6', '#2A255E');
    drawIsoBox(ctx, 210 + drift * 0.6, 350, 260, 74, 34, '#DFA94B', '#111026', '#9F7428');

    const wallX = 1280;
    for (let k = 0; k < 16; k++) {
      const yy = 124 + k * 54;
      const speed = 0.5 + (k % 5) * 0.14;
      const rawX = ((u * speed + hash1(k * 13.7)) % 1.0);
      const reach = (1 - Math.exp(-rawX * 4.2)) * (wallX - 120);
      const barLen = 110 + Math.round(hash1(k * 7.3) * 260);
      const endX = Math.min(wallX - 18, 90 + reach);
      ctx.fillStyle = k % 4 === 0 ? '#5B4CE6' : k % 7 === 0 ? '#DFA94B' : '#111026';
      ctx.fillRect(Math.max(60, endX - barLen), yy, Math.min(barLen, endX - 60), k % 3 === 0 ? 18 : 7);
    }

    const ptCols = ['#111026', '#5B4CE6', '#DF3D7E', '#DFA94B'];
    for (let i = 0; i < 420; i++) {
      const pt = pts2D[i];
      const prog = (pt.phaseX + u * (0.65 + (i % 6) * 0.08)) % 1.0;
      const x = 60 + (1 - Math.exp(-prog * 4.5)) * (wallX - 72);
      const y = VH * 0.5 + pt.laneY;
      ctx.fillStyle = ptCols[pt.colKind]; ctx.fillRect(x, y, 6, 6);
    }

    ctx.fillStyle = '#DF3D7E'; ctx.fillRect(wallX, 0, 152, VH);
    ctx.fillStyle = '#111026'; ctx.fillRect(wallX - 10, 0, 10, VH);

    ctx.save();
    ctx.translate(wallX + 76, VH * 0.5); ctx.rotate(-Math.PI / 2);
    ctx.fillStyle = '#F3F2F9'; ctx.font = `400 66px 'Anton', sans-serif`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('LIMITATIONS  //  2^53 + 1 === 2^53', 0, 0);
    ctx.restore();

    ctx.textAlign = 'left'; ctx.fillStyle = '#111026';
    ctx.font = `400 68px 'Anton', sans-serif`;
    ctx.fillText('PROUN', 1475, 210); ctx.fillText('BOUNDARY', 1475, 286);
    ctx.font = `700 18px 'JetBrains Mono', monospace`;
    ctx.fillStyle = '#DF3D7E'; ctx.fillText('IEEE-754 FLOAT64', 1475, 360);
    ctx.fillStyle = '#111026'; ctx.fillText('9,007,199,254,740,991', 1475, 392);
    ctx.fillStyle = '#5B4CE6'; ctx.fillText('CONTEXT_LIMIT', 1475, 456);
    ctx.fillStyle = '#111026'; ctx.fillText('1,000,000 TOKENS', 1475, 488);
    ctx.font = `900 34px 'Noto Sans SC', sans-serif`;
    ctx.fillText('奔赴无穷', 1475, 836);
    ctx.fillStyle = '#DF3D7E'; ctx.fillText('止于你之界限', 1475, 886);
    ctx.restore();
  }

  // =========================================================================
  // 元数据路由（精准踩点 lyrics.json，全段 100% 纯平面 has3D: false）
  // =========================================================================
  function render3D(t) {
    if (t < 0) return { has3D: false, sub: '00', isLight: false, bgColor: '#0A0B10', suppressPill: true, suppressLyrics: true };
    if (t < 3.873) return { has3D: false, sub: '1A', isLight: true, bgColor: '#EAEAF0', suppressLyrics: t >= 2.92, lyricOpts: { layout: 'lowerHero', y: VH - 134, accent: '#111026' } };
    if (t < 7.446) return { has3D: false, sub: '1B', isLight: false, bgColor: '#0D0E15', suppressLyrics: t >= 6.38, lyricOpts: { layout: 'leftStack', x: 76, y: 868, maxW: 940, accent: '#DFA94B' } };
    if (t < 11.095) return { has3D: false, sub: '1C', isLight: true, bgColor: '#EAEAF0', suppressLyrics: t >= 10.091, lyricOpts: { layout: 'lowerHero', y: VH - 136, accent: '#111026' } };
    if (t < 15.8) return { has3D: false, sub: '1D', isLight: false, bgColor: '#0A0B12', suppressLyrics: t >= 13.891, lyricOpts: { layout: 'rightStack', x: VW - 78, y: 230, maxW: 620, accent: '#DFA94B' } };
    if (t < 18.6) return { has3D: false, sub: '2A', isLight: false, bgColor: '#0B0A1D', suppressLyrics: true };
    if (t < 20.1) return { has3D: false, sub: '2B', isLight: false, bgColor: '#5B4CE6', suppressLyrics: true };
    if (t < 23.3) return { has3D: false, sub: '2C1', isLight: true, bgColor: '#F3F2F9', suppressLyrics: true };
    if (t < 26.5) return { has3D: false, sub: '2C2', isLight: false, bgColor: '#111026', suppressLyrics: true };
    if (t < 29.709) return { has3D: false, sub: '2C3', isLight: true, bgColor: '#F3F2F9', suppressLyrics: true };
    if (t < 33.412) return { has3D: false, sub: '3A', isLight: false, bgColor: '#0E0D22', suppressLyrics: false, lyricOpts: { layout: 'rightStack', x: VW - 78, y: 460, maxW: 560, accent: '#DFA94B' } };
    if (t < 37.067) return { has3D: false, sub: '3B', isLight: true, bgColor: '#F3F2F9', suppressLyrics: false, lyricOpts: { layout: 'leftStack', x: 78, y: 868, maxW: 1120, accent: '#5B4CE6' } };
    if (t < 40.706) return { has3D: false, sub: '3C', isLight: true, bgColor: '#F3F2F9', suppressLyrics: false, lyricOpts: { layout: 'rightStack', x: VW - 78, y: 868, maxW: 960, accent: '#DF3D7E' } };
    return { has3D: false, sub: '3D', isLight: true, bgColor: '#F3F2F9', suppressLyrics: false, lyricOpts: { layout: 'leftStack', x: 78, y: 868, maxW: 1180, accent: '#DF3D7E' } };
  }

  // =========================================================================
  // 主前层总调度器：将全 11 处转场全部升级为构成主义几何幕帘 / 数学函数线条同源形变！
  // =========================================================================
  function renderFront2D(ctx, t, audio, pal, meta) {
    let cropLabel = 'V4 // STARLIGHT CONSTRUCTIVISM';
    let cropLight = !!meta.isLight;
    let cropAlpha = 1;

    // --- 转场 ①：00 → 1A (-0.18 → +0.34s) 中心白线上下对开纸幕露出精密天文罗盘 ---
    if (t < -0.18) {
      draw00(ctx, t);
      cropLabel = '00 // CONSTRUCTIVIST BOOT'; cropLight = false;
      cropAlpha = easeOutCubic(smoothstep(-2.95, -2.1, t));
    } else if (t < 0.34) {
      const p = easeInOutCubic((t + 0.18) / (0.34 + 0.18));
      draw00(ctx, t);
      const halfH = (VH * 0.5 + 8) * p;
      ctx.save();
      ctx.beginPath(); ctx.rect(0, VH * 0.5 - halfH, VW, halfH * 2); ctx.clip();
      draw1A(ctx, Math.max(0, t));
      ctx.restore();
      // 上下对开门锋白线
      ctx.fillStyle = '#ECEEF4';
      ctx.fillRect(0, VH * 0.5 - halfH - 2, VW, 4);
      ctx.fillRect(0, VH * 0.5 + halfH - 2, VW, 4);
      cropLabel = '01A // POWER_LINE'; cropLight = p > 0.5;
    }

    // --- 转场 ②：1A → 1B (3.55 → 4.02s) PROTECTION 装甲黑梁扩张并倾斜吞没为棋盘空间 ---
    else if (t < 3.55) {
      draw1A(ctx, t);
      cropLabel = '01A // POWER_LINE'; cropLight = true;
    } else if (t < 4.02) {
      const p = easeInOutCubic((t - 3.55) / (4.02 - 3.55));
      draw1A(ctx, t);
      ctx.save();
      ctx.translate(VW * 0.5, VH * 0.49);
      ctx.rotate(-0.18 * p);
      const h = lerp(172, VH * 1.45, p);
      ctx.beginPath(); ctx.rect(-VW * 0.85, -h * 0.5, VW * 1.7, h); ctx.clip();
      ctx.rotate(0.18 * p);
      ctx.translate(-VW * 0.5, -VH * 0.49);
      draw1B(ctx, t);
      ctx.restore();
      // 扩张黑梁双银边
      ctx.save(); ctx.translate(VW * 0.5, VH * 0.49); ctx.rotate(-0.18 * p);
      const h2 = lerp(172, VH * 1.45, p);
      ctx.fillStyle = '#EAEAF0';
      ctx.fillRect(-VW * 0.85, -h2 * 0.5 - 3, VW * 1.7, 5);
      ctx.fillRect(-VW * 0.85, h2 * 0.5 - 2, VW * 1.7, 5);
      ctx.restore();
      cropLabel = p < 0.5 ? '01A // POWER_LINE' : '01B // CHESS MATRIX'; cropLight = p < 0.5;
    }

    // --- 转场 ③：1B → 1C (7.12 → 7.58s) 1B 右侧纸白信息栏向左丝滑推展成 1C 瑞士网格 ---
    else if (t < 7.12) {
      draw1B(ctx, t);
      cropLabel = '01B // CHESS MATRIX'; cropLight = false;
    } else if (t < 7.58) {
      const p = easeInOutCubic((t - 7.12) / (7.58 - 7.12));
      draw1B(ctx, t);
      const edgeX = lerp(1320, -16, p);
      ctx.save();
      ctx.beginPath(); ctx.rect(edgeX, 0, VW - edgeX + 20, VH); ctx.clip();
      draw1C(ctx, t);
      ctx.restore();
      ctx.fillStyle = '#11121C'; ctx.fillRect(edgeX, 0, 12, VH);
      cropLabel = p < 0.5 ? '01B // CHESS MATRIX' : '01C // PARAMETER GRID'; cropLight = p >= 0.5;
    }

    // --- 转场 ④：1C → 1D (10.76 → 11.24s) 1C 顶栏 100% 满载黑梁垂落化夜空、罗盘反白化满月 ---
    else if (t < 10.76) {
      draw1C(ctx, t);
      cropLabel = '01C // PARAMETER GRID'; cropLight = true;
    } else if (t < 11.24) {
      const p = easeInOutCubic((t - 10.76) / (11.24 - 10.76));
      draw1C(ctx, t);
      const dropY = lerp(310, VH + 16, p);
      ctx.save();
      ctx.beginPath(); ctx.rect(0, 0, VW, dropY); ctx.clip();
      draw1D(ctx, t);
      ctx.restore();
      ctx.fillStyle = '#ECEEF4'; ctx.fillRect(0, dropY - 4, VW, 4);
      // 跨镜反白变大的中央罗盘 → 1D 升月平滑承接
      if (p < 0.75) {
        const mp = p / 0.75;
        ctx.fillStyle = '#ECEEF4';
        ctx.beginPath();
        ctx.arc(lerp(1060, VW * 0.54, mp), lerp(545, 615, mp), lerp(108, 230, mp), 0, Math.PI * 2);
        ctx.fill();
      }
      cropLabel = p < 0.5 ? '01C // PARAMETER GRID' : '01D // NEW WORLD HORIZON'; cropLight = p < 0.5;
    }

    // --- 转场 ⑤：1D → 2A (15.10 → 15.80s) 跨镜同一轮满月平滑移心缩放零硬切接力！ ---
    else if (t < 15.80) {
      draw1D(ctx, t);
      cropLabel = '01D // NEW WORLD HORIZON'; cropLight = false;
    }

    // --- 转场 ⑥：2A → 2B (18.36 → 18.74s) 34° 星穹钴紫构成主义斜刃劈出主视觉海报 ---
    else if (t < 18.36) {
      draw2A(ctx, t);
      cropLabel = '02A // AWAKENING  ·  3-INK REVEAL'; cropLight = false;
    } else if (t < 18.74) {
      const p = easeInOutCubic((t - 18.36) / (18.74 - 18.36));
      draw2A(ctx, t);
      const cutX = lerp(-360, VW + 360, p);
      ctx.save();
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(cutX + 240, 0); ctx.lineTo(cutX - 240, VH); ctx.lineTo(0, VH); ctx.closePath(); ctx.clip();
      draw2B(ctx, t);
      ctx.restore();
      // 锋利粉金构成斜刃锋线
      ctx.strokeStyle = '#DFA94B'; ctx.lineWidth = 10;
      ctx.beginPath(); ctx.moveTo(cutX + 240, 0); ctx.lineTo(cutX - 240, VH); ctx.stroke();
      ctx.strokeStyle = '#DF3D7E'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(cutX + 256, 0); ctx.lineTo(cutX - 224, VH); ctx.stroke();
      cropLabel = p < 0.5 ? '02A // AWAKENING' : '02B // STARLIGHT SCREENPRINT'; cropLight = p >= 0.5;
    }

    // --- 转场 ⑦：2B → 2C1 (19.86 → 20.24s) 34° 冷月白斜刃直接带出旋转浑天仪（告别纯白闪屏！） ---
    else if (t < 19.86) {
      draw2B(ctx, t);
      cropLabel = '02B // STARLIGHT SCREENPRINT'; cropLight = true;
    } else if (t < 20.24) {
      const p = easeInOutCubic((t - 19.86) / (20.24 - 19.86));
      draw2B(ctx, t);
      const cutX = lerp(VW + 360, -360, p);
      ctx.save();
      ctx.beginPath(); ctx.moveTo(cutX + 240, 0); ctx.lineTo(VW + 420, 0); ctx.lineTo(VW + 420, VH); ctx.lineTo(cutX - 240, VH); ctx.closePath(); ctx.clip();
      draw2C1(ctx, t);
      ctx.restore();
      ctx.strokeStyle = '#111026'; ctx.lineWidth = 10;
      ctx.beginPath(); ctx.moveTo(cutX + 240, 0); ctx.lineTo(cutX - 240, VH); ctx.stroke();
      cropLabel = p < 0.5 ? '02B // STARLIGHT SCREENPRINT' : '02C-I // ASTROLABE MECHANISM'; cropLight = true;
    }

    // --- 转场 ⑧：2C1 → 2C2 (23.02 → 23.48s) 同角 30° 楔形斜带顺势拓宽翻转为五色平行斜梁 ---
    else if (t < 23.02) {
      draw2C1(ctx, t);
      cropLabel = '02C-I // ASTROLABE MECHANISM'; cropLight = true;
    } else if (t < 23.48) {
      const p = easeInOutCubic((t - 23.02) / (23.48 - 23.02));
      draw2C1(ctx, t);
      ctx.save();
      ctx.translate(VW * 0.5, VH * 0.5);
      ctx.rotate(-0.48);
      const span = 1850 * p;
      ctx.beginPath(); ctx.rect(-1600, -span, 3200, span * 2); ctx.clip();
      ctx.rotate(0.48); ctx.translate(-VW * 0.5, -VH * 0.5);
      draw2C2(ctx, t);
      ctx.restore();
      ctx.save(); ctx.translate(VW * 0.5, VH * 0.5); ctx.rotate(-0.48);
      ctx.fillStyle = '#DFA94B'; ctx.fillRect(-1600, -span - 4, 3200, 8); ctx.fillRect(-1600, span - 4, 3200, 8);
      ctx.restore();
      cropLabel = p < 0.5 ? '02C-I // ASTROLABE MECHANISM' : '02C-II // DIAGONAL VECTOR SYMPHONY'; cropLight = p < 0.5;
    }

    // --- 转场 ⑨：2C2 → 2C3 (26.22 → 26.68s) 中央冷月白构图框从 -30° 旋正展开为黄金螺旋纸面 ---
    else if (t < 26.22) {
      draw2C2(ctx, t);
      cropLabel = '02C-II // DIAGONAL VECTOR SYMPHONY'; cropLight = false;
    } else if (t < 26.68) {
      const p = easeInOutCubic((t - 26.22) / (26.68 - 26.22));
      draw2C2(ctx, t);
      ctx.save();
      ctx.translate(VW * 0.5, VH * 0.5);
      ctx.rotate(-0.48 * (1 - p));
      const rw = lerp(420, VW * 1.35, p), rh = lerp(164, VH * 1.35, p);
      ctx.beginPath(); ctx.rect(-rw * 0.5, -rh * 0.5, rw, rh); ctx.clip();
      ctx.rotate(0.48 * (1 - p)); ctx.translate(-VW * 0.5, -VH * 0.5);
      draw2C3(ctx, t);
      ctx.restore();
      ctx.save(); ctx.translate(VW * 0.5, VH * 0.5); ctx.rotate(-0.48 * (1 - p));
      ctx.strokeStyle = '#111026'; ctx.lineWidth = 8; ctx.strokeRect(-rw * 0.5, -rh * 0.5, rw, rh);
      ctx.restore();
      cropLabel = p < 0.5 ? '02C-II // DIAGONAL VECTOR SYMPHONY' : '02C-III // GOLDEN ARCHITECTURE'; cropLight = p >= 0.5;
    }

    // --- 转场 ⑩：2C3 → 3A (29.36 → 29.86s) 2C3 左侧深靛大黑方四边扩张铺满全屏化作 3A 点云宇宙 ---
    else if (t < 29.36) {
      draw2C3(ctx, t);
      cropLabel = '02C-III // GOLDEN ARCHITECTURE'; cropLight = true;
    } else if (t < 29.86) {
      const p = easeInOutCubic((t - 29.36) / (29.86 - 29.36));
      draw2C3(ctx, t);
      const x = lerp(140, 0, p), y = lerp(100, 0, p);
      const w = lerp(880, VW, p), h = lerp(880, VH, p);
      ctx.save();
      ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
      draw3A(ctx, t, 0);
      ctx.restore();
      ctx.strokeStyle = '#5B4CE6'; ctx.lineWidth = 5 * (1 - p) + 1;
      ctx.strokeRect(x, y, w, h);
      cropLabel = p < 0.5 ? '02C-III // GOLDEN ARCHITECTURE' : '03A // POINT CLOUD -> TESSERACT'; cropLight = p < 0.5;
    }

    // --- ★★★ 函数线条连续衔接 A：3A → 3B (33.04 → 33.58s) 超立方体 32 条棱与 900 点云收拢成滚轮，圆幕扫白！ ★★★ ---
    else if (t < 33.04) {
      draw3A(ctx, t, 0);
      cropLabel = '03A // POINT CLOUD -> TESSERACT'; cropLight = false;
    } else if (t < 33.58) {
      const mAB = clamp01((t - 33.04) / (33.58 - 33.04));
      draw3A(ctx, t, mAB);
      // 从 mAB=0.45 开始，以新聚拢成的星象滚轮圆心 (ROLL_X0, ROLL_CY) 为圆心，向全屏圆弧扫出冷月白 3B 图纸！
      if (mAB > 0.42) {
        const iris = easeInOutCubic((mAB - 0.42) / 0.58);
        const rad = lerp(ROLL_R, 1950, iris);
        ctx.save();
        ctx.beginPath(); ctx.arc(ROLL_X0, ROLL_CY, rad, 0, Math.PI * 2); ctx.clip();
        draw3B_and_MorphBC(ctx, t);
        ctx.restore();
        ctx.strokeStyle = hexAlpha('#5B4CE6', 1 - iris * 0.7); ctx.lineWidth = 6;
        ctx.beginPath(); ctx.arc(ROLL_X0, ROLL_CY, rad, 0, Math.PI * 2); ctx.stroke();
      }
      cropLabel = mAB < 0.65 ? '03A // POINT CLOUD -> TESSERACT' : '03B // ROLLING CIRCUMFERENCE';
      cropLight = mAB >= 0.65;
    }

    // --- ★★★ 函数线条连续衔接 B：3B (33.58 → 36.66s) + 3B→3C 2πr 直线浮起泛波为正弦 (36.66 → 37.40s) ★★★ ---
    else if (t < 37.40) {
      draw3B_and_MorphBC(ctx, t);
      cropLabel = t < 37.067 ? '03B // ROLLING CIRCUMFERENCE' : '03C // SINE WAVE & LIVE TANGENT';
      cropLight = true;
    }

    // --- ★★★ 函数线条连续衔接 C：3C 正弦切线滑行 (37.40 → 40.42s) + 3C→3D 正弦拉直成无穷射线 & 红柱垂落 (40.42 → 41.05s) ★★★ ---
    else if (t < 41.05) {
      draw3C_and_MorphCD(ctx, t);
      cropLabel = t < 40.706 ? '03C // SINE WAVE & LIVE TANGENT' : '03D // PROUN AXONOMETRIC LIMIT';
      cropLight = true;
    }

    // --- Ch 03D 收官 (41.05 → 44.452s) ---
    else {
      draw3D(ctx, t);
      cropLabel = '03D // PROUN AXONOMETRIC LIMIT'; cropLight = true;
    }

    // 全局统一只叠一层粗丝网纸纹与裁切角标（避免转场叠绘双层纸纹变脏！）
    if (grain && t >= 0) {
      ctx.save();
      ctx.fillStyle = grain;
      ctx.fillRect(0, 0, VW, VH);
      ctx.restore();
    }
    drawCropMarks(ctx, cropLabel, cropLight, cropAlpha);
  }

  return { render3D, renderBack2D: null, renderFront2D };
}
