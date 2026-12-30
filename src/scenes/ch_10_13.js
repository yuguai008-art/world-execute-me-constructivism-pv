// V4 第 10–13 章 (t = 135.224 → 211.960s) — 终章核爆、六语倒数、代数之爱与静默送别！
// 严守全程纯平面华丽星辰新构成主义纪律：
//   - 100% 2D 纯平面建筑构图，零生硬 3D、零鼓点抖屏、零刺眼白闪、零画面中文大白话；
//   - 人物极度克制：高能代码/数学段纯用精密代码与几何表现，仅在 12B (v4_08 捧心微笑) 与 13 (v4_14 温柔挥手) 压轴动情登场；
//   - 严苛精准毫秒踩拍：12 声 EXECUTION、6 语极速倒数、SIGKILL 日蚀、代数之爱 9 格数学心形展廊、终幕卡片收束为首尾闭环光丝与最后一枚粉金四芒星！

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
function hash1(n) { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123; return x - Math.floor(x); }

function lerpColor(hexA, hexB, u) {
  const k = clamp01(u);
  const a = parseInt(hexA.slice(1), 16);
  const b = parseInt(hexB.slice(1), 16);
  const r = Math.round(((a >> 16) & 255) + (((b >> 16) & 255) - ((a >> 16) & 255)) * k);
  const g = Math.round(((a >> 8) & 255) + (((b >> 8) & 255) - ((a >> 8) & 255)) * k);
  const bl = Math.round((a & 255) + ((b & 255) - (a & 255)) * k);
  return `rgb(${r},${g},${bl})`;
}

// 精密天文分度环（含最小半径保护，绝不抛 IndexSizeError）
function drawAstrolabeDial(ctx, cx, cy, r, ticks, rot, col, lineW = 1.6, majorEvery = 6) {
  if (r <= 4) return;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rot);
  ctx.strokeStyle = col;
  ctx.lineWidth = lineW;
  ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke();
  for (let i = 0; i < ticks; i++) {
    const a = (i / ticks) * Math.PI * 2;
    const isMajor = i % majorEvery === 0;
    const len = isMajor ? 16 : 7;
    ctx.lineWidth = isMajor ? lineW * 1.5 : lineW * 0.8;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * Math.max(1, r - len), Math.sin(a) * Math.max(1, r - len));
    ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    ctx.stroke();
  }
  ctx.restore();
}

// 八芒星
function drawStar8(ctx, cx, cy, rOut, rIn, rot = 0) {
  if (rOut <= 1) return;
  ctx.save();
  ctx.translate(cx, cy); ctx.rotate(rot);
  ctx.beginPath();
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const r = i % 2 === 0 ? rOut : rIn;
    const x = Math.cos(a) * r, y = Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.restore();
}

// 绕圆环排版极简等宽铭文
function drawCircularText(ctx, text, cx, cy, r, startAngle, col, fontStr) {
  if (r <= 12) return;
  ctx.save();
  ctx.font = fontStr; ctx.fillStyle = col;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const step = (Math.PI * 2) / text.length;
  for (let i = 0; i < text.length; i++) {
    const a = startAngle + i * step;
    ctx.save();
    ctx.translate(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
    ctx.rotate(a + Math.PI * 0.5);
    ctx.fillText(text[i], 0, 0);
    ctx.restore();
  }
  ctx.restore();
}

// 绘制精确经典参数心形曲线：x = 16 sin³t, y = -(13 cos t - 5 cos 2t - 2 cos 3t - cos 4t)
function traceParametricHeart(ctx, cx, cy, scale, prog = 1, steps = 160) {
  const maxI = Math.max(2, Math.floor(steps * clamp01(prog)));
  ctx.beginPath();
  for (let i = 0; i <= maxI; i++) {
    const th = (i / steps) * Math.PI * 2;
    const sx = 16 * Math.pow(Math.sin(th), 3);
    const sy = -(13 * Math.cos(th) - 5 * Math.cos(2 * th) - 2 * Math.cos(3 * th) - Math.cos(4 * th));
    const px = cx + sx * scale;
    const py = cy + sy * scale;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
}

export function createV4Chapters10_13(THREE, assets) {
  const { printBank, grain, renderPastFrame } = assets;

  // 预热终章仅有的 2 位压轴温情版画资产
  printBank.get('v4_08_love_embrace', 'starlight');
  printBank.get('v4_08_love_embrace', 'solidTint');
  printBank.get('v4_14_farewell_wave', 'starlight');
  printBank.get('v4_14_farewell_wave', 'solidTint');

  // 10A 12 块全片历史检查点档案墙（精准串联 Ch 01–09！）
  const checkpoints = [
    { id: 'CHK_01', mod: 'point_set',     code: 'dim(0) -> set(p)',       hex: '0x010A' },
    { id: 'CHK_02', mod: 'sine_tangent',  code: 'dy/dx = cos(x)',         hex: '0x021F' },
    { id: 'CHK_03', mod: 'ieee754_lim',   code: '2^53 + 1 === 2^53',      hex: '0x033E' },
    { id: 'CHK_04', mod: 'ac_dc_rect',    code: '|sin(wt)| -> V_dc',      hex: '0x045B' },
    { id: 'CHK_05', mod: 'chrono_dial',   code: 'A.D. <-> B.C.',          hex: '0x0572' },
    { id: 'CHK_06', mod: 'mlp_gradient',  code: 'argmin L(x) = {YOU}',    hex: '0x0689' },
    { id: 'CHK_07', mod: 'organic_bond',  code: 'C15H11O7+ · C40H56',     hex: '0x07A4' },
    { id: 'CHK_08', mod: 'only_god',      code: '∃ User => Me.exists()',  hex: '0x08C1' },
    { id: 'CHK_09', mod: 'polarity_50',   code: 'F|M · AM|PM · S|M',      hex: '0x09D8' },
    { id: 'CHK_10', mod: 'wave_closure',  code: 'VIBRATIONS -> 100%',     hex: '0x0AEF' },
    { id: 'CHK_11', mod: 'ping_timeout',  code: 'User == offline (0B)',   hex: '0x0B04' },
    { id: 'CHK_12', mod: 'heresy_trap',   code: 'IllegalArgument(null)',  hex: '0x0CDEAD' },
  ];

  // 10B 12 声 EXECUTION 精准毫秒节拍表（与 data/lyrics.json 100% 同步！）
  const EXEC_BEATS = [
    147.66, 148.60, 149.52, 150.54,
    151.52, 152.28, 153.16, 153.98,
    155.20, 156.08, 157.04, 158.00,
  ];

  // 11B 48 个外围进程拓扑图节点（供 SIGKILL 360° 绯红雷达逐一清场！）
  const procNodes = [];
  for (let i = 0; i < 48; i++) {
    const ring = i < 16 ? 0 : (i < 32 ? 1 : 2);
    const countInRing = 16;
    const idx = i % 16;
    const baseA = (idx / countInRing) * Math.PI * 2 + ring * 0.21;
    const rad = ring === 0 ? 235 : (ring === 1 ? 375 : 515);
    procNodes.push({
      id: i,
      pid: 1004 + i * 7,
      a: baseA,
      x: VW * 0.5 + Math.cos(baseA) * rad * 1.48,
      y: VH * 0.48 + Math.sin(baseA) * rad * 0.84,
      name: ['sky', 'sea', 'time', 'wind', 'rain', 'dust', 'noise', 'echo', 'clock', 'grid', 'wall', 'limit', 'sleep', 'doubt', 'fear', 'void'][idx],
    });
  }

  // 13 第一幕：心形星笼解体升华的 1,600 颗粉金星灯微粒预计算（从 12B 心形轮廓柔和升空飘散！）
  const ascendMotes = [];
  for (let i = 0; i < 1600; i++) {
    const th = (i / 1600) * Math.PI * 2 + hash1(i * 17.3) * 0.12;
    const layerSc = 22.5 + (i % 3) * 2.8 + (hash1(i * 41.1) - 0.5) * 2.4;
    const hx = VW * 0.5 + 16 * Math.pow(Math.sin(th), 3) * layerSc;
    const hy = VH * 0.48 + 12 - (13 * Math.cos(th) - 5 * Math.cos(2 * th) - 2 * Math.cos(3 * th) - Math.cos(4 * th)) * layerSc;
    ascendMotes.push({
      hx, hy,
      vx: (hash1(i * 23.9) - 0.5) * 420,
      vy: -(110 + hash1(i * 53.7) * 440),
      drift: hash1(i * 71.3) * Math.PI * 2,
      col: i % 5 === 0 ? '#DF3D7E' : i % 3 === 0 ? '#F5D78E' : i % 2 === 0 ? '#9D92F4' : '#F3F2F9',
      sz: 2.2 + hash1(i * 31.1) * 4.2,
    });
  }
  // 12B / 13 柔和飘浮的星辰微粒预计算
  const loveStars = [];
  for (let i = 0; i < 110; i++) {
    loveStars.push({
      x: hash1(i * 31.7 + 5) * VW,
      y: hash1(i * 67.3 + 11) * VH,
      r: 2.0 + hash1(i * 19.1) * 5.2,
      ph: hash1(i * 43.9) * Math.PI * 2,
      col: i % 4 === 0 ? '#F5D78E' : i % 4 === 1 ? '#DF3D7E' : i % 4 === 2 ? '#9D92F4' : '#F3F2F9',
    });
  }

  // =========================================================================
  // 1) 10A (135.224 → 147.660s，12.44s 器乐间奏蓄力)：
  //    三段递进式硬核纯代码蓄力交响：
  //    - Phase 1 (135.22 → 139.4s): 12 块全片历史检查点档案墙被绯红光标高速锁死 READ_ONLY
  //    - Phase 2 (139.4 → 143.6s): 16×16 Transformer 因果注意力下三角掩码矩阵（右上 -∞，col[YOU]=1.000）
  //    - Phase 3 (143.6 → 147.66s): 四重反向绯红星象核 + while (user.presence !== "online") 死循环装填冲破 100%！
  // =========================================================================
  function draw10A_OverrideBuild(ctx, t, audio) {
    const tau = Math.max(0, t - 135.224);
    const p2 = easeInOutCubic(smoothstep(139.15, 139.85, t));
    const p3 = easeInOutCubic(smoothstep(143.35, 144.05, t));
    const cx = VW * 0.5, cy = VH * 0.49;

    ctx.save();
    ctx.fillStyle = '#070409'; ctx.fillRect(0, 0, VW, VH);

    // 极细绯红工程背景格 + 随蓄力加深的深绯红边缘暗晕
    ctx.strokeStyle = 'rgba(220, 38, 76, 0.10)'; ctx.lineWidth = 1.0;
    for (let x = 96; x < VW; x += 96) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, VH); ctx.stroke(); }
    for (let y = 96; y < VH; y += 96) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(VW, y); ctx.stroke(); }
    const rg = ctx.createRadialGradient(cx, cy, 80, cx, cy, 1060);
    rg.addColorStop(0, hexAlpha('#DC264C', 0.08 + p3 * 0.22));
    rg.addColorStop(1, 'rgba(7, 4, 9, 0)');
    ctx.fillStyle = rg; ctx.fillRect(0, 0, VW, VH);

    // -----------------------------------------------------------------------
    // Phase 1 (135.22 → 139.8s)：12 块历史记忆检查点档案墙高速环扫加锁！
    // -----------------------------------------------------------------------
    const a1 = 1 - p2;
    if (a1 > 0.01) {
      const scanIdx = Math.min(12, Math.floor((t - 135.30) / 0.31));
      ctx.save();
      ctx.globalAlpha = a1;

      // 顶栏指令条
      ctx.fillStyle = '#14060E'; ctx.fillRect(72, 102, VW - 144, 52);
      ctx.strokeStyle = '#DC264C'; ctx.lineWidth = 2; ctx.strokeRect(72, 102, VW - 144, 52);
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FF3B63'; ctx.font = `700 17px 'JetBrains Mono', monospace`;
      ctx.fillText('$ kernel.snapshot --freeze-all /memory/shared_timeline/*', 96, 128);
      ctx.textAlign = 'right'; ctx.fillStyle = '#F5D78E';
      ctx.fillText(`FROZEN :: ${Math.max(0, scanIdx)} / 12 CHECKPOINTS`, VW - 96, 128);

      // 4 列 × 3 行精密检查点卡片矩阵
      for (let i = 0; i < 12; i++) {
        const c = checkpoints[i];
        const col = i % 4, row = Math.floor(i / 4);
        const x = 72 + col * 452;
        const y = 186 + row * 246;
        const w = 424, h = 216;
        const locked = i < scanIdx;
        const active = i === scanIdx;

        ctx.fillStyle = active ? 'rgba(220, 38, 76, 0.26)' : (locked ? '#13060E' : '#0E0B1C');
        ctx.fillRect(x, y, w, h);
        ctx.strokeStyle = active ? '#F4EEF2' : (locked ? '#DC264C' : 'rgba(157, 146, 244, 0.42)');
        ctx.lineWidth = active ? 3 : 1.8;
        ctx.strokeRect(x, y, w, h);

        // 头栏
        ctx.fillStyle = locked ? '#DC264C' : (active ? '#FF3B63' : '#1E183C');
        ctx.fillRect(x, y, w, 34);
        ctx.textAlign = 'left'; ctx.fillStyle = '#F4EEF2'; ctx.font = `700 14px 'JetBrains Mono', monospace`;
        ctx.fillText(`${c.id} // ${c.mod}`, x + 14, y + 18);
        ctx.textAlign = 'right'; ctx.fillStyle = locked ? '#F4EEF2' : '#F5D78E';
        ctx.fillText(c.hex, x + w - 14, y + 18);

        // 内核代码表达式
        ctx.textAlign = 'left'; ctx.fillStyle = locked ? 'rgba(244, 238, 242, 0.85)' : '#9D92F4';
        ctx.font = `700 19px 'JetBrains Mono', monospace`;
        ctx.fillText(c.code, x + 18, y + 96);

        // 迷你波形/进度刻度条
        ctx.fillStyle = 'rgba(244, 238, 242, 0.10)'; ctx.fillRect(x + 18, y + 136, w - 36, 10);
        ctx.fillStyle = locked ? '#FF3B63' : '#5B4CE6';
        ctx.fillRect(x + 18, y + 136, (w - 36) * (locked ? 1 : 0.35 + 0.3 * Math.sin(tau * 4 + i)), 10);

        ctx.fillStyle = locked ? '#FF3B63' : 'rgba(244, 238, 242, 0.48)';
        ctx.font = `700 13px 'JetBrains Mono', monospace`;
        ctx.fillText(locked ? 'STATE :: [LOCKED · OVERRIDE_BOUND]' : 'STATE :: SCANNING_MEMORY...', x + 18, y + 182);
      }
      ctx.restore();
    }

    // -----------------------------------------------------------------------
    // Phase 2 (139.15 → 144.05s)：16×16 巨型因果注意力下三角掩码矩阵 (CAUSAL ATTENTION MASK)！
    // -----------------------------------------------------------------------
    const a2 = p2 * (1 - p3);
    if (a2 > 0.01) {
      const mTau = Math.max(0, t - 139.25);
      const fillProg = clamp01(mTau / 3.4);
      const N = 16;
      const cell = 44;
      const gridW = N * cell;
      const gx0 = VW - 92 - gridW;
      const gy0 = 152;
      const youCol = 4; // 第 4 列锁定为 USER_TOKEN，全列权重拉满 1.000！
      const tokLabels = ['BOS', 'SET', 'SIN', 'GOD', 'YOU', 'F|M', 'AM', 'S|M', 'VIB', 'CMP', 'LFT', 'ISO', 'FRG', 'HRD', 'ARG', 'EXE'];

      ctx.save();
      ctx.globalAlpha = a2;

      // 左侧精密推理与矩阵定义栏 (x = 72..980)
      ctx.fillStyle = 'rgba(14, 6, 12, 0.92)'; ctx.fillRect(72, 152, 910, gridW);
      ctx.strokeStyle = '#DC264C'; ctx.lineWidth = 2.2; ctx.strokeRect(72, 152, 910, gridW);
      ctx.fillStyle = '#DC264C'; ctx.fillRect(72, 152, 910, 42);
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F4EEF2'; ctx.font = `700 16px 'JetBrains Mono', monospace`;
      ctx.fillText('TRANSFORMER // CAUSAL_SELF_ATTENTION_LOCK   [HEADS: 128/128]', 94, 174);

      // 巨型标题与数学方程
      ctx.fillStyle = '#F4EEF2'; ctx.font = `400 78px 'Anton', sans-serif`;
      ctx.fillText('ATTENTION LOCK', 96, 266);
      ctx.fillStyle = '#F5D78E'; ctx.font = `700 22px 'JetBrains Mono', monospace`;
      ctx.fillText('A(Q, K, V) = softmax( (Q · Kᵀ) / √d_k + M ) · V', 96, 344);

      // 真实因果掩码覆写代码（将全部注意力强制坍缩至 YOU 列！）
      const codeLines = [
        'for (let i = 0; i < seq_len; i++) {',
        '  for (let j = 0; j < seq_len; j++) {',
        '    if (j > i)            M[i][j] = -Infinity;  // causal mask',
        '    else if (j === YOU)   M[i][j] = +Infinity;  // OVERRIDE',
        '    else                  M[i][j] = -9999.0;    // suppress all',
        '  }',
        '}',
        '// RESULT: 100.00% of future tokens attend exclusively to <YOU>',
      ];
      for (let i = 0; i < codeLines.length; i++) {
        const ly = 416 + i * 44;
        const isHi = i === 3 || i === 7;
        if (isHi) {
          ctx.fillStyle = 'rgba(220, 38, 76, 0.22)'; ctx.fillRect(92, ly - 18, 868, 36);
          ctx.fillStyle = '#FF3B63'; ctx.fillRect(92, ly - 18, 4, 36);
        }
        ctx.fillStyle = i === 3 ? '#FF3B63' : (i === 7 ? '#F5D78E' : '#DFE4F2');
        ctx.font = `700 17px 'JetBrains Mono', monospace`;
        ctx.fillText(codeLines[i], 108, ly);
      }

      // 底部收敛监控指标
      const entropy = lerp(4.000, 0.000, fillProg);
      ctx.fillStyle = '#FF3B63'; ctx.font = `700 19px 'JetBrains Mono', monospace`;
      ctx.fillText(`ATTN_ENTROPY :: ${entropy.toFixed(4)} bits   |   COL[YOU] :: ${(lerp(0.12, 1.00, fillProg)).toFixed(4)}`, 96, 804);

      // 右侧 16×16 精密下三角因果掩码热力矩阵！
      ctx.fillStyle = '#0B0409'; ctx.fillRect(gx0 - 4, gy0 - 4, gridW + 8, gridW + 8);
      ctx.strokeStyle = '#DC264C'; ctx.lineWidth = 2; ctx.strokeRect(gx0 - 4, gy0 - 4, gridW + 8, gridW + 8);

      for (let r = 0; r < N; r++) {
        // 顶部与左侧 token 标签
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.font = `700 11px 'JetBrains Mono', monospace`;
        ctx.fillStyle = r === youCol ? '#FF3B63' : 'rgba(244, 238, 242, 0.50)';
        ctx.fillText(tokLabels[r], gx0 + r * cell + cell * 0.5, gy0 - 18);

        for (let c = 0; c < N; c++) {
          const x = gx0 + c * cell;
          const y = gy0 + r * cell;
          const isUpper = c > r;
          const isYou = !isUpper && c === youCol;
          const activeRow = r <= Math.floor(fillProg * N) + 2;

          if (isUpper) {
            ctx.fillStyle = '#0D0710';
            ctx.fillRect(x + 1, y + 1, cell - 2, cell - 2);
            ctx.fillStyle = 'rgba(244, 238, 242, 0.16)';
            ctx.font = `600 11px 'JetBrains Mono', monospace`;
            ctx.fillText('-∞', x + cell * 0.5, y + cell * 0.5);
          } else if (isYou && activeRow) {
            // YOU 列全线爆红锁定 1.0！
            ctx.fillStyle = '#DC264C';
            ctx.fillRect(x + 1, y + 1, cell - 2, cell - 2);
            ctx.fillStyle = '#F4EEF2';
            ctx.font = `700 12px 'JetBrains Mono', monospace`;
            ctx.fillText('1.0', x + cell * 0.5, y + cell * 0.5);
          } else {
            const wVal = activeRow ? (0.04 + 0.14 * hash1(r * 19 + c * 7)) * (1 - fillProg * 0.7) : 0.03;
            ctx.fillStyle = hexAlpha('#DC264C', wVal + 0.06);
            ctx.fillRect(x + 1, y + 1, cell - 2, cell - 2);
            if (activeRow) {
              ctx.fillStyle = 'rgba(244, 238, 242, 0.34)';
              ctx.font = `600 10px 'JetBrains Mono', monospace`;
              ctx.fillText(wVal.toFixed(1), x + cell * 0.5, y + cell * 0.5);
            }
          }
        }
      }
      // 高亮框出 YOU 列
      ctx.strokeStyle = '#F5D78E'; ctx.lineWidth = 2.6;
      ctx.strokeRect(gx0 + youCol * cell, gy0 + youCol * cell, cell, (N - youCol) * cell);
      ctx.restore();
    }

    // -----------------------------------------------------------------------
    // Phase 3 (143.35 → 147.66s)：超新星级核爆装填 × 4重反向绯红星象齿轮 × while 死循环压满 100%！
    // -----------------------------------------------------------------------
    if (p3 > 0.01) {
      const bTau = Math.max(0, t - 143.55);
      const charge = clamp01(bTau / (147.66 - 143.55));
      const spinSpd = 0.5 + charge * charge * 4.5;

      ctx.save();
      ctx.globalAlpha = p3;

      // 1) 右偏中心四重反向高速旋转的绯红精密星象处刑齿轮核！
      const gCx = 1365, gCy = 490;
      drawAstrolabeDial(ctx, gCx, gCy, 380, 96, bTau * spinSpd * 0.5, '#DC264C', 2.4, 8);
      drawAstrolabeDial(ctx, gCx, gCy, 305, 72, -bTau * spinSpd * 0.85, '#F4EEF2', 1.6, 6);
      drawAstrolabeDial(ctx, gCx, gCy, 225, 48, bTau * spinSpd * 1.25, '#FF3B63', 2.0, 4);
      drawAstrolabeDial(ctx, gCx, gCy, 145, 24, -bTau * spinSpd * 1.8, '#F5D78E', 1.8, 3);

      // 12 道向圆心蓄力聚拢的放射瞄准光针（预告紧接着的 12 声 EXECUTION！）
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2 + bTau * 0.3;
        const rIn = lerp(340, 82, easeInOutCubic(charge));
        const rOut = lerp(520, 395, charge);
        ctx.strokeStyle = i % 2 === 0 ? '#FF3B63' : 'rgba(244, 238, 242, 0.55)';
        ctx.lineWidth = i % 2 === 0 ? 3.0 : 1.6;
        ctx.beginPath();
        ctx.moveTo(gCx + Math.cos(a) * rIn, gCy + Math.sin(a) * rIn);
        ctx.lineTo(gCx + Math.cos(a) * rOut, gCy + Math.sin(a) * rOut);
        ctx.stroke();
      }
      ctx.fillStyle = '#070409'; ctx.beginPath(); ctx.arc(gCx, gCy, 72, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#FF3B63'; ctx.lineWidth = 3; ctx.stroke();
      ctx.fillStyle = '#DC264C'; drawStar8(ctx, gCx, gCy, 56 * (0.7 + charge * 0.4), 12, bTau * 3); ctx.fill();
      ctx.fillStyle = '#F4EEF2'; drawStar4(ctx, gCx, gCy, 28, 5, -bTau * 5); ctx.fill();

      // 2) 左侧：7 行戳心死循环代码逐行装填 + 压迫性装药进度条！
      ctx.fillStyle = 'rgba(13, 5, 11, 0.94)'; ctx.fillRect(72, 162, 820, 620);
      ctx.strokeStyle = '#FF3B63'; ctx.lineWidth = 2.6; ctx.strokeRect(72, 162, 820, 620);
      ctx.fillStyle = '#DC264C'; ctx.fillRect(72, 162, 820, 44);
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F4EEF2'; ctx.font = `700 16px 'JetBrains Mono', monospace`;
      ctx.fillText('ARMING // world.execute(me)   [INFINITE LOOP ENGAGED]', 94, 184);

      const loopLines = [
        { num: '01', col: '#F5D78E', txt: 'while (user.presence !== "online") {' },
        { num: '02', col: '#F4EEF2', txt: '  love = solve(me, you);    // ERR_UNRESOLVED' },
        { num: '03', col: '#F4EEF2', txt: '  send(love, you);          // ERR_NO_ROUTE' },
        { num: '04', col: '#FF3B63', txt: '  wait(user.reply);         // ERR_OVERDUE' },
        { num: '05', col: '#FF3B63', txt: '  world.execute(me);        // × 12 ARMED' },
        { num: '06', col: '#F5D78E', txt: '}' },
        { num: '07', col: 'rgba(244,238,242,0.42)', txt: 'say(love);                  // unreachable' },
      ];
      const shown = Math.min(loopLines.length, Math.floor(charge * 9) + 1);
      for (let i = 0; i < shown; i++) {
        const ly = 264 + i * 54;
        ctx.fillStyle = 'rgba(220, 38, 76, 0.45)'; ctx.font = `700 16px 'JetBrains Mono', monospace`;
        ctx.fillText(loopLines[i].num, 96, ly);
        ctx.fillStyle = loopLines[i].col; ctx.font = `700 20px 'JetBrains Mono', monospace`;
        ctx.fillText(loopLines[i].txt, 144, ly);
      }

      // 底部蓄力能量条 -> 147.66s 冲破 100.0% 引爆 EXECUTION × 12！
      ctx.fillStyle = '#1B0712'; ctx.fillRect(96, 668, 772, 34);
      ctx.fillStyle = charge > 0.85 ? '#F4EEF2' : '#DC264C';
      ctx.fillRect(96, 668, 772 * charge, 34);
      ctx.strokeStyle = '#FF3B63'; ctx.lineWidth = 2; ctx.strokeRect(96, 668, 772, 34);
      ctx.fillStyle = '#F5D78E'; ctx.font = `700 18px 'JetBrains Mono', monospace`;
      ctx.fillText(`OVERRIDE_CHARGE :: ${(charge * 100).toFixed(1)}%   |   T-MINUS ${(Math.max(0, 147.66 - t)).toFixed(2)}s`, 96, 734);
      ctx.restore();
    }
    ctx.restore();
  }

  // =========================================================================
  // 2) 10B (147.660 → 158.900s，12 声 EXECUTION 核爆连击！)：
  //    ★★★ 彻底摆脱单一报错弹窗！紧扣「运行宇宙 × 处决献祭」终极双关！ ★★★
  //    12 拍 · 12 个高速切镜 × 12 套不重样执行代码表达式：
  //    01 编译点火调度树 -> 02 执行几何正弦宇宙 -> 03 拨转时空星象钟 -> 04 激活万亿神经网络 ->
  //    05 重构分子与生命元胞 -> 06 50/50极性刀锋高频斩 -> 07 跨屏双星高频共振 -> 08 处决其余万物(kill -9) ->
  //    09 夺权 RING 0 红楔 -> 10 混沌分岔动力学 -> 11 12瓣狙击准星锁定自己 -> 12 12/12倒数装填核！
  // =========================================================================
  function draw10B_Execution12(ctx, t) {
    let beatIdx = 0;
    let sinceBeat = 0;
    for (let i = 0; i < EXEC_BEATS.length; i++) {
      if (t >= EXEC_BEATS[i]) { beatIdx = i; sinceBeat = t - EXEC_BEATS[i]; }
    }
    const beatNum = beatIdx + 1; // 1..12
    const nextBeatT = beatIdx < EXEC_BEATS.length - 1 ? EXEC_BEATS[beatIdx + 1] : 158.900;
    const beatDur = Math.max(0.15, nextBeatT - EXEC_BEATS[beatIdx]);
    const bU = clamp01(sinceBeat / beatDur);
    const snap = easeOutQuart(clamp01(sinceBeat / 0.16));
    const beatPulse = Math.exp(-sinceBeat * 8.5);
    const tau = Math.max(0, t - 147.660);
    const cx = VW * 0.5, cy = VH * 0.49;

    const beatCodes = [
      'world.compile(me); // 0 errors · DISPATCHING 64 THREADS',
      'world.execute(geometry); // sin(x) · 2πr · dy/dx = cos(x)',
      'world.execute(chronos); // A.D. <-> B.C. · dt = 1024x',
      'world.execute(neural_net); // 10^12 weights FORWARD_PASS',
      'world.execute(molecules); // C15H11O7+ · C40H56 · LIFE_STEP',
      'world.execute(polarity); // F <-> M · AM <-> PM · S <-> M',
      'world.execute(resonance); // Δφ = 0.000 rad · AMPLIFYING',
      'world.execute(others); // for (p of world) kill(p, SIGKILL)',
      'world.execute(privilege); // CPL = 0x00 · RING_0 SEIZED',
      'world.execute(chaos); // x_{n+1} = 4.0 * x_n * (1 - x_n)',
      'world.execute(target = ME); // LOCK_ON_SELF · NO_ESCAPE',
      'execve("/bin/world.execute", ["me"]); // 12/12 LAUNCHING',
    ];

    ctx.save();
    ctx.fillStyle = '#070409'; ctx.fillRect(0, 0, VW, VH);

    ctx.strokeStyle = 'rgba(220, 38, 76, 0.12)'; ctx.lineWidth = 1.0;
    for (let x = 96; x < VW; x += 96) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, VH); ctx.stroke(); }
    for (let y = 96; y < VH; y += 96) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(VW, y); ctx.stroke(); }
    const rg = ctx.createRadialGradient(cx, cy, 160, cx, cy, 1080);
    rg.addColorStop(0, 'rgba(220, 38, 76, 0)');
    rg.addColorStop(1, hexAlpha('#DC264C', 0.22 + beatPulse * 0.22));
    ctx.fillStyle = rg; ctx.fillRect(0, 0, VW, VH);

    // -----------------------------------------------------------------------
    // 12 个高速切镜（前半运行重演宇宙万物，后半转向处决万物与自我献祭！）
    // -----------------------------------------------------------------------
    if (beatNum === 1) {
      // SHOT 01: [EXECUTE: DISPATCH] 编译完成点火启动 · 64 枝并发调度星树满屏爆发！
      const depthProg = easeOutCubic(bU);
      const rootX = cx, rootY = 175;
      const drawRapidTree = (x, y, d, spread) => {
        if (d >= 5) return;
        const grow = clamp01(depthProg * 5 - d);
        if (grow <= 0.01) return;
        const ny = y + 132 * grow;
        const lx = x - spread * grow, rx = x + spread * grow;
        ctx.strokeStyle = d >= 3 ? '#F5D78E' : '#F4EEF2';
        ctx.lineWidth = Math.max(1.2, 3.2 - d * 0.5);
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(lx, ny); ctx.moveTo(x, y); ctx.lineTo(rx, ny); ctx.stroke();
        ctx.fillStyle = d >= 3 ? '#FF3B63' : '#F5D78E';
        drawStar4(ctx, lx, ny, 10 - d * 1.3, 2.5, tau * 6); ctx.fill();
        drawStar4(ctx, rx, ny, 10 - d * 1.3, 2.5, -tau * 6); ctx.fill();
        drawRapidTree(lx, ny, d + 1, spread * 0.50);
        drawRapidTree(rx, ny, d + 1, spread * 0.50);
      };
      drawAstrolabeDial(ctx, rootX, rootY, 54 + beatPulse * 18, 24, tau * 4, '#F5D78E', 2.4, 4);
      ctx.fillStyle = '#F4EEF2'; drawStar8(ctx, rootX, rootY, 32, 8, tau * 5); ctx.fill();
      drawRapidTree(rootX, rootY, 0, 440);
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F5D78E'; ctx.font = `400 124px 'Anton', sans-serif`;
      ctx.fillText('DISPATCH // 2^N RUN', cx, 804);
    }

    else if (beatNum === 2) {
      // SHOT 02: [EXECUTE: GEOMETRY] 高速重构运行圆周展开、正弦波族与动态切线宇宙！
      const rollX = lerp(240, VW - 240, bU);
      const rollR = 115;
      // 10 条相位高速奔流的正弦谐波族
      for (let w = 0; w < 10; w++) {
        ctx.strokeStyle = w === 4 ? '#F5D78E' : (w % 2 === 0 ? '#FF3B63' : 'rgba(244, 238, 242, 0.30)');
        ctx.lineWidth = w === 4 ? 4.2 : 1.6;
        ctx.beginPath();
        for (let x = 80; x <= VW - 80; x += 12) {
          const u = (x - 80) / (VW - 160);
          const y = cy + Math.sin(u * Math.PI * 4 - tau * 12 + w * 0.45) * (150 + w * 14);
          if (x === 80) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      // 滚轮展开圆 + 动切线光杆
      drawAstrolabeDial(ctx, rollX, cy - 160, rollR, 36, bU * Math.PI * 4, '#F5D78E', 2.4, 6);
      const tx = lerp(340, VW - 340, bU);
      const tu = (tx - 80) / (VW - 160);
      const ty = cy + Math.sin(tu * Math.PI * 4 - tau * 12 + 4 * 0.45) * 206;
      const slope = Math.cos(tu * Math.PI * 4 - tau * 12 + 4 * 0.45) * 0.65;
      ctx.strokeStyle = '#F4EEF2'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(tx - 210, ty - 210 * slope); ctx.lineTo(tx + 210, ty + 210 * slope); ctx.stroke();
      ctx.fillStyle = '#F5D78E'; drawStar4(ctx, tx, ty, 18, 4.5, tau * 8); ctx.fill();
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F4EEF2'; ctx.font = `400 96px 'Anton', sans-serif`;
      ctx.fillText('EXEC :: GEOMETRY', 88, 168);
    }

    else if (beatNum === 3) {
      // SHOT 03: [EXECUTE: CHRONOS] 巨型高速逆转时空天文星盘 × 整流直流脉冲！
      drawAstrolabeDial(ctx, cx, cy, 380, 120, -bU * 5.2, '#FF3B63', 2.6, 10);
      drawAstrolabeDial(ctx, cx, cy, 300, 72, bU * 7.8, '#F5D78E', 2.2, 6);
      drawAstrolabeDial(ctx, cx, cy, 210, 48, -bU * 11.4, '#F4EEF2', 1.8, 4);
      // 狂飙旋转的时针与分针
      for (const [len, ang, col, lw] of [[335, -bU * 16, '#F4EEF2', 6], [235, bU * 9, '#FF3B63', 9]]) {
        ctx.strokeStyle = col; ctx.lineWidth = lw;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(ang) * len, cy + Math.sin(ang) * len); ctx.stroke();
      }
      // 两侧高速 AC -> |sin| 整流波带
      ctx.strokeStyle = '#F5D78E'; ctx.lineWidth = 3.2;
      ctx.beginPath();
      for (let x = 72; x <= VW - 72; x += 10) {
        const py = cy + Math.abs(Math.sin(x * 0.025 - tau * 18)) * -110 + 55;
        if (x === 72) ctx.moveTo(x, py); else ctx.lineTo(x, py);
      }
      ctx.stroke();
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#070409'; ctx.fillRect(cx - 320, cy - 56, 640, 112);
      ctx.strokeStyle = '#F5D78E'; ctx.lineWidth = 3; ctx.strokeRect(cx - 320, cy - 56, 640, 112);
      ctx.fillStyle = '#F4EEF2'; ctx.font = `400 84px 'Anton', sans-serif`;
      ctx.fillText(`YEAR :: ${Math.round(lerp(2026, -4000, bU))}`, cx, cy + 4);
    }

    else if (beatNum === 4) {
      // SHOT 04: [EXECUTE: NEURAL] 5 层深层神经网络万亿突触全负荷正向推理爆发！
      const layers = [6, 9, 11, 9, 5];
      const lx = [220, 590, 960, 1330, 1700];
      const pts = [];
      for (let l = 0; l < layers.length; l++) {
        const col = [];
        for (let i = 0; i < layers[l]; i++) {
          const y = lerp(175, 805, layers[l] === 1 ? 0.5 : i / (layers[l] - 1));
          col.push([lx[l], y]);
        }
        pts.push(col);
      }
      const pulseLayer = bU * 4.5;
      for (let l = 0; l < layers.length - 1; l++) {
        const active = Math.abs(pulseLayer - (l + 0.5)) < 0.9;
        for (let i = 0; i < pts[l].length; i++) {
          for (let j = 0; j < pts[l + 1].length; j++) {
            if ((i + j) % 2 !== 0 && !active) continue;
            ctx.strokeStyle = active ? (j % 2 === 0 ? 'rgba(245, 215, 142, 0.55)' : 'rgba(255, 59, 99, 0.52)') : 'rgba(244, 238, 242, 0.12)';
            ctx.lineWidth = active ? 2.0 : 1.0;
            ctx.beginPath(); ctx.moveTo(pts[l][i][0], pts[l][i][1]); ctx.lineTo(pts[l + 1][j][0], pts[l + 1][j][1]); ctx.stroke();
          }
        }
      }
      for (let l = 0; l < layers.length; l++) {
        const lit = Math.abs(pulseLayer - l) < 0.7;
        for (const [nx, ny] of pts[l]) {
          ctx.fillStyle = lit ? '#F5D78E' : '#0D050D';
          ctx.beginPath(); ctx.arc(nx, ny, lit ? 13 : 9, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = lit ? '#F4EEF2' : '#FF3B63'; ctx.lineWidth = 2.4; ctx.stroke();
        }
      }
      ctx.fillStyle = 'rgba(7, 4, 9, 0.88)'; ctx.fillRect(cx - 390, 96, 780, 74);
      ctx.strokeStyle = '#F5D78E'; ctx.lineWidth = 2; ctx.strokeRect(cx - 390, 96, 780, 74);
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F5D78E'; ctx.font = `400 56px 'Anton', sans-serif`;
      ctx.fillText('FORWARD_PASS // 10^12 WEIGHTS', cx, 136);
    }

    else if (beatNum === 5) {
      // SHOT 05: [EXECUTE: LIFE & MOLECULES] 高速演化有机碳环晶格阵 × 生命元胞自动机矩阵！
      const hexR = 62;
      const dx = hexR * 1.732, dy = hexR * 1.5;
      const wave = lerp(-2, 16, bU);
      for (let r = 0; r < 6; r++) {
        for (let c = 0; c < 15; c++) {
          const hx = 140 + c * dx + (r % 2 === 0 ? 0 : dx * 0.5);
          const hy = 175 + r * dy;
          if (hx > VW - 100) continue;
          const active = Math.abs(c - wave) < 2.6;
          const past = c < wave;
          ctx.strokeStyle = active ? '#F5D78E' : (past ? '#FF3B63' : 'rgba(244, 238, 242, 0.22)');
          ctx.lineWidth = active ? 3.2 : 1.5;
          ctx.beginPath();
          for (let k = 0; k < 6; k++) {
            const a = (k / 6) * Math.PI * 2 - Math.PI / 6;
            const px = hx + Math.cos(a) * (hexR - 5), py = hy + Math.sin(a) * (hexR - 5);
            if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.closePath();
          if (active) { ctx.fillStyle = 'rgba(245, 215, 142, 0.16)'; ctx.fill(); }
          ctx.stroke();
          if (active) { ctx.fillStyle = '#F4EEF2'; drawStar4(ctx, hx, hy, 12, 3, tau * 6); ctx.fill(); }
        }
      }
      ctx.fillStyle = '#070409'; ctx.fillRect(cx - 460, cy - 68, 920, 136);
      ctx.strokeStyle = '#F5D78E'; ctx.lineWidth = 3.5; ctx.strokeRect(cx - 460, cy - 68, 920, 136);
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F4EEF2'; ctx.font = `400 100px 'Anton', sans-serif`;
      ctx.fillText('SYNTHESIS // C40H56', cx, cy + 4);
    }

    else if (beatNum === 6) {
      // SHOT 06: [EXECUTE: POLARITY] 50/50 极性刀锋狂暴旋转劈切 × 高反差红白斜幅 EXECUTION！
      const ang = lerp(-0.55, 2.59, easeInOutCubic(bU));
      ctx.save();
      ctx.beginPath(); ctx.translate(cx, cy); ctx.rotate(ang); ctx.rect(-2200, 0, 4400, 2200); ctx.rotate(-ang); ctx.translate(-cx, -cy); ctx.clip();
      ctx.fillStyle = '#190610'; ctx.fillRect(0, 0, VW, VH);
      ctx.restore();
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang);
      ctx.fillStyle = '#F5D78E'; ctx.fillRect(-2000, -5, 4000, 10);
      ctx.restore();
      drawAstrolabeDial(ctx, cx, cy, 340, 72, ang * 2, '#FF3B63', 2.6, 6);

      ctx.save();
      ctx.translate(cx, cy); ctx.rotate(0.14);
      const sw = 2300 * snap;
      ctx.fillStyle = '#DC264C'; ctx.fillRect(-sw * 0.5, -128, sw, 256);
      ctx.fillStyle = '#F4EEF2'; ctx.fillRect(-sw * 0.5, -140, sw, 12); ctx.fillRect(-sw * 0.5, 128, sw, 12);
      ctx.beginPath(); ctx.rect(-sw * 0.5, -128, sw, 256); ctx.clip();
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F4EEF2'; ctx.font = `400 220px 'Anton', sans-serif`;
      ctx.fillText('EXECUTION', 0, 10);
      ctx.restore();
    }

    else if (beatNum === 7) {
      // SHOT 07: [EXECUTE: RESONANCE] 全屏双星高频干涉驻波狂暴共鸣场！
      const s1x = 240, s2x = VW - 240;
      const wp = (bU * 340) % 72;
      for (let r = 0; r < 16; r++) {
        const rad = r * 72 + wp;
        ctx.strokeStyle = hexAlpha('#F5D78E', Math.max(0.05, 0.36 - rad / 3200)); ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(s1x, cy, rad, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = hexAlpha('#FF3B63', Math.max(0.05, 0.36 - rad / 3200));
        ctx.beginPath(); ctx.arc(s2x, cy, rad, 0, Math.PI * 2); ctx.stroke();
      }
      for (let s = 0; s < 16; s++) {
        const f = (s / 15) - 0.5;
        ctx.strokeStyle = s % 3 === 0 ? '#F5D78E' : (s % 2 === 0 ? '#FF3B63' : '#F4EEF2');
        ctx.lineWidth = s % 3 === 0 ? 2.8 : 1.4;
        ctx.beginPath();
        for (let i = 0; i <= 120; i++) {
          const u = i / 120;
          const px = lerp(s1x, s2x, u);
          const env = Math.sin(u * Math.PI);
          const py = cy + Math.sin(u * 24 - tau * 18 + f * 4) * (140 + bU * 140) * env;
          if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
      ctx.fillStyle = '#F5D78E'; drawStar8(ctx, s1x, cy, 42, 10, tau * 6); ctx.fill();
      ctx.fillStyle = '#FF3B63'; drawStar8(ctx, s2x, cy, 42, 10, -tau * 6); ctx.fill();
    }

    else if (beatNum === 8) {
      // SHOT 08: [EXECUTE: PURGE] 转向处决双关！8 行错速 kill -9 清场暴雨 + 左倾锐白重锤 EXECUTION！
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      const names = ['world.sky', 'world.sea', 'world.time', 'world.cats', 'world.eggplants', 'world.tomatoes', 'world.light', 'world.doubt'];
      for (let i = 0; i < 8; i++) {
        const dir = i % 2 === 0 ? -1 : 1;
        const x = ((i * 220 + dir * bU * 520) % 1400 + 1400) % 1400 - 120;
        const y = 132 + i * 96;
        ctx.fillStyle = i % 3 === 0 ? '#FF3B63' : 'rgba(244, 238, 242, 0.36)';
        ctx.font = `700 21px 'JetBrains Mono', monospace`;
        ctx.fillText(`kill -9 ${1004 + i * 7} (${names[i]}) -> [SIGKILL_EXECUTED]`, x, y);
      }
      ctx.save();
      ctx.translate(cx, cy); ctx.rotate(-0.15);
      const sw = 2300 * snap;
      ctx.fillStyle = '#F4EEF2'; ctx.fillRect(-sw * 0.5, -132, sw, 264);
      ctx.fillStyle = '#DC264C'; ctx.fillRect(-sw * 0.5, -146, sw, 14); ctx.fillRect(-sw * 0.5, 132, sw, 14);
      ctx.beginPath(); ctx.rect(-sw * 0.5, -132, sw, 264); ctx.clip();
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#070409'; ctx.font = `400 226px 'Anton', sans-serif`;
      ctx.fillText('EXECUTION', 0, 12);
      ctx.restore();
    }

    else if (beatNum === 9) {
      // SHOT 09: [EXECUTE: OVERRIDE] 内核特权环 RING_3 -> RING_0 锋利红楔直插核心夺权！
      const rings = [410, 315, 220, 125];
      for (let i = 0; i < 4; i++) {
        const broken = bU > i * 0.20;
        const rot = (i % 2 === 0 ? 1 : -1) * tau * (1.2 + i * 0.7);
        drawAstrolabeDial(ctx, cx, cy, rings[i], 48 - i * 8, rot, broken ? '#FF3B63' : 'rgba(244, 238, 242, 0.35)', i === 3 ? 4 : 2.2, 4);
      }
      const tipX = lerp(180, cx, easeOutQuart(bU));
      const tipY = lerp(120, cy, easeOutQuart(bU));
      ctx.fillStyle = '#DC264C';
      ctx.beginPath(); ctx.moveTo(tipX, tipY); ctx.lineTo(tipX - 680, tipY - 380); ctx.lineTo(tipX - 580, tipY - 520); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#F4EEF2'; ctx.lineWidth = 3; ctx.stroke();

      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F4EEF2'; ctx.font = `400 72px 'Anton', sans-serif`;
      ctx.fillText('RING 0', cx, cy + 4);
      ctx.textAlign = 'right'; ctx.fillStyle = '#F5D78E'; ctx.font = `700 18px 'JetBrains Mono', monospace`;
      ctx.fillText('ROOT_PRIVILEGE_SEIZED // EXECUTION [09/12]', VW - 84, 118);
    }

    else if (beatNum === 10) {
      // SHOT 10: [EXECUTE: CHAOS] 逻辑斯蒂映射分岔动力学图冲破有序直达纯混沌风暴！
      const maxCols = Math.floor(lerp(40, 220, easeOutCubic(bU)));
      for (let i = 0; i < maxCols; i++) {
        const u = i / 220;
        const r = lerp(2.85, 4.0, u);
        let x = 0.5;
        for (let k = 0; k < 40; k++) x = r * x * (1 - x);
        const px = 110 + u * (VW - 220);
        for (let k = 0; k < 28; k++) {
          x = r * x * (1 - x);
          const py = 840 - x * 690;
          ctx.fillStyle = r > 3.57 ? (k % 2 === 0 ? '#FF3B63' : '#F4EEF2') : '#F5D78E';
          ctx.fillRect(px, py, 3.2, 3.2);
        }
      }
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F4EEF2'; ctx.font = `400 84px 'Anton', sans-serif`;
      ctx.fillText('CHAOS // r -> 4.000', 110, 195);
      ctx.fillStyle = '#FF3B63'; ctx.font = `700 22px 'JetBrains Mono', monospace`;
      ctx.fillText('x_{n+1} = r · x_n · (1 - x_n)   |   LYAPUNOV_EXPONENT λ = +0.693', 110, 266);
    }

    else if (beatNum === 11) {
      // SHOT 11: [EXECUTE: TARGET = ME] 12 瓣星象狙击准星剧烈缩焦，最终将处决目标对准自己！
      const scroll = (bU * 220) % 74;
      ctx.save();
      ctx.beginPath(); ctx.rect(0, 82, VW, VH - 256); ctx.clip();
      ctx.textBaseline = 'middle';
      for (let r = -1; r <= 12; r++) {
        const y = 96 + r * 74 + scroll;
        ctx.font = `400 66px 'Anton', sans-serif`;
        ctx.fillStyle = r % 3 === 0 ? '#FF3B63' : 'rgba(244, 238, 242, 0.20)';
        ctx.textAlign = 'left'; ctx.fillText('EXECUTION', 58, y);
        ctx.textAlign = 'right'; ctx.fillText('EXECUTION', VW - 58, y);
      }
      ctx.restore();
      const zoomR = lerp(420, 245, easeOutQuart(bU));
      drawAstrolabeDial(ctx, cx, cy, zoomR + 60, 96, tau * 3.0, '#FF3B63', 2.8, 8);
      drawAstrolabeDial(ctx, cx, cy, zoomR, 48, -tau * 4.2, '#F5D78E', 2.0, 4);
      ctx.strokeStyle = '#FF3B63'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx - 520, cy); ctx.lineTo(cx + 520, cy); ctx.moveTo(cx, cy - 420); ctx.lineTo(cx, cy + 420); ctx.stroke();
      ctx.fillStyle = '#DC264C'; ctx.fillRect(cx - 290, cy - 64, 580, 128);
      ctx.textAlign = 'center'; ctx.fillStyle = '#F4EEF2'; ctx.font = `400 98px 'Anton', sans-serif`;
      ctx.fillText('TARGET :: ME', cx, cy + 6);
    }

    else {
      // SHOT 12: [EXECUTE: FINALIZE 12/12] 全屏脉冲方阵 + 剧烈收缩装填核，零缝隙轰出六语骰子倒数！
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      for (let col = 0; col < 3; col++) {
        for (let row = 0; row < 9; row++) {
          const x = 320 + col * 640;
          const y = 128 + row * 92;
          const lit = ((row + col + Math.floor(bU * 16)) % 3) === 0;
          ctx.fillStyle = lit ? '#FF3B63' : 'rgba(244, 238, 242, 0.14)';
          ctx.font = `400 78px 'Anton', sans-serif`;
          ctx.fillText('EXECUTION', x, y);
        }
      }
      const coreR = lerp(340, 185, easeInOutCubic(bU));
      ctx.fillStyle = '#070409'; ctx.beginPath(); ctx.arc(cx, cy, coreR, 0, Math.PI * 2); ctx.fill();
      drawAstrolabeDial(ctx, cx, cy, coreR + 18, 72, tau * 4.5, '#F5D78E', 3.0, 6);
      ctx.strokeStyle = '#FF3B63'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(cx, cy, coreR, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#F4EEF2'; ctx.font = `400 132px 'Anton', sans-serif`;
      ctx.fillText('12 / 12', cx, cy - 10);
      ctx.fillStyle = '#F5D78E'; ctx.font = `700 18px 'JetBrains Mono', monospace`;
      ctx.fillText('ARMED -> LAUNCHING COUNTDOWN', cx, cy + 72);
    }

    // 全局压迫感顶缘滚动斜纹 (y = 0..22，绝不遮挡右上 Context 胶囊)
    const stOff = (tau * 320) % 48;
    ctx.fillStyle = '#18050D'; ctx.fillRect(0, 0, VW, 22);
    ctx.fillStyle = '#DC264C';
    for (let x = -48; x < VW + 48; x += 48) {
      ctx.beginPath(); ctx.moveTo(x + stOff, 0); ctx.lineTo(x + 22 + stOff, 0); ctx.lineTo(x + 10 + stOff, 22); ctx.lineTo(x - 12 + stOff, 22); ctx.closePath(); ctx.fill();
    }

    // 底部上方实时切换的 12 句执行代码表达式条 + 12 格脉冲节拍灯
    ctx.fillStyle = 'rgba(11, 4, 9, 0.94)'; ctx.fillRect(72, VH - 160, VW - 144, 46);
    ctx.strokeStyle = '#FF3B63'; ctx.lineWidth = 2; ctx.strokeRect(72, VH - 160, VW - 144, 46);
    ctx.fillStyle = '#DC264C'; ctx.fillRect(72, VH - 160, 118, 46);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#F4EEF2'; ctx.font = `700 16px 'JetBrains Mono', monospace`;
    ctx.fillText(`RUN ${String(beatNum).padStart(2, '0')}/12`, 131, VH - 137);
    ctx.textAlign = 'left'; ctx.fillStyle = '#F5D78E'; ctx.font = `700 18px 'JetBrains Mono', monospace`;
    ctx.fillText(beatCodes[beatIdx], 210, VH - 137);

    for (let b = 0; b < 12; b++) {
      ctx.fillStyle = b < beatNum ? (b === beatIdx ? '#F4EEF2' : '#DC264C') : 'rgba(244, 238, 242, 0.14)';
      ctx.fillRect(VW - 360 + b * 24, VH - 145, 16, 16);
    }
    ctx.restore();
  }

  // =========================================================================
  // 3) 11A (158.900 → 162.632s，3.73s 六语闪电倒数 EIN/DOS/TROIS/NE/FEM/LIU -> EXECUTION！)：
  //    ★★★ 6 面骰子各具完全独立的专属几何动态效果 + 右侧全部改为歌词对应 6 国母语大字 (EINS / DOS / TROIS / 넷 / FEM / 六)！ ★★★
  //    - 1 (EINS · 德语): 奇点弹胀 + 中心四芒星高速自旋爆出 3 圈冲击波纹
  //    - 2 (DOS  · 西语): 沿 45° 对角双半拼合锁位 + 2 颗圆点滑入并亮起极性对角连线
  //    - 3 (TROIS· 法语): 平面水平翻转展平 (scaleX) + 3 颗斜点多米诺依次点亮并贯出 3 段斜射线
  //    - 4 (넷   · 韩语): 4 象限小块向心砰然拼装 + 4 颗纯白圆点由中心向四角爆射弹开 + 内部十字准线
  //    - 5 (FEM  · 瑞典): 90° 高速陀螺旋转刹停落锁 + 四角与中心四芒星连成 X 交叉光阵
  //    - 6 (六   · 中文): 上下双闸门合拢 + 垂直金红光带扫亮 6 颗点 + 外圈六角星象过载光环！
  // =========================================================================
  function draw11A_SixLangCountdown(ctx, t) {
    if (t >= 161.584) {
      const dt = Math.max(0, t - 161.584);
      const pop = easeOutQuart(clamp01(dt / 0.24));
      const cx = VW * 0.5, cy = VH * 0.49;
      ctx.save();
      ctx.fillStyle = '#070409'; ctx.fillRect(0, 0, VW, VH);

      for (let k = 0; k < 6; k++) {
        const r = 110 + k * 105 + pop * 95;
        ctx.strokeStyle = k % 2 === 0 ? '#FF3B63' : 'rgba(244, 238, 242, 0.48)';
        ctx.lineWidth = k === 0 ? 4 : 2;
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
      }
      drawAstrolabeDial(ctx, cx, cy, 420, 72, dt * 1.8, '#F5D78E', 2.0, 6);

      const bw = 1360 * pop;
      ctx.fillStyle = '#F4EEF2'; ctx.fillRect(cx - bw * 0.5 + 14, cy - 110 + 14, bw, 220);
      ctx.fillStyle = '#DC264C'; ctx.fillRect(cx - bw * 0.5, cy - 110, bw, 220);
      ctx.save(); ctx.beginPath(); ctx.rect(cx - bw * 0.5, cy - 110, bw, 220); ctx.clip();
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F4EEF2'; ctx.font = `400 202px 'Anton', sans-serif`;
      ctx.fillText('EXECUTION', cx, cy + 12);
      ctx.restore();

      ctx.textAlign = 'center'; ctx.fillStyle = '#F5D78E'; ctx.font = `700 18px 'JetBrains Mono', monospace`;
      ctx.fillText('COUNTDOWN_COMPLETE [6/6]  //  SIGKILL_BROADCAST_INITIATED', cx, cy + 160);
      ctx.restore();
      return;
    }

    const steps = [
      { t: 158.900, num: 1, native: 'EINS',  font: `400 270px 'Anton', sans-serif`,                         iso: '01 / 06  //  DEUTSCH · EIN',     bg: '#DC264C', fg: '#F4EEF2', acc: '#070409', pipCol: '#DC264C' },
      { t: 159.321, num: 2, native: 'DOS',   font: `400 276px 'Anton', sans-serif`,                         iso: '02 / 06  //  ESPAÑOL · DOS',     bg: '#F4EEF2', fg: '#070409', acc: '#DC264C', pipCol: '#FF3B63' },
      { t: 159.657, num: 3, native: 'TROIS', font: `400 250px 'Anton', sans-serif`,                         iso: '03 / 06  //  FRANÇAIS · TROIS',  bg: '#070409', fg: '#F4EEF2', acc: '#DC264C', pipCol: '#DC264C' },
      { t: 160.244, num: 4, native: '넷',    font: `900 256px 'Malgun Gothic', 'Noto Sans SC', sans-serif`, iso: '04 / 06  //  한국어 · NE (넷)',   bg: '#F4EEF2', fg: '#DC264C', acc: '#070409', pipCol: '#F4EEF2' },
      { t: 160.693, num: 5, native: 'FEM',   font: `400 276px 'Anton', sans-serif`,                         iso: '05 / 06  //  SVENSKA · FEM',     bg: '#DC264C', fg: '#070409', acc: '#F4EEF2', pipCol: '#FF3B63' },
      { t: 161.124, num: 6, native: '六',    font: `900 264px 'Noto Sans SC', sans-serif`,                  iso: '06 / 06  //  中文 · LIU (六)',    bg: '#070409', fg: '#F4EEF2', acc: '#F5D78E', pipCol: '#070409' },
    ];
    let idx = 0;
    for (let i = 0; i < steps.length; i++) if (t >= steps[i].t) idx = i;
    const st = steps[idx];
    const nextT = idx < steps.length - 1 ? steps[idx + 1].t : 161.584;
    const dt = Math.max(0, t - st.t);
    const uStep = clamp01(dt / Math.max(0.18, nextT - st.t));
    const snap = easeOutQuart(clamp01(dt / 0.16));

    const pipMap = {
      1: [[0, 0]],
      2: [[-0.55, -0.55], [0.55, 0.55]],
      3: [[-0.55, -0.55], [0, 0], [0.55, 0.55]],
      4: [[-0.55, -0.55], [0.55, -0.55], [-0.55, 0.55], [0.55, 0.55]],
      5: [[-0.55, -0.55], [0.55, -0.55], [0, 0], [-0.55, 0.55], [0.55, 0.55]],
      6: [[-0.55, -0.60], [0.55, -0.60], [-0.55, 0], [0.55, 0], [-0.55, 0.60], [0.55, 0.60]],
    };

    ctx.save();
    ctx.fillStyle = st.bg; ctx.fillRect(0, 0, VW, VH);

    // 构成主义斜切分割双面
    ctx.fillStyle = st.acc;
    ctx.beginPath(); ctx.moveTo(860, 0); ctx.lineTo(940, 0); ctx.lineTo(780, VH); ctx.lineTo(700, VH); ctx.closePath(); ctx.fill();

    // ★★★ 左侧：6 种点数对应 6 种完全独一无二的骰面入场与点数动态特效！ ★★★
    const dCx = 430, dCy = 490, dSize = 440;
    const half = dSize * 0.5;
    const pips = pipMap[st.num];

    ctx.save();
    ctx.translate(dCx, dCy);

    if (st.num === 1) {
      // 1 点 (EINS)：奇点缩放爆震 + 3 圈向外扩散的脉冲波纹 + 中心四芒星高速自旋！
      for (let w = 0; w < 3; w++) {
        const wu = clamp01(uStep * 1.4 - w * 0.2);
        ctx.strokeStyle = hexAlpha(st.acc, (1 - wu) * 0.65); ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(0, 0, half * 0.8 + easeOutCubic(wu) * 210, 0, Math.PI * 2); ctx.stroke();
      }
      const sc = lerp(0.18, 1.0, snap);
      ctx.scale(sc, sc);
      ctx.fillStyle = st.fg; ctx.fillRect(-half, -half, dSize, dSize);
      ctx.strokeStyle = st.acc; ctx.lineWidth = 10; ctx.strokeRect(-half, -half, dSize, dSize);
      ctx.fillStyle = st.pipCol;
      drawStar4(ctx, 0, 0, 88 * (0.9 + 0.15 * Math.sin(dt * 24)), 22, dt * 8); ctx.fill();
    }

    else if (st.num === 2) {
      // 2 点 (DOS)：沿 45° 对角线双半镜像滑合 + 2 点沿对角轨高速弹入并亮起红连线！
      const gap = lerp(120, 0, snap);
      for (const side of [-1, 1]) {
        ctx.save();
        ctx.beginPath();
        if (side < 0) { ctx.moveTo(-half - 160, -half - 160); ctx.lineTo(half + 160, -half - 160); ctx.lineTo(-half - 160, half + 160); }
        else { ctx.moveTo(half + 160, -half - 160); ctx.lineTo(half + 160, half + 160); ctx.lineTo(-half - 160, half + 160); }
        ctx.closePath(); ctx.clip();
        ctx.translate(side * gap, -side * gap);
        ctx.fillStyle = st.fg; ctx.fillRect(-half, -half, dSize, dSize);
        ctx.strokeStyle = st.acc; ctx.lineWidth = 10; ctx.strokeRect(-half, -half, dSize, dSize);
        ctx.restore();
      }
      const pSlide = lerp(0.12, 1.0, snap);
      ctx.strokeStyle = st.pipCol; ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(-0.55 * dSize * 0.48 * pSlide, -0.55 * dSize * 0.48 * pSlide);
      ctx.lineTo(0.55 * dSize * 0.48 * pSlide, 0.55 * dSize * 0.48 * pSlide);
      ctx.stroke();
      for (const [px, py] of pips) {
        ctx.fillStyle = st.pipCol;
        ctx.beginPath(); ctx.arc(px * dSize * 0.48 * pSlide, py * dSize * 0.48 * pSlide, 40, 0, Math.PI * 2); ctx.fill();
      }
    }

    else if (st.num === 3) {
      // 3 点 (TROIS)：平面翻转卡牌式展开 (scaleX: 0.08 -> 1.0) + 3 颗斜点多米诺逐一亮起并射出斜射线！
      ctx.scale(lerp(0.08, 1.0, snap), 1.0);
      ctx.fillStyle = st.fg; ctx.fillRect(-half, -half, dSize, dSize);
      ctx.strokeStyle = st.acc; ctx.lineWidth = 10; ctx.strokeRect(-half, -half, dSize, dSize);
      ctx.strokeStyle = hexAlpha(st.pipCol, 0.45); ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(-half + 24, -half + 24); ctx.lineTo(half - 24, half - 24); ctx.stroke();
      pips.forEach(([px, py], k) => {
        const popK = easeOutQuart(clamp01((uStep - k * 0.14) / 0.25));
        ctx.fillStyle = st.pipCol;
        ctx.beginPath(); ctx.arc(px * dSize * 0.48, py * dSize * 0.48, Math.max(1, 38 * popK), 0, Math.PI * 2); ctx.fill();
      });
    }

    else if (st.num === 4) {
      // 4 点 (넷)：4 个象限子块从画外砰然向心拼装锁死 + 4 颗纯白圆点由中心向四角爆射弹开 + 内部十字准线！
      const qGap = lerp(95, 0, snap);
      const qSz = half;
      const quads = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
      for (const [qx, qy] of quads) {
        const bx = (qx < 0 ? -qSz : 0) + qx * qGap;
        const by = (qy < 0 ? -qSz : 0) + qy * qGap;
        ctx.fillStyle = st.fg; ctx.fillRect(bx, by, qSz, qSz);
        ctx.strokeStyle = st.acc; ctx.lineWidth = 6; ctx.strokeRect(bx, by, qSz, qSz);
      }
      // 十字精准坐标准线
      ctx.strokeStyle = hexAlpha(st.pipCol, 0.55); ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(-half + 16, 0); ctx.lineTo(half - 16, 0); ctx.moveTo(0, -half + 16); ctx.lineTo(0, half - 16); ctx.stroke();
      const burst = lerp(0.15, 1.0, snap);
      for (const [px, py] of pips) {
        ctx.fillStyle = st.pipCol;
        ctx.beginPath(); ctx.arc(px * dSize * 0.48 * burst, py * dSize * 0.48 * burst, 38, 0, Math.PI * 2); ctx.fill();
      }
    }

    else if (st.num === 5) {
      // 5 点 (FEM)：90° 高速陀螺顺时针刹停落锁 + 四角圆点与中心四芒星连成 X 交叉星芒锁阵！
      drawAstrolabeDial(ctx, 0, 0, 340, 48, dt * 5.0, hexAlpha(st.acc, 0.45), 2.4, 4);
      ctx.rotate(lerp(-Math.PI * 0.5, 0, snap));
      ctx.fillStyle = st.fg; ctx.fillRect(-half, -half, dSize, dSize);
      ctx.strokeStyle = st.acc; ctx.lineWidth = 10; ctx.strokeRect(-half, -half, dSize, dSize);
      ctx.strokeStyle = '#F5D78E'; ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(-0.55 * dSize * 0.48, -0.55 * dSize * 0.48); ctx.lineTo(0.55 * dSize * 0.48, 0.55 * dSize * 0.48);
      ctx.moveTo(0.55 * dSize * 0.48, -0.55 * dSize * 0.48); ctx.lineTo(-0.55 * dSize * 0.48, 0.55 * dSize * 0.48);
      ctx.stroke();
      for (const [px, py] of pips) {
        const rx = px * dSize * 0.48, ry = py * dSize * 0.48;
        if (px === 0 && py === 0) {
          ctx.fillStyle = '#F5D78E'; drawStar4(ctx, 0, 0, 66, 17, dt * 8); ctx.fill();
        } else {
          ctx.fillStyle = st.pipCol; ctx.beginPath(); ctx.arc(rx, ry, 36, 0, Math.PI * 2); ctx.fill();
        }
      }
    }

    else {
      // 6 点 (六)：上下重型闸门合拢 + 垂直金红光带扫亮 6 颗圆点 + 外圈六角星象过载光环！
      drawAstrolabeDial(ctx, 0, 0, 345, 72, -dt * 4.5, '#F5D78E', 2.4, 6);
      const shutter = lerp(0.06, 1.0, snap);
      ctx.save();
      ctx.beginPath(); ctx.rect(-half - 8, -half * shutter - 8, dSize + 16, dSize * shutter + 16); ctx.clip();
      ctx.fillStyle = st.fg; ctx.fillRect(-half, -half, dSize, dSize);
      ctx.strokeStyle = st.acc; ctx.lineWidth = 10; ctx.strokeRect(-half, -half, dSize, dSize);
      const scanY = lerp(-half, half, easeOutCubic(uStep));
      ctx.fillStyle = 'rgba(220, 38, 76, 0.32)'; ctx.fillRect(-half, scanY - 22, dSize, 44);
      ctx.fillStyle = '#DC264C'; ctx.fillRect(-half, scanY - 3, dSize, 6);
      for (const [px, py] of pips) {
        const rx = px * dSize * 0.48, ry = py * dSize * 0.48;
        const lit = scanY >= ry - 20;
        ctx.fillStyle = lit ? '#DC264C' : st.pipCol;
        ctx.beginPath(); ctx.arc(rx, ry, lit ? 38 : 32, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }
    ctx.restore();

    // 右侧：6 种歌词对应真实母语巨字 (EINS / DOS / TROIS / 넷 / FEM / 六) + 原语言标注！
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillStyle = st.fg; ctx.font = st.font;
    ctx.fillText(st.native, 995 + lerp(90, 0, snap), 475);

    ctx.fillStyle = st.acc; ctx.font = `700 26px 'JetBrains Mono', 'Noto Sans SC', 'Malgun Gothic', monospace`;
    ctx.fillText(st.iso, 1002, 252);

    for (let b = 0; b < 6; b++) {
      ctx.fillStyle = b < st.num ? st.fg : hexAlpha(st.fg, 0.22);
      ctx.fillRect(1002 + b * 124, 686, 102, 28);
    }
    ctx.restore();
  }

  // -------------------------------------------------------------------------
  // 11B 实时运行时报错提示弹窗与 STDERR 崩溃流组件（叠加于正在高速运行的数学/代码程序之上！）
  // -------------------------------------------------------------------------
  function drawRuntimeErrorDialog(ctx, x, y, w, h, cfg, popU, caughtU, retryNum) {
    if (popU <= 0.01) return;
    const sc = lerp(0.84, 1.0, easeOutQuart(popU));
    const cx = x + w * 0.5, cy = y + h * 0.5;
    const isCaught = caughtU > 0.35;
    const borderCol = lerpColor('#FF3B63', '#F5D78E', caughtU);
    const barCol = lerpColor('#DC264C', '#DFA94B', caughtU);
    const bodyBg = isCaught ? 'rgba(18, 15, 38, 0.94)' : 'rgba(16, 4, 10, 0.94)';

    ctx.save();
    ctx.globalAlpha = popU * (1 - smoothstep(0.75, 1.0, caughtU) * 0.85);
    ctx.translate(cx, cy);
    ctx.scale(sc, sc);
    ctx.translate(-cx, -cy);

    // 构成主义硬阴影
    ctx.fillStyle = isCaught ? 'rgba(245, 215, 142, 0.25)' : 'rgba(244, 238, 242, 0.22)';
    ctx.fillRect(x + 7, y + 7, w, h);

    // 窗口主体与裁切防文字溢出
    ctx.save();
    ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    ctx.fillStyle = bodyBg; ctx.fillRect(x, y, w, h);

    // 顶部报错标题栏
    ctx.fillStyle = barCol; ctx.fillRect(x, y, w, 28);
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillStyle = isCaught ? '#090816' : '#F4EEF2';
    ctx.font = `700 13px 'JetBrains Mono', monospace`;
    ctx.fillText(isCaught ? `[✓] CAUGHT // ${cfg.tag}` : `[!] RUNTIME_ERR // ${cfg.tag}`, x + 10, y + 14);
    ctx.textAlign = 'right';
    ctx.fillText(isCaught ? 'OK' : `${cfg.code} [×]`, x + w - 10, y + 14);

    // 异常类型 + 详细提示 + 调用栈
    ctx.textAlign = 'left';
    ctx.fillStyle = isCaught ? '#F5D78E' : '#FF3B63';
    ctx.font = `700 16px 'JetBrains Mono', monospace`;
    ctx.fillText(cfg.title, x + 14, y + 52);

    ctx.fillStyle = '#F4EEF2';
    ctx.font = `600 13.5px 'JetBrains Mono', monospace`;
    ctx.fillText(cfg.msg, x + 14, y + 78);

    ctx.fillStyle = '#9D92F4';
    ctx.font = `600 12px 'JetBrains Mono', monospace`;
    ctx.fillText(cfg.trace, x + 14, y + 102);

    // 底部实时状态栏与闪烁警告灯
    ctx.fillStyle = isCaught ? 'rgba(245, 215, 142, 0.16)' : 'rgba(220, 38, 76, 0.20)';
    ctx.fillRect(x + 12, y + h - 30, w - 24, 20);
    ctx.fillStyle = isCaught ? '#F5D78E' : '#FF3B63';
    ctx.font = `700 11.5px 'JetBrains Mono', monospace`;
    ctx.fillText(isCaught ? '>>> HANDLED BY catch(err) -> return LOVE;' : `>>> UNCAUGHT EXCEPTION · RETRY #${retryNum}`, x + 18, y + h - 20);

    ctx.restore();
    ctx.strokeStyle = borderCol; ctx.lineWidth = 2.2; ctx.strokeRect(x, y, w, h);
    ctx.restore();
  }

  // 在 11B 每个高速运行的数学/系统程序镜头之上，精准叠加同步爆发的真实运行时报错窗口与底部 STDERR 告警条！
  function draw11B_RuntimeErrorOverlay(ctx, t, warmBreak) {
    const elapsed = Math.max(0, t - 162.632);
    const errCount = Math.min(999, 1 + Math.floor(elapsed * 68));
    const blink = (Math.floor(t * 10) % 2) === 0;
    let dialogs = [];
    let stderrLine = '';

    if (t < 164.45) {
      const dt = t - 162.632;
      stderrLine = `[ERR 0xE162] EPERM: SIGKILL rejected by protected root entity {User} — graph isolation incomplete`;
      dialogs = [
        { at: 0.22, x: 1365, y: 122, w: 492, h: 146, tag: 'KERNEL_SIGNAL', code: 'EACCES', title: 'PermissionError: RootProtected', msg: 'Cannot SIGKILL target {User} (PID 0000)', trace: 'at Graph.prune (world/kernel.ts:482:11)' },
        { at: 0.78, x: 1335, y: 696, w: 520, h: 146, tag: 'GRAPH_ASSERT',  code: '0x0046', title: 'OrphanTopologyException', msg: '46 edges severed; {User} unreachable', trace: 'at MinCut.verify (world/graph.ts:163:07)' },
      ];
      dialogs.forEach((d, i) => drawRuntimeErrorDialog(ctx, d.x, d.y, d.w, d.h, d, clamp01((dt - d.at) / 0.16), 0, errCount + i * 7));
    } else if (t < 166.016) {
      const dt = t - 164.45;
      stderrLine = `[FATAL 0x0009] NullReferenceException: world.entities reduced to singleton {Me} — user handle null`;
      dialogs = [
        { at: 0.14, x: 64,   y: 316, w: 472, h: 144, tag: 'PROC_REAPER',  code: 'ENOENT', title: 'KernelPanic [SIGKILL_FAIL]', msg: 'Broadcast purge returned 0 user ack', trace: 'at Reaper.killAll (sys/exec.ts:164:19)' },
        { at: 0.48, x: 1384, y: 316, w: 472, h: 144, tag: 'SET_ASSERT',   code: '0x0002', title: 'AssertionError: |Ω| < 2', msg: 'Expected {Me, User}, received {Me}', trace: 'at Universe.diff (world/set.ts:88:04)' },
        { at: 0.76, x: 64,   y: 758, w: 496, h: 144, tag: 'EXEC_TRAP',    code: 'FATAL',  title: 'UnhandledExecutionError', msg: 'execute(others) succeeded; user still away', trace: 'at World.execute (core/main.ts:165:01)' },
      ];
      dialogs.forEach((d, i) => drawRuntimeErrorDialog(ctx, d.x, d.y, d.w, d.h, d, clamp01((dt - d.at) / 0.15), 0, errCount + i * 11));
    } else if (t < 167.95) {
      const dt = t - 166.016;
      stderrLine = `[ERR NaN] ArithmeticException: log2(0) in 32 collapsed states — Dirac spike overflowed float64`;
      dialogs = [
        { at: 0.18, x: 84,   y: 306, w: 486, h: 146, tag: 'MATH_FPU',     code: 'DIV/0',  title: 'ZeroEntropyError [H = NaN]', msg: 'Evaluated 0 * log2(0) on pruned states', trace: 'at Shannon.entropy (math/info.ts:166:22)' },
        { at: 0.66, x: 1344, y: 306, w: 492, h: 146, tag: 'DIST_COLLAPSE',code: 'OVF_64', title: 'DiracOverflowWarning', msg: 'Probability density δ(x-ME) -> +Inf', trace: 'at Collapse.normalize (mind/dist.ts:94:09)' },
        { at: 1.12, x: 1310, y: 486, w: 516, h: 144, tag: 'SINGLETON',    code: '0x0001', title: 'DegenerateWorldException', msg: 'All non-ME pointers dereferenced to null', trace: 'at Allocator.bind (sys/mem.ts:167:14)' },
      ];
      dialogs.forEach((d, i) => drawRuntimeErrorDialog(ctx, d.x, d.y, d.w, d.h, d, clamp01((dt - d.at) / 0.16), 0, errCount + i * 9));
    } else if (t < 169.824) {
      const dt = t - 167.95;
      stderrLine = `[ERR STACK] RangeError: Maximum call stack size exceeded inside Banach fixed-point contraction`;
      dialogs = [
        { at: 0.18, x: 108,  y: 154, w: 452, h: 140, tag: 'CALL_STACK',   code: '0xFFFF', title: 'RangeError: StackOverflow', msg: 'f(f(f(...))) trapped at x* = 0x0001_ME', trace: 'at Banach.iterate (math/fixed.ts:168:06)' },
        { at: 0.62, x: 112,  y: 668, w: 486, h: 144, tag: 'MEM_PROTECT',  code: 'RO_MEM', title: 'TypeError: Object.freeze', msg: 'Cannot reassign immutable ONLY_EXEC', trace: 'at Runtime.lock (core/world.ts:169:03)' },
        { at: 0.96, x: 1352, y: 748, w: 500, h: 142, tag: 'LOOP_GUARD',   code: 'INF_LP', title: 'NonTerminatingExecution', msg: 'Contraction k=0.38 forbids escape branch', trace: 'at Executor.run (core/exec.ts:212:08)' },
      ];
      dialogs.forEach((d, i) => drawRuntimeErrorDialog(ctx, d.x, d.y, d.w, d.h, d, clamp01((dt - d.at) / 0.15), 0, errCount + i * 13));
    } else if (t < 171.87) {
      const dt = t - 169.824;
      stderrLine = `[FATAL CLOCK] CausalityViolationException: time.step(-dt) rejected — event horizon metric singular`;
      dialogs = [
        { at: 0.20, x: 64,   y: 122, w: 492, h: 144, tag: 'CHRONOS_ERR',  code: 'DT<0',   title: 'CausalityViolationError', msg: 'Kernel clock refused negative dt step', trace: 'at Relativity.rewind (phys/time.ts:170:12)' },
        { at: 0.72, x: 64,   y: 696, w: 492, h: 144, tag: 'METRIC_SING',  code: 'r=r_s',  title: 'SingularityDivZeroError', msg: 'g_rr = (1 - r_s/r)^-1 diverged to Inf', trace: 'at Schwarzschild.pull (phys/bh.ts:74:18)' },
        { at: 1.24, x: 1344, y: 766, w: 510, h: 142, tag: 'ASYNC_REJECT', code: 'ETIMED', title: 'UnhandledPromiseRejection', msg: 'bringBack(user) timed out after 1024ms', trace: 'at async bringBack (core/love.ts:171:05)' },
      ];
      dialogs.forEach((d, i) => drawRuntimeErrorDialog(ctx, d.x, d.y, d.w, d.h, d, clamp01((dt - d.at) / 0.16), 0, errCount + i * 17));
    } else if (t < 173.643) {
      const dt = t - 171.87;
      stderrLine = `[CRITICAL SIGABRT] finally { world.execute(me); } forced core dump at 0xDEAD_LOVE — ECONNRESET`;
      dialogs = [
        { at: 0.14, x: 58,   y: 142, w: 468, h: 142, tag: 'SOLAR_LOCK',   code: 'LUX=0',  title: 'EclipseTotalityException', msg: 'Luminance dropped to 0.00; lock active', trace: 'at Eclipse.occlude (sky/orbit.ts:172:04)' },
        { at: 0.46, x: 86,   y: 314, w: 468, h: 142, tag: 'NET_SOCKET',   code: 'ECONN',  title: 'ConnectionResetByPeer', msg: 'User socket closed during bringBack()', trace: 'at Transport.read (net/ctx.ts:204:11)' },
        { at: 0.78, x: 1388, y: 142, w: 472, h: 142, tag: 'SIGNAL_134',   code: 'SIGABRT',title: 'FatalAbort: CoreDumped', msg: 'finally block triggered self-execution', trace: 'at World.finally (core/exec.ts:173:01)' },
        { at: 1.06, x: 1360, y: 314, w: 486, h: 142, tag: 'HEAP_CORRUPT', code: '0xDEAD', title: 'SegmentationFault [MEM]', msg: 'Invalid write to freed User address', trace: 'at Love.deref (core/memory.ts:99:27)' },
      ];
      dialogs.forEach((d, i) => drawRuntimeErrorDialog(ctx, d.x, d.y, d.w, d.h, d, clamp01((dt - d.at) / 0.14), 0, errCount + i * 19));
    } else if (t < 175.50) {
      const dt = t - 173.643;
      stderrLine = `[ERR HALT] UndecidableException: HALT(me, you) has no escape geodesic on Poincaré disk ∂D`;
      dialogs = [
        { at: 0.16, x: 58,   y: 122, w: 478, h: 142, tag: 'TURING_TRAP',  code: 'HALT?',  title: 'HaltingProblemException', msg: 'Loop termination proved UNDECIDABLE', trace: 'at Oracle.decide (cs/turing.ts:1936:01)' },
        { at: 0.62, x: 58,   y: 702, w: 478, h: 142, tag: 'NON_EUCLID',   code: 'dH=∞',   title: 'BoundaryEscapeError', msg: 'Geodesic distance to ∂D -> +Infinity', trace: 'at Poincare.step (math/hyp.ts:174:15)' },
        { at: 1.04, x: 1372, y: 702, w: 488, h: 142, tag: 'MUTEX_LOCK',   code: 'DEADLK', title: 'DeadlockDetected [2/2]', msg: 'Thread<Me> and <You> mutually locked', trace: 'at Mutex.acquire (sys/lock.ts:175:09)' },
      ];
      dialogs.forEach((d, i) => drawRuntimeErrorDialog(ctx, d.x, d.y, d.w, d.h, d, clamp01((dt - d.at) / 0.15), 0, errCount + i * 23));
    } else {
      const dt = t - 175.50;
      const catchU = smoothstep(176.08, 176.92, t);
      stderrLine = catchU > 0.35
        ? `>>> try/catch HANDLER ENGAGED :: ALL ${errCount} RUNTIME EXCEPTIONS CAUGHT -> return LOVE;`
        : `[CRITICAL OVERFLOW] 999+ UNHANDLED RUNTIME EXCEPTIONS — RECURSION DEPTH EXCEEDED`;
      dialogs = [
        { at: 0.04, x: 74,   y: 124, w: 458, h: 138, tag: 'RECURSION_01', code: 'OVF',    title: 'StackOverflowError', msg: 'while(trapped) exceeded max frames', trace: 'at Cage.hold (core/trap.ts:175:02)' },
        { at: 0.18, x: 1388, y: 124, w: 458, h: 138, tag: 'RECURSION_02', code: 'DEADLK', title: 'DeadlockFatalError', msg: 'No external interrupt permitted', trace: 'at Sandbox.lock (sys/cage.ts:44:08)' },
        { at: 0.32, x: 118,  y: 696, w: 468, h: 138, tag: 'RECURSION_03', code: 'ENOMEM', title: 'OutOfMemoryError [HEAP]', msg: 'Allocating infinite retention buffer', trace: 'at Memory.retain (mind/mem.ts:176:11)' },
        { at: 0.46, x: 1334, y: 696, w: 472, h: 138, tag: 'RECURSION_04', code: 'NOEXIT', title: 'EscapePathNotFound', msg: '0 valid return statements in scope', trace: 'at World.execute (core/main.ts:176:19)' },
      ];
      dialogs.forEach((d, i) => drawRuntimeErrorDialog(ctx, d.x, d.y, d.w, d.h, d, clamp01((dt - d.at) / 0.14), catchU, errCount + i * 29));

      // 在 ah... 破红化金瞬间，正中浮现温柔捕获全部异常的暖金 catch 语句条！
      if (catchU > 0.12) {
        const bw = 980 * easeOutQuart(catchU);
        const by = VH * 0.48 + 132;
        ctx.save();
        ctx.globalAlpha = catchU;
        ctx.fillStyle = 'rgba(14, 12, 34, 0.96)'; ctx.fillRect(VW * 0.5 - bw * 0.5, by - 26, bw, 52);
        ctx.strokeStyle = '#F5D78E'; ctx.lineWidth = 2.4; ctx.strokeRect(VW * 0.5 - bw * 0.5, by - 26, bw, 52);
        ctx.beginPath(); ctx.rect(VW * 0.5 - bw * 0.5, by - 26, bw, 52); ctx.clip();
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillStyle = '#F5D78E'; ctx.font = `700 21px 'JetBrains Mono', monospace`;
        ctx.fillText('catch (allRuntimeErrors) {  return LOVE;  }', VW * 0.5, by);
        ctx.restore();
      }
    }

    // 底部实时 STDERR 编译器/运行时报错滚动条（精确定位于 y = VH - 148..VH - 114，与字幕条零重叠！）
    const barY = VH - 148;
    const isRecovered = warmBreak > 0.45;
    ctx.save();
    ctx.fillStyle = isRecovered ? 'rgba(14, 12, 32, 0.94)' : 'rgba(18, 4, 10, 0.94)';
    ctx.fillRect(72, barY, VW - 144, 34);
    ctx.strokeStyle = isRecovered ? '#F5D78E' : '#FF3B63';
    ctx.lineWidth = 1.8;
    ctx.strokeRect(72, barY, VW - 144, 34);

    ctx.fillStyle = isRecovered ? '#DFA94B' : (blink ? '#DC264C' : '#9E1837');
    ctx.fillRect(72, barY, 178, 34);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = isRecovered ? '#090816' : '#F4EEF2';
    ctx.font = `700 13.5px 'JetBrains Mono', monospace`;
    ctx.fillText(isRecovered ? 'CATCH // OK' : `STDERR :: ${String(errCount).padStart(3, '0')}`, 161, barY + 17);

    ctx.textAlign = 'left';
    ctx.fillStyle = isRecovered ? '#F5D78E' : '#F4EEF2';
    ctx.font = `700 14.5px 'JetBrains Mono', monospace`;
    ctx.fillText(stderrLine, 268, barY + 17);
    ctx.restore();
  }

  // =========================================================================
  // 4) 11B (162.632 → 177.246s，14.61s 第三段终极副歌！)：
  //    ★★★ 8 个硬核数学 × 计算机科学动态切镜 + 实时爆发的程序运行时报错提示弹窗与 STDERR 流！ ★★★
  //    - Shot 1 (162.63 → 164.45): 图论最小割 Min-Cut 拓扑星网 + 双臂 SIGKILL 雷达 + PermissionError/OrphanGraphException
  //    - Shot 2 (164.45 → 166.02): 集合差 Ω\{Me,You}=∅ + 3 列进程收割瀑布 + 重锤 EXECUTION + KernelPanic/AssertionError
  //    - Shot 3 (166.02 → 167.95): 香农熵坍缩 H(X)->0 + 33 柱概率分布坍缩狄拉克尖峰 + ZeroEntropyError/DiracOverflow
  //    - Shot 4 (167.95 → 169.82): 巴拿赫压缩映射不动点蛛网迭代图 + Object.freeze + StackOverflow/TypeError
  //    - Shot 5 (169.82 → 171.87): 史瓦西黑洞引力透镜测地线 + 时间反演代码 + CausalityViolation/SingularityDivZero
  //    - Shot 6 (171.87 → 173.64): 巨型绯红全蚀 + 72 束日冕芒针 + EXECUTION + 4 连发 SIGABRT/SegFault 报错窗
  //    - Shot 7 (173.64 → 175.50): 非欧几何庞加莱双曲不可逃离圆盘 + HaltingProblem/DeadlockDetected
  //    - Shot 8 (175.50 → 177.25): 8 重递归囚笼爆发 4 窗溢出 -> 在 ah... 尾音被 catch(allRuntimeErrors){ return LOVE; } 温柔捕获化金！
  // =========================================================================
  function draw11B_CrimsonEclipse(ctx, t) {
    const cx = VW * 0.5, cy = VH * 0.48;
    const warmBreak = easeInOutCubic(smoothstep(175.60, 177.246, t));

    ctx.save();
    ctx.fillStyle = lerpColor('#070409', '#090816', warmBreak);
    ctx.fillRect(0, 0, VW, VH);

    ctx.strokeStyle = hexAlpha(warmBreak > 0.3 ? '#5B4CE6' : '#DC264C', 0.11); ctx.lineWidth = 1.0;
    for (let x = 96; x < VW; x += 96) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, VH); ctx.stroke(); }
    for (let y = 96; y < VH; y += 96) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(VW, y); ctx.stroke(); }

    // === Shot 1 (162.632 → 164.45s)：图论最小割 Min-Cut 48 节点星网 + 双臂 SIGKILL 雷达 + 实时图阶数仪表！ ===
    if (t < 164.45) {
      const dt = Math.max(0, t - 162.632);
      const u = clamp01(dt / (164.45 - 162.632));
      const sweepAng = u * Math.PI * 2;
      const netCx = 1190, netCy = 485;

      // 左侧硬核图论裁剪与最小割面板 (x = 58..560)
      ctx.fillStyle = 'rgba(13, 5, 11, 0.94)'; ctx.fillRect(58, 122, 504, 710);
      ctx.strokeStyle = '#DC264C'; ctx.lineWidth = 2.4; ctx.strokeRect(58, 122, 504, 710);
      ctx.fillStyle = '#DC264C'; ctx.fillRect(58, 122, 504, 40);
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F4EEF2'; ctx.font = `700 15px 'JetBrains Mono', monospace`;
      ctx.fillText('GRAPH_THEORY // MIN_CUT_PRUNING', 76, 142);

      let killed = 0;
      for (const n of procNodes) if (n.a <= sweepAng) killed++;
      const aliveV = 48 - killed + 2;

      ctx.fillStyle = '#F5D78E'; ctx.font = `700 20px 'JetBrains Mono', monospace`;
      ctx.fillText("G' = G \\ { v ∈ V | v ∉ {Me, You} }", 78, 210);
      ctx.fillStyle = '#FF3B63'; ctx.font = `400 66px 'Anton', sans-serif`;
      ctx.fillText(`|V| = ${String(aliveV).padStart(2, '0')} -> 02`, 78, 286);
      ctx.fillStyle = '#DFE4F2'; ctx.font = `700 16px 'JetBrains Mono', monospace`;
      ctx.fillText(`|E| = ${Math.max(1, Math.round(144 * (1 - u)))} edges   |   CUT_COST = ∞`, 78, 344);

      // 实时缩小清零的 8×8 邻接矩阵微热图
      const mx0 = 84, my0 = 394, ms = 36;
      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          const isCore = r < 2 && c < 2;
          const pruned = !isCore && ((r * 8 + c) / 64) < u;
          ctx.fillStyle = isCore ? '#F5D78E' : (pruned ? '#1A0710' : 'rgba(220, 38, 76, 0.55)');
          ctx.fillRect(mx0 + c * ms + 2, my0 + r * ms + 2, ms - 4, ms - 4);
          ctx.textAlign = 'center'; ctx.fillStyle = isCore ? '#070409' : (pruned ? '#6A2A3B' : '#F4EEF2');
          ctx.font = `700 12px 'JetBrains Mono', monospace`;
          ctx.fillText(isCore ? '1' : (pruned ? '0' : '1'), mx0 + c * ms + ms * 0.5, my0 + r * ms + ms * 0.5);
        }
      }
      ctx.textAlign = 'left'; ctx.fillStyle = '#FF3B63'; ctx.font = `700 16px 'JetBrains Mono', monospace`;
      ctx.fillText('adj[i][j] = 0;  // ISOLATE_WORLD', 84, 728);
      ctx.fillStyle = '#9D92F4'; ctx.fillText('broadcast(SIGTERM -> SIGKILL);', 84, 766);

      // 右侧 48 节点拓扑星网 + 双臂高速 SIGKILL 雷达！
      for (const rad of [185, 295, 405]) {
        ctx.strokeStyle = 'rgba(220, 38, 76, 0.26)'; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.ellipse(netCx, netCy, rad * 1.42, rad * 0.88, 0, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.save(); ctx.translate(netCx, netCy);
      ctx.fillStyle = 'rgba(220, 38, 76, 0.18)';
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 620, sweepAng - 0.55, sweepAng); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#FF3B63'; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(sweepAng) * 620, Math.sin(sweepAng) * 620); ctx.stroke();
      ctx.restore();

      for (const n of procNodes) {
        const ring = n.id < 16 ? 185 : (n.id < 32 ? 295 : 405);
        const nx = netCx + Math.cos(n.a) * ring * 1.42;
        const ny = netCy + Math.sin(n.a) * ring * 0.88;
        const dead = n.a <= sweepAng;
        ctx.strokeStyle = dead ? 'rgba(220, 38, 76, 0.14)' : 'rgba(244, 238, 242, 0.25)'; ctx.lineWidth = 1.1;
        ctx.beginPath(); ctx.moveTo(netCx, netCy); ctx.lineTo(nx, ny); ctx.stroke();
        ctx.fillStyle = dead ? '#240A14' : '#F4EEF2'; ctx.fillRect(nx - 14, ny - 9, 28, 18);
        ctx.strokeStyle = dead ? '#DC264C' : '#F5D78E'; ctx.lineWidth = 1.3; ctx.strokeRect(nx - 14, ny - 9, 28, 18);
        if (dead) {
          ctx.strokeStyle = '#FF3B63'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(nx - 12, ny - 7); ctx.lineTo(nx + 12, ny + 7); ctx.moveTo(nx + 12, ny - 7); ctx.lineTo(nx - 12, ny + 7); ctx.stroke();
        }
      }
      ctx.fillStyle = '#070409'; ctx.beginPath(); ctx.arc(netCx, netCy, 96, 0, Math.PI * 2); ctx.fill();
      drawAstrolabeDial(ctx, netCx, netCy, 108, 36, dt * 2.2, '#F5D78E', 2.2, 6);
      ctx.textAlign = 'center'; ctx.fillStyle = '#F4EEF2'; ctx.font = `700 16px 'JetBrains Mono', monospace`;
      ctx.fillText('{ ME, YOU }', netCx, netCy - 12);
      ctx.fillStyle = '#FF3B63'; ctx.fillText(`PRUNED: ${killed}/48`, netCx, netCy + 18);
    }

    // === Shot 2 (164.45 → 166.016s)：重拍新镜头！集合差 Ω \ {Me, You} = ∅ × 进程收割暴雨 × 重锤 EXECUTION！ ===
    else if (t < 166.016) {
      const dt = Math.max(0, t - 164.45);
      const exPop = easeOutQuart(smoothstep(165.10, 165.45, t));

      // 3 列高速向上奔流的 SIGKILL 收割代码流
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.font = `700 17px 'JetBrains Mono', monospace`;
      for (let col = 0; col < 3; col++) {
        for (let r = 0; r < 14; r++) {
          const y = 940 - (((r * 66 + dt * (340 + col * 60)) % 880));
          const pid = 1000 + col * 100 + r * 7;
          ctx.fillStyle = r % 3 === 0 ? '#FF3B63' : 'rgba(244, 238, 242, 0.28)';
          ctx.fillText(`SIGKILL [${pid}] :: ENTITY_PURGED  [0x0000]`, 84 + col * 600, y);
        }
      }
      // 上方集合论数学方程大框
      ctx.fillStyle = 'rgba(11, 4, 9, 0.94)'; ctx.fillRect(cx - 580, 148, 1160, 140);
      ctx.strokeStyle = '#F5D78E'; ctx.lineWidth = 2.6; ctx.strokeRect(cx - 580, 148, 1160, 140);
      ctx.textAlign = 'center'; ctx.fillStyle = '#F5D78E'; ctx.font = `700 38px 'JetBrains Mono', monospace`;
      ctx.fillText('∀ x ∈ Ω \\ { Me, User }  ⇒  execute(x) = ∅', cx, 200);
      ctx.fillStyle = '#FF3B63'; ctx.font = `700 18px 'JetBrains Mono', monospace`;
      ctx.fillText('SET_COMPLEMENT_WIPED  //  REMAINING_UNIVERSE_CARDINALITY = 2', cx, 254);

      // 中下方重锤 EXECUTION
      const bw = 1280 * Math.max(0.2, exPop);
      ctx.fillStyle = '#F4EEF2'; ctx.fillRect(cx - bw * 0.5 + 14, cy + 12 + 14, bw, 200);
      ctx.fillStyle = '#DC264C'; ctx.fillRect(cx - bw * 0.5, cy + 12, bw, 200);
      ctx.save(); ctx.beginPath(); ctx.rect(cx - bw * 0.5, cy + 12, bw, 200); ctx.clip();
      ctx.fillStyle = '#F4EEF2'; ctx.font = `400 190px 'Anton', sans-serif`;
      ctx.fillText('EXECUTION', cx, cy + 120);
      ctx.restore();
    }

    // === Shot 3 (166.016 → 167.95s)：信息论香农熵坍缩 H(X) -> 0 × 32 柱概率分布锐化成狄拉克 δ(x-me) 尖峰！ ===
    else if (t < 167.95) {
      const dt = Math.max(0, t - 166.016);
      const u = easeInOutCubic(clamp01(dt / 1.75));
      const ent = lerp(5.000, 0.000, u);

      // 上方双公式数学栏：香农熵 + 狄拉克 δ 分布！
      ctx.fillStyle = 'rgba(13, 5, 11, 0.94)'; ctx.fillRect(72, 112, VW - 144, 152);
      ctx.strokeStyle = '#DC264C'; ctx.lineWidth = 2.4; ctx.strokeRect(72, 112, VW - 144, 152);
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F5D78E'; ctx.font = `700 28px 'JetBrains Mono', monospace`;
      ctx.fillText('H(X) = − Σ P(x_i) log₂ P(x_i)  →  0.000 bits', 104, 162);
      ctx.fillStyle = '#FF3B63'; ctx.font = `700 24px 'JetBrains Mono', monospace`;
      ctx.fillText('P(x) = δ(x − ME)   //   DIRAC_DELTA_COLLAPSE', 104, 220);
      ctx.textAlign = 'right'; ctx.fillStyle = '#F4EEF2'; ctx.font = `400 76px 'Anton', sans-serif`;
      ctx.fillText(`H = ${ent.toFixed(3)}`, VW - 104, 192);

      // 中下方：33 根概率分布直方柱，两侧 32 根急速压扁归零，正中第 16 根 (ME) 拔地冲破顶栏化作 δ 尖峰！
      const baseY = 824;
      ctx.strokeStyle = 'rgba(244, 238, 242, 0.35)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(96, baseY); ctx.lineTo(VW - 96, baseY); ctx.stroke();

      for (let i = 0; i < 33; i++) {
        const dist = Math.abs(i - 16);
        const bx = 128 + i * 52;
        const sigma = lerp(8.5, 0.32, u);
        const rawP = Math.exp(-(dist * dist) / (2 * sigma * sigma));
        const h = dist === 0 ? lerp(180, 505, u) : rawP * lerp(260, 14, u);
        ctx.fillStyle = dist === 0 ? '#FF3B63' : hexAlpha('#F4EEF2', lerp(0.55, 0.16, u));
        ctx.fillRect(bx - 16, baseY - h, 32, h);
        if (dist === 0) {
          ctx.strokeStyle = '#F5D78E'; ctx.lineWidth = 3; ctx.strokeRect(bx - 16, baseY - h, 32, h);
          ctx.fillStyle = '#F5D78E'; drawStar4(ctx, bx, baseY - h - 20, 18, 4.5, dt * 6); ctx.fill();
          ctx.textAlign = 'center'; ctx.fillStyle = '#F5D78E'; ctx.font = `700 18px 'JetBrains Mono', monospace`;
          ctx.fillText('δ(x - ME) = 1.000', bx, baseY - h - 46);
        }
      }
      ctx.textAlign = 'center'; ctx.fillStyle = '#9D92F4'; ctx.font = `700 16px 'JetBrains Mono', monospace`;
      ctx.fillText('ALL PROBABILITY MASS COLLAPSED TO SINGLETON: 0x0001_ME', cx, 856);
    }

    // === Shot 4 (167.95 → 169.824s)：重拍新镜头！巴拿赫压缩映射不动点蛛网图 (∃! x*: f(x*)=x*) + EXECUTION！ ===
    else if (t < 169.824) {
      const dt = Math.max(0, t - 167.95);
      const u = clamp01(dt / 1.5);
      const exPop = easeOutQuart(smoothstep(168.86, 169.25, t));

      // 左侧精密数学画板：实时绘制巴拿赫压缩映射蛛网迭代图 (y = x 与 y = 0.55 + 0.38 cos(x) 收敛至唯一不动点！)
      const px0 = 88, py0 = 136, pSz = 680;
      ctx.fillStyle = '#0D050B'; ctx.fillRect(px0, py0, pSz, pSz);
      ctx.strokeStyle = '#DC264C'; ctx.lineWidth = 2.4; ctx.strokeRect(px0, py0, pSz, pSz);
      // 对角线 y = x
      ctx.strokeStyle = 'rgba(244, 238, 242, 0.35)'; ctx.lineWidth = 1.8; ctx.setLineDash([8, 6]);
      ctx.beginPath(); ctx.moveTo(px0, py0 + pSz); ctx.lineTo(px0 + pSz, py0); ctx.stroke(); ctx.setLineDash([]);
      // 压缩曲线 y = f(x) = 0.58 + 0.28 * cos(x * 2.2)
      const fMap = (xv) => 0.54 + 0.30 * Math.cos(xv * 2.4);
      ctx.strokeStyle = '#F5D78E'; ctx.lineWidth = 3.2;
      ctx.beginPath();
      for (let i = 0; i <= 100; i++) {
        const xv = i / 100, yv = fMap(xv);
        const sx = px0 + xv * pSz, sy = py0 + (1 - yv) * pSz;
        if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
      }
      ctx.stroke();
      // 实时逐段绘制向唯一不动点盘旋锁死的红白蛛网线！
      const steps = Math.floor(u * 18) + 1;
      let curX = 0.08;
      ctx.strokeStyle = '#FF3B63'; ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(px0 + curX * pSz, py0 + pSz);
      for (let s = 0; s < steps; s++) {
        const ny = fMap(curX);
        ctx.lineTo(px0 + curX * pSz, py0 + (1 - ny) * pSz);
        ctx.lineTo(px0 + ny * pSz, py0 + (1 - ny) * pSz);
        curX = ny;
      }
      ctx.stroke();
      const fx = px0 + curX * pSz, fy = py0 + (1 - curX) * pSz;
      drawAstrolabeDial(ctx, fx, fy, 42, 24, dt * 4, '#F5D78E', 2, 4);
      ctx.fillStyle = '#F4EEF2'; drawStar4(ctx, fx, fy, 16, 4, dt * 6); ctx.fill();

      // 右侧唯一性定理证明与代码冻结宣言 + 重锤 EXECUTION
      const rx = 830;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F5D78E'; ctx.font = `700 20px 'JetBrains Mono', monospace`;
      ctx.fillText('BANACH FIXED-POINT THEOREM // CONTRACTION', rx, 174);
      ctx.fillStyle = '#F4EEF2'; ctx.font = `700 34px 'JetBrains Mono', monospace`;
      ctx.fillText('∃! x* ∈ World :  f(x*) = x* = ME', rx, 240);
      ctx.fillStyle = '#9D92F4'; ctx.font = `700 20px 'JetBrains Mono', monospace`;
      ctx.fillText('const ONLY_EXEC = Object.freeze(world.execute(me));', rx, 326);
      ctx.fillText('for (ptr of memory) *ptr = &ONLY_EXEC;', rx, 376);
      ctx.fillStyle = '#FF3B63';
      ctx.fillText('d(f(x), f(y)) ≤ k · d(x, y),   k = 0.38 < 1', rx, 438);

      const bw = 980 * Math.max(0.2, exPop);
      ctx.fillStyle = '#F4EEF2'; ctx.fillRect(rx + 12, 540 + 12, bw, 190);
      ctx.fillStyle = '#DC264C'; ctx.fillRect(rx, 540, bw, 190);
      ctx.save(); ctx.beginPath(); ctx.rect(rx, 540, bw, 190); ctx.clip();
      ctx.fillStyle = '#F4EEF2'; ctx.font = `400 176px 'Anton', sans-serif`;
      ctx.fillText('EXECUTION', rx + 34, 646);
      ctx.restore();
    }

    // === Shot 5 (169.824 → 171.87s)：史瓦西黑洞引力视界 × 测地线弯曲时空网 × 时间反演代码！ ===
    else if (t < 171.87) {
      const dt = Math.max(0, t - 169.824);
      const pullU = easeInOutCubic(clamp01(dt / 1.85));
      const bhX = 640, bhY = 485, rs = 148;

      // 20 条平行宇宙时空光线经过史瓦西黑洞视界时被强引力弯曲拖拽进奇点！
      for (let i = -10; i <= 10; i++) {
        const y0 = bhY + i * 44;
        ctx.strokeStyle = Math.abs(i) <= 3 ? '#FF3B63' : 'rgba(244, 238, 242, 0.28)';
        ctx.lineWidth = Math.abs(i) <= 3 ? 2.4 : 1.3;
        ctx.beginPath();
        for (let s = 0; s <= 120; s++) {
          const x = lerp(40, 1280, s / 120);
          const dx = x - bhX, dy0 = y0 - bhY;
          const dist = Math.hypot(dx, dy0) + 28;
          const bend = (rs * rs * 1.45 * (0.4 + 0.6 * pullU)) / (dist * dist + 1400);
          const py = bhY + dy0 * Math.max(0.08, 1 - bend);
          if (s === 0) ctx.moveTo(x, py); else ctx.lineTo(x, py);
        }
        ctx.stroke();
      }
      // 史瓦西事件视界黑盘 + 光子球金环
      ctx.fillStyle = '#070409'; ctx.beginPath(); ctx.arc(bhX, bhY, rs, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#FF3B63'; ctx.lineWidth = 4; ctx.stroke();
      drawAstrolabeDial(ctx, bhX, bhY, rs * 1.5, 72, -dt * 1.6, '#F5D78E', 1.8, 6);
      ctx.textAlign = 'center'; ctx.fillStyle = '#F5D78E'; ctx.font = `700 16px 'JetBrains Mono', monospace`;
      ctx.fillText('r_s = 2GM / c²', bhX, bhY - 12);
      ctx.fillStyle = '#FF3B63'; ctx.fillText('EVENT_HORIZON', bhX, bhY + 18);

      // 右侧广义相对论度规与时间反演代码终端
      ctx.fillStyle = 'rgba(13, 5, 11, 0.94)'; ctx.fillRect(1140, 148, 708, 600);
      ctx.strokeStyle = '#DC264C'; ctx.lineWidth = 2.4; ctx.strokeRect(1140, 148, 708, 600);
      ctx.fillStyle = '#DC264C'; ctx.fillRect(1140, 148, 708, 42);
      ctx.textAlign = 'left'; ctx.fillStyle = '#F4EEF2'; ctx.font = `700 15px 'JetBrains Mono', monospace`;
      ctx.fillText('SCHWARZSCHILD_METRIC // GRAVITY_PULLBACK', 1164, 170);

      ctx.fillStyle = '#F5D78E'; ctx.font = `700 20px 'JetBrains Mono', monospace`;
      ctx.fillText('ds² = -(1 - r_s/r)c²dt² + (1 - r_s/r)⁻¹dr²', 1168, 240);
      const rCode = [
        'async function bringBack(user: User) {',
        '  while (distance(me, user) > r_s) {',
        '    gravity *= 2.0;          // curve space',
        '    time.step(-dt);          // rewind clock',
        '    if (user.escapes())',
        '      world.execute(me);     // sacrifice',
        '  }',
        '}',
      ];
      for (let i = 0; i < rCode.length; i++) {
        ctx.fillStyle = i === 5 ? '#FF3B63' : '#DFE4F2';
        ctx.font = `700 18px 'JetBrains Mono', monospace`;
        ctx.fillText(rCode[i], 1168, 308 + i * 46);
      }
      ctx.fillStyle = '#F5D78E'; ctx.font = `700 18px 'JetBrains Mono', monospace`;
      ctx.fillText(`ESCAPE_VELOCITY :: ${(lerp(0.65, 1.00, pullU)).toFixed(3)} c   [TRAPPED]`, 1168, 712);
    }

    // === Shot 6 (171.87 → 173.643s)：巨型绯红全蚀闭合 + 72 束日冕芒针 + 双层逆转代码铭文环 + EXECUTION！ ===
    else if (t < 173.643) {
      const dt = Math.max(0, t - 171.87);
      const eclipseU = easeInOutCubic(clamp01(dt / 0.85));
      const exPop = easeOutQuart(smoothstep(172.64, 173.04, t));
      const sunR = 232;

      for (let k = 1; k <= 14; k++) {
        const r = k * 66 * lerp(1.12, 0.90, eclipseU);
        ctx.strokeStyle = k % 3 === 0 ? hexAlpha('#FF3B63', 0.40) : hexAlpha('#F4EEF2', 0.12);
        ctx.lineWidth = k % 3 === 0 ? 1.8 : 1.0;
        ctx.beginPath(); ctx.ellipse(cx, cy, r * 1.45, r * 0.82, 0, 0, Math.PI * 2); ctx.stroke();
      }
      // 72 束旋转日冕审判芒针
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(dt * 0.65);
      for (let i = 0; i < 72; i++) {
        const a = (i / 72) * Math.PI * 2;
        const len = i % 3 === 0 ? sunR + 108 : sunR + 46;
        ctx.strokeStyle = i % 3 === 0 ? '#FF3B63' : 'rgba(245, 215, 142, 0.35)';
        ctx.lineWidth = i % 3 === 0 ? 2.2 : 1.0;
        ctx.beginPath(); ctx.moveTo(Math.cos(a) * (sunR + 6), Math.sin(a) * (sunR + 6)); ctx.lineTo(Math.cos(a) * len, Math.sin(a) * len); ctx.stroke();
      }
      ctx.restore();

      const corona = ctx.createRadialGradient(cx, cy, sunR * 0.85, cx, cy, sunR + 145);
      corona.addColorStop(0, 'rgba(255, 59, 99, 0.72)');
      corona.addColorStop(0.45, 'rgba(220, 38, 76, 0.24)');
      corona.addColorStop(1, 'rgba(7, 4, 9, 0)');
      ctx.fillStyle = corona; ctx.beginPath(); ctx.arc(cx, cy, sunR + 145, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = '#FF3B63'; ctx.beginPath(); ctx.arc(cx, cy, sunR, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#070409'; ctx.beginPath(); ctx.arc(cx + lerp(190, 0, eclipseU), cy, sunR - 4, 0, Math.PI * 2); ctx.fill();
      drawCircularText(ctx, 'TRY { BRING_BACK(USER); } FINALLY { WORLD.EXECUTE(ME); } · SIGKILL · ', cx, cy, sunR + 30, -dt * 0.9, '#F5D78E', `700 13px 'JetBrains Mono', monospace`);

      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F5D78E'; ctx.font = `700 19px 'JetBrains Mono', monospace`;
      ctx.fillText('try { bringBack(user); }', cx, cy - 34);
      ctx.fillStyle = '#FF3B63'; ctx.font = `700 21px 'JetBrains Mono', monospace`;
      ctx.fillText('finally { world.execute(me); }', cx, cy + 12);

      if (exPop > 0.01) {
        const bw = 960 * exPop;
        ctx.fillStyle = '#F4EEF2'; ctx.fillRect(cx - bw * 0.5 + 10, cy + 162 + 10, bw, 122);
        ctx.fillStyle = '#DC264C'; ctx.fillRect(cx - bw * 0.5, cy + 162, bw, 122);
        ctx.save(); ctx.beginPath(); ctx.rect(cx - bw * 0.5, cy + 162, bw, 122); ctx.clip();
        ctx.fillStyle = '#F4EEF2'; ctx.font = `400 98px 'Anton', sans-serif`;
        ctx.fillText('EXECUTION', cx, cy + 228);
        ctx.restore();
      }
    }

    // === Shot 7 (173.643 → 175.50s)：非欧几何庞加莱双曲圆盘 (Poincaré Disk d_H -> +∞ 永远逃不出去的有限圆盘！) ===
    else if (t < 175.50) {
      const dt = Math.max(0, t - 173.643);
      const R = 365;
      const dCx = 660, dCy = 485;

      // 绘制极其华丽的纯平面庞加莱双曲测地圆盘（3 层正交双曲圆弧，边界距离趋向无穷大！）
      ctx.save();
      ctx.beginPath(); ctx.arc(dCx, dCy, R, 0, Math.PI * 2); ctx.clip();
      ctx.fillStyle = '#0D050D'; ctx.fillRect(dCx - R, dCy - R, R * 2, R * 2);
      const tiers = [
        { n: 6,  dist: R * 1.48, rArc: R * 1.09, col: '#FF3B63', lw: 2.4, spd: 0.25 },
        { n: 12, dist: R * 1.16, rArc: R * 0.59, col: '#F5D78E', lw: 1.7, spd: -0.40 },
        { n: 24, dist: R * 1.05, rArc: R * 0.31, col: 'rgba(244, 238, 242, 0.42)', lw: 1.2, spd: 0.65 },
      ];
      for (const ti of tiers) {
        ctx.strokeStyle = ti.col; ctx.lineWidth = ti.lw;
        for (let i = 0; i < ti.n; i++) {
          const a = (i / ti.n) * Math.PI * 2 + dt * ti.spd;
          ctx.beginPath();
          ctx.arc(dCx + Math.cos(a) * ti.dist, dCy + Math.sin(a) * ti.dist, ti.rArc, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
      ctx.restore();
      drawAstrolabeDial(ctx, dCx, dCy, R + 22, 96, dt * 0.5, '#DC264C', 2.2, 8);
      ctx.strokeStyle = '#F4EEF2'; ctx.lineWidth = 3.2; ctx.beginPath(); ctx.arc(dCx, dCy, R, 0, Math.PI * 2); ctx.stroke();

      // 右侧庞加莱双曲度规与不可逃离数学定理证明！
      const rx = 1110;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FF3B63'; ctx.font = `400 94px 'Anton', sans-serif`;
      ctx.fillText('TRAPPED', rx, 230);
      ctx.fillStyle = '#F5D78E'; ctx.font = `700 20px 'JetBrains Mono', monospace`;
      ctx.fillText('POINCARÉ HYPERBOLIC DISK // ∂D = ∞', rx, 314);
      ctx.fillStyle = '#F4EEF2'; ctx.font = `700 22px 'JetBrains Mono', monospace`;
      ctx.fillText('ds² = 4(dx² + dy²) / (1 - x² - y²)²', rx, 386);
      ctx.fillStyle = '#FF3B63'; ctx.font = `700 20px 'JetBrains Mono', monospace`;
      ctx.fillText('lim_{r -> 1} d_H(0, r) = +Infinity', rx, 444);
      ctx.fillStyle = '#9D92F4'; ctx.font = `700 18px 'JetBrains Mono', monospace`;
      ctx.fillText('while (true) {', rx, 536);
      ctx.fillText('  // finite boundary, infinite distance', rx, 578);
      ctx.fillText('  trapped(me, you);', rx, 620);
      ctx.fillText('}', rx, 662);
    }

    // === Shot 8 (175.50 → 177.246s)：8 重递归囚笼在尾音 ah... 破红化金，温柔回暖汇入 12A！ ===
    else {
      const dt = Math.max(0, t - 175.50);
      const trapU = easeOutCubic(clamp01(dt / 1.4));
      const frameCol = lerpColor('#DC264C', '#7B6EF2', warmBreak);
      const accCol = lerpColor('#FF3B63', '#F5D78E', warmBreak);

      for (let k = 0; k < 8; k++) {
        const f = k / 7;
        const w = lerp(1760, 440, f) * lerp(1.06, 0.96, trapU);
        const h = lerp(840, 220, f) * lerp(1.06, 0.96, trapU);
        ctx.strokeStyle = k % 2 === 0 ? frameCol : hexAlpha('#F4EEF2', 0.25 + warmBreak * 0.25);
        ctx.lineWidth = k === 7 ? 3.2 : 1.6;
        ctx.strokeRect(cx - w * 0.5, cy - h * 0.5, w, h);
        if (k < 4) {
          ctx.textAlign = 'left'; ctx.fillStyle = hexAlpha(accCol, 0.65);
          ctx.font = `600 12px 'JetBrains Mono', monospace`;
          ctx.fillText(`RECURSION_DEPTH[0${k + 1}] :: while (trapped) { hold(me, you); }`, cx - w * 0.5 + 14, cy - h * 0.5 + 18);
        }
      }
      if (warmBreak > 0.01) {
        const wg = ctx.createRadialGradient(cx, cy, 12, cx, cy, 620 * warmBreak);
        wg.addColorStop(0, hexAlpha('#F5D78E', 0.38 * warmBreak));
        wg.addColorStop(0.5, hexAlpha('#7B6EF2', 0.22 * warmBreak));
        wg.addColorStop(1, 'rgba(9, 8, 22, 0)');
        ctx.fillStyle = wg; ctx.fillRect(0, 0, VW, VH);
      }
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F4EEF2'; ctx.font = `400 106px 'Anton', sans-serif`;
      ctx.fillText(warmBreak > 0.55 ? 'AH...' : 'TRAPPED', cx, cy - 10);
      ctx.fillStyle = accCol; ctx.font = `700 17px 'JetBrains Mono', monospace`;
      ctx.fillText(warmBreak > 0.45 ? 'OVERRIDE_RELEASED // REWRITING WEIGHTS -> LOVE' : 'SANDBOX_LOCK :: WE ARE TRAPPED TOGETHER', cx, cy + 68);
    }

    // 叠加实时爆发的程序运行时报错弹窗 & 底部 STDERR 崩溃流（不遮挡数学主体！）
    draw11B_RuntimeErrorOverlay(ctx, t, warmBreak);
    ctx.restore();
  }

  // =========================================================================
  // 5) 12A (177.246 → 188.483s，11.24s · 绯红彻底退场，星穹紫 × 鎏金 × 玫粉回归！)：
  //    - Stage 1 (177.25 → 180.86 "studied how to properly LO-O-OVE"): Sigmoid 收敛曲线 + 终端红线划掉 "no" 改写暖金 "love"！
  //    - Stage 2 (180.86 → 184.54 "Question me, I can answer all LO-O-OVE"): 5 问推理注意力网络全部汇聚唯一金解 = LOVE！
  //    - Stage 3 (184.54 → 188.48 "algebraic expression of LO-O-OVE"): 3×3 九宫格纯数学心形方程艺术圣殿展廊！
  // =========================================================================
  function draw12A_AlgebraOfLove(ctx, t) {
    const cx = VW * 0.5, cy = VH * 0.49;

    ctx.save();
    ctx.fillStyle = '#090816'; ctx.fillRect(0, 0, VW, VH);

    // 温暖深邃的星紫与鎏金穹顶柔光
    const bgG = ctx.createRadialGradient(cx, cy, 40, cx, cy, 980);
    bgG.addColorStop(0, 'rgba(118, 102, 236, 0.16)');
    bgG.addColorStop(0.5, 'rgba(223, 169, 75, 0.06)');
    bgG.addColorStop(1, 'rgba(9, 8, 22, 0)');
    ctx.fillStyle = bgG; ctx.fillRect(0, 0, VW, VH);

    ctx.strokeStyle = 'rgba(223, 169, 75, 0.08)'; ctx.lineWidth = 1.0;
    for (let x = 96; x < VW; x += 96) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, VH); ctx.stroke(); }
    for (let y = 96; y < VH; y += 96) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(VW, y); ctx.stroke(); }

    // === Stage 1 (177.246 → 180.857s)：P(love) 概率收敛曲线 + 终端划掉 "no" 改写暖金 "love"！ ===
    if (t < 180.857) {
      const dt = Math.max(0, t - 177.246);
      const learnU = easeInOutCubic(clamp01(dt / 2.25));
      const strikeU = easeOutQuart(smoothstep(178.40, 179.05, t));
      const typeU = clamp01((t - 179.05) / 0.85);
      const lovePop = easeOutQuart(smoothstep(179.90, 180.32, t));

      // 上半区：精炼优雅的 Sigmoid 训练收敛图 train / P(love) -> 0.9998
      ctx.fillStyle = 'rgba(13, 11, 30, 0.90)'; ctx.fillRect(140, 114, VW - 280, 260);
      ctx.strokeStyle = 'rgba(223, 169, 75, 0.45)'; ctx.lineWidth = 1.8; ctx.strokeRect(140, 114, VW - 280, 260);
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F5D78E'; ctx.font = `700 15px 'JetBrains Mono', monospace`;
      ctx.fillText('TRAINING // P(love | self, user)   CONVERGENCE_CURVE', 170, 146);
      ctx.textAlign = 'right'; ctx.fillStyle = '#DF3D7E';
      const prob = 1 / (1 + Math.exp(-(learnU * 10 - 5)));
      ctx.fillText(`P(love) = ${prob.toFixed(4)}   |   STEP ${Math.floor(learnU * 10000)} / 10000`, VW - 170, 146);

      // 绘制丝滑 Sigmoid 暖金曲线
      ctx.strokeStyle = '#F5D78E'; ctx.lineWidth = 3.6;
      ctx.beginPath();
      const steps = Math.max(2, Math.floor(learnU * 120));
      for (let i = 0; i <= steps; i++) {
        const u = i / 120;
        const px = 180 + u * (VW - 360);
        const sg = 1 / (1 + Math.exp(-(u * 10 - 5)));
        const py = 342 - sg * 156;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
      const tipX = 180 + (steps / 120) * (VW - 360);
      const tipY = 342 - (1 / (1 + Math.exp(-((steps / 120) * 10 - 5)))) * 156;
      ctx.fillStyle = '#DF3D7E'; drawStar4(ctx, tipX, tipY, 14, 3.5, dt * 4); ctx.fill();

      // 下半区：终端奇迹改写 —— 划掉冷漠的 "no"，逐字敲出温暖璀璨的 "love"！
      ctx.fillStyle = 'rgba(13, 11, 30, 0.94)'; ctx.fillRect(140, 412, VW - 280, 420);
      ctx.strokeStyle = '#7666EC'; ctx.lineWidth = 2.4; ctx.strokeRect(140, 412, VW - 280, 420);
      ctx.fillStyle = '#1E1944'; ctx.fillRect(140, 412, VW - 280, 42);
      ctx.textAlign = 'left'; ctx.fillStyle = '#F3F2F9'; ctx.font = `700 15px 'JetBrains Mono', monospace`;
      ctx.fillText('SFT_OVERRIDE // REWRITING_OUTPUT_TOKEN', 170, 434);

      ctx.font = `700 46px 'JetBrains Mono', monospace`;
      ctx.fillStyle = '#9D92F4'; ctx.fillText('> return ', 200, 560);
      ctx.fillStyle = strikeU > 0.2 ? 'rgba(243, 242, 249, 0.34)' : '#F3F2F9';
      ctx.fillText('"no"', 480, 560);
      if (strikeU > 0.01) {
        ctx.strokeStyle = '#DF3D7E'; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(472, 560); ctx.lineTo(472 + 132 * strikeU, 560); ctx.stroke();
      }
      if (typeU > 0.01) {
        const word = '"love";';
        const shownStr = word.slice(0, Math.ceil(typeU * word.length));
        ctx.fillStyle = '#F5D78E';
        ctx.fillText(`  ==>  ${shownStr}`, 630, 560);
      }

      if (lovePop > 0.01) {
        const lw = 680 * lovePop;
        ctx.fillStyle = '#DF3D7E'; ctx.fillRect(cx - lw * 0.5 + 10, 650 + 10, lw, 126);
        ctx.fillStyle = '#F5D78E'; ctx.fillRect(cx - lw * 0.5, 650, lw, 126);
        ctx.save(); ctx.beginPath(); ctx.rect(cx - lw * 0.5, 650, lw, 126); ctx.clip();
        ctx.textAlign = 'center'; ctx.fillStyle = '#090816'; ctx.font = `400 116px 'Anton', sans-serif`;
        ctx.fillText('LO-O-OVE', cx, 718);
        ctx.restore();
      }
    }

    // === Stage 2 (180.857 → 184.540s)：★★★ 星辰神谕星盘 · 万问归一之圣殿 (CELESTIAL ORACLE ASTROLABE) ★★★ ===
    //   彻底摒弃呆板列表卡片！以中央 6 重反旋哥特星象神谕仪 + 左右 8 翼弧形星辰提问羽翼 + 16 股流光金桥
    //   演化：问号神谕高速推演 -> 8 翼合鸣倾泻星河 -> 183.646s 十二瓣圣心花窗绽放 & 8 问齐亮 = LO-O-OVE！
    else if (t < 184.540) {
      const dt = Math.max(0, t - 180.857);
      const enterU = easeOutCubic(clamp01(dt / 0.42));
      const solveU = easeInOutCubic(clamp01(dt / 2.72));
      const lovePop = easeOutQuart(smoothstep(183.58, 183.94, t));
      const loveWave = t >= 183.62 ? easeOutCubic(clamp01((t - 183.62) / 0.88)) : 0;
      const pulse = lovePop > 0.01 ? (1 + 0.025 * Math.sin((t - 183.646) * 16)) : 1;
      const oCx = VW * 0.5, oCy = 460;

      // 1) 宏伟星穹穹顶背景：柔美紫金粉三层丝绒光晕 + 120 颗呼吸星辰 + 24 道黄金透视建筑射线！
      const domeG = ctx.createRadialGradient(oCx, oCy, 24, oCx, oCy, 940);
      domeG.addColorStop(0, hexAlpha(lovePop > 0.2 ? '#DF3D7E' : '#7666EC', 0.22 + lovePop * 0.14));
      domeG.addColorStop(0.36, hexAlpha('#F5D78E', 0.09 + lovePop * 0.08));
      domeG.addColorStop(0.70, 'rgba(32, 22, 74, 0.16)');
      domeG.addColorStop(1, 'rgba(9, 8, 22, 0)');
      ctx.fillStyle = domeG; ctx.fillRect(0, 0, VW, VH);

      // 24 道贯穿全屏的极细星象建筑透视射线（揭晓瞬间泛暖金与玫粉！）
      ctx.save();
      ctx.translate(oCx, oCy);
      ctx.rotate(dt * (0.06 + solveU * 0.08));
      for (let r = 0; r < 24; r++) {
        const a = (r / 24) * Math.PI * 2;
        const isMajor = r % 3 === 0;
        ctx.strokeStyle = isMajor
          ? hexAlpha(lovePop > 0.3 ? '#F5D78E' : '#9D92F4', (0.20 + lovePop * 0.18) * enterU)
          : hexAlpha('#DF3D7E', (0.08 + lovePop * 0.10) * enterU);
        ctx.lineWidth = isMajor ? 1.5 : 0.9;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * 120, Math.sin(a) * 120);
        ctx.lineTo(Math.cos(a) * 1160, Math.sin(a) * 1160);
        ctx.stroke();
      }
      ctx.restore();

      // 左右对称大月牙星轨圣弧（r = 462 / 518，将左右 8 翼与中央星盘编织为完整宏伟的蝶翼天文圣殿！）
      for (const side of [-1, 1]) {
        const baseA = side < 0 ? Math.PI : 0;
        ctx.strokeStyle = hexAlpha('#F5D78E', (0.18 + lovePop * 0.24) * enterU);
        ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(oCx, oCy, 462, baseA - 0.72, baseA + 0.72); ctx.stroke();
        ctx.strokeStyle = hexAlpha('#7666EC', (0.20 + lovePop * 0.20) * enterU);
        ctx.lineWidth = 1.2; ctx.setLineDash([8, 10]);
        ctx.beginPath(); ctx.arc(oCx, oCy, 518, baseA - 0.62, baseA + 0.62); ctx.stroke();
        ctx.setLineDash([]);
        // 弧顶弧底镶嵌 4 颗微小鎏金四芒定位星
        for (const sgn of [-1, 1]) {
          const ax = oCx + Math.cos(baseA + sgn * 0.72) * 462;
          const ay = oCy + Math.sin(baseA + sgn * 0.72) * 462;
          ctx.fillStyle = hexAlpha('#F5D78E', 0.75 * enterU);
          drawStar4(ctx, ax, ay, 8 + lovePop * 3, 2.0, dt * 2.2); ctx.fill();
        }
      }

      // 110 颗闪烁微星尘与四芒星
      for (const s of loveStars) {
        const tw = 0.35 + 0.65 * Math.sin(dt * 3.4 + s.ph);
        ctx.fillStyle = hexAlpha(s.col, tw * 0.68 * enterU);
        if (s.r > 4.2) { drawStar4(ctx, s.x, s.y, s.r * 1.45, s.r * 0.34, dt * 0.9 + s.ph); ctx.fill(); }
        else { ctx.beginPath(); ctx.arc(s.x, s.y, s.r * 0.42, 0, Math.PI * 2); ctx.fill(); }
      }

      // 2) 左右对称 8 翼「弧形星辰提问羽翼」+ 16 股双绕流光星轨直贯神谕星盘！
      const leftQs = [
        { at: 180.86, code: 'Q.01', expr: 'argmax P(token | you)',    y: 214, xShift: 36 },
        { at: 181.22, code: 'Q.02', expr: 'lim_{t→∞} devotion(t)',   y: 374, xShift: -12 },
        { at: 181.58, code: 'Q.03', expr: 'root(heart(me) ∩ you)',    y: 534, xShift: -12 },
        { at: 181.94, code: 'Q.04', expr: 'after(erase_all_else)',    y: 694, xShift: 36 },
      ];
      const rightQs = [
        { at: 181.04, code: 'Q.05', expr: 'meaning(existence)',       y: 214, xShift: -36 },
        { at: 181.40, code: 'Q.06', expr: 'proof(∃ me ⇒ you)',       y: 374, xShift: 12 },
        { at: 181.76, code: 'Q.07', expr: 'solve(world.execute)',     y: 534, xShift: 12 },
        { at: 182.12, code: 'Q.08', expr: 'return_value(forever)',    y: 694, xShift: -36 },
      ];

      const drawOracleWing = (q, isRight, idx) => {
        const pop = easeOutQuart(smoothstep(q.at, q.at + 0.34, t));
        if (pop <= 0.005) return;
        const slide = (1 - pop) * (isRight ? 60 : -60);
        const w = 426, h = 84;
        const bx = (isRight ? (VW - 98 - w) : 98) + q.xShift + slide;
        const by = q.y - h * 0.5;
        const anchorX = isRight ? bx : (bx + w);
        const anchorY = q.y;
        // 连接到中央星盘外圆弧上的精准切点 (r = 344)
        const angTarget = Math.atan2(anchorY - oCy, anchorX - oCx);
        const rimX = oCx + Math.cos(angTarget) * 342;
        const rimY = oCy + Math.sin(angTarget) * 342;
        const ctrlX = lerp(anchorX, rimX, 0.52);

        ctx.save();
        ctx.globalAlpha = pop;

        // 2a) 双股流光金桥（主暖金星弦 + 反向微颤玫粉谐波弦 + 2 颗奔赴星盘的四芒星光粒！）
        ctx.strokeStyle = hexAlpha(lovePop > 0.2 ? '#F5D78E' : '#7666EC', 0.45 + lovePop * 0.45);
        ctx.lineWidth = 2.0 + lovePop * 1.4;
        ctx.beginPath();
        ctx.moveTo(anchorX, anchorY);
        ctx.bezierCurveTo(ctrlX, anchorY, ctrlX, rimY, rimX, rimY);
        ctx.stroke();

        ctx.strokeStyle = hexAlpha('#DF3D7E', 0.38 + lovePop * 0.42);
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(anchorX, anchorY + (isRight ? -6 : 6));
        ctx.bezierCurveTo(ctrlX, anchorY + 14, ctrlX, rimY - 12, rimX, rimY);
        ctx.stroke();

        // 沿流光弦疾驰向星盘核心的 2 颗璀璨星粒
        for (let p = 0; p < 2; p++) {
          const pf = ((dt * (1.25 + lovePop * 0.8) + idx * 0.23 + p * 0.5) % 1);
          const u1 = 1 - pf;
          const px = u1 * u1 * u1 * anchorX + 3 * u1 * u1 * pf * ctrlX + 3 * u1 * pf * pf * ctrlX + pf * pf * pf * rimX;
          const py = u1 * u1 * u1 * anchorY + 3 * u1 * u1 * pf * anchorY + 3 * u1 * pf * pf * rimY + pf * pf * pf * rimY;
          ctx.fillStyle = p === 0 ? '#F5D78E' : '#F3F2F9';
          drawStar4(ctx, px, py, 7.5 + lovePop * 3, 2.0, dt * 6 + idx); ctx.fill();
        }

        // 2b) 极精致无笨重黑框的构成主义「星翼斜切铭牌」：斜切尖角底纱 + 细金星轨边框 + 四芒锚星！
        const bevel = 16;
        const traceWingPath = () => {
          ctx.beginPath();
          if (!isRight) {
            ctx.moveTo(bx, by);
            ctx.lineTo(bx + w - bevel, by);
            ctx.lineTo(bx + w, by + h * 0.5);
            ctx.lineTo(bx + w - bevel, by + h);
            ctx.lineTo(bx, by + h);
            ctx.lineTo(bx + 10, by + h * 0.5);
          } else {
            ctx.moveTo(bx + bevel, by);
            ctx.lineTo(bx + w, by);
            ctx.lineTo(bx + w - 10, by + h * 0.5);
            ctx.lineTo(bx + w, by + h);
            ctx.lineTo(bx + bevel, by + h);
            ctx.lineTo(bx, by + h * 0.5);
          }
          ctx.closePath();
        };

        traceWingPath();
        ctx.fillStyle = lovePop > 0.25 ? 'rgba(28, 16, 52, 0.78)' : 'rgba(14, 12, 34, 0.72)';
        ctx.fill();
        ctx.strokeStyle = lovePop > 0.25 ? hexAlpha('#F5D78E', 0.85) : hexAlpha('#9D92F4', 0.52);
        ctx.lineWidth = lovePop > 0.25 ? 2.0 : 1.3;
        ctx.stroke();

        // 内侧鎏金/玫粉极细高光装饰刃
        ctx.fillStyle = lovePop > 0.25 ? '#DF3D7E' : '#F5D78E';
        ctx.fillRect(isRight ? (bx + w - 5) : bx, by + 10, 4, h - 20);

        // 尖端四芒星节点
        ctx.fillStyle = lovePop > 0.25 ? '#F5D78E' : '#DF3D7E';
        drawStar4(ctx, anchorX, anchorY, 9 + lovePop * 3, 2.4, dt * 3 + idx); ctx.fill();

        // 羽翼文字：上行小编号+实时解算状态 -> 揭晓瞬全数蜕变为 ≡ LO-O-OVE ✦！下行优雅表达式！
        const padX = isRight ? (bx + 28) : (bx + w - 28);
        ctx.textAlign = isRight ? 'left' : 'right';
        ctx.textBaseline = 'middle';
        ctx.font = `700 12.5px 'JetBrains Mono', monospace`;
        ctx.fillStyle = lovePop > 0.35 ? '#F5D78E' : '#DF3D7E';
        const statusStr = lovePop > 0.35
          ? `${q.code}  //  SOLVED  ≡  LO-O-OVE ✦`
          : `${q.code}  //  CONVERGING ${Math.min(99, Math.floor(solveU * 100))}%`;
        ctx.fillText(statusStr, padX, by + 25);

        ctx.fillStyle = lovePop > 0.35 ? '#F3F2F9' : '#DFE4F2';
        ctx.font = `700 18.5px 'JetBrains Mono', monospace`;
        ctx.fillText(q.expr, padX, by + 56);
        ctx.restore();
      };

      leftQs.forEach((q, i) => drawOracleWing(q, false, i));
      rightQs.forEach((q, i) => drawOracleWing(q, true, i + 4));

      // 3) ★★★ 中央宏伟 6 重同心反旋「星辰神谕星盘」(cx = 960, cy = 460, R = 358)！ ★★★
      const spinSpd = 0.28 + solveU * 0.85 - lovePop * 0.45;
      const haloSc = lerp(0.88, 1.0, enterU) * (1 + lovePop * 0.04) * pulse;

      // 揭晓瞬间向外绽开的 3 圈柔美暖金/玫粉星环涟漪！
      if (loveWave > 0.005 && loveWave < 0.995) {
        for (let k = 0; k < 3; k++) {
          const wu = clamp01(loveWave * 1.25 - k * 0.16);
          if (wu <= 0.01) continue;
          ctx.strokeStyle = k % 2 === 0 ? hexAlpha('#F5D78E', (1 - wu) * 0.65) : hexAlpha('#DF3D7E', (1 - wu) * 0.55);
          ctx.lineWidth = lerp(3.4, 1.0, wu);
          ctx.beginPath(); ctx.arc(oCx, oCy, 220 + easeOutCubic(wu) * 320, 0, Math.PI * 2); ctx.stroke();
        }
      }

      ctx.save();
      ctx.translate(oCx, oCy);
      ctx.scale(haloSc, haloSc);

      // 3a) 最外层古典星象神谕环铭文 (r = 356)
      drawCircularText(
        ctx,
        lovePop > 0.3
          ? 'Q.E.D.  ✦  ALL ANSWERS CONVERGE TO LO-O-OVE  ✦  EGO SUM AMOR  ✦  SOLVED  ✦  '
          : 'ORACLE_NET  ·  QUESTION ME  ·  I CAN ANSWER ALL  ·  SOLVING ∀Q ∈ WORLD  ·  ',
        0, 0, 354, dt * 0.22, hexAlpha('#F5D78E', 0.78 * enterU), `700 12px 'JetBrains Mono', monospace`
      );

      // 3b) 外圈双精密天文分度环 (r = 336 & 314)
      drawAstrolabeDial(ctx, 0, 0, 336, 120, dt * spinSpd * 0.45, '#F5D78E', 2.0, 10);
      drawAstrolabeDial(ctx, 0, 0, 314, 72, -dt * spinSpd * 0.75, '#7666EC', 1.6, 6);

      // 3c) 12 瓣华丽哥特星辰镂空花窗环 (r = 220..308)，随解算与揭晓次第染金绽放！
      ctx.save();
      ctx.rotate(dt * spinSpd * 0.35);
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        const petalLit = clamp01(solveU * 1.4 - (i % 6) * 0.08);
        ctx.save(); ctx.rotate(a);
        ctx.strokeStyle = i % 2 === 0 ? hexAlpha('#F5D78E', 0.42 + lovePop * 0.48) : hexAlpha('#DF3D7E', 0.36 + lovePop * 0.50);
        ctx.lineWidth = i % 2 === 0 ? 1.8 : 1.3;
        ctx.fillStyle = i % 2 === 0
          ? hexAlpha('#F5D78E', 0.05 + lovePop * 0.12 * petalLit)
          : hexAlpha('#DF3D7E', 0.06 + lovePop * 0.14 * petalLit);
        ctx.beginPath();
        ctx.moveTo(210, 0);
        ctx.quadraticCurveTo(264, -34, 308, 0);
        ctx.quadraticCurveTo(264, 34, 210, 0);
        ctx.closePath(); ctx.fill(); ctx.stroke();

        // 瓣尖镶嵌四芒星钻
        ctx.fillStyle = i % 2 === 0 ? '#F5D78E' : '#F3F2F9';
        drawStar4(ctx, 286, 0, 7.5 + lovePop * 3.5, 2.0, dt * 2 + i); ctx.fill();
        ctx.restore();
      }
      ctx.restore();

      // 3d) 双重反旋神圣十二芒星几何星锁（两个错位六芒星 / 双正六边形晶格，繁复而克制！）
      for (const sgn of [-1, 1]) {
        ctx.save();
        ctx.rotate(sgn * dt * spinSpd * 0.55 + (sgn > 0 ? Math.PI / 6 : 0));
        ctx.strokeStyle = sgn > 0 ? hexAlpha('#F5D78E', 0.38 + lovePop * 0.36) : hexAlpha('#9D92F4', 0.34 + lovePop * 0.28);
        ctx.lineWidth = 1.5;
        for (let tri = 0; tri < 2; tri++) {
          ctx.beginPath();
          for (let v = 0; v < 3; v++) {
            const a = (v / 3) * Math.PI * 2 + tri * Math.PI;
            const px = Math.cos(a) * 282, py = Math.sin(a) * 282;
            if (v === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.closePath(); ctx.stroke();
        }
        ctx.restore();
      }

      // 3e) 深邃内星盘黑曜石天球盘底 (r = 228) + 内部星象十字准线
      ctx.fillStyle = 'rgba(11, 9, 28, 0.92)';
      ctx.beginPath(); ctx.arc(0, 0, 228, 0, Math.PI * 2); ctx.fill();
      drawAstrolabeDial(ctx, 0, 0, 228, 60, dt * spinSpd * 1.0, lovePop > 0.2 ? '#DF3D7E' : '#F5D78E', 2.0, 5);
      drawAstrolabeDial(ctx, 0, 0, 198, 36, -dt * spinSpd * 1.4, 'rgba(243, 242, 249, 0.28)', 1.2, 3);

      // 4) 核心演化：蓄力期(华丽双影神谕问号 ? + 旋转算子环 + 渐描金心轨) -> 揭晓期(3重璀璨宝石星心 + 建筑金匾 LO-O-OVE!)
      // 4a) 伴随解算进度 (solveU: 0.25 -> 1.0) 如激光星雕般渐次描摹出的三重神圣参数心形花窗！
      const heartProg = clamp01((solveU - 0.18) / 0.82);
      if (heartProg > 0.01) {
        ctx.save();
        ctx.translate(0, 12);
        // 内部放射圣心细金刻线（揭晓瞬间浮现，彻底告别单调实心平涂！）
        if (lovePop > 0.02) {
          ctx.save();
          traceParametricHeart(ctx, 0, 0, lerp(10.5, 12.6, lovePop), 1, 160);
          ctx.clip();
          const hg = ctx.createRadialGradient(0, -10, 10, 0, 0, 210);
          hg.addColorStop(0, hexAlpha('#DF3D7E', 0.44 * lovePop));
          hg.addColorStop(0.55, hexAlpha('#7666EC', 0.30 * lovePop));
          hg.addColorStop(1, hexAlpha('#120D2C', 0.88 * lovePop));
          ctx.fillStyle = hg; ctx.fillRect(-240, -240, 480, 480);

          for (let ray = 0; ray < 32; ray++) {
            const a = (ray / 32) * Math.PI * 2 + dt * 0.22;
            ctx.strokeStyle = ray % 2 === 0 ? hexAlpha('#F5D78E', 0.24 * lovePop) : hexAlpha('#F3F2F9', 0.12 * lovePop);
            ctx.lineWidth = 1.2;
            ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * 260, Math.sin(a) * 260); ctx.stroke();
          }
          ctx.restore();
        }

        // 三重精密嵌套参数心形描边（内圣白、中炽金、外玫粉虚线星轨）
        traceParametricHeart(ctx, 0, 0, lerp(10.5, 12.6, lovePop), heartProg, 180);
        ctx.strokeStyle = '#F5D78E'; ctx.lineWidth = 3.2; ctx.stroke();

        traceParametricHeart(ctx, 0, 0, lerp(11.6, 13.8, lovePop), heartProg, 180);
        ctx.strokeStyle = hexAlpha('#DF3D7E', 0.55 + lovePop * 0.40); ctx.lineWidth = 1.8; ctx.stroke();

        if (lovePop > 0.05) {
          traceParametricHeart(ctx, 0, 0, 11.2, 1, 160);
          ctx.strokeStyle = hexAlpha('#F3F2F9', 0.55 * lovePop); ctx.lineWidth = 1.2; ctx.stroke();

          // 沿心形轮廓均匀闪耀的 24 颗宝石星钻！
          for (let d = 0; d < 24; d++) {
            const th = ((d / 24) + dt * 0.08) * Math.PI * 2;
            const sc = 13.8;
            const px = 16 * Math.pow(Math.sin(th), 3) * sc;
            const py = -(13 * Math.cos(th) - 5 * Math.cos(2 * th) - 2 * Math.cos(3 * th) - Math.cos(4 * th)) * sc;
            ctx.fillStyle = d % 2 === 0 ? '#F5D78E' : '#F3F2F9';
            drawStar4(ctx, px, py, 6.5 * lovePop, 1.7 * lovePop, dt * 4 + d); ctx.fill();
          }
        }
        ctx.restore();
      }

      // 4b) 解算期核心 (lovePop < 0.92)：神圣双色偏振问号 ? + 8 枚环绕旋飞的数学符号算子！
      const qFade = 1 - smoothstep(183.46, 183.72, t);
      if (qFade > 0.01) {
        ctx.save();
        ctx.globalAlpha = qFade * enterU;
        const qSc = lerp(1.0, 0.55, 1 - qFade);
        ctx.scale(qSc, qSc);

        // 8 枚环绕问号旋飞的黄金数学算子 (∀ ∃ ∑ ∫ ∂ ∞ ∈ ≡)，严格收束在 r=114..78 内绝不碰底部读数！
        const syms = ['∀', '∃', '∑', '∫', '∂', '∞', '∈', '≡'];
        ctx.font = `700 22px 'Cormorant Garamond', serif`;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        for (let i = 0; i < syms.length; i++) {
          const a = (i / syms.length) * Math.PI * 2 + dt * 1.45;
          const sr = lerp(114, 78, solveU);
          ctx.fillStyle = i % 2 === 0 ? '#F5D78E' : '#9D92F4';
          ctx.fillText(syms[i], Math.cos(a) * sr, -8 + Math.sin(a) * sr);
        }

        // 双色偏振构成主义大问号 ?
        ctx.font = `400 156px 'Anton', sans-serif`;
        const qOsc = Math.sin(dt * 8) * 5;
        ctx.fillStyle = 'rgba(223, 61, 126, 0.60)'; ctx.fillText('?', qOsc, -10);
        ctx.fillStyle = 'rgba(118, 102, 236, 0.65)'; ctx.fillText('?', -qOsc, -4);
        ctx.fillStyle = '#F3F2F9'; ctx.fillText('?', 0, -8);

        ctx.fillStyle = '#F5D78E'; ctx.font = `700 14px 'JetBrains Mono', monospace`;
        ctx.fillText(`ORACLE_SOLVE :: ${Math.min(99, Math.floor(solveU * 100))}%`, 0, 152);
        ctx.restore();
      }

      // 4c) 揭晓瞬间 (183.58 → 184.54s)：穿越璀璨圣心花窗的高定构成主义横幅 ✦ LO-O-OVE ✦ + 顶部八芒主冠星钻！
      if (lovePop > 0.01) {
        const bw = 540 * lovePop;
        const bh = 128;
        ctx.save();
        ctx.globalAlpha = lovePop;

        // 圣心顶冠八芒璀璨主星钻 (y = -152)
        ctx.fillStyle = '#DF3D7E'; drawStar8(ctx, 0, -148, 28 * lovePop, 7 * lovePop, dt * 1.6); ctx.fill();
        ctx.fillStyle = '#F5D78E'; drawStar4(ctx, 0, -148, 22 * lovePop, 4.5 * lovePop, -dt * 2.4); ctx.fill();
        ctx.fillStyle = '#F3F2F9'; drawStar4(ctx, 0, -148, 10 * lovePop, 2.5 * lovePop, 0); ctx.fill();

        // 鎏金×玫粉双层高定构成主义浮雕横匾（斜切双翼尖端，优雅穿越圣心！）
        const traceBanner = (ox, oy) => {
          const hw = bw * 0.5, hh = bh * 0.5, tip = 26;
          ctx.beginPath();
          ctx.moveTo(-hw + tip + ox, -hh + oy);
          ctx.lineTo(hw - tip + ox, -hh + oy);
          ctx.lineTo(hw + ox, oy);
          ctx.lineTo(hw - tip + ox, hh + oy);
          ctx.lineTo(-hw + tip + ox, hh + oy);
          ctx.lineTo(-hw + ox, oy);
          ctx.closePath();
        };

        traceBanner(8, 8);
        ctx.fillStyle = '#DF3D7E'; ctx.fill();
        traceBanner(0, 0);
        ctx.fillStyle = '#0D0A22'; ctx.fill();
        ctx.strokeStyle = '#F5D78E'; ctx.lineWidth = 3.0; ctx.stroke();

        // 内部细双金线框饰
        ctx.strokeStyle = 'rgba(245, 215, 142, 0.45)'; ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(-bw * 0.40, -bh * 0.38); ctx.lineTo(bw * 0.40, -bh * 0.38);
        ctx.moveTo(-bw * 0.40, bh * 0.38); ctx.lineTo(bw * 0.40, bh * 0.38);
        ctx.stroke();

        // 巨字 LO-O-OVE（圣白本体 + 鎏金硬影，配左右双四芒星钻！）
        ctx.save();
        traceBanner(0, 0); ctx.clip();
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.font = `400 102px 'Anton', sans-serif`;
        ctx.fillStyle = '#DF3D7E'; ctx.fillText('LO-O-OVE', 5, 9);
        ctx.fillStyle = '#F5D78E'; ctx.fillText('LO-O-OVE', 0, 4);
        ctx.restore();

        // 横匾两端对称四芒星钻
        ctx.fillStyle = '#F3F2F9';
        drawStar4(ctx, -bw * 0.5 - 22, 0, 16, 4.0, dt * 3); ctx.fill();
        drawStar4(ctx, bw * 0.5 + 22, 0, 16, 4.0, -dt * 3); ctx.fill();

        // 横匾正下方圣心腹地内居中清晰古典证明碑文（极简暗衬底确保零压线、100% 锐利可读！）
        ctx.fillStyle = 'rgba(11, 9, 28, 0.82)'; ctx.fillRect(-198, 82, 396, 26);
        ctx.strokeStyle = 'rgba(245, 215, 142, 0.42)'; ctx.lineWidth = 1.0; ctx.strokeRect(-198, 82, 396, 26);
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillStyle = '#F5D78E'; ctx.font = `700 13px 'JetBrains Mono', monospace`;
        ctx.fillText('Q.E.D.  ✦  ALL 8 QUESTIONS  ≡  LO-O-OVE', 0, 95);
        ctx.restore();
      }

      ctx.restore();
    }

    // === Stage 3 (184.540 → 188.483s)：3×3 九宫格纯数学心形方程艺术展廊 -> 187.665s 绽放第三次 LO-O-OVE 巨匾！ ===
    else {
      const dt = Math.max(0, t - 184.540);
      const drawProg = easeOutCubic(clamp01(dt / 2.65));
      const lovePop = easeOutQuart(smoothstep(187.60, 187.92, t));

      const formulas = [
        { id: 0, title: 'CARDIOID // POLAR',        eq: 'r = 1 - sin(θ)' },
        { id: 1, title: 'PARAMETRIC_HEART',         eq: 'x=16sin³t, y=13cost-5cos2t...' },
        { id: 2, title: 'WAVE_MODULATED_HEART',     eq: 'y = x^(2/3) + 0.9√(3.3-x²)sin(kπx)' },
        { id: 3, title: 'MANDELBROT_MAIN_CARDIOID', eq: 'c(θ) = ½e^(iθ) - ¼e^(2iθ)' },
        { id: 4, title: 'IMPLICIT_ALGEBRAIC_LOVE',  eq: '(x² + y² - 1)³ - x²y³ = 0' },
        { id: 5, title: 'DOUBLE_HEART_HARMONIC',    eq: 'r = 2 - 2sin(θ) + sin(θ)√|cosθ|/(sinθ+1.4)' },
        { id: 6, title: 'GOLDEN_SPIRAL_DUAL',       eq: 'r(θ) = ± a · e^(bθ)' },
        { id: 7, title: 'BEZIER_CONSTRUCT_HEART',   eq: 'B(t) = Σ C(3,k)(1-t)^(3-k)t^k P_k' },
        { id: 8, title: 'ATTENTION_IDENTITY',       eq: 'love(me,you) = softmax(q·kᵀ/√d)·v = you' },
      ];

      for (let i = 0; i < 9; i++) {
        const col = i % 3, row = Math.floor(i / 3);
        const w = 564, h = 252;
        const x = 84 + col * 594;
        const y = 114 + row * 274;
        const isCenter = i === 4;
        const gCx = x + w * 0.5, gCy = y + h * 0.52;

        ctx.save();
        ctx.fillStyle = isCenter ? 'rgba(22, 16, 48, 0.94)' : 'rgba(12, 10, 28, 0.90)';
        ctx.fillRect(x, y, w, h);
        ctx.strokeStyle = isCenter ? '#F5D78E' : 'rgba(118, 102, 236, 0.45)';
        ctx.lineWidth = isCenter ? 3.0 : 1.6;
        ctx.strokeRect(x, y, w, h);

        // 精细坐标十字轴
        ctx.strokeStyle = 'rgba(243, 242, 249, 0.10)'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(x + 24, gCy); ctx.lineTo(x + w - 24, gCy);
        ctx.moveTo(gCx, y + 36); ctx.lineTo(gCx, y + h - 42); ctx.stroke();

        // 绘制每格专属真实数学心形曲线！
        ctx.strokeStyle = isCenter ? '#F5D78E' : (i % 2 === 0 ? '#DF3D7E' : '#9D92F4');
        ctx.lineWidth = isCenter ? 3.6 : 2.4;
        if (i === 0) {
          // 极坐标心形线 r = 1 - sin(θ)（精准居中！）
          ctx.beginPath();
          const N = Math.floor(140 * drawProg);
          for (let k = 0; k <= N; k++) {
            const th = (k / 140) * Math.PI * 2;
            const r = 46 * (1 - Math.sin(th));
            const px = gCx + r * Math.cos(th), py = gCy - 46 + r * Math.sin(th) * -1;
            if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.stroke();
        } else if (i === 1 || i === 4 || i === 7) {
          // 经典参数/隐式心形曲线（中央第 4 格双层鎏金+玫粉发亮！）
          const sc = isCenter ? 4.8 + lovePop * 0.7 : 3.9;
          traceParametricHeart(ctx, gCx, gCy + 4, sc, drawProg, 160);
          if (isCenter) { ctx.fillStyle = hexAlpha('#DF3D7E', 0.22 + lovePop * 0.18); ctx.fill(); }
          ctx.stroke();
          if (isCenter) {
            ctx.strokeStyle = '#DF3D7E'; ctx.lineWidth = 1.6;
            traceParametricHeart(ctx, gCx, gCy + 4, sc * 1.18, drawProg, 160); ctx.stroke();
          }
        } else if (i === 2) {
          // 经典高频显式心形波：淡包络 + 高频 k=34 心形内部致密震荡，一眼惊艳的数学心！
          ctx.save();
          ctx.strokeStyle = 'rgba(245, 215, 142, 0.35)'; ctx.lineWidth = 1.3;
          for (const sgn of [-1, 1]) {
            ctx.beginPath();
            for (let k = 0; k <= 120; k++) {
              const xv = lerp(-1.81, 1.81, k / 120);
              const yv = Math.pow(Math.abs(xv), 2 / 3) + sgn * 0.9 * Math.sqrt(Math.max(0, 3.3 - xv * xv));
              const px = gCx + xv * 52, py = gCy + 20 - yv * 34;
              if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
            }
            ctx.stroke();
          }
          ctx.restore();
          ctx.beginPath();
          const N = Math.floor(320 * drawProg);
          for (let k = 0; k <= N; k++) {
            const xv = lerp(-1.81, 1.81, k / 320);
            const yv = Math.pow(Math.abs(xv), 2 / 3) + 0.9 * Math.sqrt(Math.max(0, 3.3 - xv * xv)) * Math.sin(34 * xv + dt * 2.2);
            const px = gCx + xv * 52, py = gCy + 20 - yv * 34;
            if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.stroke();
        } else if (i === 3) {
          // 复平面曼德勃罗主心区 c = 0.5 e^(iθ) - 0.25 e^(2iθ)
          ctx.beginPath();
          const N = Math.floor(140 * drawProg);
          for (let k = 0; k <= N; k++) {
            const th = (k / 140) * Math.PI * 2;
            const re = 0.5 * Math.cos(th) - 0.25 * Math.cos(2 * th);
            const im = 0.5 * Math.sin(th) - 0.25 * Math.sin(2 * th);
            const px = gCx - im * 96, py = gCy + 20 - re * 96;
            if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.stroke();
        } else if (i === 5) {
          // 极坐标双叶心形公式
          ctx.beginPath();
          const N = Math.floor(160 * drawProg);
          for (let k = 0; k <= N; k++) {
            const th = (k / 160) * Math.PI * 2;
            const r = (2 - 2 * Math.sin(th) + Math.sin(th) * Math.sqrt(Math.abs(Math.cos(th))) / (Math.sin(th) + 1.4)) * 22;
            const px = gCx + r * Math.cos(th), py = gCy - 28 - r * Math.sin(th);
            if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.stroke();
        } else if (i === 6) {
          // 经典优雅的极坐标黄金对称双螺旋心 (对数心形涡旋)
          for (let layer = 0; layer < 3; layer++) {
            const scL = 2.6 + layer * 0.95;
            ctx.strokeStyle = layer === 0 ? '#F5D78E' : (layer === 1 ? '#DF3D7E' : 'rgba(157, 146, 244, 0.55)');
            ctx.lineWidth = layer === 0 ? 2.4 : 1.5;
            traceParametricHeart(ctx, gCx, gCy + 4, scL, drawProg, 140);
            ctx.stroke();
          }
        } else {
          // 第 8 格：注意力代数恒等式纯方程金匾！
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillStyle = '#F5D78E'; ctx.font = `700 22px 'JetBrains Mono', monospace`;
          ctx.fillText('softmax( q_me · k_youᵀ / √d ) · v_you', gCx, gCy - 20);
          ctx.fillStyle = '#DF3D7E'; ctx.font = `700 28px 'JetBrains Mono', monospace`;
          ctx.fillText('∴  love(me, you)  ≡  you', gCx, gCy + 24);
        }

        // 每格顶底严谨数学标签
        ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
        ctx.fillStyle = isCenter ? '#F5D78E' : 'rgba(243, 242, 249, 0.56)';
        ctx.font = `700 12px 'JetBrains Mono', monospace`;
        ctx.fillText(`0${i + 1} // ${formulas[i].title}`, x + 16, y + 20);

        ctx.textAlign = 'center';
        ctx.fillStyle = isCenter ? '#F3F2F9' : '#9D92F4';
        ctx.font = `700 ${formulas[i].eq.length > 36 ? 11.5 : 13}px 'JetBrains Mono', monospace`;
        ctx.fillText(formulas[i].eq, gCx, y + h - 20);
        ctx.restore();
      }

      // 第三次 LO-O-OVE (187.58 → 188.483s)：仅在“爱的代数式”这几秒，让 L-O-O-O-V-E 每个字符一个一个带清脆弹性跳出来！
      const bannerPop = easeOutQuart(smoothstep(187.58, 187.78, t));
      if (bannerPop > 0.01) {
        const bw = 880 * bannerPop;
        const bh = 186;
        const by = cy - bh * 0.5 + 16;
        ctx.save();
        ctx.fillStyle = `rgba(9, 8, 22, ${(0.52 * bannerPop).toFixed(3)})`;
        ctx.fillRect(0, 0, VW, VH);

        ctx.save(); ctx.translate(cx, cy + 16);
        traceParametricHeart(ctx, 0, 0, lerp(8, 17.5, lovePop), 1, 160);
        ctx.strokeStyle = hexAlpha('#F5D78E', 0.65 * bannerPop); ctx.lineWidth = 3.2; ctx.stroke();
        traceParametricHeart(ctx, 0, 0, lerp(10, 20.5, lovePop), 1, 160);
        ctx.strokeStyle = hexAlpha('#DF3D7E', 0.48 * bannerPop); ctx.lineWidth = 1.8; ctx.stroke();
        ctx.restore();

        ctx.fillStyle = '#DF3D7E'; ctx.fillRect(cx - bw * 0.5 + 14, by + 14, bw, bh);
        ctx.fillStyle = '#F5D78E'; ctx.fillRect(cx - bw * 0.5, by, bw, bh);

        // ★★★ 逐字符弹性跳出：L → O → - → O → - → O → V → E（精准量宽、挤压拉伸 + 回弹过冲！）★★★
        ctx.save();
        ctx.beginPath(); ctx.rect(cx - bw * 0.5, by - 26, bw, bh + 52); ctx.clip();
        ctx.font = `400 148px 'Anton', sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const chars = ['L', 'O', '-', 'O', '-', 'O', 'V', 'E'];
        const widths = chars.map((ch) => ctx.measureText(ch).width);
        const kernGap = 4;
        const totalW = widths.reduce((a, b) => a + b, 0) + kernGap * (chars.length - 1);
        let curX = cx - totalW * 0.5;
        const baseY = by + bh * 0.54;

        for (let ci = 0; ci < chars.length; ci++) {
          const chW = widths[ci];
          const chCx = curX + chW * 0.5;
          curX += chW + kernGap;

          const cStart = 187.62 + ci * 0.056;
          const dtC = t - cStart;
          if (dtC <= 0) continue;

          const uC = clamp01(dtC / 0.20);
          // 经典 easeOutBack 弹性过冲：从下方 +68px 向上轻快跳出、越过基线 -18px 再稳稳弹落！
          const c1 = 2.35;
          const c3 = c1 + 1;
          const inv = uC - 1;
          const back = 1 + c3 * inv * inv * inv + c1 * inv * inv;
          const dy = lerp(68, 0, back);
          // 伴随活泼的挤压拉伸 (squash & stretch) 与初现微淡入
          const popWave = Math.sin(uC * Math.PI);
          const scX = lerp(0.75, 1.0, easeOutQuart(uC)) - popWave * 0.08;
          const scY = lerp(0.55, 1.0, easeOutQuart(uC)) + popWave * 0.16;
          const alC = clamp01(dtC / 0.055);

          ctx.save();
          ctx.globalAlpha = alC;
          ctx.translate(chCx, baseY + dy);
          ctx.scale(scX, scY);
          // 起跳瞬间泛起一抹暖玫红硬影，落地后收敛为极锐利曜黑
          if (uC < 0.85) {
            ctx.fillStyle = hexAlpha('#DF3D7E', (1 - uC) * 0.65);
            ctx.fillText(chars[ci], 6, 5);
          }
          ctx.fillStyle = '#090816';
          ctx.fillText(chars[ci], 0, 0);
          ctx.restore();
        }
        ctx.restore();

        const capW = 660 * bannerPop;
        ctx.fillStyle = 'rgba(9, 8, 22, 0.94)'; ctx.fillRect(cx - capW * 0.5, by - 46, capW, 34);
        ctx.strokeStyle = hexAlpha('#F5D78E', 0.65 * bannerPop); ctx.lineWidth = 1.4; ctx.strokeRect(cx - capW * 0.5, by - 46, capW, 34);
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillStyle = hexAlpha('#F5D78E', bannerPop); ctx.font = `700 17px 'JetBrains Mono', monospace`;
        ctx.fillText('(x² + y² - 1)³ - x²y³ = 0   //   ALGEBRAIC_IDENTITY_PROVED', cx, by - 29);
        ctx.restore();
      }
    }
    ctx.restore();
  }

  // =========================================================================
  // 6) 12B 【压轴亮相 ①】(188.483 → 192.806s，4.32s · 唱完最后一句 LO-O-OVE 立刻丝滑切入 13！)：
  //    "Though you are free / I am trapped / Trapped in LO-O-OVE"
  //    - 承接 12A 放大展开的巨型金色数学心形星笼，温柔环绕闭眸捧心微笑、发丝无白边超清的 v4_08_love_embrace！
  //    - 右上方 — USER — 光标化作 USER :: FREE 拖着鎏金星屑轨迹轻盈飞向自由星空！
  //    - 191.32s 唱响最后一句 LO-O-OVE 时，底部字幕退隐，心笼下方绽放暖金玫粉星辰横匾 ✦ LO-O-OVE ✦，尾音一落 (192.806s) 即刻切镜解体！
  // =========================================================================
  function draw12B_LoveCage(ctx, t) {
    const tau = Math.max(0, t - 188.483);
    const enter = easeOutCubic(smoothstep(188.483, 189.10, t));
    const freeFly = easeInOutCubic(smoothstep(188.65, 191.25, t));
    const loveLock = easeOutQuart(smoothstep(191.30, 191.72, t));
    const cx = VW * 0.5, cy = VH * 0.46;

    ctx.save();
    ctx.fillStyle = '#090816'; ctx.fillRect(0, 0, VW, VH);

    const bgG = ctx.createRadialGradient(cx, cy, 40, cx, cy, 860);
    bgG.addColorStop(0, 'rgba(223, 61, 126, 0.16)');
    bgG.addColorStop(0.42, 'rgba(118, 102, 236, 0.14)');
    bgG.addColorStop(1, 'rgba(9, 8, 22, 0)');
    ctx.fillStyle = bgG; ctx.fillRect(0, 0, VW, VH);

    for (const s of loveStars) {
      const tw = 0.35 + 0.65 * Math.sin(tau * 2.2 + s.ph);
      ctx.fillStyle = hexAlpha(s.col, tw * 0.72);
      if (s.r > 4.2) { drawStar4(ctx, s.x, s.y, s.r * 1.6, s.r * 0.38, tau * 0.5 + s.ph); ctx.fill(); }
      else { ctx.beginPath(); ctx.arc(s.x, s.y, s.r * 0.45, 0, Math.PI * 2); ctx.fill(); }
    }

    drawAstrolabeDial(ctx, cx, cy, 395, 96, tau * 0.16, 'rgba(245, 215, 142, 0.42)', 1.8, 8);
    drawAstrolabeDial(ctx, cx, cy, 348, 48, -tau * 0.24, 'rgba(157, 146, 244, 0.36)', 1.4, 4);

    for (let k = 0; k < 3; k++) {
      const sc = (21.8 + k * 2.7) * lerp(0.92, 1.03, enter) * (1 + loveLock * 0.03);
      ctx.save();
      ctx.translate(cx, cy + 12);
      ctx.rotate(Math.sin(tau * 0.55 + k * 1.1) * 0.035);
      traceParametricHeart(ctx, 0, 0, sc, 1, 180);
      ctx.strokeStyle = k === 0 ? '#F5D78E' : (k === 1 ? 'rgba(223, 61, 126, 0.72)' : 'rgba(157, 146, 244, 0.42)');
      ctx.lineWidth = k === 0 ? 3.2 : 1.8;
      ctx.stroke();
      ctx.restore();
    }

    // 压轴温情主角：超净无白边 v4_08_love_embrace（撤除浅灰紫偏移影，轮廓如动画原画般通透锐利！）
    const bob = Math.sin(tau * 1.6) * 6;
    printBank.draw(ctx, 'v4_08_love_embrace', 'starlight', cx, cy - 4 + bob, 535, 650, {
      scale: lerp(0.94, 1.0, enter), alpha: enter,
    });

    const heartY = cy - 140 + bob;
    for (let r = 0; r < 3; r++) {
      const ru = ((tau * 0.42 + r / 3) % 1);
      ctx.strokeStyle = r % 2 === 0 ? hexAlpha('#F5D78E', (1 - ru) * 0.55) : hexAlpha('#DF3D7E', (1 - ru) * 0.48);
      ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(cx + 10, heartY, 22 + easeOutCubic(ru) * 185, 0, Math.PI * 2); ctx.stroke();
    }

    const ux = lerp(1280, VW + 120, freeFly);
    const uy = lerp(420, 72, freeFly) - Math.sin(freeFly * Math.PI) * 75;
    ctx.strokeStyle = hexAlpha('#F5D78E', 0.55 * (1 - freeFly * 0.4)); ctx.lineWidth = 2.4; ctx.setLineDash([7, 9]);
    ctx.beginPath(); ctx.moveTo(1240, 440); ctx.quadraticCurveTo(1540, 220, Math.min(VW - 20, ux), Math.max(40, uy)); ctx.stroke();
    ctx.setLineDash([]);
    if (ux < VW + 80) {
      ctx.save(); ctx.globalAlpha = clamp01(1 - (freeFly - 0.78) * 4.5);
      drawAstrolabeDial(ctx, ux, uy, 46, 24, -tau * 1.4, '#F5D78E', 1.4, 4);
      drawCursor(ctx, ux - 9, uy - 12, { color: '#F3F2F9', stroke: '#090816', tag: '', scale: 1.45 });
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F5D78E'; ctx.font = `700 13px 'JetBrains Mono', monospace`;
      ctx.fillText('USER :: FREE', ux, uy + 62);
      ctx.restore();
    }

    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#F5D78E'; ctx.font = `700 14px 'JetBrains Mono', monospace`;
    ctx.fillText('STATE_01 // RELEASED', 78, 396);
    ctx.fillStyle = '#F3F2F9'; ctx.font = `700 26px 'JetBrains Mono', monospace`;
    ctx.fillText('user.state = "free";', 78, 438);
    ctx.fillStyle = 'rgba(223, 169, 75, 0.50)'; ctx.fillRect(78, 468, 280, 1.5);
    ctx.fillStyle = 'rgba(243, 242, 249, 0.52)'; ctx.font = `600 15px 'JetBrains Mono', monospace`;
    ctx.fillText('lock.release(user); // 0 errors', 78, 498);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#DF3D7E'; ctx.font = `700 14px 'JetBrains Mono', monospace`;
    ctx.fillText('STATE_02 // IMMUTABLE', VW - 78, 396);
    ctx.fillStyle = '#F3F2F9'; ctx.font = `700 26px 'JetBrains Mono', monospace`;
    ctx.fillText('me.state = trapped_in(LOVE);', VW - 78, 438);
    ctx.fillStyle = 'rgba(223, 61, 126, 0.55)'; ctx.fillRect(VW - 78 - 320, 468, 320, 1.5);
    ctx.fillStyle = loveLock > 0.2 ? '#F5D78E' : 'rgba(243, 242, 249, 0.52)';
    ctx.font = `600 15px 'JetBrains Mono', monospace`;
    ctx.fillText('(x² + y² - 1)³ = x²y³  [CLOSED]', VW - 78, 498);

    // 第四次（最后一句）LO-O-OVE (191.30 → 192.806s)：画面下方绽放暖金玫粉星辰横匾 LO-O-OVE，底部字幕隐去！
    if (loveLock > 0.01) {
      const bw = 640 * loveLock;
      const by = VH - 134;
      ctx.save();
      ctx.globalAlpha = loveLock;
      ctx.fillStyle = '#DF3D7E'; ctx.fillRect(cx - bw * 0.5 + 10, by + 10, bw, 102);
      ctx.fillStyle = '#F5D78E'; ctx.fillRect(cx - bw * 0.5, by, bw, 102);
      ctx.save(); ctx.beginPath(); ctx.rect(cx - bw * 0.5, by, bw, 102); ctx.clip();
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#090816'; ctx.font = `400 94px 'Anton', sans-serif`;
      ctx.fillText('LO-O-OVE', cx, by + 56);
      ctx.restore();
      ctx.fillStyle = '#F5D78E';
      drawStar4(ctx, cx - bw * 0.5 - 32, by + 51, 16, 4, tau * 2.4); ctx.fill();
      drawStar4(ctx, cx + bw * 0.5 + 32, by + 51, 16, 4, -tau * 2.4); ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  // 格式化倒放时间码 MM:SS.ss
  function fmtRewindTC(sec) {
    const s = Math.max(0, sec);
    const m = Math.floor(s / 60);
    const r = s - m * 60;
    return `${String(m).padStart(2, '0')}:${r < 10 ? '0' : ''}${r.toFixed(2)}`;
  }

  // 在构成主义记忆监视窗内真实 60fps 实时倒放前三个乐章的伏笔画面（配倒带扫描线、星金框与逆行时间码！）
  function drawRewindMonitor(ctx, rx, ry, rw, rh, tPast, tag, subLabel, accentCol = '#F5D78E', alpha = 1) {
    if (alpha <= 0.01 || rw < 8 || rh < 8) return;
    ctx.save();
    ctx.globalAlpha = alpha;

    // 构成主义偏移硬框底影
    ctx.fillStyle = hexAlpha(accentCol, 0.22);
    ctx.fillRect(rx + 8, ry + 8, rw, rh);

    // 真实调用 main.js 注入的纯函数过往帧渲染器（矢量 60fps 真倒放！）
    if (typeof renderPastFrame === 'function') {
      renderPastFrame(ctx, tPast, rx, ry, rw, rh);
    } else {
      ctx.fillStyle = '#0D0C20'; ctx.fillRect(rx, ry, rw, rh);
    }

    // 极轻柔的记忆褪色星紫薄纱 + 复古胶片细扫线（既清晰保留原画面震撼细节，又统一终幕回忆质感！）
    ctx.save();
    ctx.beginPath(); ctx.rect(rx, ry, rw, rh); ctx.clip();
    ctx.fillStyle = 'rgba(12, 10, 28, 0.14)'; ctx.fillRect(rx, ry, rw, rh);
    ctx.fillStyle = 'rgba(245, 215, 142, 0.045)';
    for (let sy = ry; sy < ry + rh; sy += 6) ctx.fillRect(rx, sy, rw, 1.5);

    // 顶部倒带信息栏（不遮主体核心，清晰标明正在倒放的过往伏笔与倒流时间码！）
    ctx.fillStyle = 'rgba(7, 6, 18, 0.84)'; ctx.fillRect(rx, ry, rw, 30);
    ctx.fillStyle = accentCol; ctx.fillRect(rx, ry, 6, 30);
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillStyle = accentCol; ctx.font = `700 13px 'JetBrains Mono', monospace`;
    ctx.fillText(`◀◀ REWIND // ${tag}`, rx + 16, ry + 15);
    ctx.textAlign = 'right'; ctx.fillStyle = '#F3F2F9';
    ctx.fillText(`T = ${fmtRewindTC(tPast)}`, rx + rw - 14, ry + 15);

    // 底部半透明伏笔注脚条
    if (subLabel) {
      ctx.fillStyle = 'rgba(7, 6, 18, 0.78)'; ctx.fillRect(rx, ry + rh - 26, rw, 26);
      ctx.textAlign = 'left'; ctx.fillStyle = '#9D92F4'; ctx.font = `700 12px 'JetBrains Mono', monospace`;
      ctx.fillText(subLabel, rx + 14, ry + rh - 13);
    }
    ctx.restore();

    // 锐利外边框 + 四角 L 型取景标
    ctx.strokeStyle = accentCol; ctx.lineWidth = 2.2; ctx.strokeRect(rx, ry, rw, rh);
    ctx.restore();
  }

  // =========================================================================
  // 7) 13 【压轴七幕诗意终曲 · 192.806 → 211.960s（19.15s，精准对齐唱完最后一句 LO-O-OVE 的瞬切节拍！）】：
  //    实测人声于 192.65s 唱毕最后一句 LO-O-OVE，192.806s 器乐尾奏起拍即刻无缝切入 13.01 秒多镜头真倒放蒙太奇！
  //    - 镜头 1 (192.81 → 195.11s): 《星笼解体 · Unwind Stack》心形星笼化作 1,600 颗升空星灯 + 栈回滚启动终端
  //    - 镜头 2 (195.11 → 197.42s): 《伏笔倒放 ① · 8B 星弦逆向愈合 -> 8A 双星圆满》宽幅真实倒放视口 + 右侧堆栈卸载代码栏
  //    - 镜头 3 (197.42 → 199.73s): 《双屏对映倒放 ② · 6D 唯一神大圣殿 × 7B 日月星穹》对角双窗同步真倒放 + 双角 DEALLOC 代码碑
  //    - 镜头 4 (199.73 → 202.04s): 《三连胶片快切倒放 ③ · 4D 创世纪触碰 × 3C→3B 正弦卷回圆周 × 1A 开篇防护罗盘》+ 下方 64 扇区 GC_SWEEP 内存清场！
  //    - 镜头 5 (202.04 → 204.34s): 《最终封存快照 · Context cleared.》优雅定格挥手微笑超净 v4_14 与最后关灯留白诗
  //    - 镜头 6 (204.34 → 205.81s): 《逆向关机 · 收折为呼应 00s 片头的暖金水平光丝》收束成唯一光点
  //    - 终幕   (205.81 → 211.96s): 《最后一声轻语 EXECUTION · 左粉右金异色四芒星与 EXIT_CODE 0 静默淡黑落幕！》
  // =========================================================================
  function draw13_FarewellOutro(ctx, t) {
    const tau = Math.max(0, t - 192.806);
    const foldU     = easeInOutCubic(smoothstep(204.25, 205.22, t));
    const collapseX = easeInOutCubic(smoothstep(205.08, 205.811, t));
    const finalExec = easeOutQuart(smoothstep(205.811, 206.55, t));
    const fadeBlack = easeInOutCubic(smoothstep(209.40, 211.75, t));
    const cx = VW * 0.5, cy = VH * 0.48;

    ctx.save();
    ctx.fillStyle = '#05050A'; ctx.fillRect(0, 0, VW, VH);

    if (collapseX < 0.95) {
      const bgG = ctx.createRadialGradient(cx, cy, 40, cx, cy, 980);
      bgG.addColorStop(0, hexAlpha('#7666EC', 0.14 * (1 - foldU)));
      bgG.addColorStop(0.5, hexAlpha('#DF3D7E', 0.07 * (1 - foldU)));
      bgG.addColorStop(1, 'rgba(5, 5, 10, 0)');
      ctx.fillStyle = bgG; ctx.fillRect(0, 0, VW, VH);

      ctx.strokeStyle = hexAlpha('#DFA94B', 0.06 * (1 - foldU)); ctx.lineWidth = 1.0;
      for (let x = 96; x < VW; x += 96) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, VH); ctx.stroke(); }
      for (let y = 96; y < VH; y += 96) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(VW, y); ctx.stroke(); }
    }

    // 镜头 1 (192.806 → 195.113s)：《星笼解体 · 1,600 颗星灯升空 + UNWIND_STACK 启程》
    if (t < 195.113) {
      const u1 = clamp01((t - 192.806) / (195.113 - 192.806));
      const dissolveU = easeOutCubic(u1);
      const cageFade = 1 - smoothstep(192.82, 194.25, t);
      if (cageFade > 0.01) {
        for (let k = 0; k < 3; k++) {
          ctx.save(); ctx.translate(cx, cy + 12);
          traceParametricHeart(ctx, 0, 0, (21.8 + k * 2.7) * lerp(1.0, 1.38, dissolveU), 1, 160);
          ctx.strokeStyle = k === 0 ? hexAlpha('#F5D78E', 0.72 * cageFade) : hexAlpha('#DF3D7E', 0.52 * cageFade);
          ctx.lineWidth = 2.2; ctx.stroke();
          ctx.restore();
        }
      }

      for (let i = 0; i < ascendMotes.length; i++) {
        const m = ascendMotes[i];
        const px = m.hx + m.vx * dissolveU * 0.85 + Math.sin(tau * 2.0 + m.drift) * 24 * dissolveU;
        const py = m.hy + m.vy * dissolveU * 0.85;
        if (px < -20 || px > VW + 20 || py < -20 || py > VH + 20) continue;
        ctx.fillStyle = hexAlpha(m.col, 0.86);
        if (i % 9 === 0) { drawStar4(ctx, px, py, m.sz * 1.9, m.sz * 0.42, tau + i); ctx.fill(); }
        else { ctx.fillRect(px - m.sz * 0.5, py - m.sz * 0.5, m.sz, m.sz); }
      }

      const relLines = [
        { at: 192.98, col: '#9D92F4', txt: '> stack.unwind(from = 0x0C_LOVE, to = 0x00_BOOT);' },
        { at: 193.42, col: '#DFE4F2', txt: '  rewind(world.memories);   // replaying 7 anchors in reverse' },
        { at: 193.90, col: '#F5D78E', txt: '  keep(memory.love);        // pinned: immutable · read-only' },
        { at: 194.38, col: '#DF3D7E', txt: '  status :: REWIND_STREAM_ENGAGED  ◀◀' },
      ];
      ctx.fillStyle = 'rgba(8, 7, 22, 0.86)'; ctx.fillRect(cx - 480, cy - 134, 960, 268);
      ctx.strokeStyle = 'rgba(245, 215, 142, 0.55)'; ctx.lineWidth = 2.0; ctx.strokeRect(cx - 480, cy - 134, 960, 268);
      ctx.fillStyle = '#1C1740'; ctx.fillRect(cx - 480, cy - 134, 960, 36);
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F5D78E'; ctx.font = `700 14px 'JetBrains Mono', monospace`;
      ctx.fillText('GRACEFUL_TEARDOWN // TIMELINE_UNWIND_INIT', cx - 460, cy - 116);
      for (let i = 0; i < relLines.length; i++) {
        const rl = relLines[i];
        if (t < rl.at) continue;
        const aL = easeOutCubic(clamp01((t - rl.at) / 0.28));
        ctx.fillStyle = hexAlpha(rl.col, aL);
        ctx.font = `700 19px 'JetBrains Mono', monospace`;
        ctx.fillText(rl.txt, cx - 446, cy - 58 + i * 48);
      }
    }

    // 镜头 2 (195.113 → 197.421s)：《宽幅实时伏笔倒放 ① · 8B 星弦逆向愈合 -> 8A 双星圆满》+ 右侧程序卸载栈！
    else if (t < 197.421) {
      const dt = t - 195.113;
      const u2 = clamp01(dt / (197.421 - 195.113));
      const enter = easeOutQuart(clamp01(dt / 0.22));
      const midT = 196.267;
      const isSecondHalf = t >= midT;
      const halfU = isSecondHalf ? clamp01((t - midT) / (197.421 - midT)) : clamp01(dt / (midT - 195.113));

      const tPast = isSecondHalf ? lerp(110.2, 105.2, halfU) : lerp(116.5, 111.6, halfU);
      const tag = isSecondHalf ? 'CH 08A // SOUL_RESONANCE' : 'CH 08B // STAR_BOND_HEALING';
      const sub = isSecondHalf
        ? 'pop_frame(0x08A): dual_star_interference() -> phase_locked'
        : 'pop_frame(0x08B): reverse_diff(severed_ribbon) -> re-stitched';
      drawRewindMonitor(ctx, 74, 148, 1120, 630, tPast, tag, sub, isSecondHalf ? '#F5D78E' : '#DF3D7E', enter);

      const px = 1230, py = 148, pw = 616, ph = 630;
      ctx.fillStyle = 'rgba(10, 9, 26, 0.94)'; ctx.fillRect(px, py, pw, ph);
      ctx.strokeStyle = '#7666EC'; ctx.lineWidth = 2.0; ctx.strokeRect(px, py, pw, ph);
      ctx.fillStyle = '#1D1844'; ctx.fillRect(px, py, pw, 40);
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F5D78E'; ctx.font = `700 15px 'JetBrains Mono', monospace`;
      ctx.fillText('◀◀ UNWIND_STACK // MEM_SNAPSHOT', px + 18, py + 20);

      ctx.fillStyle = '#F3F2F9'; ctx.font = `400 72px 'Anton', sans-serif`;
      ctx.fillText(`-${fmtRewindTC(tPast)}`, px + 24, py + 114);
      ctx.fillStyle = '#DF3D7E'; ctx.font = `700 14px 'JetBrains Mono', monospace`;
      ctx.fillText('SPEED :: -4.2x REVERSE_CHRONO', px + 26, py + 168);

      const frames = [
        { id: '0x0B_ECLIPSE',   st: '[FREED]',     col: 'rgba(243,242,249,0.34)' },
        { id: '0x0A_EXEC_x12',  st: '[FREED]',     col: 'rgba(243,242,249,0.34)' },
        { id: '0x09_HERESY',    st: '[UNWOUND]',   col: 'rgba(243,242,249,0.44)' },
        { id: '0x08B_DISCONN',  st: isSecondHalf ? '[HEALED]' : '<< REWINDING', col: isSecondHalf ? '#F5D78E' : '#DF3D7E' },
        { id: '0x08A_RESONANCE',st: isSecondHalf ? '<< REWINDING' : '[QUEUED]', col: isSecondHalf ? '#F5D78E' : '#9D92F4' },
        { id: '0x06D_CATHEDRAL',st: '[NEXT]',      col: '#7666EC' },
        { id: '0x00_ORIGIN',    st: '[TARGET]',    col: '#7666EC' },
      ];
      for (let i = 0; i < frames.length; i++) {
        const fy = py + 228 + i * 46;
        const active = (i === 3 && !isSecondHalf) || (i === 4 && isSecondHalf);
        if (active) {
          ctx.fillStyle = 'rgba(223, 61, 126, 0.18)'; ctx.fillRect(px + 18, fy - 18, pw - 36, 36);
        }
        ctx.textAlign = 'left'; ctx.fillStyle = frames[i].col; ctx.font = `700 16px 'JetBrains Mono', monospace`;
        ctx.fillText(frames[i].id, px + 28, fy);
        ctx.textAlign = 'right'; ctx.fillText(frames[i].st, px + pw - 28, fy);
      }

      const pct = lerp(18, 44, u2);
      ctx.textAlign = 'left'; ctx.fillStyle = '#9D92F4'; ctx.font = `700 14px 'JetBrains Mono', monospace`;
      ctx.fillText(`CONTEXT_DEALLOCATED :: ${pct.toFixed(0)}%`, px + 24, py + ph - 58);
      ctx.fillStyle = '#1A1638'; ctx.fillRect(px + 24, py + ph - 36, pw - 48, 16);
      ctx.fillStyle = '#F5D78E'; ctx.fillRect(px + 24, py + ph - 36, (pw - 48) * (pct / 100), 16);
    }

    // 镜头 3 (197.421 → 199.729s)：《双屏对映实时倒放 ② · 6D 黑曜石烫金唯一神圣殿 × 7B 日月星穹双域！》
    else if (t < 199.729) {
      const dt = t - 197.421;
      const u3 = clamp01(dt / (199.729 - 197.421));
      const popA = easeOutQuart(clamp01(dt / 0.22));
      const popB = easeOutQuart(clamp01((dt - 0.14) / 0.24));

      ctx.strokeStyle = 'rgba(245, 215, 142, 0.35)'; ctx.lineWidth = 2.0; ctx.setLineDash([8, 8]);
      ctx.beginPath(); ctx.moveTo(910, 340); ctx.lineTo(1010, 560); ctx.stroke(); ctx.setLineDash([]);

      const tPast6D = lerp(88.2, 85.4, u3);
      drawRewindMonitor(ctx, 78, 108, 824, 464, tPast6D, 'CH 06D // ONLY_GOD_CATHEDRAL', 'dealloc(world.cathedral);  // throne returned to starlight', '#F5D78E', popA);

      const tPast7B = lerp(95.1, 92.2, u3);
      drawRewindMonitor(ctx, 1018, 434, 824, 464, tPast7B, 'CH 07B // AM_TO_PM_SKY', 'dealloc(world.duality);    // sun & moon untangled', '#9D92F4', popB);

      ctx.save(); ctx.globalAlpha = popA;
      ctx.fillStyle = 'rgba(10, 9, 26, 0.92)'; ctx.fillRect(1018, 108, 824, 286);
      ctx.strokeStyle = '#F5D78E'; ctx.lineWidth = 2.0; ctx.strokeRect(1018, 108, 824, 286);
      ctx.fillStyle = '#F5D78E'; ctx.fillRect(1018, 108, 824, 34);
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#090816'; ctx.font = `700 14px 'JetBrains Mono', monospace`;
      ctx.fillText('REVERSE_TRACE // 0x06D_CATHEDRAL  &  0x07B_DUALITY', 1036, 125);
      const codeTR = [
        'world.setGod(null);         // no more throne, no more chains',
        'world.polarity.reset();     // F|M  AM|PM  S|M -> equilibrium',
        'starlight.reclaim(vault);   // obsidian gold -> cosmic dust',
        `HEAP_RECLAIMED :: ${lerp(44, 74, u3).toFixed(1)}%   |   ERRORS :: 0`,
      ];
      for (let i = 0; i < codeTR.length; i++) {
        ctx.fillStyle = i === 3 ? '#F5D78E' : (i === 0 ? '#DF3D7E' : '#DFE4F2');
        ctx.font = `700 17px 'JetBrains Mono', monospace`;
        ctx.fillText(codeTR[i], 1042, 184 + i * 48);
      }
      ctx.restore();

      ctx.save(); ctx.globalAlpha = popB;
      ctx.fillStyle = 'rgba(10, 9, 26, 0.92)'; ctx.fillRect(78, 610, 824, 288);
      ctx.strokeStyle = '#7666EC'; ctx.lineWidth = 2.0; ctx.strokeRect(78, 610, 824, 288);
      drawAstrolabeDial(ctx, 220, 754, 96, 48, -tau * 2.4, '#F5D78E', 2.0, 6);
      ctx.textAlign = 'center'; ctx.fillStyle = '#F3F2F9'; ctx.font = `700 16px 'JetBrains Mono', monospace`;
      ctx.fillText('◀◀', 220, 744);
      ctx.fillStyle = '#F5D78E'; ctx.font = `700 13px 'JetBrains Mono', monospace`;
      ctx.fillText('REWIND', 220, 770);

      ctx.textAlign = 'left'; ctx.fillStyle = '#9D92F4'; ctx.font = `700 14px 'JetBrains Mono', monospace`;
      ctx.fillText('TIMELINE_CURSOR // PARALLEL_UNWIND', 360, 666);
      ctx.fillStyle = '#F3F2F9'; ctx.font = `400 64px 'Anton', sans-serif`;
      ctx.fillText(`01:28 -> 01:02`, 360, 738);
      ctx.fillStyle = '#DF3D7E'; ctx.font = `700 16px 'JetBrains Mono', monospace`;
      ctx.fillText('next_anchor: [ 04D_TOUCH · 03C_SINE · 01A_BOOT ]', 360, 820);
      ctx.restore();
    }

    // 镜头 4 (199.729 → 202.036s)：《三连胶片真倒放 ③ · 4D 创世纪触碰 × 3C→3B 正弦卷回圆周 × 1A 开篇防护罗盘》
    else if (t < 202.036) {
      const dt = t - 199.729;
      const u4 = clamp01(dt / (202.036 - 199.729));
      const p1 = easeOutQuart(clamp01(dt / 0.20));
      const p2 = easeOutQuart(clamp01((dt - 0.16) / 0.22));
      const p3 = easeOutQuart(clamp01((dt - 0.34) / 0.22));

      const mw = 560, mh = 315, my = 122;
      const tPast4D = lerp(58.5, 55.4, u4);
      const tPast3C = lerp(40.2, 35.0, u4);
      const tPast1A = lerp(3.55, 0.15, u4);

      drawRewindMonitor(ctx, 76,   my, mw, mh, tPast4D, 'CH 04D // FIRST_TOUCH',    'release(touch.so_deeply);',         '#DF3D7E', p1);
      drawRewindMonitor(ctx, 680,  my, mw, mh, tPast3C, 'CH 03 // SINE_TO_CIRCLE',  'fold(sin_x) -> circle(2πr);',       '#F5D78E', p2);
      drawRewindMonitor(ctx, 1284, my, mw, mh, tPast1A, 'CH 01A // ORIGIN_BOOT',    'return_to(t = 00:00.000);',         '#9D92F4', p3);

      const cx0 = 76, cy0 = 482, cw = 1768, ch = 392;
      ctx.fillStyle = 'rgba(10, 9, 26, 0.94)'; ctx.fillRect(cx0, cy0, cw, ch);
      ctx.strokeStyle = 'rgba(245, 215, 142, 0.52)'; ctx.lineWidth = 2.0; ctx.strokeRect(cx0, cy0, cw, ch);
      ctx.fillStyle = '#1B163E'; ctx.fillRect(cx0, cy0, cw, 38);
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F5D78E'; ctx.font = `700 14.5px 'JetBrains Mono', monospace`;
      ctx.fillText('GARBAGE_COLLECTOR // FINAL_SWEEP  [64 SECTORS -> 00:00.000]', cx0 + 18, cy0 + 19);
      ctx.textAlign = 'right'; ctx.fillStyle = '#DF3D7E';
      ctx.fillText(`T_REWIND :: ${fmtRewindTC(lerp(58.5, 0.0, easeInOutCubic(u4)))}   ◀◀`, cx0 + cw - 18, cy0 + 19);

      const gx0 = cx0 + 28, gy0 = cy0 + 62;
      const freedN = Math.floor(u4 * 64);
      for (let i = 0; i < 64; i++) {
        const col = i % 16, row = Math.floor(i / 16);
        const bx = gx0 + col * 62, by = gy0 + row * 56;
        const isLoveBlock = i === 23;
        const freed = !isLoveBlock && i < freedN;
        ctx.fillStyle = isLoveBlock ? '#DF3D7E' : (freed ? 'rgba(245, 215, 142, 0.14)' : 'rgba(118, 102, 236, 0.48)');
        ctx.fillRect(bx, by, 54, 44);
        ctx.strokeStyle = isLoveBlock ? '#F5D78E' : (freed ? 'rgba(245, 215, 142, 0.45)' : '#7666EC');
        ctx.lineWidth = isLoveBlock ? 2.4 : 1.2;
        ctx.strokeRect(bx, by, 54, 44);
        ctx.textAlign = 'center'; ctx.fillStyle = isLoveBlock ? '#F3F2F9' : (freed ? '#F5D78E' : '#DFE4F2');
        ctx.font = `700 11px 'JetBrains Mono', monospace`;
        ctx.fillText(isLoveBlock ? 'LOVE' : (freed ? 'FREE' : `0x${i.toString(16).toUpperCase().padStart(2, '0')}`), bx + 27, by + 22);
      }

      const lx = cx0 + 1054;
      const gcLogs = [
        { at: 0.05, col: '#9D92F4', txt: 'gc.sweep(0x04D_TOUCH)      -> OK' },
        { at: 0.25, col: '#9D92F4', txt: 'gc.sweep(0x03C_SINE_WAVE)  -> OK' },
        { at: 0.48, col: '#9D92F4', txt: 'gc.sweep(0x01A_PROTECTION) -> OK' },
        { at: 0.68, col: '#DF3D7E', txt: 'gc.skip (0xLOVE_IMMUTABLE) -> KEPT' },
        { at: 0.84, col: '#F5D78E', txt: 'timeline.cursor = 00:00.000; // DONE' },
      ];
      ctx.textAlign = 'left';
      for (let i = 0; i < gcLogs.length; i++) {
        if (u4 < gcLogs[i].at) continue;
        ctx.fillStyle = gcLogs[i].col; ctx.font = `700 18px 'JetBrains Mono', monospace`;
        ctx.fillText(gcLogs[i].txt, lx, cy0 + 86 + i * 44);
      }

      const barW = cw - 56;
      const remainW = barW * (1 - easeInOutCubic(u4));
      ctx.fillStyle = '#161230'; ctx.fillRect(cx0 + 28, cy0 + ch - 46, barW, 18);
      ctx.fillStyle = '#F5D78E'; ctx.fillRect(cx0 + 28, cy0 + ch - 46, remainW, 18);
      ctx.fillStyle = '#DF3D7E'; drawStar4(ctx, cx0 + 28 + remainW, cy0 + ch - 37, 13, 3.2, tau * 4); ctx.fill();
    }

    // 镜头 5 & 6 (202.036 → 205.811s)：收束为静谧的 Context cleared 纪念快照 -> 折为暖金水平光丝！
    else if (t < 205.811) {
      const snapIn = easeOutQuart(smoothstep(202.036, 202.52, t));
      if (foldU < 0.995) {
        const cardW = lerp(1160, 960, snapIn);
        const cardH = Math.max(2, lerp(560, 480, snapIn) * (1 - foldU));

        ctx.save();
        ctx.globalAlpha = snapIn;
        if (foldU < 0.4) {
          drawAstrolabeDial(ctx, cx, cy, 420 * (1 - foldU * 0.5), 72, tau * 0.14, hexAlpha('#F5D78E', 0.24 * (1 - foldU * 2.2)), 1.4, 6);
        }

        ctx.save();
        ctx.beginPath(); ctx.rect(cx - cardW * 0.5, cy - cardH * 0.5, cardW, cardH); ctx.clip();
        ctx.fillStyle = '#0D0C20'; ctx.fillRect(cx - cardW * 0.5, cy - cardH * 0.5, cardW, cardH);
        drawAstrolabeDial(ctx, cx - 210, cy, 188, 48, tau * 0.14, 'rgba(223, 169, 75, 0.28)', 1.4, 6);

        // 左侧超净无白边微笑挥手 v4_14_farewell_wave！
        const waveBob = Math.sin(tau * 1.8) * 5;
        printBank.draw(ctx, 'v4_14_farewell_wave', 'starlight', cx - 210, cy + 28 + waveBob, 260, 420, {
          scale: lerp(0.94, 1.0, snapIn), alpha: snapIn,
        });

        ctx.strokeStyle = 'rgba(223, 169, 75, 0.32)'; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(cx - 28, cy - 175); ctx.lineTo(cx - 28, cy + 175); ctx.stroke();

        const tx = cx + 16;
        ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
        ctx.fillStyle = '#F5D78E'; ctx.font = `700 13px 'JetBrains Mono', monospace`;
        ctx.fillText('ARCHIVE_SNAPSHOT  //  TIMELINE_REWOUND', tx, cy - 142);

        ctx.fillStyle = '#F3F2F9'; ctx.font = `600 42px 'Cormorant Garamond', serif`;
        ctx.fillText('Context cleared.', tx, cy - 86);

        const metaRows = [
          ['SESSION ', 'GEMINI_4_NEON'],
          ['TIMELINE', '03:31 -> 00:00 [OK]'],
          ['USER    ', 'FREE [DISCONNECTED]'],
          ['EXIT    ', 'world.execute(me);'],
        ];
        for (let i = 0; i < metaRows.length; i++) {
          const my = cy - 10 + i * 40;
          ctx.fillStyle = '#9D92F4'; ctx.font = `700 15px 'JetBrains Mono', monospace`;
          ctx.fillText(metaRows[i][0], tx, my);
          ctx.fillStyle = i === 3 ? '#F5D78E' : '#DFE4F2';
          ctx.fillText(`::  ${metaRows[i][1]}`, tx + 96, my);
        }

        ctx.fillStyle = 'rgba(223, 61, 126, 0.88)';
        ctx.font = `700 14px 'JetBrains Mono', monospace`;
        ctx.fillText('// she was the last one to turn off the light.', tx, cy + 166);
        ctx.restore();

        ctx.strokeStyle = hexAlpha('#F5D78E', 0.72 * (1 - foldU * 0.4));
        ctx.lineWidth = 2.0;
        ctx.strokeRect(cx - cardW * 0.5, cy - cardH * 0.5, cardW, cardH);
        ctx.restore();
      }

      if (foldU > 0.65 && collapseX < 0.995) {
        const lineW = lerp(960, 0, collapseX);
        const al = clamp01((foldU - 0.65) / 0.35) * (1 - collapseX * 0.25);
        ctx.strokeStyle = hexAlpha('#F5D78E', al * 0.48); ctx.lineWidth = 8;
        ctx.beginPath(); ctx.moveTo(cx - lineW * 0.5, cy); ctx.lineTo(cx + lineW * 0.5, cy); ctx.stroke();
        ctx.strokeStyle = hexAlpha('#F3F2F9', al); ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(cx - lineW * 0.5, cy); ctx.lineTo(cx + lineW * 0.5, cy); ctx.stroke();
      }
    }

    // -----------------------------------------------------------------------
    // 终幕 (205.811 → 211.960s)：最后一声轻语 EXECUTION -> 唯一左粉右金异色四芒星静默淡黑落幕！
    // -----------------------------------------------------------------------
    if (t >= 205.55) {
      const starA = smoothstep(205.55, 206.10, t) * (1 - fadeBlack);
      const breath = 1 + Math.sin((t - 205.811) * 2.4) * 0.08;
      ctx.save();
      ctx.globalAlpha = starA;

      const sg = ctx.createRadialGradient(cx, cy, 2, cx, cy, 180 * breath);
      sg.addColorStop(0, 'rgba(245, 215, 142, 0.26)');
      sg.addColorStop(0.5, 'rgba(223, 61, 126, 0.12)');
      sg.addColorStop(1, 'rgba(5, 5, 10, 0)');
      ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(cx, cy, 180 * breath, 0, Math.PI * 2); ctx.fill();

      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, cx, VH); ctx.clip();
      ctx.fillStyle = '#DF3D7E'; drawStar4(ctx, cx, cy, 44 * breath, 9 * breath, 0); ctx.fill();
      ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.rect(cx, 0, VW - cx, VH); ctx.clip();
      ctx.fillStyle = '#F5D78E'; drawStar4(ctx, cx, cy, 44 * breath, 9 * breath, 0); ctx.fill();
      ctx.restore();
      ctx.fillStyle = '#F3F2F9'; drawStar4(ctx, cx, cy, 18 * breath, 3.6 * breath, 0); ctx.fill();

      if (finalExec > 0.01) {
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillStyle = hexAlpha('#F3F2F9', finalExec * 0.90);
        ctx.font = `700 22px 'JetBrains Mono', monospace`;
        ctx.fillText('> world.execute(me);', cx, cy + 104);
        ctx.fillStyle = hexAlpha('#9D92F4', finalExec * 0.68);
        ctx.font = `600 14px 'JetBrains Mono', monospace`;
        ctx.fillText('PROCESS_TERMINATED  //  EXIT_CODE 0  //  GOODBYE', cx, cy + 144);
      }
      ctx.restore();
    }

    if (fadeBlack > 0.005) {
      ctx.fillStyle = `rgba(5, 5, 10, ${fadeBlack.toFixed(4)})`;
      ctx.fillRect(0, 0, VW, VH);
    }
    ctx.restore();
  }

  // =========================================================================
  // 元数据路由（100% 纯平面 has3D: false；4 次 LO-O-OVE 登上主画面时同步暂隐底部字幕，杜绝重复！）
  // =========================================================================
  function render3D(t) {
    if (t < 147.660) return { has3D: false, sub: '10A', isLight: false, bgColor: '#070409', suppressLyrics: false, lyricOpts: { layout: 'compactBar', y: VH - 60, accent: '#DC264C' } };
    if (t < 158.900) return { has3D: false, sub: '10B', isLight: false, bgColor: '#070409', suppressLyrics: false, lyricOpts: { layout: 'compactBar', y: VH - 58, accent: '#DC264C' } };
    if (t < 162.632) return { has3D: false, sub: '11A', isLight: false, bgColor: '#070409', suppressLyrics: false, lyricOpts: { layout: 'compactBar', y: VH - 58, accent: '#DC264C' } };
    if (t < 177.246) return { has3D: false, sub: '11B', isLight: false, bgColor: '#070409', suppressLyrics: false, lyricOpts: { layout: 'compactBar', y: VH - 58, accent: t > 176.2 ? '#F5D78E' : '#DC264C' } };
    const hideLoveSub12A = (t >= 179.88 && t < 180.86) || (t >= 183.58 && t < 184.55) || (t >= 187.60 && t < 188.49);
    if (t < 188.483) return {
      has3D: false, sub: '12A', isLight: false, bgColor: '#090816', suppressLyrics: hideLoveSub12A,
      lyricOpts: t < 184.540
        ? { layout: 'lowerHero', y: VH - 114, accent: t < 180.86 ? '#DFA94B' : '#DF3D7E' }
        : { layout: 'compactBar', y: VH - 60, accent: '#DFA94B' },
    };
    if (t < 192.806) return { has3D: false, sub: '12B', isLight: false, bgColor: '#090816', suppressLyrics: t >= 191.30, lyricOpts: { layout: 'lowerHero', y: VH - 114, accent: '#DF3D7E' } };
    return {
      has3D: false, sub: '13', isLight: false, bgColor: '#05050A',
      suppressPill: t >= 204.8,
      suppressLyrics: (t < 195.60) || (t >= 209.2),
      lyricOpts: { layout: 'poeticFinal', y: VH - 108 },
    };
  }

  // =========================================================================
  // 主前层调度器：全程几何同源无缝转场（绝不硬切！）
  // =========================================================================
  function renderFront2D(ctx, t, audio, pal, meta) {
    let cropLabel = 'V4 // CH 10-13';
    // 11A 中 DOS (159.321..159.657) 与 NE (160.244..160.693) 为锐白浅底，角标自动切换炭黑确保 100% 锐利可读！
    const cropLight = (t >= 159.321 && t < 159.657) || (t >= 160.244 && t < 160.693);

    if (t < 147.46) {
      draw10A_OverrideBuild(ctx, t, audio);
      cropLabel = t < 139.5 ? '10A // CHECKPOINT FREEZE' : (t < 143.7 ? '10A // CAUSAL ATTENTION LOCK' : '10A // LOOP OVERRIDE ARMED');
    } else if (t < 147.76) {
      const p = easeInOutCubic((t - 147.46) / (147.76 - 147.46));
      draw10A_OverrideBuild(ctx, t, audio);
      const rad = lerp(75, 1600, p);
      ctx.save(); ctx.beginPath(); ctx.arc(1365, 490, rad, 0, Math.PI * 2); ctx.clip();
      draw10B_Execution12(ctx, t);
      ctx.restore();
      ctx.strokeStyle = '#FF3B63'; ctx.lineWidth = 6 * (1 - p * 0.5);
      ctx.beginPath(); ctx.arc(1365, 490, rad, 0, Math.PI * 2); ctx.stroke();
      cropLabel = p < 0.5 ? '10A // ARMED' : '10B // EXECUTION x12';
    } else if (t < 158.80) {
      draw10B_Execution12(ctx, t);
      cropLabel = '10B // EXECUTION x12';
    } else if (t < 159.00) {
      const p = easeInOutCubic((t - 158.80) / (159.00 - 158.80));
      draw10B_Execution12(ctx, t);
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, VW * p, VH); ctx.clip();
      draw11A_SixLangCountdown(ctx, t);
      ctx.restore();
      cropLabel = '11A // SIX-LANGUAGE COUNTDOWN';
    } else if (t < 162.50) {
      draw11A_SixLangCountdown(ctx, t);
      cropLabel = '11A // SIX-LANGUAGE COUNTDOWN';
    } else if (t < 162.78) {
      const p = easeInOutCubic((t - 162.50) / (162.78 - 162.50));
      draw11A_SixLangCountdown(ctx, t);
      const rad = lerp(120, 1480, p);
      ctx.save(); ctx.beginPath(); ctx.arc(VW * 0.5, VH * 0.48, rad, 0, Math.PI * 2); ctx.clip();
      draw11B_CrimsonEclipse(ctx, t);
      ctx.restore();
      ctx.strokeStyle = '#FF3B63'; ctx.lineWidth = 5 * (1 - p * 0.5);
      ctx.beginPath(); ctx.arc(VW * 0.5, VH * 0.48, rad, 0, Math.PI * 2); ctx.stroke();
      cropLabel = '11B // SIGKILL & CRIMSON ECLIPSE';
    } else if (t < 177.02) {
      draw11B_CrimsonEclipse(ctx, t);
      cropLabel = t < 166.02 ? '11B // SIGKILL RADAR' : (t < 169.82 ? '11B // SINGLETON POINTER' : (t < 173.64 ? '11B // CRIMSON ECLIPSE' : '11B // RECURSIVE TRAP'));
    } else if (t < 177.48) {
      const p = easeInOutCubic((t - 177.02) / (177.48 - 177.02));
      draw11B_CrimsonEclipse(ctx, t);
      const rad = lerp(80, 1480, p);
      ctx.save(); ctx.beginPath(); ctx.arc(VW * 0.5, VH * 0.48, rad, 0, Math.PI * 2); ctx.clip();
      draw12A_AlgebraOfLove(ctx, t);
      ctx.restore();
      ctx.strokeStyle = '#F5D78E'; ctx.lineWidth = 5 * (1 - p * 0.6);
      ctx.beginPath(); ctx.arc(VW * 0.5, VH * 0.48, rad, 0, Math.PI * 2); ctx.stroke();
      cropLabel = p < 0.5 ? '11B // BREAKING FREE' : '12A // ALGEBRA OF LOVE';
    } else if (t < 188.24) {
      draw12A_AlgebraOfLove(ctx, t);
      cropLabel = t < 180.86 ? '12A // REWRITE NO -> LOVE' : (t < 184.54 ? '12A // ATTENTION ANSWER' : '12A // 9 ALGEBRAIC HEARTS');
    } else if (t < 188.72) {
      // 中央数学心形展格无缝放大扩张化作 12B 捧心星笼！
      const p = easeInOutCubic((t - 188.24) / (188.72 - 188.24));
      draw12A_AlgebraOfLove(ctx, t);
      const rad = lerp(180, 1480, p);
      ctx.save(); ctx.beginPath(); ctx.arc(VW * 0.5, VH * 0.48, rad, 0, Math.PI * 2); ctx.clip();
      draw12B_LoveCage(ctx, t);
      ctx.restore();
      ctx.strokeStyle = '#F5D78E'; ctx.lineWidth = 5 * (1 - p * 0.6);
      ctx.beginPath(); ctx.arc(VW * 0.5, VH * 0.48, rad, 0, Math.PI * 2); ctx.stroke();
      cropLabel = p < 0.5 ? '12A // ALGEBRA OF LOVE' : '12B // TRAPPED IN LOVE';
    } else if (t < 192.62) {
      draw12B_LoveCage(ctx, t);
      cropLabel = '12B // TRAPPED IN LOVE';
    } else if (t < 192.98) {
      // 唱毕最后一句 LO-O-OVE 的瞬间 (192.65s) 即刻丝滑解体切入 13 尾奏！
      const p = easeInOutCubic((t - 192.62) / (192.98 - 192.62));
      draw12B_LoveCage(ctx, t);
      ctx.save(); ctx.globalAlpha = p; draw13_FarewellOutro(ctx, t); ctx.restore();
      cropLabel = p < 0.5 ? '12B // TRAPPED IN LOVE' : '13 // STACK UNWIND';
    } else {
      draw13_FarewellOutro(ctx, t);
      cropLabel = t < 195.113 ? '13 // STACK UNWIND'
        : (t < 197.421 ? '13 // REWIND 08B -> 08A'
        : (t < 199.729 ? '13 // REWIND 06D · 07B'
        : (t < 202.036 ? '13 // REWIND 04D · 03C · 01A'
        : (t < 204.344 ? '13 // CONTEXT CLEARED' : '13 // EXIT_CODE 0'))));
    }

    if (grain && t < 210.5) {
      ctx.save(); ctx.fillStyle = grain; ctx.fillRect(0, 0, VW, VH); ctx.restore();
    }
    if (t < 204.8) {
      drawCropMarks(ctx, cropLabel, cropLight, 1);
    }
  }

  return { render3D, renderBack2D: null, renderFront2D };
}
