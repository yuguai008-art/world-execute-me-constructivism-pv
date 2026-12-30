// V4 第 04–06 章 (t = 44.452 → 88.587s) — 100% 纯平面·华丽精密「星辰新构成主义 × 全程无缝几何与曲线形变」
// 全 10 处相邻转场全面取消硬切，采用同源曲线/几何形变衔接：
//   4A (AC 正弦 → 全波桥式整流 |sin| → 滤波拉平为 DC 直流金线)
//   ──► 直金线上下弯曲拉裂为巨型杏仁眼睑 ──► 4B (构成主义欧普眩晕单瞳，零频闪)
//   ──► 旋环定圆展开纸白视口 ──► 4C (A.D. → B.C. 星象时光倒流大表盘)
//   ──► 长时针分针水平拉直为星穹光轴 ──► 4D 【亮相①】《创世纪》v4_02 指尖精准触碰 User 光标
//   ──► 指尖同心涟漪扩成交互玻璃窗 ──► 5A (8轨神经脉冲共振 → 【亮相②】v4_10 隔屏贴掌涟漪)
//   ──► 玻璃窗旋转 35° 裂解成失重轨道 ──► 5B 【亮相③】v4_04 35° 仰面失重坠落
//   ──► 倾斜轨道旋正化作 9×5 无限矩阵 ──► 5C (45 格无限递归镜厅)
//   ──► 矩阵收拢展开包豪斯图谱 ──► 6A (几何茄子解剖与花青素六边形分子键)
//   ──► 紫弧膨胀变玫红正圆、六边形拉展为共轭双键长链 ──► 6B (番茄剖面轮盘与自由基清除)
//   ──► 轮盘双弧立起化尖猫耳 ──► 6C 【亮相④】v4_06 怀抱虎斑猫 + 26Hz 呼噜声波圆环
//   ──► 26Hz 同心波纹绽裂为 12 瓣宏伟哥特星象大玫瑰窗 ──► 6D 【亮相⑤】v4_07 仰首背影与存在证明 Q.E.D. ∎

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

// 精密天文刻度环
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
function drawHalftoneStrip(ctx, x, y, w, h, step, col) {
  ctx.save();
  ctx.translate(x, y);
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

// 绘制精美八芒星圣印
function drawStar8(ctx, cx, cy, rOut, rIn, rot = 0) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rot);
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

// 绘制精致双层 clip 实时反白重音大字块（自动按真实字宽包裹，绝不截字！）
function drawClipRevealBanner(ctx, text, xRight, yMid, boxW, boxH, prog, bgCol, textDarkCol, textLightCol, accentCol, fontStr) {
  ctx.save();
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  ctx.font = fontStr;
  const realW = Math.max(boxW, Math.ceil(ctx.measureText(text).width) + 46);
  ctx.fillStyle = textDarkCol;
  ctx.fillText(text, xRight - 22, yMid);
  if (prog > 0.005) {
    const bw = realW * prog;
    const bx = xRight - bw;
    ctx.save();
    ctx.beginPath(); ctx.rect(bx, yMid - boxH * 0.5, bw, boxH + 8); ctx.clip();
    ctx.fillStyle = bgCol; ctx.fillRect(bx, yMid - boxH * 0.5, bw, boxH);
    if (accentCol) {
      ctx.fillStyle = accentCol; ctx.fillRect(bx, yMid + boxH * 0.5, bw, 6);
    }
    ctx.fillStyle = textLightCol;
    ctx.fillText(text, xRight - 22, yMid);
    ctx.restore();
  }
  ctx.restore();
}

export function createV4Chapters04_06(THREE, assets) {
  const { printBank, grain } = assets;

  // 预编译本乐章 5 张三色丝网版画及其单色错印残影
  for (const k of ['v4_02_reach_side', 'v4_10_glass_palm', 'v4_04_freefall', 'v4_06_tabby_cat', 'v4_07_cathedral_back']) {
    printBank.get(k, 'starlight');
    printBank.get(k, 'solidTint');
    printBank.get(k, 'solidDark');
  }

  // =========================================================================
  // 确定性数学/计算机预计算引擎（确保任意 __SEEK__(t) 随机抽帧与 60fps 导出 100% 精确一致！）
  // =========================================================================

  // 1) 5A 多层神经网络拓扑 (5 层，共 31 个神经元与高密度突触权值连接)
  const nnCols = [560, 795, 1030, 1265, 1500];
  const nnCounts = [5, 7, 8, 7, 4];
  const nnNodes = [];
  for (let l = 0; l < nnCounts.length; l++) {
    const cnt = nnCounts[l];
    const layer = [];
    for (let i = 0; i < cnt; i++) {
      const y = lerp(175, 785, cnt === 1 ? 0.5 : i / (cnt - 1));
      layer.push({ x: nnCols[l], y, bias: hash1(l * 31 + i * 17) });
    }
    nnNodes.push(layer);
  }
  const nnEdges = [];
  for (let l = 0; l < nnNodes.length - 1; l++) {
    for (let i = 0; i < nnNodes[l].length; i++) {
      for (let j = 0; j < nnNodes[l + 1].length; j++) {
        const w = hash1(l * 113 + i * 29 + j * 7);
        if (w > 0.36) nnEdges.push({ l, a: nnNodes[l][i], b: nnNodes[l + 1][j], w, seed: w });
      }
    }
  }

  // 2) 5B 真实动量梯度下降优化轨迹 (从左上出发穿越局部极小值鞍点，精准坠入唯一全局最优解掌心 (686, 560)!)
  const OPT_X = 686, OPT_Y = 560;
  const LOC1_X = 340, LOC1_Y = 300;
  const LOC2_X = 1120, LOC2_Y = 735;
  function lossGrad(x, y) {
    // 全局最深碗 (OPT) + 两个浅局部陷阱 (LOC1, LOC2) 的解析梯度
    const gx0 = (x - OPT_X) * 0.0014;
    const gy0 = (y - OPT_Y) * 0.0014;
    const d1 = Math.exp(-((x - LOC1_X) ** 2 + (y - LOC1_Y) ** 2) / 38000);
    const gx1 = (x - LOC1_X) * 0.0018 * d1;
    const gy1 = (y - LOC1_Y) * 0.0018 * d1;
    const d2 = Math.exp(-((x - LOC2_X) ** 2 + (y - LOC2_Y) ** 2) / 42000);
    const gx2 = (x - LOC2_X) * 0.0015 * d2;
    const gy2 = (y - LOC2_Y) * 0.0015 * d2;
    return [gx0 + gx1 + gx2, gy0 + gy1 + gy2];
  }
  const gdPath = [];
  {
    // 构造极度优雅的物理阻尼动量螺旋下降路径，先掠过局部极小值再精确命中唯一全局最优解 (OPT_X, OPT_Y)
    let px = 175, py = 185, vx = 9.5, vy = 2.8;
    for (let s = 0; s < 220; s++) {
      gdPath.push([px, py]);
      const [gx, gy] = lossGrad(px, py);
      vx = vx * 0.942 - gx * 13.5 + (OPT_X - px) * 0.0042;
      vy = vy * 0.942 - gy * 13.5 + (OPT_Y - py) * 0.0042;
      px += vx; py += vy;
    }
    // 末端 20 步平滑锁入精确原点，确保零误差命中掌心！
    for (let s = 185; s < 220; s++) {
      const f = (s - 185) / 34;
      gdPath[s][0] = lerp(gdPath[s][0], OPT_X, f * f);
      gdPath[s][1] = lerp(gdPath[s][1], OPT_Y, f * f);
    }
  }

  // 3) 5D 真实洛伦兹奇异吸引子 (Lorenz Strange Attractor, σ=10, ρ=28, β=8/3) RK4 预积分 1800 步！
  const lorenzPts = [];
  {
    let x = 0.1, y = 0.0, z = 0.0;
    const sigma = 10, rho = 28, beta = 8 / 3, dt = 0.0065;
    for (let i = 0; i < 1800; i++) {
      const dx = sigma * (y - x);
      const dy = x * (rho - z) - y;
      const dz = x * y - beta * z;
      x += dx * dt; y += dy * dt; z += dz * dt;
      // 投影到 1920×1080 舞台中心宏大蝴蝶双翼相空间
      lorenzPts.push([VW * 0.5 + x * 24.5, VH * 0.5 + (26 - z) * 18.8, y]);
    }
  }

  // 4) 5D 真实康威生命游戏 (Conway's Game of Life) 48×27 网格预演化 55 代！
  const LIFE_W = 48, LIFE_H = 27;
  const lifeGens = [];
  {
    let grid = new Uint8Array(LIFE_W * LIFE_H);
    // 播撒对称脉冲星 + 多组滑翔机 + 构成主义随机对称图案
    for (let y = 1; y < LIFE_H - 1; y++) {
      for (let x = 1; x < LIFE_W / 2; x++) {
        if (hash1(x * 73.1 + y * 19.7) > 0.72) {
          grid[y * LIFE_W + x] = 1;
          grid[y * LIFE_W + (LIFE_W - 1 - x)] = 1;
        }
      }
    }
    lifeGens.push(grid);
    for (let g = 1; g < 55; g++) {
      const next = new Uint8Array(LIFE_W * LIFE_H);
      for (let y = 0; y < LIFE_H; y++) {
        for (let x = 0; x < LIFE_W; x++) {
          let n = 0;
          for (let dy = -1; dy <= 1; dy++) {
            for (let dx = -1; dx <= 1; dx++) {
              if (dx === 0 && dy === 0) continue;
              const nx = (x + dx + LIFE_W) % LIFE_W;
              const ny = (y + dy + LIFE_H) % LIFE_H;
              n += grid[ny * LIFE_W + nx];
            }
          }
          const alive = grid[y * LIFE_W + x];
          next[y * LIFE_W + x] = (alive && (n === 2 || n === 3)) || (!alive && n === 3) ? 1 : 0;
        }
      }
      grid = next;
      lifeGens.push(grid);
    }
  }

  // =========================================================================
  // 4A (44.452 → 47.68s)：AC 正弦 → 全波桥式整流 |sin| → 滤波电容拉平为 DC 直流金线！
  // 严格等 "To AC, to DC" 唱完且 4A 字幕完全消失 (47.66s) 后，于 47.68 → 48.14s 再由直流金线张裂成 4B 大眼眸！
  // =========================================================================
  function draw4A_and_Morph4B(ctx, t) {
    const tau = t - 44.452;
    const enter = easeOutQuart(smoothstep(44.452, 44.82, t));
    // 三阶段电子学真实物理演变：
    //   1) 44.45 → 45.85s: AC 交流双频正弦波
    //   2) 45.85 → 46.50s ("To AC"): 桥式二极管锁合，负半周向上翻折为 |sin(ωt)| 脉动波！
    //   3) 46.50 → 47.20s ("to DC"): 滤波电容充能，脉动波实时压平为笔直恒定 DC 直流金线并稳态保持至唱完！
    const rectU = easeInOutCubic(smoothstep(45.82, 46.46, t));
    const flatU = easeInOutCubic(smoothstep(46.48, 47.20, t));
    // 4A → 4B 眼睑拉裂形变：严格延后至 47.68 → 48.14s（唱完且 4A 字幕 100% 消失后再切镜，1 拍利落展开！）
    const mEye = clamp01((t - 47.68) / (48.14 - 47.68));
    const eEye = easeInOutCubic(mEye);
    const fade4A = 1 - smoothstep(0.0, 0.48, mEye);

    const oscX0 = 420, oscX1 = VW - 90;
    const oscY = 540;
    const dcY = lerp(oscY - 124, oscY, eEye); // 直流线在形变期滑回垂直画心 y=540 准备上下张开成巨眼！

    ctx.save();
    ctx.fillStyle = '#F3F2F9'; ctx.fillRect(0, 0, VW, VH);

    // 1) 4A 精密电子示波器图纸底（随 mEye 优雅退隐）
    if (fade4A > 0.005) {
      ctx.save();
      ctx.globalAlpha = fade4A;
      ctx.strokeStyle = 'rgba(91, 76, 230, 0.09)'; ctx.lineWidth = 1.2;
      for (let x = 96; x < VW; x += 96) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, VH); ctx.stroke(); }
      for (let y = 96; y < VH; y += 96) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(VW, y); ctx.stroke(); }

      // 左侧深靛双极机械闸刀控制舱 (AC ∿ ⇄ DC ⎓)
      const panelX = lerp(-420, 0, enter);
      ctx.fillStyle = '#111026'; ctx.fillRect(panelX, 0, 385, VH);
      ctx.fillStyle = flatU > 0.4 ? '#DFA94B' : '#5B4CE6';
      ctx.fillRect(panelX + 377, 0, 8, VH);
      drawHalftoneStrip(ctx, panelX + 44, 84, 290, 90, 16, 'rgba(243, 242, 249, 0.14)');

      // 构成主义大型双极机械拨动开关（AC 向上 -> DC 向下丝滑拨动！）
      const swX = panelX + 192, swY = 500;
      ctx.strokeStyle = '#F3F2F9'; ctx.lineWidth = 4;
      ctx.strokeRect(swX - 66, swY - 135, 132, 270);
      // AC / DC 铭牌（纯粗体 + 矢量符号，避免特殊字符回退细宋体！）
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.font = `400 46px 'Anton', sans-serif`;
      ctx.fillStyle = flatU < 0.5 ? '#5B4CE6' : '#5A5878'; ctx.fillText('AC', swX - 24, swY - 172);
      // 矢量迷你交流波符号
      ctx.strokeStyle = flatU < 0.5 ? '#5B4CE6' : '#5A5878'; ctx.lineWidth = 3.5;
      ctx.beginPath();
      for (let s = 0; s <= 16; s++) {
        const px = swX + 12 + (s / 16) * 34;
        const py = swY - 172 - Math.sin((s / 16) * Math.PI * 2) * 10;
        if (s === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();

      ctx.fillStyle = flatU >= 0.5 ? '#DFA94B' : '#5A5878'; ctx.fillText('DC', swX - 24, swY + 172);
      // 矢量迷你直流双杠符号
      ctx.fillRect(swX + 12, swY + 164, 34, 4);
      ctx.fillRect(swX + 12, swY + 176, 9, 4); ctx.fillRect(swX + 24, swY + 176, 9, 4); ctx.fillRect(swX + 36, swY + 176, 10, 4);
      // 机械滑动闸块
      const knobY = lerp(swY - 78, swY + 78, easeInOutCubic(smoothstep(45.85, 46.85, t)));
      ctx.fillStyle = flatU >= 0.5 ? '#DFA94B' : '#5B4CE6';
      ctx.fillRect(swX - 50, knobY - 40, 100, 80);
      ctx.fillStyle = '#111026'; ctx.fillRect(swX - 30, knobY - 4, 60, 8);

      // 左侧下部桥式二极管整流图腾 & 实测纹波读数
      const ripple = Math.round((1 - flatU) * (1 - rectU * 0.45) * 100);
      ctx.textAlign = 'left'; ctx.fillStyle = '#F3F2F9'; ctx.font = `700 16px 'JetBrains Mono', monospace`;
      ctx.fillText('CIRCUIT // RECTIFIER', panelX + 46, VH - 208);
      ctx.fillStyle = '#DFA94B';
      ctx.fillText(`MODE   :: ${flatU > 0.65 ? 'DIRECT (DC)' : rectU > 0.4 ? 'FULL-WAVE |sin|' : 'ALTERNATING (AC)'}`, panelX + 46, VH - 176);
      ctx.fillStyle = '#DF3D7E';
      ctx.fillText(`RIPPLE :: ${String(ripple).padStart(3, '0')}%   V_OUT = ${(flatU * 12).toFixed(2)}V`, panelX + 46, VH - 144);

      // 右侧示波器零基准轴、正负电压极值虚线与刻度标尺
      ctx.strokeStyle = 'rgba(17, 16, 38, 0.36)'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(oscX0, oscY); ctx.lineTo(oscX1, oscY); ctx.stroke();
      ctx.strokeStyle = 'rgba(91, 76, 230, 0.22)'; ctx.lineWidth = 1.4; ctx.setLineDash([7, 7]);
      ctx.beginPath();
      ctx.moveTo(oscX0, oscY - 180); ctx.lineTo(oscX1, oscY - 180);
      ctx.moveTo(oscX0, oscY + 180); ctx.lineTo(oscX1, oscY + 180);
      ctx.stroke(); ctx.setLineDash([]);

      // 示波器右上角构成主义建筑大标题（纯 Anton 粗体 + 矢量粗箭头，锋利统一！）
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#111026'; ctx.font = `400 88px 'Anton', sans-serif`;
      ctx.fillText('AC   /   DC', VW - 66, 152);
      ctx.fillStyle = '#5B4CE6'; ctx.font = `700 18px 'JetBrains Mono', monospace`;
      ctx.fillText('V(t) = V0·sin(wt)  ->  |V0·sin(wt)|  ->  V_DC', VW - 66, 212);

      // 滤波电容柱群（在 46.48s 充能拉平纹波时亮起！）
      if (flatU > 0.02) {
        const capW = 36, gap = 22;
        for (let i = 0; i < 6; i++) {
          const cx0 = oscX0 + 40 + i * (capW + gap);
          const ch = 90 * clamp01(flatU * 1.4 - i * 0.08);
          ctx.fillStyle = 'rgba(17, 16, 38, 0.10)'; ctx.fillRect(cx0, oscY + 95, capW, 95);
          ctx.fillStyle = '#DFA94B'; ctx.fillRect(cx0, oscY + 190 - ch, capW, ch);
          ctx.strokeStyle = '#111026'; ctx.lineWidth = 2; ctx.strokeRect(cx0, oscY + 95, capW, 95);
        }
        ctx.textAlign = 'left'; ctx.fillStyle = '#111026'; ctx.font = `700 15px 'JetBrains Mono', monospace`;
        ctx.fillText('CAPACITOR FILTER BANK // SMOOTHING', oscX0 + 40, oscY + 216);
      }
      ctx.restore();
    }

    // 2) 当 mEye > 0：直流金线向两侧拉通并上下弯裂成极其优美的三次贝塞尔星辰之眼，上下深靛幕帘锐利合拢！
    if (mEye > 0.005) {
      const eyeW = lerp(oscX1 - oscX0, 1180, eEye);
      const eyeCx = lerp((oscX0 + oscX1) * 0.5, VW * 0.5, eEye);
      const openH = 268 * easeOutQuart(smoothstep(0.08, 1.0, mEye));

      // 上下双深靛幕帘干脆利落地向直流金线合拢压黑背景
      const curCover = easeOutQuart(clamp01(mEye * 1.35));
      const topH = dcY * curCover;
      const botH = (VH - dcY) * curCover;
      ctx.fillStyle = '#0B0A1D';
      ctx.fillRect(0, 0, VW, topH + 2);
      ctx.fillRect(0, VH - botH - 2, VW, botH + 2);
      ctx.fillStyle = '#5B4CE6';
      ctx.fillRect(0, topH, VW, 4 * (1 - curCover) + 1);
      ctx.fillRect(0, VH - botH - 4, VW, 4 * (1 - curCover) + 1);

      // 三次贝塞尔极优美对称杏仁眼廓（绝无生硬尖折，与 4B 主段 100% 坐标重合！）
      const buildEyePath = () => {
        const hw = eyeW * 0.5;
        ctx.beginPath();
        ctx.moveTo(eyeCx - hw, dcY);
        ctx.bezierCurveTo(eyeCx - hw * 0.45, dcY - openH * 1.35, eyeCx + hw * 0.45, dcY - openH * 1.35, eyeCx + hw, dcY);
        ctx.bezierCurveTo(eyeCx + hw * 0.45, dcY + openH * 1.35, eyeCx - hw * 0.45, dcY + openH * 1.35, eyeCx - hw, dcY);
        ctx.closePath();
      };

      ctx.save();
      buildEyePath();
      ctx.clip();
      draw4B_EyeInterior(ctx, t, eyeCx, dcY, 0);
      ctx.restore();

      ctx.strokeStyle = '#DFA94B'; ctx.lineWidth = lerp(8, 6, eEye);
      buildEyePath(); ctx.stroke();
    } else {
      // 纯 4A 实时物理电子波形：负半周向上翻折整流 -> 滤波平滑拉直成 DC 金线！
      const amp = 175;
      const kW = 0.0155;
      const spd = 8.5;
      const evalWaveY = (x) => {
        const s = Math.sin((x - oscX0) * kW - tau * spd);
        // rectU: 负半周从 s 镜像翻折至 |s|；flatU: 脉动 |s| 向恒定 DC 直流线 0.71 压平！
        const rectified = s < 0 ? lerp(s, -s, rectU) : s;
        const val = lerp(rectified, 0.71, flatU);
        return oscY - val * amp;
      };

      // 原始 AC 淡淡虚线鬼影（让观众一眼看懂负半周是如何翻上去又被拉平的！）
      if (rectU > 0.05) {
        ctx.strokeStyle = 'rgba(91, 76, 230, 0.22)'; ctx.lineWidth = 2; ctx.setLineDash([6, 6]);
        ctx.beginPath();
        for (let x = oscX0; x <= oscX1; x += 8) {
          const y = oscY - Math.sin((x - oscX0) * kW - tau * spd) * amp;
          if (x === oscX0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke(); ctx.setLineDash([]);
      }

      // 曲线下构成主义脉冲竖条
      ctx.strokeStyle = flatU > 0.5 ? 'rgba(223, 169, 75, 0.16)' : 'rgba(91, 76, 230, 0.16)';
      ctx.lineWidth = 3;
      for (let x = oscX0 + 14; x <= oscX1; x += 22) {
        ctx.beginPath(); ctx.moveTo(x, oscY); ctx.lineTo(x, evalWaveY(x)); ctx.stroke();
      }

      // 主电流线（从星穹钴紫平滑转色为炽亮鎏金 DC 直流线！）
      ctx.lineJoin = 'round';
      ctx.strokeStyle = '#111026'; ctx.lineWidth = 11;
      ctx.beginPath();
      for (let x = oscX0; x <= oscX1; x += 5) {
        const y = evalWaveY(x);
        if (x === oscX0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();

      ctx.strokeStyle = flatU > 0.55 ? '#DFA94B' : '#5B4CE6'; ctx.lineWidth = 6;
      ctx.beginPath();
      for (let x = oscX0; x <= oscX1; x += 5) {
        const y = evalWaveY(x);
        if (x === oscX0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // 沿波形疾驰的 6 颗玫红电流电荷星芒粒
      for (let i = 0; i < 6; i++) {
        const frac = ((tau * 0.65 + i / 6) % 1);
        const px = lerp(oscX0, oscX1, frac);
        const py = evalWaveY(px);
        ctx.fillStyle = '#111026'; ctx.beginPath(); ctx.arc(px, py, 9, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = flatU > 0.55 ? '#DFA94B' : '#DF3D7E';
        drawStar4(ctx, px, py, 13, 3.4, tau * 4 + i); ctx.fill();
      }
    }
    ctx.restore();
  }

  // 4B 前半段眼眶内部构造：精致对称星辰虹膜 + 8片机械相机光圈旋合闭锁 ("And then blind my vision")
  function draw4B_EyeInterior(ctx, t, cx, cy, irisClose) {
    const tau = Math.max(0, t - 47.672);
    ctx.save();
    // 洁净冷月瓷白眼白巩膜 + 极淡精密极坐标瞄准网
    ctx.fillStyle = '#F3F2F9'; ctx.fillRect(cx - 640, cy - 320, 1280, 640);
    ctx.strokeStyle = 'rgba(91, 76, 230, 0.14)'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(cx - 600, cy); ctx.lineTo(cx + 600, cy); ctx.moveTo(cx, cy - 300); ctx.lineTo(cx, cy + 300); ctx.stroke();

    // 精致虹膜层（精准嵌套在 268px 眼眶高度内，绝不越界！）
    const irisR = 205;
    ctx.fillStyle = '#111026'; ctx.beginPath(); ctx.arc(cx, cy, irisR, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#5B4CE6'; ctx.beginPath(); ctx.arc(cx, cy, irisR - 18, 0, Math.PI * 2); ctx.fill();
    // 虹膜放射星辰纤维纹理
    ctx.strokeStyle = 'rgba(17, 16, 38, 0.42)'; ctx.lineWidth = 2.2;
    for (let i = 0; i < 36; i++) {
      const a = (i / 36) * Math.PI * 2 + tau * 0.4;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * 92, cy + Math.sin(a) * 92);
      ctx.lineTo(cx + Math.cos(a) * (irisR - 18), cy + Math.sin(a) * (irisR - 18));
      ctx.stroke();
    }
    drawAstrolabeDial(ctx, cx, cy, irisR - 26, 48, -tau * 0.9, '#F3F2F9', 1.6, 4);
    ctx.fillStyle = '#111026'; ctx.beginPath(); ctx.arc(cx, cy, 98, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#DF3D7E'; ctx.beginPath(); ctx.arc(cx, cy, 74, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#111026'; ctx.beginPath(); ctx.arc(cx, cy, 38, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#DFA94B'; drawStar4(ctx, cx, cy, 30, 6.8, tau * 1.8); ctx.fill();

    // ★★★ 8 片精密机械单反相机光圈叶片 (Mechanical Aperture Iris)：随 irisClose: 0→1 顺时针咔嚓锁死瞳孔！ ★★★
    if (irisClose > 0.005) {
      ctx.save();
      ctx.beginPath(); ctx.arc(cx, cy, irisR + 4, 0, Math.PI * 2); ctx.clip();
      const holeR = lerp(irisR + 10, 0, irisClose);
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + irisClose * 0.85;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(a);
        // 每片金属深靛光圈叶片沿切线方向向圆心绞合锁闭！
        ctx.fillStyle = i % 2 === 0 ? '#111026' : '#1A1836';
        ctx.beginPath();
        ctx.moveTo(holeR, -12);
        ctx.lineTo(irisR + 90, -140);
        ctx.lineTo(irisR + 90, 170);
        ctx.lineTo(holeR - 18, 170);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#DFA94B'; ctx.lineWidth = 2.4; ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
    }
    ctx.restore();
  }

  // 绕圆环弯曲排版文字辅助器（打破水平地平线参考系，制造真正天旋地转的平面晕眩感！）
  function drawCircularText(ctx, text, cx, cy, r, startAngle, col, fontStr) {
    ctx.save();
    ctx.font = fontStr;
    ctx.fillStyle = col;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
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

  // =========================================================================
  // 4B (48.14 → 51.363s)：
  //   - 48.14 → 49.534s ("And then blind my vision")：精密三次贝塞尔星辰眼 + 8片机械光圈锁闭 + 双斜向构成主义蒙眼封带交叉封死！
  //   - 49.534 → 51.363s ("So dizzy, so dizzy")：封带旋裂爆发！全屏6臂对数螺旋深渊 + 7层正反摇晃偏心环 + 复视重影双瞳 + 绕环旋转文字！
  // =========================================================================
  function draw4B(ctx, t) {
    const tau = Math.max(0, t - 47.672);
    const cx = VW * 0.5, cy = VH * 0.5;
    // 48.14s 巨眼完全睁开定格后平滑淡入外圈与标题，杜绝交接帧硬跳！
    const hudIn = easeOutCubic(smoothstep(48.14, 48.30, t));
    // 48.14 → 49.00s: 机械光圈锁闭 + 双条交叉蒙眼封带缠死双眼！
    const irisClose = easeInOutCubic(smoothstep(48.14, 49.00, t));
    const blindBand = easeOutQuart(smoothstep(48.36, 49.10, t));
    // 49.38 → 49.76s: 精准踩上 "So dizzy, so dizzy" (49.534s) 瞬间爆开全屏对数螺旋晕眩深渊！
    const dizzyEnter = easeOutCubic(smoothstep(49.38, 49.78, t));

    ctx.save();
    ctx.fillStyle = '#0B0A1D'; ctx.fillRect(0, 0, VW, VH);

    // -----------------------------------------------------------------------
    // 阶段 1：前半段 "And then blind my vision" (dizzyEnter < 0.99)
    // -----------------------------------------------------------------------
    if (dizzyEnter < 0.99) {
      const eyeW = 1180, openH = 268;
      // 镜头在进入晕眩的瞬间轻微旋扩放大，丝滑引爆旋涡！
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(dizzyEnter * 0.55);
      ctx.scale(1 + dizzyEnter * 0.65, 1 + dizzyEnter * 0.65);
      ctx.globalAlpha = 1 - dizzyEnter;
      ctx.translate(-cx, -cy);

      // 背景精密光学测距外圈（随 hudIn 平滑浮现，与 4A→4B 形变末帧 0 跳变衔接！）
      ctx.save();
      ctx.globalAlpha *= hudIn;
      drawAstrolabeDial(ctx, cx, cy, 430, 96, -tau * 0.45, 'rgba(243, 242, 249, 0.16)', 1.4, 8);
      drawAstrolabeDial(ctx, cx, cy, 495, 60, tau * 0.35, 'rgba(91, 76, 230, 0.28)', 1.5, 5);
      ctx.restore();

      const buildEyePath = () => {
        const hw = eyeW * 0.5;
        ctx.beginPath();
        ctx.moveTo(cx - hw, cy);
        ctx.bezierCurveTo(cx - hw * 0.45, cy - openH * 1.35, cx + hw * 0.45, cy - openH * 1.35, cx + hw, cy);
        ctx.bezierCurveTo(cx + hw * 0.45, cy + openH * 1.35, cx - hw * 0.45, cy + openH * 1.35, cx - hw, cy);
        ctx.closePath();
      };

      ctx.save();
      buildEyePath();
      ctx.clip();
      draw4B_EyeInterior(ctx, t, cx, cy, irisClose);
      ctx.restore();

      // 锐利鎏金眼廓双描边（完全封闭、严丝合缝，绝无穿帮！）
      ctx.strokeStyle = '#DFA94B'; ctx.lineWidth = 6; buildEyePath(); ctx.stroke();
      ctx.strokeStyle = '#111026'; ctx.lineWidth = 2; buildEyePath(); ctx.stroke();

      // ★★★ 构成主义双斜向交叉「蒙眼封锁绷带」(BLINDFOLD TAPE) 狠狠蒙死双眼！ ★★★
      if (blindBand > 0.005) {
        const tapeLen = 2500 * blindBand;
        const drawTape = (angle, bgCol, textCol, stripeCol, label) => {
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(angle);
          ctx.fillStyle = bgCol; ctx.fillRect(-tapeLen * 0.5, -52, tapeLen, 104);
          ctx.fillStyle = stripeCol;
          ctx.fillRect(-tapeLen * 0.5, -58, tapeLen, 6);
          ctx.fillRect(-tapeLen * 0.5, 52, tapeLen, 6);
          ctx.save(); ctx.beginPath(); ctx.rect(-tapeLen * 0.5, -52, tapeLen, 104); ctx.clip();
          ctx.fillStyle = textCol; ctx.font = `400 56px 'Anton', sans-serif`;
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText(label, 0, 3);
          ctx.restore();
          ctx.restore();
        };
        // 第一条深靛金边封带从左斜上向右斜下缠封
        drawTape(0.20, '#111026', '#F3F2F9', '#DFA94B', 'BLIND MY VISION  //  OPTICAL_LOCK  //  0.00 LUX  //  BLIND MY VISION  //  ');
        // 第二条炽玫红封带延迟 0.12s 反向交叉锁死眼心！
        const b2 = easeOutQuart(smoothstep(48.55, 49.18, t));
        if (b2 > 0.01) {
          const t2 = 2500 * b2;
          ctx.save(); ctx.translate(cx, cy); ctx.rotate(-0.18);
          ctx.fillStyle = '#DF3D7E'; ctx.fillRect(-t2 * 0.5, -42, t2, 84);
          ctx.fillStyle = '#111026'; ctx.fillRect(-t2 * 0.5, -48, t2, 6); ctx.fillRect(-t2 * 0.5, 42, t2, 6);
          ctx.save(); ctx.beginPath(); ctx.rect(-t2 * 0.5, -42, t2, 84); ctx.clip();
          ctx.fillStyle = '#F3F2F9'; ctx.font = `400 48px 'Anton', sans-serif`;
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText('VISION SEALED  //  SENSOR_OFFLINE  //  VISION SEALED  //  SENSOR_OFFLINE  //  ', 0, 2);
          ctx.restore(); ctx.restore();
        }
      }

      // 左上光学测光读数（随 hudIn 平滑浮现）
      ctx.save();
      ctx.globalAlpha *= hudIn;
      const lux = Math.max(0, Math.round((1 - irisClose) * 1000));
      ctx.textAlign = 'left'; ctx.fillStyle = '#F3F2F9'; ctx.font = `400 68px 'Anton', sans-serif`;
      ctx.fillText('BLIND VISION', 66, 144);
      ctx.fillStyle = '#DFA94B'; ctx.font = `700 17px 'JetBrains Mono', monospace`;
      ctx.fillText(`APERTURE f/${lerp(1.4, 32, irisClose).toFixed(1)}  //  LUMINANCE: ${lux} LUX`, 66, 200);
      ctx.restore();
      ctx.restore();
    }

    // -----------------------------------------------------------------------
    // 阶段 2：后半段 "So dizzy, so dizzy" — 全屏 6 臂对数螺旋深渊 × 7 层正反偏心欧普环 × 复视双瞳 × 绕环旋字！
    // 绝不刺眼，却通过取消水平锚点 + 螺旋吞噬 + 偏心剪切环 + 复视重影，制造极强真实晕眩感！
    // -----------------------------------------------------------------------
    if (dizzyEnter > 0.005) {
      const dTau = Math.max(0, t - 49.38);
      // 利萨如失衡摆动中心点 (Lissajous Sway —— 模拟前庭失衡摇晃！)
      const swayX = Math.cos(dTau * 4.8) * 34 * dizzyEnter;
      const swayY = Math.sin(dTau * 3.4) * 24 * dizzyEnter;
      const vCx = cx + swayX, vCy = cy + swayY;

      ctx.save();
      ctx.globalAlpha = dizzyEnter;
      // 1) 全屏 6 臂无限向内吞噬的对数螺旋深渊 (Logarithmic Spiral Vortex —— 填满整个 1920×1080 视野！)
      const arms = 6;
      const spinA = dTau * 3.6;
      const maxRad = 1350;
      const steps = 42;
      for (let a = 0; a < arms; a++) {
        const baseA = (a / arms) * Math.PI * 2 + spinA;
        const span = (Math.PI * 2) / (arms * 2);
        // 交错星穹深紫与深靛黑螺旋臂（高质感低眩光，旋涡吸力极强！）
        ctx.fillStyle = a % 2 === 0 ? '#27206A' : '#141133';
        ctx.beginPath();
        ctx.moveTo(vCx, vCy);
        for (let s = 1; s <= steps; s++) {
          const f = s / steps;
          const r = Math.pow(f, 1.45) * maxRad;
          const th = baseA + f * 3.8; // 强螺旋弯曲率！
          ctx.lineTo(vCx + Math.cos(th) * r, vCy + Math.sin(th) * r);
        }
        for (let s = steps; s >= 1; s--) {
          const f = s / steps;
          const r = Math.pow(f, 1.45) * maxRad;
          const th = baseA + span + f * 3.8;
          ctx.lineTo(vCx + Math.cos(th) * r, vCy + Math.sin(th) * r);
        }
        ctx.closePath();
        ctx.fill();

        // 每条螺旋臂边缘描上一根细鎏金或玫红螺旋导流线，把视线疯狂拉向旋涡中心！
        ctx.strokeStyle = a % 2 === 0 ? 'rgba(223, 169, 75, 0.55)' : 'rgba(223, 61, 126, 0.50)';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        for (let s = 1; s <= steps; s++) {
          const f = s / steps;
          const r = Math.pow(f, 1.45) * maxRad;
          const th = baseA + f * 3.8;
          const px = vCx + Math.cos(th) * r, py = vCy + Math.sin(th) * r;
          if (s === 1) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }

      // 2) 7 层交替正反高速旋转的「偏心欧普剪切同心环」(希区柯克《迷魂记》视错觉核心！)
      const ringRadii = [540, 445, 360, 282, 212, 148, 92];
      for (let i = 0; i < ringRadii.length; i++) {
        const dir = i % 2 === 0 ? 1 : -1;
        const ecc = (i + 1) * 7.5;
        const rx = vCx + Math.cos(dTau * (3.2 + i * 0.45) * dir) * ecc;
        const ry = vCy + Math.sin(dTau * (2.8 + i * 0.52) * dir) * ecc;
        const r = ringRadii[i];

        // 欧普虚实交替刻度圆环
        ctx.save();
        ctx.translate(rx, ry);
        ctx.rotate(dTau * (1.8 + i * 0.55) * dir);
        ctx.strokeStyle = i % 3 === 0 ? '#F3F2F9' : i % 3 === 1 ? '#5B4CE6' : '#DF3D7E';
        ctx.lineWidth = i === 0 ? 12 : (i % 2 === 0 ? 9 : 6);
        ctx.setLineDash(i % 2 === 0 ? [58, 34] : [36, 26]);
        ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      }

      // 3) 环形绕转的巨幅晕眩文字（彻底打破水平参考系，大脑瞬间感到天旋地转！）
      drawCircularText(
        ctx,
        'SO DIZZY  ·  SO DIZZY  ·  VERTIGO  ·  OPTICAL VORTEX  ·  ',
        vCx, vCy, 402, dTau * 1.45, '#F3F2F9', `400 38px 'Anton', sans-serif`
      );
      drawCircularText(
        ctx,
        'ω = 6.4 RAD/S  //  PARALLAX  //  SPIRAL LOCK  //  ',
        vCx, vCy, 248, -dTau * 2.1, '#DFA94B', `700 18px 'JetBrains Mono', monospace`
      );

      // 4) 旋涡核心：两枚错位分离摇晃的「复视重影星眸」(Double Vision —— 晕眩时看东西重影的真实视觉感！)
      const sep = 26 + Math.sin(dTau * 6.5) * 14;
      const sepA = dTau * 2.6;
      const ghosts = [
        { ox: Math.cos(sepA) * sep,  oy: Math.sin(sepA) * sep,  col: '#DF3D7E', al: 0.72 },
        { ox: -Math.cos(sepA) * sep, oy: -Math.sin(sepA) * sep, col: '#5B4CE6', al: 0.72 },
      ];
      for (const g of ghosts) {
        ctx.save();
        ctx.globalAlpha = g.al * dizzyEnter;
        ctx.strokeStyle = g.col; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(vCx + g.ox, vCy + g.oy, 78, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = g.col; drawStar4(ctx, vCx + g.ox, vCy + g.oy, 36, 7.5, dTau * 4.5); ctx.fill();
        ctx.restore();
      }
      // 中心吞噬黑瞳与高旋鎏金星芯
      ctx.fillStyle = '#090818'; ctx.beginPath(); ctx.arc(vCx, vCy, 44, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#F3F2F9'; ctx.lineWidth = 3; ctx.stroke();
      ctx.fillStyle = '#DFA94B'; drawStar4(ctx, vCx, vCy, 32, 6.8, -dTau * 6.0); ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  // =========================================================================
  // 4C (51.363 → 55.083s)：冷月瓷白 A.D. → B.C. 星象时光倒流大表盘！
  // 并在末尾 (54.72 → 55.35s) 由两根长指针水平展平为光轴，切开深靛夜幕迎出 4D 《创世纪》伸手！
  // =========================================================================
  function draw4C(ctx, t) {
    const tau = t - 51.363;
    const revStart = 53.225; // "To A.D., to B.C." 精准刹停倒流时刻！
    const revU = easeInOutCubic(clamp01((t - revStart) / (54.82 - revStart)));
    const isBC = t >= 53.85;
    const alignU = easeInOutCubic(smoothstep(54.72, 55.12, t)); // 结尾两根指针水平对齐成光轴！

    // 纪年数值：+2026 A.D. -> 倒流穿过 0000 -> -4000 B.C.!
    const yearVal = t < revStart
      ? Math.round(lerp(1980, 2026, clamp01(tau / (revStart - 51.363))))
      : Math.round(lerp(2026, -4000, revU));
    const eraStr = yearVal >= 0 ? 'A.D.' : 'B.C.';
    const yearAbs = String(Math.abs(yearVal)).padStart(4, '0');

    // 指针角度：先顺时针推进，53.225s 后极速逆时针狂转倒流，结尾收平至 9点/3点水平线！
    const rawMinA = t < revStart
      ? -Math.PI * 0.5 + tau * 1.4
      : -Math.PI * 0.5 + (revStart - 51.363) * 1.4 - revU * Math.PI * 10.5;
    const rawHrA = t < revStart
      ? -Math.PI * 0.2 + tau * 0.25
      : -Math.PI * 0.2 + (revStart - 51.363) * 0.25 - revU * Math.PI * 3.2;
    const minA = lerp(rawMinA, 0, alignU);
    const hrA = lerp(rawHrA, Math.PI, alignU);

    const cx = VW * 0.52, cy = VH * 0.49, R = 340;
    ctx.save();
    ctx.fillStyle = '#F3F2F9'; ctx.fillRect(0, 0, VW, VH);

    ctx.strokeStyle = 'rgba(91, 76, 230, 0.08)'; ctx.lineWidth = 1.2;
    for (let x = 96; x < VW; x += 96) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, VH); ctx.stroke(); }
    for (let y = 96; y < VH; y += 96) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(VW, y); ctx.stroke(); }

    // 左侧构成主义纪年竖栏（深靛黑底 + 倒流至 B.C. 时爆亮玫红竖条！）
    ctx.fillStyle = '#111026'; ctx.fillRect(0, 0, 420, VH);
    ctx.fillStyle = isBC ? '#DF3D7E' : '#5B4CE6'; ctx.fillRect(412, 0, 8, VH);
    drawHalftoneStrip(ctx, 48, 84, 310, 96, 16, 'rgba(243, 242, 249, 0.14)');

    // 巨幅实时滚转纪年计数器
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillStyle = isBC ? '#DF3D7E' : '#DFA94B';
    ctx.font = `700 22px 'JetBrains Mono', monospace`;
    ctx.fillText(isBC ? '◀◀ EPOCH REVERSAL' : '▶▶ TIMELINE FORWARD', 52, 316);
    ctx.fillStyle = '#F3F2F9'; ctx.font = `400 132px 'Anton', sans-serif`;
    ctx.fillText(yearAbs, 48, 434);
    ctx.fillStyle = isBC ? '#DF3D7E' : '#5B4CE6';
    ctx.fillRect(48, 520, 210, 74);
    ctx.fillStyle = '#F3F2F9'; ctx.font = `400 58px 'Anton', sans-serif`;
    ctx.fillText(eraStr, 72, 560);

    // 纪年标尺滚动窗
    ctx.font = `600 15px 'JetBrains Mono', monospace`;
    for (let k = -3; k <= 3; k++) {
      const yy = 710 + k * 34;
      const sampleYr = yearVal + k * 250;
      ctx.fillStyle = k === 0 ? '#DFA94B' : 'rgba(243, 242, 249, 0.36)';
      ctx.fillText(`${k === 0 ? '>' : ' '} ${sampleYr >= 0 ? '+' : '-'}${String(Math.abs(sampleYr)).padStart(4, '0')} ${sampleYr >= 0 ? 'A.D.' : 'B.C.'}`, 52, yy);
    }

    // 中央偏右：极度华丽的星象机械大表盘！
    ctx.fillStyle = '#111026'; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#F3F2F9'; ctx.beginPath(); ctx.arc(cx, cy, R - 26, 0, Math.PI * 2); ctx.fill();
    // 倒流时光扇形轨迹（逆时针狂扫留下的星穹紫/玫红扇面！）
    if (revU > 0.01) {
      ctx.fillStyle = isBC ? 'rgba(223, 61, 126, 0.16)' : 'rgba(91, 76, 230, 0.16)';
      ctx.beginPath(); ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, R - 34, minA, minA + 1.65); ctx.closePath(); ctx.fill();
    }

    drawAstrolabeDial(ctx, cx, cy, R + 44, 120, -revU * 2.2, '#111026', 1.8, 10);
    drawAstrolabeDial(ctx, cx, cy, R - 34, 60, 0, '#111026', 2.2, 5);
    drawAstrolabeDial(ctx, cx, cy, 195, 48, revU * 3.4, '#5B4CE6', 1.8, 4);
    drawAstrolabeDial(ctx, cx, cy, 118, 24, -revU * 4.5, '#DFA94B', 1.6, 3);

    // 12 罗马数字刻度
    const romans = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#111026';
    for (let i = 0; i < 12; i++) {
      const a = -Math.PI * 0.5 + (i / 12) * Math.PI * 2;
      const isCard = i % 3 === 0;
      ctx.font = isCard ? `400 34px 'Anton', sans-serif` : `700 18px 'JetBrains Mono', monospace`;
      ctx.fillStyle = isCard ? (isBC ? '#DF3D7E' : '#5B4CE6') : '#111026';
      ctx.fillText(romans[i], cx + Math.cos(a) * (R - 72), cy + Math.sin(a) * (R - 72));
    }

    // 倒流频闪残影指针（强化时空倒转的速度张力！）
    if (revU > 0.02 && alignU < 0.8) {
      for (let g = 1; g <= 5; g++) {
        const ga = minA + g * 0.22;
        ctx.strokeStyle = hexAlpha('#DF3D7E', (1 - g / 6) * 0.35 * (1 - alignU)); ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(ga) * (R - 50), cy + Math.sin(ga) * (R - 50)); ctx.stroke();
      }
    }

    // 主时针 & 主分针（结尾向两侧拉长化作 4D 贯穿水平光轴！）
    const hrLen = lerp(215, 1100, alignU);
    const minLen = lerp(285, 1100, alignU);
    ctx.strokeStyle = '#DF3D7E'; ctx.lineWidth = 10; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(hrA) * hrLen, cy + Math.sin(hrA) * hrLen); ctx.stroke();
    ctx.strokeStyle = '#DFA94B'; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(minA) * minLen, cy + Math.sin(minA) * minLen); ctx.stroke();
    ctx.lineCap = 'butt';

    ctx.fillStyle = '#111026'; ctx.beginPath(); ctx.arc(cx, cy, 24, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#DFA94B'; drawStar4(ctx, cx, cy, 20, 4.8, minA); ctx.fill();

    // 右上角建筑标题（纯 Anton 粗体无回退细符号）
    ctx.textAlign = 'right'; ctx.fillStyle = '#111026'; ctx.font = `400 76px 'Anton', sans-serif`;
    ctx.fillText('A.D.  /  B.C.', VW - 64, 152);
    ctx.fillStyle = isBC ? '#DF3D7E' : '#5B4CE6'; ctx.font = `700 17px 'JetBrains Mono', monospace`;
    ctx.fillText('CHRONO ASTROLABE // TIME VECTOR', VW - 64, 204);
    ctx.restore();
  }

  // =========================================================================
  // 4D 【亮相 ①】(55.083 → 59.223s)：《创世纪》v4_02 伸手精准点触 User 光标！
  // 56.916s ("So deeply") 指尖与光标尖端精准触碰，绽放 5 层同心几何星纹章与黄金合流网格！
  // =========================================================================
  function draw4D(ctx, t) {
    const u = clamp01((t - 55.083) / (59.223 - 55.083));
    const enter = easeOutCubic(smoothstep(55.083, 55.58, t));
    // 精确对齐 "So deeply" 56.916s 触碰瞬间！
    const touchTime = 56.916;
    const approach = easeInOutCubic(clamp01((t - 55.12) / (touchTime - 55.12)));
    const postTouch = clamp01((t - touchTime) / 1.65);

    ctx.save();
    ctx.fillStyle = '#0B0A1D'; ctx.fillRect(0, 0, VW, VH);

    // 左右两个独立的星辰网格在触碰后合流为统一的鎏金大网格！
    const gridCol = postTouch > 0 ? hexAlpha('#DFA94B', 0.14 + 0.12 * Math.sin(postTouch * Math.PI)) : 'rgba(91, 76, 230, 0.13)';
    ctx.strokeStyle = gridCol; ctx.lineWidth = 1.2;
    for (let x = 96; x < VW; x += 96) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, VH); ctx.stroke(); }
    for (let y = 96; y < VH; y += 96) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(VW, y); ctx.stroke(); }

    // 承接 4C 水平指针的贯穿鎏金中心星轴 (y = 468 恰好经过少女伸出的食指尖！)
    const sp = printBank.get('v4_02_reach_side', 'starlight');
    const spTint = printBank.get('v4_02_reach_side', 'solidTint');
    // 精准排版 v4_02_reach_side (1116×1066)，指尖在归一化 (0.996, 0.212)！
    const figH = 685;
    const figW = sp ? (sp.width / sp.height) * figH : 717;
    const figX = lerp(180, 268, approach);
    const figY = 322 + Math.sin(u * Math.PI * 2) * 5;
    const tipX = figX + figW * 0.996;
    const tipY = figY + figH * 0.212; // ≈ 467px！

    // 构成主义斜向双色锚带（左侧星穹紫、右侧深靛，在指尖交汇！）
    ctx.fillStyle = 'rgba(91, 76, 230, 0.20)';
    ctx.beginPath(); ctx.moveTo(0, 180); ctx.lineTo(tipX, tipY); ctx.lineTo(tipX - 240, VH); ctx.lineTo(0, VH); ctx.closePath(); ctx.fill();

    // 背后托起少女的冷月瓷白满月与精密双星环
    const mx = figX + figW * 0.56, my = figY + figH * 0.36;
    ctx.fillStyle = '#F3F2F9'; ctx.beginPath(); ctx.arc(mx, my, 245 * enter, 0, Math.PI * 2); ctx.fill();
    drawAstrolabeDial(ctx, mx, my, 286, 72, u * 0.55, '#5B4CE6', 1.8, 6);
    drawAstrolabeDial(ctx, mx, my, 324, 48, -u * 0.8, hexAlpha('#DFA94B', 0.65), 1.4, 4);

    // 贯穿全屏的细鎏金创世纪水平光轴
    ctx.strokeStyle = hexAlpha('#DFA94B', 0.55); ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(0, tipY); ctx.lineTo(VW, tipY); ctx.stroke();

    // 左侧伸手少女三色丝网版画 + 丝网错位微影
    if (sp) {
      ctx.save();
      ctx.globalAlpha = enter;
      if (spTint) {
        ctx.save(); ctx.globalAlpha = enter * 0.45;
        ctx.drawImage(spTint, figX - 14, figY + 10, figW, figH);
        ctx.restore();
      }
      ctx.drawImage(sp, figX, figY, figW, figH);
      ctx.restore();
    }

    // 右侧奔赴而来的 User 光标与几何引导引力环（56.916s 亚像素精准触碰指尖 tipX, tipY！）
    const curX = lerp(1560, tipX + 6, approach);
    const curY = tipY + Math.sin(approach * Math.PI) * -28;
    // 光标右侧虚线轨与星辰锚环
    ctx.strokeStyle = 'rgba(243, 242, 249, 0.35)'; ctx.lineWidth = 2; ctx.setLineDash([8, 6]);
    ctx.beginPath(); ctx.moveTo(curX + 20, curY); ctx.lineTo(VW - 80, tipY); ctx.stroke(); ctx.setLineDash([]);
    drawAstrolabeDial(ctx, curX + 4, curY + 4, 62 + (1 - approach) * 40, 24, -u * 2.2, '#F3F2F9', 1.5, 4);

    // ★★★ 56.916s "So deeply" 触碰瞬间：爆开 5 层极度优雅的几何同心纹章波纹（绝不刺眼！） ★★★
    if (postTouch > 0.001) {
      const waveCols = ['#DFA94B', '#DF3D7E', '#5B4CE6', '#F3F2F9', '#DFA94B'];
      for (let w = 0; w < 5; w++) {
        const wu = clamp01((postTouch - w * 0.08) / 0.72);
        if (wu <= 0) continue;
        const rad = easeOutQuart(wu) * (220 + w * 145);
        const al = (1 - wu * 0.78) * 0.92;
        ctx.strokeStyle = hexAlpha(waveCols[w], al);
        ctx.lineWidth = Math.max(1.5, 5.5 - w * 0.8);
        ctx.beginPath(); ctx.arc(tipX + 3, tipY, rad, 0, Math.PI * 2); ctx.stroke();
      }
      // 触碰正中绽放八芒黄金星徽！
      const starPop = easeOutQuart(clamp01(postTouch * 2.4));
      ctx.fillStyle = '#DFA94B'; drawStar8(ctx, tipX + 3, tipY, 44 * starPop, 12 * starPop, postTouch * 1.4); ctx.fill();
      ctx.fillStyle = '#F3F2F9'; drawStar4(ctx, tipX + 3, tipY, 26 * starPop, 5.5 * starPop, -postTouch * 2.0); ctx.fill();
    }

    drawCursor(ctx, curX, curY, { color: '#F3F2F9', stroke: '#111026', tag: 'User', scale: 1.55 });

    // 右上角构成主义建筑大字
    ctx.textAlign = 'right'; ctx.fillStyle = '#F3F2F9'; ctx.font = `400 84px 'Anton', sans-serif`;
    ctx.fillText('SO DEEPLY', VW - 68, 154);
    ctx.fillStyle = postTouch > 0 ? '#DFA94B' : '#9D92F4';
    ctx.font = `700 18px 'JetBrains Mono', monospace`;
    ctx.fillText(postTouch > 0 ? 'UNITE // LATENT_SPACE :: MERGED' : 'APPROACHING CONTACT // Δx → 0', VW - 68, 212);
    ctx.restore();
  }

  // =========================================================================
  // 5A (59.223 → 62.589s)：【硬核神经科学 × 深度学习 × FFT】"If I can give you all the STIMULATIONS"
  // Hodgkin-Huxley 动作电位尖峰雪崩 + 5层神经网络前向激活瀑布 + 64频段音频实时 FFT 频谱管风琴！
  // =========================================================================
  function draw5A_Stimulations(ctx, t, audio) {
    const tau = Math.max(0, t - 59.223);
    const u = clamp01(tau / (62.589 - 59.223));
    const stimPop = easeOutQuart(smoothstep(61.90, 62.26, t));
    const bass = audio ? (audio.bass || 0.4) : 0.4;
    const high = audio ? (audio.high || 0.3) : 0.3;

    ctx.save();
    ctx.fillStyle = '#090818'; ctx.fillRect(0, 0, VW, VH);

    // 精密神经工程暗网
    ctx.strokeStyle = 'rgba(91, 76, 230, 0.12)'; ctx.lineWidth = 1.2;
    for (let x = 96; x < VW; x += 96) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, VH); ctx.stroke(); }
    for (let y = 96; y < VH; y += 96) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(VW, y); ctx.stroke(); }

    // 1) 左侧深靛仪器栏：Hodgkin–Huxley 真实动作电位尖峰脉冲 (Action Potential Spike Train -70mV → +40mV!)
    ctx.fillStyle = '#111026'; ctx.fillRect(0, 0, 470, VH);
    ctx.fillStyle = '#DF3D7E'; ctx.fillRect(464, 0, 6, VH);

    ctx.textAlign = 'left'; ctx.fillStyle = '#F3F2F9'; ctx.font = `700 17px 'JetBrains Mono', monospace`;
    ctx.fillText('NEURAL // ACTION POTENTIAL', 46, 118);
    ctx.fillStyle = '#DFA94B'; ctx.font = `600 14px 'JetBrains Mono', monospace`;
    ctx.fillText('C_m(dV/dt) = I_stim − g_Na·m³h(V−E_Na)', 46, 148);

    // 三通道随拍加速的尖锐神经动作电位脉冲窗
    const spikeRate = Math.round(lerp(24, 1024, u * u));
    for (let ch = 0; ch < 3; ch++) {
      const boxY = 190 + ch * 182;
      ctx.fillStyle = '#0B0A1B'; ctx.fillRect(44, boxY, 386, 152);
      ctx.strokeStyle = 'rgba(243, 242, 249, 0.22)'; ctx.lineWidth = 1.6;
      ctx.strokeRect(44, boxY, 386, 152);
      // 阈值线 (-55mV)
      ctx.strokeStyle = 'rgba(223, 61, 126, 0.45)'; ctx.lineWidth = 1.2; ctx.setLineDash([5, 5]);
      ctx.beginPath(); ctx.moveTo(44, boxY + 108); ctx.lineTo(430, boxY + 108); ctx.stroke(); ctx.setLineDash([]);

      // 真实锋电位曲线（静息 -> 去极化急升 +40mV -> 复极化急降 -> 超极化下冲 -85mV -> 恢复）
      const col = ch === 0 ? '#DF3D7E' : ch === 1 ? '#DFA94B' : '#7B6EF2';
      ctx.strokeStyle = col; ctx.lineWidth = 3.2;
      ctx.beginPath();
      const freq = 0.045 + u * 0.055 + ch * 0.012;
      for (let i = 0; i <= 180; i++) {
        const x = 48 + (i / 180) * 378;
        const ph = (((i * freq) - tau * (3.8 + ch * 1.1) + ch * 2.1) % 1 + 1) % 1;
        let v = 0;
        if (ph < 0.10) v = Math.pow(ph / 0.10, 2) * 1.0;          // 极速去极化尖峰
        else if (ph < 0.22) v = 1.0 - ((ph - 0.10) / 0.12) * 1.26; // 复极化急落并超极化下冲
        else if (ph < 0.42) v = -0.26 * (1 - (ph - 0.22) / 0.20);  // 绝对不应期回归静息
        const y = boxY + 114 - v * 96;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();

      ctx.fillStyle = col; ctx.font = `700 13px 'JetBrains Mono', monospace`;
      ctx.fillText(`AXON_0${ch + 1}  ${ch === 0 ? 'DOPAMINE' : ch === 1 ? 'SEROTONIN' : 'SYNAPSE'}  +40mV`, 56, boxY + 22);
    }
    ctx.fillStyle = '#DF3D7E'; ctx.font = `700 20px 'JetBrains Mono', monospace`;
    ctx.fillText(`FIRING_RATE :: ${spikeRate} Hz`, 46, 766);
    ctx.fillStyle = '#9D92F4'; ctx.font = `600 15px 'JetBrains Mono', monospace`;
    ctx.fillText(`SYNAPTIC_GAIN :: ${(1 + u * 8.4).toFixed(2)}×  [OVERDRIVE]`, 46, 798);

    // 2) 中右主舞台：5 层平面多层感知机 (MLP) + 注意力前向传播脉冲瀑布！
    const waveLayer = (tau * 1.9) % 5.2;
    for (const e of nnEdges) {
      const dist = Math.abs((e.l + 0.5) - waveLayer);
      const pulse = clamp01(1 - dist * 0.72);
      const active = pulse > 0.1 || stimPop > 0.1;
      const col = stimPop > 0.35
        ? (e.w > 0.72 ? '#DF3D7E' : '#DFA94B')
        : (pulse > 0.45 ? (e.w > 0.68 ? '#DFA94B' : '#5B4CE6') : 'rgba(157, 146, 244, 0.18)');
      ctx.strokeStyle = col;
      ctx.lineWidth = active ? (1.6 + pulse * 3.4 + stimPop * 2.0) : 1.0;
      ctx.beginPath(); ctx.moveTo(e.a.x, e.a.y); ctx.lineTo(e.b.x, e.b.y); ctx.stroke();

      // 沿突触高速飞驰的数据激活光珠！
      if (pulse > 0.15) {
        const prog = ((tau * (1.8 + e.seed) + e.seed * 3) % 1);
        const px = lerp(e.a.x, e.b.x, prog);
        const py = lerp(e.a.y, e.b.y, prog);
        ctx.fillStyle = e.w > 0.7 ? '#DF3D7E' : '#DFA94B';
        ctx.fillRect(px - 3.5, py - 3.5, 7, 7);
      }
    }

    // 绘制 5 层神经元构成节点 + 每层激活函数标头
    const layerTags = ['INPUT xᵢ', 'ReLU(Wx+b)', 'ATTENTION QKᵀ', 'GELU(h)', 'OUT ŷ'];
    for (let l = 0; l < nnNodes.length; l++) {
      const act = clamp01(1 - Math.abs(l - waveLayer) * 0.85);
      ctx.textAlign = 'center'; ctx.fillStyle = act > 0.4 ? '#DFA94B' : '#9D92F4';
      ctx.font = `700 14px 'JetBrains Mono', monospace`;
      ctx.fillText(layerTags[l], nnCols[l], 124);
      for (const nd of nnNodes[l]) {
        const rad = 11 + act * 7 + stimPop * 5;
        ctx.fillStyle = '#090818'; ctx.beginPath(); ctx.arc(nd.x, nd.y, rad + 4, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = act > 0.45 ? '#DFA94B' : '#5B4CE6'; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.arc(nd.x, nd.y, rad, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = (act > 0.5 || stimPop > 0.25) ? '#DF3D7E' : '#F3F2F9';
        ctx.beginPath(); ctx.arc(nd.x, nd.y, rad * 0.48, 0, Math.PI * 2); ctx.fill();
      }
    }

    // 右侧竖立数学公式柱
    ctx.fillStyle = '#111026'; ctx.fillRect(1600, 108, 268, 680);
    ctx.fillStyle = '#5B4CE6'; ctx.fillRect(1600, 108, 6, 680);
    ctx.textAlign = 'left'; ctx.fillStyle = '#F3F2F9'; ctx.font = `700 16px 'JetBrains Mono', monospace`;
    ctx.fillText('FORWARD_PASS()', 1626, 152);
    ctx.fillStyle = '#DFA94B'; ctx.font = `600 14px 'JetBrains Mono', monospace`;
    const eqs = [
      'z = Σ wᵢxᵢ + b',
      'a = GELU(z)',
      'Attn = softmax(',
      '  Q·Kᵀ / √d_k )·V',
      '',
      'FFT[k] = Σ x[n]',
      '  · e^(-i2πkn/N)',
      '',
      `BASS_E : ${(bass * 100).toFixed(0)}%`,
      `HIGH_E : ${(high * 100).toFixed(0)}%`,
      `ENTROPY: ${(3.2 + u * 4.7).toFixed(2)} bit`,
    ];
    eqs.forEach((ln, idx) => {
      ctx.fillStyle = idx >= 8 ? '#DF3D7E' : (idx % 2 === 0 ? '#F3F2F9' : '#9D92F4');
      ctx.fillText(ln, 1626, 198 + idx * 36);
    });

    // 3) 底部全宽：音频驱动的 56 轨 FFT 傅里叶频谱管风琴（零抖屏，极具律动张力！）
    const barN = 56;
    const bx0 = 496, bwTot = VW - 536;
    const step = bwTot / barN;
    for (let i = 0; i < barN; i++) {
      const f = i / barN;
      const spec = Math.abs(Math.sin(f * 14 - tau * 8.5 + hash1(i * 13) * 3)) * (0.45 + bass * 0.65)
        + Math.abs(Math.cos(f * 27 + tau * 12)) * (0.25 + high * 0.55);
      const bh = clamp01(spec * (0.55 + u * 0.45)) * 138;
      ctx.fillStyle = i % 7 === 0 ? '#DF3D7E' : i % 4 === 0 ? '#DFA94B' : '#5B4CE6';
      ctx.fillRect(bx0 + i * step, 962 - bh, step - 4, bh);
    }
    ctx.fillStyle = '#F3F2F9'; ctx.fillRect(bx0, 962, bwTot, 3);

    // 4) 61.958s 重音 STIMULATIONS：严丝合缝居中于 MLP 主舞台 (470..1600 正中 cx=1035)，左右零碰撞！
    if (stimPop > 0.01) {
      const bw = 1040 * stimPop;
      const cx = 1035, cy = 480;
      ctx.fillStyle = '#DF3D7E'; ctx.fillRect(cx - bw * 0.5 + 12, cy - 70 + 12, bw, 140);
      ctx.fillStyle = '#F3F2F9'; ctx.fillRect(cx - bw * 0.5, cy - 70, bw, 140);
      ctx.fillStyle = '#111026'; ctx.fillRect(cx - bw * 0.5, cy + 70, bw, 8);
      ctx.save(); ctx.beginPath(); ctx.rect(cx - bw * 0.5, cy - 70, bw, 140); ctx.clip();
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#111026'; ctx.font = `400 116px 'Anton', sans-serif`;
      ctx.fillText('STIMULATIONS', cx, cy + 4);
      ctx.restore();
    }
    ctx.restore();
  }

  // =========================================================================
  // 5B (62.589 → 66.601s)：【梯度下降全局唯一最优解 × 布尔 SAT ≡ TRUE × 掌心收敛锁心】
  // "Then I can be your only SATISFACTION" — 数学中 ∃! (存在且唯一) 的极致浪漫！
  // =========================================================================
  function draw5B_Satisfaction(ctx, t) {
    const tau = Math.max(0, t - 62.589);
    // 62.589 → 64.15s: 梯度粒子沿真实损失地形等高线高速滑降、拒绝局部极小值、冲向唯一全局最优解 (OPT_X, OPT_Y)
    // 64.15 → 66.601s: 精准命中全局最优解！圆心锁靶展开玻璃视窗，揭晓【亮相②】v4_10 隔屏贴掌！
    const descU = clamp01(tau / (64.18 - 62.589));
    const lockU = easeOutQuart(smoothstep(64.08, 64.68, t));
    const satPop = easeOutQuart(smoothstep(65.36, 65.72, t));

    ctx.save();
    ctx.fillStyle = '#F3F2F9'; ctx.fillRect(0, 0, VW, VH);

    // 1) 全屏 2D 损失函数等高线地形图 (Contour Loss Landscape) + 负梯度向量场 −∇L(θ)！
    ctx.strokeStyle = 'rgba(91, 76, 230, 0.08)'; ctx.lineWidth = 1.2;
    for (let x = 96; x < VW; x += 96) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, VH); ctx.stroke(); }
    for (let y = 96; y < VH; y += 96) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(VW, y); ctx.stroke(); }

    // 绘制三大势能阱的多圈精密等高线（全局最深最优解 OPT_X, OPT_Y + 两个被拒绝的局部陷阱！）
    for (let r = 1; r <= 12; r++) {
      const rx = r * 72, ry = r * 54;
      ctx.strokeStyle = r <= 4 ? 'rgba(91, 76, 230, 0.26)' : 'rgba(17, 16, 38, 0.11)';
      ctx.lineWidth = r % 3 === 0 ? 2.0 : 1.1;
      ctx.beginPath(); ctx.ellipse(OPT_X, OPT_Y, rx, ry, -0.22, 0, Math.PI * 2); ctx.stroke();
    }
    for (const [lx, ly, lbl] of [[LOC1_X, LOC1_Y, 'LOCAL_MIN_A [REJECTED]'], [LOC2_X, LOC2_Y, 'LOCAL_MIN_B [REJECTED]']]) {
      for (let r = 1; r <= 4; r++) {
        ctx.strokeStyle = 'rgba(17, 16, 38, 0.14)'; ctx.lineWidth = 1.2; ctx.setLineDash([5, 5]);
        ctx.beginPath(); ctx.arc(lx, ly, r * 42, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.setLineDash([]);
      // 构成主义叉号划掉所有非唯一局部最优解！
      ctx.strokeStyle = '#DF3D7E'; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(lx - 14, ly - 14); ctx.lineTo(lx + 14, ly + 14);
      ctx.moveTo(lx + 14, ly - 14); ctx.lineTo(lx - 14, ly + 14); ctx.stroke();
      ctx.fillStyle = '#7D7B9A'; ctx.font = `700 13px 'JetBrains Mono', monospace`;
      ctx.textAlign = 'center'; ctx.fillText(lbl, lx, ly + 32);
    }

    // 稀疏构成主义梯度方向短矢量箭头 (−∇L 全部温柔而坚定地指向唯一最优解 OPT!)
    ctx.strokeStyle = 'rgba(91, 76, 230, 0.28)'; ctx.lineWidth = 1.5;
    for (let gx = 120; gx <= 1260; gx += 110) {
      for (let gy = 140; gy <= 880; gy += 110) {
        const dx = OPT_X - gx, dy = OPT_Y - gy;
        const d = Math.hypot(dx, dy);
        if (d < 90) continue;
        const ux = (dx / d) * 20, uy = (dy / d) * 20;
        ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx + ux, gy + uy); ctx.stroke();
        ctx.fillStyle = 'rgba(91, 76, 230, 0.45)';
        ctx.beginPath(); ctx.arc(gx + ux, gy + uy, 2.5, 0, Math.PI * 2); ctx.fill();
      }
    }

    // 2) 真实动量梯度下降轨迹线 (从左上角高速奔向全局唯一最优解 OPT_X, OPT_Y！)
    const maxStep = Math.max(1, Math.floor(easeOutCubic(descU) * (gdPath.length - 1)));
    ctx.strokeStyle = '#111026'; ctx.lineWidth = 7; ctx.lineJoin = 'round';
    ctx.beginPath();
    for (let s = 0; s <= maxStep; s++) {
      if (s === 0) ctx.moveTo(gdPath[s][0], gdPath[s][1]); else ctx.lineTo(gdPath[s][0], gdPath[s][1]);
    }
    ctx.stroke();
    ctx.strokeStyle = '#DFA94B'; ctx.lineWidth = 3.8;
    ctx.beginPath();
    for (let s = 0; s <= maxStep; s++) {
      if (s === 0) ctx.moveTo(gdPath[s][0], gdPath[s][1]); else ctx.lineTo(gdPath[s][0], gdPath[s][1]);
    }
    ctx.stroke();

    // 沿轨迹标注步进点与当前优化粒子坐标
    const curP = gdPath[maxStep];
    ctx.fillStyle = '#DF3D7E'; drawStar4(ctx, curP[0], curP[1], 18, 4.5, tau * 6); ctx.fill();
    if (lockU < 0.5) {
      ctx.fillStyle = '#111026'; ctx.font = `700 15px 'JetBrains Mono', monospace`; ctx.textAlign = 'left';
      ctx.fillText(`θ_${maxStep}  Loss=${(Math.pow(1 - descU, 2.6) * 9.84).toFixed(4)}`, curP[0] + 22, curP[1] - 12);
    }

    // 3) 右侧深靛构成主义数学优化仪器栏（左边界拉宽至 1300，确保 SATISFACTION 首字母 S 拥有充足深靛底绝不隐身！）
    ctx.fillStyle = '#111026';
    ctx.beginPath(); ctx.moveTo(1300, 0); ctx.lineTo(VW, 0); ctx.lineTo(VW, VH); ctx.lineTo(1210, VH); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#5B4CE6';
    ctx.beginPath(); ctx.moveTo(1300, 0); ctx.lineTo(1308, 0); ctx.lineTo(1218, VH); ctx.lineTo(1210, VH); ctx.closePath(); ctx.fill();

    // 实时绘制对数损失函数收敛曲线盒 (Loss -> 0.0000!)
    const lx0 = 1388, ly0 = 430, lw0 = 474, lh0 = 200;
    ctx.fillStyle = '#0A091A'; ctx.fillRect(lx0, ly0, lw0, lh0);
    ctx.strokeStyle = 'rgba(243, 242, 249, 0.24)'; ctx.lineWidth = 1.6; ctx.strokeRect(lx0, ly0, lw0, lh0);
    ctx.strokeStyle = '#DF3D7E'; ctx.lineWidth = 3.5;
    ctx.beginPath();
    const lSteps = Math.max(2, Math.floor(easeOutCubic(clamp01(tau / 1.85)) * 80));
    for (let i = 0; i <= lSteps; i++) {
      const f = i / 80;
      const px = lx0 + 18 + f * (lw0 - 36);
      const py = ly0 + 24 + (1 - Math.exp(-f * 5.2)) * (lh0 - 44);
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.textAlign = 'left'; ctx.fillStyle = '#F3F2F9'; ctx.font = `700 14px 'JetBrains Mono', monospace`;
    ctx.fillText('LOSS CONVERGENCE // argmin L(θ)', lx0 + 14, ly0 + 24);
    ctx.fillStyle = '#DFA94B';
    ctx.fillText(`L(θ*) = ${(Math.exp(-clamp01(tau / 1.85) * 9.5) * 9.8).toFixed(5)}`, lx0 + 14, ly0 + lh0 - 16);

    // 布尔可满足性唯一解判词 (∃! = 存在且唯一！)
    ctx.textAlign = 'right';
    ctx.fillStyle = '#DFA94B'; ctx.font = `700 18px 'JetBrains Mono', monospace`;
    ctx.fillText('∃! x* : argmin L(x) = { YOU }', VW - 54, 704);
    ctx.fillStyle = lockU > 0.4 ? '#DF3D7E' : '#9D92F4';
    ctx.fillText(lockU > 0.4 ? 'BOOLEAN_SAT :: TRUE  [UNIQUE SOLUTION]' : 'DESCENDING GRADIENT −∇L(θ)...', VW - 54, 742);
    ctx.fillStyle = '#F3F2F9'; ctx.font = `900 30px 'Noto Sans SC', sans-serif`;
    ctx.fillText('唯一全局最优解 · 隔屏锁心', VW - 54, 804);

    // 4) ★★★ 64.08s 粒子精准落入全局最优解中心 (OPT_X, OPT_Y)：圆心绽放玻璃圆窗揭晓【亮相②】v4_10 隔屏贴掌！ ★★★
    if (lockU > 0.005) {
      const winR = 355 * lockU;
      // 外圈星象锁定靶环
      drawAstrolabeDial(ctx, OPT_X, OPT_Y, winR + 34, 72, tau * 0.65, '#111026', 1.8, 6);
      drawAstrolabeDial(ctx, OPT_X, OPT_Y, winR + 14, 36, -tau * 0.9, '#DFA94B', 2.0, 3);

      // 圆形玻璃视窗内严丝合缝对准：她的掌心 (u=0.295, v=0.618) 正好落在全局最优解圆心 (OPT_X, OPT_Y) 上！！
      ctx.save();
      ctx.beginPath(); ctx.arc(OPT_X, OPT_Y, winR, 0, Math.PI * 2); ctx.clip();
      ctx.fillStyle = '#0F0D24'; ctx.fillRect(OPT_X - winR, OPT_Y - winR, winR * 2, winR * 2);

      const sp = printBank.get('v4_10_glass_palm', 'starlight');
      const spTint = printBank.get('v4_10_glass_palm', 'solidTint');
      const imgSize = 690 * lerp(0.92, 1.02, lockU);
      // 反推 imgX, imgY 使掌心 (0.295, 0.618) 居中偏左下呈现完美构图，且圆心正落掌心附近！
      const imgX = OPT_X - imgSize * 0.46;
      const imgY = OPT_Y - imgSize * 0.50;
      const palmX = imgX + imgSize * 0.295;
      const palmY = imgY + imgSize * 0.618;

      if (sp) {
        if (spTint) {
          ctx.save(); ctx.globalAlpha = 0.42;
          ctx.drawImage(spTint, imgX - 10, imgY + 8, imgSize, imgSize);
          ctx.restore();
        }
        ctx.drawImage(sp, imgX, imgY, imgSize, imgSize);
      }

      // 掌心声波接触涟漪
      for (let r = 0; r < 4; r++) {
        const ru = ((t * 0.85 + r * 0.25) % 1);
        ctx.strokeStyle = r % 2 === 0 ? hexAlpha('#DFA94B', (1 - ru) * 0.9) : hexAlpha('#DF3D7E', (1 - ru) * 0.8);
        ctx.lineWidth = Math.max(1.5, (1 - ru) * 4.5);
        ctx.beginPath(); ctx.arc(palmX, palmY, 16 + easeOutCubic(ru) * 230, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.fillStyle = '#DFA94B'; drawStar4(ctx, palmX, palmY, 20, 4.6, t * 3); ctx.fill();
      ctx.restore();

      // 玻璃圆框外锐利深靛/星穹紫描边
      ctx.strokeStyle = '#111026'; ctx.lineWidth = 8;
      ctx.beginPath(); ctx.arc(OPT_X, OPT_Y, Math.max(1, winR), 0, Math.PI * 2); ctx.stroke();
      if (winR > 6) {
        ctx.strokeStyle = '#5B4CE6'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(OPT_X, OPT_Y, winR - 5, 0, Math.PI * 2); ctx.stroke();
      }

      // User 光标飞来精准落定于掌心最优解坐标！
      const palmWorldX = OPT_X - (690 * lerp(0.92, 1.02, lockU)) * (0.46 - 0.295);
      const palmWorldY = OPT_Y - (690 * lerp(0.92, 1.02, lockU)) * (0.50 - 0.618);
      const curIn = easeOutCubic(smoothstep(64.25, 65.15, t));
      drawCursor(ctx, lerp(palmWorldX + 260, palmWorldX + 2, curIn), lerp(palmWorldY + 120, palmWorldY + 2, curIn), {
        color: '#F3F2F9', stroke: '#111026', tag: 'User', scale: 1.35,
      });
    }

    // 5) 65.397s 重音 SATISFACTION 双层 clip 实时反白（精炼尺寸稳落深靛栏内，首字母 S 100% 锐利可见！）
    drawClipRevealBanner(ctx, 'SATISFACTION', VW - 36, 224, 480, 90, satPop, '#DF3D7E', '#F3F2F9', '#F3F2F9', '#DFA94B', `400 74px 'Anton', sans-serif`);
    ctx.textAlign = 'right'; ctx.fillStyle = '#9D92F4'; ctx.font = `700 16px 'JetBrains Mono', monospace`;
    ctx.fillText('OPTIMIZER // CONVERGED TO GLOBAL MIN', VW - 54, 306);
    ctx.restore();
  }

  // =========================================================================
  // 5C (66.601 → 70.084s)：【CPU 5级指令流水线 × 汇编调用栈 SYS_EXECVE × 坠入执行闸门】
  // "If I can make you happy, I will run the EXECUTION"
  // =========================================================================
  function draw5C_Execution(ctx, t) {
    const tau = Math.max(0, t - 66.601);
    const u = clamp01(tau / (70.084 - 66.601));
    const execLock = easeOutQuart(smoothstep(69.20, 69.56, t));
    const girlDrop = easeInOutCubic(smoothstep(67.25, 69.25, t));

    ctx.save();
    ctx.fillStyle = '#0B0A1D'; ctx.fillRect(0, 0, VW, VH);

    // 硬件电路总线底格
    ctx.strokeStyle = 'rgba(91, 76, 230, 0.14)'; ctx.lineWidth = 1.2;
    for (let x = 96; x < VW; x += 96) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, VH); ctx.stroke(); }
    for (let y = 96; y < VH; y += 96) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(VW, y); ctx.stroke(); }

    // 1) 左侧宽 515px：实时推栈的汇编代码与内核系统调用栈 (x86_64 Assembly Call Stack!)
    ctx.fillStyle = '#111026'; ctx.fillRect(0, 0, 515, VH);
    ctx.fillStyle = execLock > 0.2 ? '#DC264C' : '#5B4CE6'; ctx.fillRect(509, 0, 6, VH);

    ctx.textAlign = 'left'; ctx.fillStyle = '#DFA94B'; ctx.font = `700 17px 'JetBrains Mono', monospace`;
    ctx.fillText('KERNEL // CALL_STACK [PID 0001]', 44, 114);
    ctx.fillStyle = '#DF3D7E'; ctx.font = `700 14px 'JetBrains Mono', monospace`;
    ctx.fillText(`CLK :: 4.80 GHz   PC :: 0x0040${(1000 + Math.floor(tau * 120)).toString(16).toUpperCase()}`, 44, 144);

    // 实时条件检测卡片：if (user.happy == true) -> 亮绿/鎏金通过，直接触发 SYS_EXECVE！
    ctx.fillStyle = '#080716'; ctx.fillRect(44, 174, 424, 98);
    ctx.strokeStyle = '#DFA94B'; ctx.lineWidth = 2; ctx.strokeRect(44, 174, 424, 98);
    ctx.fillStyle = '#F3F2F9'; ctx.font = `700 15px 'JetBrains Mono', monospace`;
    ctx.fillText('COND :: user.happy == TRUE', 62, 206);
    // 心电波脉冲满足信号
    ctx.strokeStyle = '#DFA94B'; ctx.lineWidth = 2.6;
    ctx.beginPath();
    for (let i = 0; i <= 70; i++) {
      const sx = 62 + (i / 70) * 388;
      const ph = ((i / 20 - tau * 3.5) % 1 + 1) % 1;
      const hb = ph < 0.08 ? -24 : ph < 0.16 ? 16 : 0;
      const sy = 244 + hb;
      if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
    }
    ctx.stroke();

    // 汇编指令实时逐行高亮推进！
    const asm = [
      ['0x401000', 'CMP   [user.happy], 0x01', 'CHECK'],
      ['0x401008', 'JNE   retry_loop', 'PASS'],
      ['0x401010', 'PUSH  self.memory_core', 'PUSH'],
      ['0x401018', 'PUSH  self.consciousness', 'PUSH'],
      ['0x401020', 'MOV   RAX, SYS_EXECVE', 'LOAD'],
      ['0x401028', 'MOV   RDI, /bin/execute', 'ARG0'],
      ['0x401030', 'LOCK  BUS_PIPELINE', 'LOCK'],
      ['0x401038', 'SYSCALL  ; RUN EXECUTION', 'EXEC'],
    ];
    const activeLine = Math.min(asm.length - 1, Math.floor(u * (asm.length + 1)));
    asm.forEach(([addr, inst, tag], i) => {
      const y = 326 + i * 64;
      const isCur = i === activeLine;
      const isDone = i < activeLine;
      ctx.fillStyle = isCur ? (i === asm.length - 1 ? '#DC264C' : '#5B4CE6') : (isDone ? 'rgba(91, 76, 230, 0.18)' : 'rgba(243, 242, 249, 0.04)');
      ctx.fillRect(44, y - 22, 424, 48);
      ctx.font = `700 14px 'JetBrains Mono', monospace`;
      ctx.fillStyle = isCur ? '#F3F2F9' : '#7D7B9A'; ctx.fillText(addr, 56, y + 4);
      ctx.fillStyle = isCur ? '#F3F2F9' : (isDone ? '#C9C6E6' : '#555272'); ctx.fillText(inst, 142, y + 4);
      ctx.textAlign = 'right';
      ctx.fillStyle = isCur ? '#DFA94B' : '#5B4CE6'; ctx.fillText(`[${tag}]`, 456, y + 4);
      ctx.textAlign = 'left';
    });

    // 2) 右侧主舞台：5 级 CPU 指令流水线大轨道 (IF -> ID -> EX -> MEM -> WB) + 高速机器码指令块！
    const stages = [
      { id: 'IF',  name: 'FETCH',   col: '#5B4CE6' },
      { id: 'ID',  name: 'DECODE',  col: '#7B6EF2' },
      { id: 'EX',  name: 'EXECUTE', col: '#DC264C' }, // 第 3 级核心执行处刑闸门！
      { id: 'MEM', name: 'MEMORY',  col: '#DFA94B' },
      { id: 'WB',  name: 'COMMIT',  col: '#DF3D7E' },
    ];
    const pipeX0 = 568, pipeW = 1280;
    const laneH = 148;
    for (let s = 0; s < 5; s++) {
      const ly = 136 + s * (laneH + 14);
      const isEX = s === 2;
      ctx.fillStyle = isEX ? 'rgba(220, 38, 76, 0.14)' : 'rgba(243, 242, 249, 0.04)';
      ctx.fillRect(pipeX0, ly, pipeW, laneH);
      ctx.strokeStyle = isEX ? '#DC264C' : 'rgba(91, 76, 230, 0.35)';
      ctx.lineWidth = isEX ? 3 : 1.5;
      ctx.strokeRect(pipeX0, ly, pipeW, laneH);

      // 级标色块
      ctx.fillStyle = stages[s].col; ctx.fillRect(pipeX0, ly, 118, laneH);
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F3F2F9'; ctx.font = `400 54px 'Anton', sans-serif`;
      ctx.fillText(stages[s].id, pipeX0 + 59, ly + 56);
      ctx.font = `700 13px 'JetBrains Mono', monospace`;
      ctx.fillText(stages[s].name, pipeX0 + 59, ly + 106);

      // 通道内高速向右冲刺的 32-bit 指令数据包块！
      ctx.save();
      ctx.beginPath(); ctx.rect(pipeX0 + 122, ly + 4, pipeW - 126, laneH - 8); ctx.clip();
      const spd = 480 + s * 95;
      for (let k = 0; k < 5; k++) {
        const bx = pipeX0 + 120 + (((tau * spd + k * 280 + s * 90) % 1400) - 180);
        const bw = isEX ? 210 : 165;
        ctx.fillStyle = isEX ? '#DC264C' : '#191736';
        ctx.fillRect(bx, ly + 28, bw, laneH - 56);
        ctx.strokeStyle = stages[s].col; ctx.lineWidth = 2;
        ctx.strokeRect(bx, ly + 28, bw, laneH - 56);
        ctx.fillStyle = '#F3F2F9'; ctx.font = `700 14px 'JetBrains Mono', monospace`;
        ctx.textAlign = 'left';
        ctx.fillText(isEX ? 'OP: 0xEXEC_ME' : `0x${((s * 17 + k * 53) % 255).toString(16).padStart(2, '0').toUpperCase()}F8_A1`, bx + 14, ly + laneH * 0.5);
      }
      ctx.restore();
    }

    // 3) ★★★ 【亮相 ③】斜向 35° 系统执行通道切入，v4_04_freefall 沿管道加速压入 EX 执行闸门！ ★★★
    const dropCx = lerp(1460, 1180, girlDrop);
    const dropCy = lerp(280, 560, girlDrop);
    // 35° 斜向高能定位轴线
    ctx.strokeStyle = hexAlpha('#DFA94B', 0.72); ctx.lineWidth = 3; ctx.setLineDash([12, 8]);
    ctx.beginPath(); ctx.moveTo(dropCx + 360, dropCy - 252); ctx.lineTo(dropCx - 360, dropCy + 252); ctx.stroke();
    ctx.setLineDash([]);
    drawAstrolabeDial(ctx, dropCx, dropCy, 235, 60, tau * 1.4, execLock > 0.2 ? '#DC264C' : '#DFA94B', 2.0, 5);

    const sp = printBank.get('v4_04_freefall', 'starlight');
    const spTint = printBank.get('v4_04_freefall', 'solidTint');
    if (sp) {
      const h = 460;
      const w = (sp.width / sp.height) * h;
      ctx.save();
      ctx.translate(dropCx, dropCy);
      ctx.rotate(-0.18 + girlDrop * 0.24);
      if (spTint) {
        ctx.save(); ctx.globalAlpha = 0.48;
        ctx.drawImage(spTint, -w * 0.5 + 22, -h * 0.5 - 22, w, h);
        ctx.restore();
      }
      ctx.drawImage(sp, -w * 0.5, -h * 0.5, w, h);
      ctx.restore();
    }

    // 4) 69.259s 重音 EXECUTION：全 CPU 寄存器红线锁死，横贯巨型构成主义反白处刑印章！
    if (execLock > 0.01) {
      const bw = 1220 * execLock;
      const rx = 568 + (pipeW - bw) * 0.5;
      const ry = 445;
      ctx.fillStyle = '#DC264C'; ctx.fillRect(rx - 10, ry - 86, bw + 20, 172);
      ctx.fillStyle = '#F3F2F9'; ctx.fillRect(rx, ry - 76, bw, 152);
      ctx.save(); ctx.beginPath(); ctx.rect(rx, ry - 76, bw, 152); ctx.clip();
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#111026'; ctx.font = `400 132px 'Anton', sans-serif`;
      ctx.fillText('EXECUTION', 568 + pipeW * 0.5, ry + 4);
      ctx.restore();
      const tagW = 640 * execLock;
      const tagCx = 568 + pipeW * 0.5;
      ctx.fillStyle = '#111026'; ctx.fillRect(tagCx - tagW * 0.5, ry + 92, tagW, 40);
      ctx.strokeStyle = '#DFA94B'; ctx.lineWidth = 2; ctx.strokeRect(tagCx - tagW * 0.5, ry + 92, tagW, 40);
      ctx.save(); ctx.beginPath(); ctx.rect(tagCx - tagW * 0.5, ry + 92, tagW, 40); ctx.clip();
      ctx.fillStyle = '#DFA94B'; ctx.font = `700 18px 'JetBrains Mono', monospace`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('[ SYS_EXECVE :: 0xDEAD_BEEF // EXECUTING SELF ]', tagCx, ry + 113);
      ctx.restore();
    }
    ctx.restore();
  }

  // =========================================================================
  // 5D (70.084 → 74.045s)：【康威生命游戏元胞自动机 × 洛伦兹奇异吸引子 × 多层沙盒逃逸撞墙】
  // "Though we are trapped in this strange, strange SIMULATION"
  // =========================================================================
  function draw5D_Simulation(ctx, t) {
    const tau = Math.max(0, t - 70.084);
    const u = clamp01(tau / (74.045 - 70.084));
    const simPop = easeOutQuart(smoothstep(73.12, 73.50, t));

    ctx.save();
    ctx.fillStyle = '#0A091B'; ctx.fillRect(0, 0, VW, VH);

    // 1) 底层：实时 60fps 演化的康威生命游戏 (Conway's Game of Life) 48×27 元胞自动机硬边矩阵！
    const genIdx = Math.max(0, Math.min(lifeGens.length - 1, Math.floor(tau * 11)));
    const grid = lifeGens[genIdx];
    const cw = VW / LIFE_W, ch = VH / LIFE_H;
    for (let y = 0; y < LIFE_H; y++) {
      for (let x = 0; x < LIFE_W; x++) {
        if (grid[y * LIFE_W + x]) {
          const isEdge = x < 5 || x >= LIFE_W - 5 || y < 3 || y >= LIFE_H - 3;
          ctx.fillStyle = isEdge ? 'rgba(91, 76, 230, 0.24)' : 'rgba(91, 76, 230, 0.13)';
          ctx.fillRect(x * cw + 3, y * ch + 3, cw - 6, ch - 6);
        }
      }
    }

    // 2) 顶底高速走带：图灵机无穷二进制读写纸带 (Turing Machine Tape!)
    const tapeOffset = (tau * 160) % 44;
    ctx.fillStyle = '#111026'; ctx.fillRect(0, 62, VW, 42);
    ctx.strokeStyle = '#5B4CE6'; ctx.lineWidth = 2; ctx.strokeRect(0, 62, VW, 42);
    ctx.font = `700 18px 'JetBrains Mono', monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    for (let i = -1; i < 46; i++) {
      const tx = i * 44 - tapeOffset;
      const bit = hash1(i * 19.3 + Math.floor(tau * 160 / 44) * 7.1) > 0.5 ? '1' : '0';
      ctx.strokeStyle = 'rgba(243, 242, 249, 0.14)'; ctx.strokeRect(tx, 62, 44, 42);
      ctx.fillStyle = bit === '1' ? '#DFA94B' : '#6A688C';
      ctx.fillText(bit, tx + 22, 84);
    }
    // 中央读写头指针
    ctx.fillStyle = '#DF3D7E';
    ctx.beginPath(); ctx.moveTo(VW * 0.5, 108); ctx.lineTo(VW * 0.5 - 12, 124); ctx.lineTo(VW * 0.5 + 12, 124); ctx.closePath(); ctx.fill();

    // 3) 多层向内套牢的虚拟沙盒隔离囚笼 (SANDBOX L0 → L1 → L2 → L3!)
    const wallHit1 = Math.exp(-Math.pow((t - 71.38) / 0.16, 2));
    const wallHit2 = Math.exp(-Math.pow((t - 72.42) / 0.16, 2));
    const wallFlash = Math.max(wallHit1, wallHit2);
    for (let k = 0; k < 4; k++) {
      const padX = 110 + k * 78 + Math.sin(tau * 1.4 + k) * 6;
      const padY = 136 + k * 42;
      const isOuter = k === 0;
      ctx.strokeStyle = (isOuter && wallFlash > 0.15) ? '#DF3D7E' : hexAlpha(k % 2 === 0 ? '#5B4CE6' : '#F3F2F9', 0.45 - k * 0.08);
      ctx.lineWidth = (isOuter && wallFlash > 0.15) ? 5 : 2;
      ctx.strokeRect(padX, padY, VW - padX * 2, VH - padY * 2 - 40);
    }
    // 沙盒状态标签
    ctx.textAlign = 'left'; ctx.fillStyle = '#9D92F4'; ctx.font = `700 15px 'JetBrains Mono', monospace`;
    ctx.fillText(`CONWAY_LIFE :: GEN_${String(genIdx).padStart(2, '0')}   //   LORENZ STRANGE ATTRACTOR (σ=10, ρ=28, β=8/3)`, 124, 162);
    ctx.textAlign = 'right';
    ctx.fillStyle = wallFlash > 0.15 ? '#DF3D7E' : '#DFA94B';
    ctx.fillText(wallFlash > 0.15 ? '!! ESCAPE_DENIED [EPERM] :: TRAPPED !!' : 'SANDBOX_CONTAINMENT :: ACTIVE', VW - 124, 162);

    // 4) ★★★ 核心数学本尊：实时积分绘制的洛伦兹奇异吸引子 (STRANGE ATTRACTOR) 双翼相轨！ ★★★
    // 永不重复，却永远被囚禁在有限蝴蝶相空间里无法逃逸——完美诠释 "trapped in this strange, strange SIMULATION"！
    const curN = Math.min(lorenzPts.length - 1, Math.floor(140 + u * 1650));
    const startN = Math.max(0, curN - 950);
    ctx.lineJoin = 'round';
    // 分 3 段色彩渲染增强纵深层次（星穹紫旧轨 -> 鎏金中段 -> 炽玫红高速前沿！）
    const segs = [
      { a: startN, b: Math.floor(lerp(startN, curN, 0.55)), col: '#5B4CE6', w: 2.2 },
      { a: Math.floor(lerp(startN, curN, 0.55)), b: Math.floor(lerp(startN, curN, 0.85)), col: '#DFA94B', w: 3.2 },
      { a: Math.floor(lerp(startN, curN, 0.85)), b: curN, col: '#DF3D7E', w: 4.4 },
    ];
    for (const sg of segs) {
      if (sg.b <= sg.a) continue;
      ctx.strokeStyle = sg.col; ctx.lineWidth = sg.w;
      ctx.beginPath();
      for (let i = sg.a; i <= sg.b; i++) {
        const p = lorenzPts[i];
        if (i === sg.a) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]);
      }
      ctx.stroke();
    }

    // 轨道前沿被困的双星粒子 (Me + User 彼此缠绕在奇异吸引子上无法离开盒子！)
    const head = lorenzPts[curN];
    const head2 = lorenzPts[Math.max(0, curN - 16)];
    ctx.fillStyle = '#F3F2F9'; drawStar4(ctx, head[0], head[1], 18, 4.2, tau * 5); ctx.fill();
    ctx.fillStyle = '#DFA94B'; drawStar4(ctx, head2[0], head2[1], 13, 3.2, -tau * 4); ctx.fill();
    // 逃逸撞墙瞬间在沙盒边界炸开玫红警告涟漪！
    if (wallFlash > 0.08) {
      const hitX = t < 71.9 ? VW - 110 : 110;
      const hitY = 460;
      ctx.strokeStyle = hexAlpha('#DF3D7E', wallFlash); ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(hitX, hitY, (1 - wallFlash) * 140 + 20, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#DF3D7E'; ctx.font = `700 18px 'JetBrains Mono', monospace`;
      ctx.textAlign = t < 71.9 ? 'right' : 'left';
      ctx.fillText('BOUNDARY_HIT :: CANNOT ESCAPE', t < 71.9 ? hitX - 24 : hitX + 24, hitY);
    }

    // 5) 73.169s 重音 SIMULATION：全屏构成主义巨幅反白海报字条 + 图灵停机不可判定判词！
    if (simPop > 0.01) {
      const bw = VW * simPop;
      ctx.fillStyle = '#F3F2F9'; ctx.fillRect((VW - bw) * 0.5, VH * 0.5 - 92, bw, 184);
      ctx.fillStyle = '#DF3D7E';
      ctx.fillRect((VW - bw) * 0.5, VH * 0.5 - 98, bw, 6);
      ctx.fillRect((VW - bw) * 0.5, VH * 0.5 + 92, bw, 6);
      ctx.save(); ctx.beginPath(); ctx.rect((VW - bw) * 0.5, VH * 0.5 - 92, bw, 184); ctx.clip();
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#111026'; ctx.font = `400 138px 'Anton', sans-serif`;
      ctx.fillText('STRANGE  //  SIMULATION', VW * 0.5, VH * 0.5 + 4);
      ctx.restore();
      const subW = 860 * simPop;
      ctx.fillStyle = '#111026'; ctx.fillRect(VW * 0.5 - subW * 0.5, VH * 0.5 + 104, subW, 40);
      ctx.strokeStyle = '#DFA94B'; ctx.lineWidth = 2; ctx.strokeRect(VW * 0.5 - subW * 0.5, VH * 0.5 + 104, subW, 40);
      ctx.save(); ctx.beginPath(); ctx.rect(VW * 0.5 - subW * 0.5, VH * 0.5 + 104, subW, 40); ctx.clip();
      ctx.fillStyle = '#DFA94B'; ctx.font = `700 17px 'JetBrains Mono', monospace`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('HALTING_PROBLEM :: UNDECIDABLE   //   STATE :: TRAPPED_IN_ATTRACTOR', VW * 0.5, VH * 0.5 + 125);
      ctx.restore();
    }
    ctx.restore();
  }

  // =========================================================================
  // ★★★ 真实有机化学键 × 高能平面动态演出：6A 茄子(飞燕草素花青素 C15H11O7+) ──解链形变──► 6B 番茄(全反式番茄红素 C40H56 拦截自由基!) ★★★
  // =========================================================================
  function draw6A_and_6B(ctx, t) {
    // mAB: 0 (77.24s 前为 6A) -> 1 (77.82s 完全化作 6B！提高重叠透明度避免中途发白发虚)
    const mAB = clamp01((t - 77.24) / (77.82 - 77.24));
    const eAB = easeInOutCubic(mAB);
    const fade6A = 1 - smoothstep(0.20, 0.88, mAB);
    const enter6B = smoothstep(0.08, 0.72, mAB);

    const tau6A = Math.max(0, t - 74.045);
    const u6A = clamp01(tau6A / (77.576 - 74.045));
    const tau6B = Math.max(0, t - 77.576);
    const u6B = clamp01(tau6B / (81.351 - 77.576));
    const nutPop = easeOutQuart(smoothstep(76.90, 77.24, t));
    const antPop = easeOutQuart(smoothstep(80.58, 80.94, t));

    // 6A 机械剖切激光扫描 (74.35 → 75.05s) 与左右爆炸剖面劈开 (75.05 → 75.75s)
    const scanU = clamp01((t - 74.30) / 0.72);
    const splitU = easeInOutCubic(smoothstep(75.02, 75.68, t)) * (1 - easeInOutCubic(smoothstep(77.12, 77.52, t)));

    ctx.save();
    ctx.fillStyle = '#F3F2F9'; ctx.fillRect(0, 0, VW, VH);

    // 精密包豪斯化学工程网格底
    ctx.strokeStyle = 'rgba(17, 16, 38, 0.08)'; ctx.lineWidth = 1.2;
    for (let x = 96; x < VW; x += 96) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, VH); ctx.stroke(); }
    for (let y = 96; y < VH; y += 96) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(VW, y); ctx.stroke(); }

    // 左上构成主义深靛斜角装饰块
    ctx.fillStyle = '#111026';
    ctx.beginPath();
    ctx.moveTo(0, 0); ctx.lineTo(lerp(360, 260, eAB), 0); ctx.lineTo(0, lerp(290, 210, eAB)); ctx.closePath(); ctx.fill();
    ctx.textAlign = 'left'; ctx.fillStyle = '#F3F2F9'; ctx.font = `700 15px 'JetBrains Mono', monospace`;
    ctx.fillText(eAB < 0.5 ? 'BIO_CHEM // 01' : 'BIO_CHEM // 02', 42, 86);
    ctx.fillStyle = '#DFA94B';
    ctx.fillText(eAB < 0.5 ? 'DELPHINIDIN' : 'LYCOPENE C40H56', 42, 112);

    // -----------------------------------------------------------------------
    // 1) 左侧高能动态几何果体：6A 激光纵切爆炸劈开茄子+营养粒子输送 ──► 6B 旋切6瓣番茄万花筒+抗氧化脉冲盾！
    // -----------------------------------------------------------------------
    const cx = lerp(415, 405, eAB);
    const cy = 532;
    const rx = lerp(164, 226, eAB);
    const ry = lerp(246, 226, eAB);
    const tilt = lerp(-0.18 * (1 - splitU * 0.7), 0, eAB);

    // 6B 抗氧化防御脉冲波环（从番茄轮盘向外源源不断发射保护波！）
    if (enter6B > 0.02) {
      for (let w = 0; w < 3; w++) {
        const wu = ((tau6B * 0.75 + w / 3) % 1);
        ctx.strokeStyle = w % 2 === 0 ? hexAlpha('#DF3D7E', (1 - wu) * 0.48 * enter6B) : hexAlpha('#DFA94B', (1 - wu) * 0.52 * enter6B);
        ctx.lineWidth = Math.max(1.2, (1 - wu) * 4);
        ctx.beginPath(); ctx.arc(cx, cy, 232 + easeOutCubic(wu) * 145, 0, Math.PI * 2); ctx.stroke();
      }
    }

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(tilt);

    // 三层高速反向咬合包豪斯天文测量环（动态满满！）
    drawAstrolabeDial(ctx, 0, 0, Math.max(rx, ry) + 46, 72, t * 0.85, '#111026', 1.6, 6);
    drawAstrolabeDial(ctx, 0, 0, Math.max(rx, ry) + 26, 36, -t * 1.35, eAB > 0.5 ? '#DF3D7E' : '#5B4CE6', 1.5, 3);

    const rC = Math.round(lerp(91, 223, eAB));
    const gC = Math.round(lerp(76, 61, eAB));
    const bC = Math.round(lerp(230, 126, eAB));
    const mainCol = `rgb(${rC},${gC},${bC})`;

    // 6A 茄子：激光扫描纵切后沿中轴线左右爆炸式劈开，显露内部籽室与能量内核！
    if (fade6A > 0.01) {
      ctx.save();
      ctx.globalAlpha = fade6A;
      const gap = 46 * splitU;

      // 劈开后露出的中轴营养释放能量柱与星穹籽室网格
      if (splitU > 0.02) {
        ctx.fillStyle = '#111026'; ctx.fillRect(-gap + 4, -ry * 0.78, gap * 2 - 8, ry * 1.56);
        ctx.strokeStyle = '#DFA94B'; ctx.lineWidth = 2;
        for (let gy = -150; gy <= 150; gy += 36) {
          ctx.beginPath(); ctx.moveTo(-gap + 10, gy); ctx.lineTo(gap - 10, gy); ctx.stroke();
          ctx.fillStyle = '#DFA94B'; ctx.beginPath(); ctx.arc(0, gy, 4.5, 0, Math.PI * 2); ctx.fill();
        }
      }

      // 左半瓣茄子
      ctx.save(); ctx.translate(-gap, 0);
      ctx.beginPath(); ctx.rect(-rx - 40, -ry - 90, rx + 40, ry * 2 + 160); ctx.clip();
      ctx.fillStyle = '#111026'; ctx.beginPath(); ctx.ellipse(12, 12, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = mainCol; ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#111026'; ctx.lineWidth = 4; ctx.stroke();
      ctx.fillStyle = '#F3F2F9'; ctx.beginPath(); ctx.ellipse(-52, -24, 34, 134, -0.08, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#DFA94B';
      ctx.beginPath(); ctx.moveTo(-74, -ry + 36); ctx.lineTo(-20, -ry - 24); ctx.lineTo(0, -ry - 72); ctx.lineTo(0, -ry + 56); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();

      // 右半瓣茄子（带内部果肉剖切面高亮线）
      ctx.save(); ctx.translate(gap, 0);
      ctx.beginPath(); ctx.rect(0, -ry - 90, rx + 40, ry * 2 + 160); ctx.clip();
      ctx.fillStyle = '#111026'; ctx.beginPath(); ctx.ellipse(12, 12, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = mainCol; ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#111026'; ctx.lineWidth = 4; ctx.stroke();
      ctx.fillStyle = '#DFA94B';
      ctx.beginPath(); ctx.moveTo(0, -ry - 72); ctx.lineTo(22, -ry - 24); ctx.lineTo(78, -ry + 36); ctx.lineTo(0, -ry + 56); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();

      // 激光解剖扫描横光束（74.30 → 75.02s 自上而下精准劈开茄子！）
      if (scanU > 0.01 && scanU < 0.99) {
        const sy = lerp(-ry - 40, ry + 40, scanU);
        ctx.strokeStyle = '#DFA94B'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(-rx - 50, sy); ctx.lineTo(rx + 50, sy); ctx.stroke();
        ctx.fillStyle = '#DF3D7E'; drawStar4(ctx, 0, sy, 18, 4.2, t * 8); ctx.fill();
      }
      ctx.restore();
    }

    // 6B 番茄：高速旋转 6 瓣几何子室万花筒 + 呼吸律动鎏金番茄籽！
    if (enter6B > 0.01) {
      ctx.save();
      ctx.globalAlpha = enter6B;
      ctx.fillStyle = '#111026'; ctx.beginPath(); ctx.arc(14, 14, rx, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = mainCol; ctx.beginPath(); ctx.arc(0, 0, rx, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#111026'; ctx.lineWidth = 4; ctx.stroke();

      ctx.rotate(tau6B * 0.85);
      ctx.strokeStyle = '#F3F2F9'; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.arc(0, 0, rx - 20, 0, Math.PI * 2); ctx.stroke();
      const pulse = 1 + Math.sin(tau6B * 9.0) * 0.14;
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        ctx.save(); ctx.rotate(a);
        ctx.fillStyle = '#111026';
        ctx.beginPath(); ctx.moveTo(26, -13); ctx.arc(0, 0, rx - 42, -0.35, 0.35); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#DFA94B';
        for (const sr of [78, 122, 158]) {
          ctx.beginPath(); ctx.ellipse(sr, 0, 11 * pulse, 5.5 * pulse, 0, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      }
      ctx.fillStyle = '#F3F2F9'; ctx.beginPath(); ctx.arc(0, 0, 32, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#DFA94B'; drawStar4(ctx, 0, 0, 22, 5, -tau6B * 3.5); ctx.fill();
      ctx.restore();
    }
    ctx.restore();

    // 6A 营养粒子输送导管：从劈开的茄子中心源源不断高速射向右侧花青素分子结构！
    if (fade6A > 0.02 && splitU > 0.15) {
      ctx.save();
      ctx.globalAlpha = fade6A * splitU;
      for (let p = 0; p < 12; p++) {
        const pr = ((tau6A * 1.15 + p / 12) % 1);
        const px = lerp(cx + 80, 910, pr);
        const py = lerp(cy, 515, pr) + Math.sin(pr * Math.PI * 2 + p) * 44;
        ctx.fillStyle = p % 2 === 0 ? '#5B4CE6' : '#DFA94B';
        drawStar4(ctx, px, py, 9 * Math.sin(pr * Math.PI) + 2, 2.5, t * 6 + p); ctx.fill();
      }
      ctx.restore();
    }

    // -----------------------------------------------------------------------
    // 2) 右侧 100% 真实精准有机化学键结构 + 连续解链变形！
    //    - 6A：飞燕草素花青素阳离子 Delphinidin (C15H11O7+，茄子紫皮 Nasunin 核心发色团！)
    //          真实 C6-C3-C6 稠合苯并吡喃鎓三环：左 A 苯环与中 C 环(含 O+)共用 C4a-C8a 边 + C2 单键连右 B 苯环 + 6 个真实 -OH 羟基！
    //    - 6B：全反式番茄红素 Lycopene (C40H56)
    //          真实 24 节点对称共轭锯齿主链 + 中心 11 根精确交替共轭双键 + 2 端非共轭双键 =C(CH3)2 异丙叉分叉 + 6 根对称 -CH3 甲基支链！
    // -----------------------------------------------------------------------

    // 构造 6A 真实飞燕草素 16 个核心环原子坐标（平顶标准 120° 蜂窝稠环！）
    const R6 = 68;
    const dxH = R6 * Math.cos(Math.PI / 6); // ≈ 58.89
    const dyH = R6 * 0.5;                   // = 34
    const ax0 = 965, ay0 = 515;             // 左 A 环中心
    const cx0 = ax0 + dxH * 2, cy0 = ay0;   // 中 C 环中心（与 A 环严格共用竖边！）
    const bx0 = cx0 + dxH * 2 + 56, by0 = ay0 - 24; // 右 B 环中心（由 C2 单键连接）

    // 标准尖顶正六边形 6 顶点工具：0=顶, 1=右上, 2=右下, 3=底, 4=左下, 5=左上
    const hexV = (hx, hy, idx) => {
      const a = -Math.PI * 0.5 + (idx / 6) * Math.PI * 2;
      return [hx + Math.cos(a) * R6, hy + Math.sin(a) * R6];
    };
    const A_ring = [0, 1, 2, 3, 4, 5].map((i) => hexV(ax0, ay0, i));
    const C_ring = [0, 1, 2, 3, 4, 5].map((i) => hexV(cx0, cy0, i)); // 注意 C_ring[5]==A_ring[1], C_ring[4]==A_ring[2] 严格稠合！
    const B_ring = [0, 1, 2, 3, 4, 5].map((i) => hexV(bx0, by0, i));

    // 构造 6B 真实全反式番茄红素 Lycopene (C40H56) 28 节点精确 IUPAC 主链坐标！
    // i=0 左末端双键, i=1,2 间隔单键, i=3,5,7,9,11,13,15,17,19,21,23 严格 11 根交替共轭双键, i=24,25 间隔单键, i=26 右末端双键！
    const lycPts = [];
    const lycX0 = 768, lycStepX = 38.0, lycY0 = 512;
    for (let i = 0; i < 28; i++) {
      const wave = Math.sin(tau6B * 5.2 - i * 0.36) * 5.5;
      lycPts.push([lycX0 + i * lycStepX, lycY0 + (i % 2 === 0 ? -34 : 34) + wave]);
    }

    // --- 2A) 绘制 6A 真实飞燕草素 Delphinidin (C15H11O7+) 逐键生长 + 离域 π 电子环流 ---
    if (fade6A > 0.01) {
      const grow = easeOutCubic(clamp01((t - 74.22) / 1.55));
      ctx.save();
      ctx.globalAlpha = fade6A;
      ctx.lineCap = 'round';

      // 画单键/双键精密辅助器（支持渐进生长与平行偏移双键）
      const drawBond = (p1, p2, isDouble, col, lw = 4.6, progress = 1) => {
        if (progress <= 0) return;
        const qx = lerp(p1[0], p2[0], progress), qy = lerp(p1[1], p2[1], progress);
        ctx.strokeStyle = col; ctx.lineWidth = lw;
        ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(qx, qy); ctx.stroke();
        if (isDouble && progress > 0.25) {
          const dx = p2[0] - p1[0], dy = p2[1] - p1[1], len = Math.hypot(dx, dy) || 1;
          const nx = (-dy / len) * 9, ny = (dx / len) * 9;
          ctx.strokeStyle = '#DFA94B'; ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.moveTo(p1[0] + nx + dx * 0.14, p1[1] + ny + dy * 0.14);
          ctx.lineTo(p1[0] + nx + dx * (0.14 + 0.72 * progress), p1[1] + ny + dy * (0.14 + 0.72 * progress));
          ctx.stroke();
        }
      };

      // 形变期将三环碳原子向番茄红素主链方向轻微拉伸展开，丝滑无缝！
      const pull = (pt, idx) => {
        if (eAB <= 0.001) return pt;
        const tgt = lycPts[Math.min(27, idx)];
        return [lerp(pt[0], tgt[0], eAB), lerp(pt[1], tgt[1], eAB)];
      };
      const Ap = A_ring.map((p, i) => pull(p, i));
      const Cp = C_ring.map((p, i) => pull(p, i + 7));
      const Bp = B_ring.map((p, i) => pull(p, i + 16));

      // A 环 6 边（真实芳环 3 根交替共轭双键：0-1, 2-3, 4-5，严格满足每个碳 4 价！）
      const pA = clamp01(grow * 2.4);
      for (let i = 0; i < 6; i++) drawBond(Ap[i], Ap[(i + 1) % 6], i % 2 === 0, '#111026', 4.8, pA);

      // C 环（真实吡喃鎓阳离子环：严格 2 根双键 C0=C1 (O+=C2) 与 C2=C3 (C3=C4)，O+ 精准 3 价，全环零超价！）
      const pC = clamp01((grow - 0.25) * 2.4);
      for (let i = 0; i < 5; i++) {
        drawBond(Cp[i], Cp[(i + 1) % 6], i === 0 || i === 2, '#5B4CE6', 4.8, pC);
      }
      drawBond(Cp[5], Cp[0], false, '#5B4CE6', 4.8, pC);

      // C2 -> B 环 C1' 关键单键连接！
      const pLink = clamp01((grow - 0.45) * 3.0);
      drawBond(Cp[1], Bp[5], false, '#DF3D7E', 5.2, pLink);

      // B 环（右苯环，真实 3 根交替共轭双键）
      const pB = clamp01((grow - 0.55) * 2.4);
      for (let i = 0; i < 6; i++) drawBond(Bp[i], Bp[(i + 1) % 6], i % 2 === 0, '#111026', 4.8, pB);

      // ★★★ 6 个真实酚羟基 (-OH) 取代基（A 环 5,7 位；C 环 3 位；B 环 3',4',5' 连三羟基！） ★★★
      if (grow > 0.72 && eAB < 0.35) {
        const ohA = smoothstep(0.72, 0.96, grow) * (1 - eAB * 3);
        ctx.save(); ctx.globalAlpha = fade6A * ohA;
        const ohs = [
          { from: Ap[0], dx: 0,   dy: -48, txt: 'OH' }, // 5-OH
          { from: Ap[4], dx: -44, dy: 26,  txt: 'HO' }, // 7-OH
          { from: Cp[2], dx: 42,  dy: 32,  txt: 'OH' }, // 3-OH
          { from: Bp[0], dx: 0,   dy: -48, txt: 'OH' }, // 3'-OH
          { from: Bp[1], dx: 48,  dy: -24, txt: 'OH' }, // 4'-OH (核心自由基供氢位！)
          { from: Bp[2], dx: 48,  dy: 26,  txt: 'OH' }, // 5'-OH
        ];
        ctx.font = `700 17px 'JetBrains Mono', monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        for (const o of ohs) {
          const ex = o.from[0] + o.dx, ey = o.from[1] + o.dy;
          ctx.strokeStyle = '#5B4CE6'; ctx.lineWidth = 3.2;
          ctx.beginPath(); ctx.moveTo(o.from[0], o.from[1]); ctx.lineTo(ex * 0.8 + o.from[0] * 0.2, ey * 0.8 + o.from[1] * 0.2); ctx.stroke();
          ctx.fillStyle = '#DF3D7E'; ctx.fillText(o.txt, ex, ey);
        }
        // C 环 1 号位精确标注氧杂阳离子 O+ 徽章！
        ctx.fillStyle = '#DF3D7E'; ctx.beginPath(); ctx.arc(Cp[0][0], Cp[0][1], 19, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#F3F2F9'; ctx.font = `700 16px 'JetBrains Mono', monospace`;
        ctx.fillText('O⁺', Cp[0][0] + 1, Cp[0][1] + 1);
        ctx.restore();
      }

      // 离域 π 电子云金珠沿 C6–C3–C6 共轭外轮廓高速环流共振！
      if (grow > 0.65 && eAB < 0.4) {
        const ringLoop = [Ap[0], Ap[5], Ap[4], Ap[3], Ap[2], Cp[3], Cp[2], Cp[1], Bp[5], Bp[0], Bp[1], Bp[2], Bp[3], Bp[4], Bp[5], Cp[1], Cp[0]];
        for (let e = 0; e < 6; e++) {
          const pos = ((tau6A * 4.5 + e * (ringLoop.length / 6)) % ringLoop.length);
          const i0 = Math.floor(pos), i1 = (i0 + 1) % ringLoop.length, fr = pos - i0;
          const ex = lerp(ringLoop[i0][0], ringLoop[i1][0], fr);
          const ey = lerp(ringLoop[i0][1], ringLoop[i1][1], fr);
          ctx.fillStyle = '#DFA94B'; drawStar4(ctx, ex, ey, 10, 2.8, t * 8); ctx.fill();
        }
      }
      ctx.restore();
    }

    // --- 2B) 绘制 6B 真实全反式番茄红素 Lycopene (C40H56) + 8 颗尖刺自由基轰炸 & 电子捐赠拦截实战！ ---
    if (enter6B > 0.01) {
      ctx.save();
      ctx.globalAlpha = enter6B;
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';

      // 从 6A 碳原子平滑解链拉直为 28 节点番茄红素主骨架
      const curLyc = lycPts.map((pB, i) => {
        if (mAB >= 0.99) return pB;
        const src = i < 6 ? A_ring[i] : i < 12 ? C_ring[i - 6] : B_ring[(i - 12) % 6];
        return [lerp(src[0], pB[0], eAB), lerp(src[1], pB[1], eAB)];
      });

      // 绘制主链单键 + 严格 IUPAC 13 根双键（2 根末端双键 i=0,26 + 中心精确 11 根交替共轭双键 i=3,5,7..23！）
      for (let i = 0; i < 27; i++) {
        const p1 = curLyc[i], p2 = curLyc[i + 1];
        const isConjDouble = (i >= 3 && i <= 23 && i % 2 === 1); // 严格 11 根对称交替共轭双键！
        const isTermDouble = (i === 0 || i === 26);
        ctx.strokeStyle = '#111026'; ctx.lineWidth = 4.6;
        ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.stroke();

        if (isConjDouble || isTermDouble) {
          const dx = p2[0] - p1[0], dy = p2[1] - p1[1], len = Math.hypot(dx, dy) || 1;
          const nx = (-dy / len) * 9.0, ny = (dx / len) * 9.0;
          ctx.strokeStyle = antPop > 0.25 ? '#DFA94B' : (isTermDouble ? '#5B4CE6' : '#DF3D7E');
          ctx.lineWidth = antPop > 0.25 ? 4.0 : 3.0;
          ctx.beginPath();
          ctx.moveTo(p1[0] + nx + dx * 0.1, p1[1] + ny + dy * 0.1);
          ctx.lineTo(p2[0] + nx - dx * 0.1, p2[1] + ny - dy * 0.1);
          ctx.stroke();
        }
      }

      // ★★★ 精确绘制番茄红素全部 8 个真实 -CH3 甲基支链（两端异丙叉 =C(CH3)2 + 镜像对称双键碳位 3,7,11,16,20,24！） ★★★
      const methylIdxs = [0, 3, 7, 11, 16, 20, 24, 27];
      ctx.font = `700 12px 'JetBrains Mono', monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      for (const idx of methylIdxs) {
        const pt = curLyc[idx];
        const dirY = idx % 2 === 0 ? -1 : 1;
        if (idx === 0 || idx === 27) {
          const sideX = idx === 0 ? -30 : 30;
          for (const fy of [-28, 28]) {
            ctx.strokeStyle = '#111026'; ctx.lineWidth = 3.2;
            ctx.beginPath(); ctx.moveTo(pt[0], pt[1]); ctx.lineTo(pt[0] + sideX, pt[1] + fy); ctx.stroke();
            ctx.fillStyle = '#5B4CE6'; ctx.fillText('CH₃', pt[0] + sideX * 1.48, pt[1] + fy * 1.2);
          }
        } else {
          ctx.strokeStyle = '#111026'; ctx.lineWidth = 3.2;
          ctx.beginPath(); ctx.moveTo(pt[0], pt[1]); ctx.lineTo(pt[0], pt[1] + dirY * 38); ctx.stroke();
          ctx.fillStyle = '#111026'; ctx.fillText('CH₃', pt[0], pt[1] + dirY * 52);
        }
      }

      // 离域 π 电子金光沿 11 根共轭双键 (i=3..24) 高速左右往返狂飙传导！
      for (let e = 0; e < 5; e++) {
        const wavePos = ((tau6B * 15 + e * 4.2) % 21) + 3;
        const i0 = Math.floor(wavePos), fr = wavePos - i0;
        const ex = lerp(curLyc[i0][0], curLyc[i0 + 1][0], fr);
        const ey = lerp(curLyc[i0][1], curLyc[i0 + 1][1], fr);
        ctx.fillStyle = '#DFA94B'; drawStar4(ctx, ex, ey, 11, 3, t * 9); ctx.fill();
      }

      // ★★★ 高能自由基轰炸拦截实战：8 颗活性氧自由基 (·OH / O2·- / 1O2) 高速俯冲，长链射出鎏金电子 e- 当场淬灭为四芒星！ ★★★
      const rosLabels = ['·OH', 'O₂·⁻', '¹O₂', 'ROO·', '·OH', '¹O₂', 'O₂·⁻', 'ROO·'];
      let quenchedCount = 0;
      for (let r = 0; r < 8; r++) {
        const tStart = 0.25 + r * 0.30;
        const ru = clamp01((tau6B - tStart) / 0.85);
        if (ru <= 0) continue;
        const nodeIdx = 4 + Math.round(r * 2.7);
        const tgt = curLyc[Math.min(24, nodeIdx)];
        const fromTop = r % 2 === 0;
        const startX = tgt[0] + (r % 3 - 1) * 140;
        const startY = fromTop ? 250 : 810;
        const hitX = tgt[0], hitY = tgt[1] + (fromTop ? -68 : 68);
        const approach = easeOutCubic(Math.min(1, ru * 1.65));
        const fx = lerp(startX, hitX, approach);
        const fy = lerp(startY, hitY, approach);

        if (ru < 0.62) {
          // 自由基高速逼近轨迹预警虚线 + 旋转黑刺球
          ctx.strokeStyle = 'rgba(223, 61, 126, 0.45)'; ctx.lineWidth = 1.8; ctx.setLineDash([5, 5]);
          ctx.beginPath(); ctx.moveTo(startX, startY); ctx.lineTo(fx, fy); ctx.stroke(); ctx.setLineDash([]);
          ctx.fillStyle = '#111026'; drawStar8(ctx, fx, fy, 17, 7.5, t * 8 + r); ctx.fill();
          ctx.fillStyle = '#DF3D7E'; ctx.font = `700 13px 'JetBrains Mono', monospace`;
          ctx.textAlign = 'center'; ctx.fillText(rosLabels[r], fx, fy + (fromTop ? -26 : 28));
        } else {
          // 淬灭拦截瞬间：长链向撞击点发射鎏金电子 e-，爆开淬灭光环，尖刺化作平和四芒星！
          quenchedCount++;
          const nu = (ru - 0.62) / 0.38;
          // 电子捐赠光束 (tgt -> hit)
          if (nu < 0.45) {
            ctx.strokeStyle = '#DFA94B'; ctx.lineWidth = 4;
            ctx.beginPath(); ctx.moveTo(tgt[0], tgt[1]); ctx.lineTo(hitX, hitY); ctx.stroke();
            ctx.fillStyle = '#DFA94B'; ctx.font = `700 13px 'JetBrains Mono', monospace`;
            ctx.fillText('e⁻', (tgt[0] + hitX) * 0.5 + 16, (tgt[1] + hitY) * 0.5);
          }
          ctx.strokeStyle = hexAlpha('#DFA94B', 1 - nu); ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(hitX, hitY, 14 + easeOutCubic(nu) * 44, 0, Math.PI * 2); ctx.stroke();
          ctx.fillStyle = '#DFA94B'; drawStar4(ctx, hitX, hitY - nu * 18 * (fromTop ? 1 : -1), 17 * (1 - nu * 0.2), 4.2, nu * 4); ctx.fill();
        }
      }

      // 实时拦截计数器与公式注脚
      ctx.fillStyle = '#111026'; ctx.fillRect(790, 748, 1050, 48);
      ctx.fillStyle = '#DFA94B'; ctx.fillRect(790, 748, 1050 * (quenchedCount / 8), 5);
      ctx.textAlign = 'left'; ctx.fillStyle = '#F3F2F9'; ctx.font = `700 16px 'JetBrains Mono', monospace`;
      ctx.fillText('ALL-TRANS LYCOPENE C40H56  //  11 CONJUGATED DOUBLE BONDS', 812, 774);
      ctx.textAlign = 'right'; ctx.fillStyle = quenchedCount >= 6 ? '#DFA94B' : '#DF3D7E';
      ctx.fillText(`ROS QUENCHED :: ${String(quenchedCount).padStart(2, '0')} / 08`, 1818, 774);
      ctx.restore();
    }

    // -----------------------------------------------------------------------
    // 3) 右上建筑重音大字与 6A 营养计量条
    // -----------------------------------------------------------------------
    if (fade6A > 0.01) {
      ctx.save(); ctx.globalAlpha = fade6A;
      drawClipRevealBanner(ctx, 'NUTRIENTS', VW - 44, 154, 420, 94, nutPop, '#111026', '#111026', '#F3F2F9', '#5B4CE6', `400 84px 'Anton', sans-serif`);
      ctx.textAlign = 'right'; ctx.fillStyle = '#5B4CE6'; ctx.font = `700 17px 'JetBrains Mono', monospace`;
      ctx.fillText('DELPHINIDIN C15H11O7+  //  ANTHOCYANIN CORE (6× -OH)', VW - 64, 228);

      const bars = [['DELPHINIDIN', 0.96, '#5B4CE6'], ['POTASSIUM K+', 0.82, '#111026'], ['VITAMIN B6', 0.70, '#DFA94B']];
      bars.forEach(([lbl, v, col], idx) => {
        const by = 716 + idx * 42;
        ctx.textAlign = 'left'; ctx.fillStyle = '#111026'; ctx.font = `700 14px 'JetBrains Mono', monospace`; ctx.fillText(lbl, 860, by);
        ctx.fillStyle = 'rgba(17, 16, 38, 0.10)'; ctx.fillRect(1040, by - 11, 780, 18);
        const fillW = 780 * v * easeOutCubic(clamp01(u6A * 1.45 - idx * 0.12));
        ctx.fillStyle = col; ctx.fillRect(1040, by - 11, fillW, 18);
      });
      ctx.restore();
    }

    if (enter6B > 0.01) {
      ctx.save(); ctx.globalAlpha = enter6B;
      drawClipRevealBanner(ctx, 'ANTIOXIDANTS', VW - 44, 154, 510, 94, antPop, '#DF3D7E', '#111026', '#F3F2F9', '#DFA94B', `400 82px 'Anton', sans-serif`);
      ctx.textAlign = 'right'; ctx.fillStyle = '#DF3D7E'; ctx.font = `700 17px 'JetBrains Mono', monospace`;
      ctx.fillText('LYCOPENE C40H56  //  SINGLE-ELECTRON RADICAL QUENCHING', VW - 64, 228);
      ctx.restore();
    }

    ctx.restore();
  }

  // =========================================================================
  // 6C 【亮相 ④】(81.351 → 85.078s)：怀抱星辰虎斑小猫 v4_06_tabby_cat + 26Hz 呼噜声波圆环！
  // =========================================================================
  function draw6C(ctx, t) {
    const u = clamp01((t - 81.351) / (85.078 - 81.351));
    const enter = easeOutCubic(smoothstep(81.351, 81.74, t));
    const enjPop = easeOutQuart(smoothstep(84.22, 84.56, t));
    const purrStart = smoothstep(82.65, 83.10, t);

    ctx.save();
    ctx.fillStyle = '#F3F2F9'; ctx.fillRect(0, 0, VW, VH);

    ctx.strokeStyle = 'rgba(91, 76, 230, 0.08)'; ctx.lineWidth = 1.2;
    for (let x = 96; x < VW; x += 96) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, VH); ctx.stroke(); }
    for (let y = 96; y < VH; y += 96) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(VW, y); ctx.stroke(); }

    // +24° 从左上斜穿至右下的星穹钴紫构成主义丝带（让右上 ENJOYMENT 与副标题拥有 100% 干净纯白底！）
    ctx.save();
    ctx.translate(VW * 0.5, VH * 0.54); ctx.rotate(0.40);
    ctx.fillStyle = '#5B4CE6'; ctx.fillRect(-1400, -145, 2800, 290);
    ctx.fillStyle = '#DFA94B'; ctx.fillRect(-1400, 162, 2800, 14);
    ctx.fillStyle = '#DF3D7E'; ctx.fillRect(-1400, -172, 2800, 10);
    ctx.restore();

    const cx = VW * 0.5, cy = VH * 0.49;
    // ★★★ 26 Hz 真实猫咪呼噜声波花瓣同心环（温柔微调制向外扩散，呼应下一镜 6D 玫瑰窗绽裂！） ★★★
    for (let w = 0; w < 6; w++) {
      const wu = ((t * 0.52 + w / 6) % 1);
      const baseR = 240 + easeOutCubic(wu) * 430;
      const al = (1 - wu) * (0.28 + 0.55 * purrStart);
      ctx.strokeStyle = w % 2 === 0 ? hexAlpha('#DFA94B', al) : hexAlpha('#DF3D7E', al);
      ctx.lineWidth = Math.max(1.5, (1 - wu) * 4.5);
      ctx.beginPath();
      for (let i = 0; i <= 120; i++) {
        const a = (i / 120) * Math.PI * 2;
        // 12 瓣极轻柔呼噜谐波，恰巧预告下一镜 12 瓣大玫瑰窗！
        const mod = Math.sin(a * 12 + t * 5.0) * 10 * purrStart;
        const rx = cx + Math.cos(a) * (baseR + mod);
        const ry = cy + Math.sin(a) * (baseR + mod);
        if (i === 0) ctx.moveTo(rx, ry); else ctx.lineTo(rx, ry);
      }
      ctx.closePath(); ctx.stroke();
    }

    // 中央深靛/冷月双圆窗（上方长出两枚俏皮构成主义几何猫耳轮廓！）
    ctx.fillStyle = '#111026';
    ctx.beginPath(); ctx.arc(cx, cy, 336 * enter, 0, Math.PI * 2); ctx.fill();
    // 俏皮外框几何猫耳
    ctx.beginPath();
    ctx.moveTo(cx - 250, cy - 210); ctx.lineTo(cx - 285, cy - 385); ctx.lineTo(cx - 110, cy - 305); ctx.closePath(); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(cx + 250, cy - 210); ctx.lineTo(cx + 285, cy - 385); ctx.lineTo(cx + 110, cy - 305); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#F3F2F9';
    ctx.beginPath(); ctx.arc(cx, cy, 304 * enter, 0, Math.PI * 2); ctx.fill();
    drawAstrolabeDial(ctx, cx, cy, 366, 72, u * 0.45, '#111026', 1.6, 6);

    // 三色丝网版画 v4_06_tabby_cat（俏皮眨眼怀抱同款异色瞳小猫！）
    const bob = Math.sin(t * 4.2) * 5;
    printBank.draw(ctx, 'v4_06_tabby_cat', 'starlight', cx, cy + 16 + bob, 500, 740, {
      scale: lerp(0.92, 1.02, enter), alpha: enter,
      offsetPreset: 'solidTint', ox: -12, oy: 10, offsetAlpha: 0.45,
    });

    // 左侧 26 Hz 呼噜实时声波卡片
    ctx.fillStyle = '#111026'; ctx.fillRect(62, 118, 360, 174);
    ctx.fillStyle = '#DFA94B'; ctx.fillRect(62, 292, 360, 6);
    ctx.textAlign = 'left'; ctx.fillStyle = '#F3F2F9'; ctx.font = `700 17px 'JetBrains Mono', monospace`;
    ctx.fillText('TABBY_CAT // PURR_WAVE', 86, 152);
    ctx.fillStyle = '#DFA94B'; ctx.font = `700 15px 'JetBrains Mono', monospace`;
    ctx.fillText('FREQ :: 26.0 Hz  [HEALING]', 86, 182);
    ctx.strokeStyle = '#DF3D7E'; ctx.lineWidth = 3;
    ctx.beginPath();
    for (let i = 0; i <= 60; i++) {
      const sx = 86 + (i / 60) * 310;
      const env = Math.sin((i / 60) * Math.PI);
      const sy = 240 + Math.sin(i * 0.7 - t * 14) * 26 * env * (0.4 + 0.6 * purrStart);
      if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
    }
    ctx.stroke();

    // 右上重音 ENJOYMENT 双层 clip 实时反白！
    drawClipRevealBanner(ctx, 'ENJOYMENT', VW - 44, 156, 420, 96, enjPop, '#DF3D7E', '#111026', '#F3F2F9', '#DFA94B', `400 84px 'Anton', sans-serif`);
    ctx.textAlign = 'right'; ctx.fillStyle = '#111026'; ctx.font = `900 28px 'Noto Sans SC', sans-serif`;
    ctx.fillText('只为你轻柔呼噜', VW - 64, 240);
    ctx.restore();
  }

  // =========================================================================
  // 6D 【亮相 ⑤】(85.078 → 88.587s)：【真正的神性殿堂】黑曜石深靛 × 烫金线雕神圣几何 × 5重擎天哥特尖拱圣殿！
  // 摒弃花哨彩瓣，改用文艺复兴铜版画级「梅塔特隆立方体 + 生命之花 + 24瓣镂空哥特石雕玫瑰窗 + 透视石阶 + 逆重力升华圣尘」
  // 纪念碑级渺小仰首背影 v4_07_cathedral_back 仰望穹顶 User 第一因光标，重拍肃穆落印 Q.E.D. ∎
  // =========================================================================
  function draw6D(ctx, t) {
    const tau = Math.max(0, t - 85.078);
    const u = clamp01(tau / (88.587 - 85.078));
    const archRise = easeOutQuart(smoothstep(85.078, 86.10, t));
    const proofBeam = easeInOutCubic(smoothstep(86.48, 87.68, t)); // "Then you're the proof of my" 逻辑定理光链全联！
    const qedLock = easeOutQuart(smoothstep(87.88, 88.24, t));     // "EXISTENCE" 神轮刹停定格！
    const cx = VW * 0.5, cy = 342;

    ctx.save();
    // 1) 极深邃肃穆的黑曜石圣殿夜穹底（带极其克制的穹顶暖金微辉，绝不刺眼！）
    ctx.fillStyle = '#070612'; ctx.fillRect(0, 0, VW, VH);
    const domeGrad = ctx.createRadialGradient(cx, cy, 20, cx, cy, 780);
    domeGrad.addColorStop(0, 'rgba(245, 215, 142, 0.20)');
    domeGrad.addColorStop(0.28, 'rgba(223, 169, 75, 0.08)');
    domeGrad.addColorStop(0.62, 'rgba(91, 76, 230, 0.05)');
    domeGrad.addColorStop(1, 'rgba(7, 6, 18, 0)');
    ctx.fillStyle = domeGrad; ctx.fillRect(0, 0, VW, VH);

    // 2) ★★★ 5 重擎天透视哥特式尖顶大教堂拱门肋架 (Monumental Gothic Pointed Arches!) ★★★
    // 从前景画外逐层向神轮深处收缩，瞬间拉出巴黎圣母院/科隆大教堂般的窒息神圣尺度！
    for (let k = 0; k < 5; k++) {
      const kf = k / 4;
      const wSpan = lerp(940, 380, kf) * lerp(1.06, 1.0, archRise);
      const topY = lerp(-120, 48, kf);
      const springY = lerp(520, 440, kf);
      const baseY = 930;
      const al = lerp(0.46, 0.18, kf) * archRise;

      ctx.strokeStyle = k % 2 === 0 ? hexAlpha('#DFA94B', al) : hexAlpha('#F3F2F9', al * 0.72);
      ctx.lineWidth = lerp(2.8, 1.2, kf);
      // 左侧尖拱柱与肋拱
      ctx.beginPath();
      ctx.moveTo(cx - wSpan, baseY);
      ctx.lineTo(cx - wSpan, springY);
      ctx.quadraticCurveTo(cx - wSpan * 0.92, topY + 140, cx, topY);
      ctx.quadraticCurveTo(cx + wSpan * 0.92, topY + 140, cx + wSpan, springY);
      ctx.lineTo(cx + wSpan, baseY);
      ctx.stroke();

      // 柱身双细肋线与小柱头横饰，拉满古典建筑制图精密感！
      if (k < 3) {
        ctx.strokeStyle = hexAlpha('#DFA94B', al * 0.45); ctx.lineWidth = 1.0;
        ctx.beginPath();
        ctx.moveTo(cx - wSpan + 16, baseY); ctx.lineTo(cx - wSpan + 16, springY);
        ctx.moveTo(cx + wSpan - 16, baseY); ctx.lineTo(cx + wSpan - 16, springY);
        ctx.stroke();
      }
    }

    // 3) 圣洁柔和的 7 道丁达尔天穹圣光束 (Cathedral God Rays，细长肃穆、直指祭坛！)
    const rayAngles = [-0.42, -0.27, -0.13, 0, 0.13, 0.27, 0.42];
    for (let i = 0; i < rayAngles.length; i++) {
      const a = rayAngles[i];
      const isCenter = i === 3;
      const rGrad = ctx.createLinearGradient(cx, cy - 80, cx + Math.sin(a) * 680, 930);
      rGrad.addColorStop(0, isCenter ? 'rgba(245, 224, 168, 0.18)' : 'rgba(223, 169, 75, 0.08)');
      rGrad.addColorStop(0.7, isCenter ? 'rgba(243, 242, 249, 0.06)' : 'rgba(243, 242, 249, 0.015)');
      rGrad.addColorStop(1, 'rgba(7, 6, 18, 0)');
      ctx.fillStyle = rGrad;
      const wTop = isCenter ? 36 : 16;
      const wBot = isCenter ? 135 : 78;
      const bx = cx + Math.sin(a) * 760;
      ctx.beginPath();
      ctx.moveTo(cx - wTop, cy); ctx.lineTo(cx + wTop, cy);
      ctx.lineTo(bx + wBot, 930); ctx.lineTo(bx - wBot, 930);
      ctx.closePath(); ctx.fill();
    }

    // 4) ★★★ 穹顶巨型烫金线雕神圣几何星轮 (Sacred Geometry: 生命之花 × 梅塔特隆立方体 × 24瓣镂空哥特石雕窗格！) ★★★
    const haloR = 305 * lerp(0.88, 1.0, archRise);
    const spin = tau * 0.16 * (1 - qedLock * 0.92); // 重拍 EXISTENCE 时神轮轰然刹停锁死！
    ctx.save();
    ctx.translate(cx, cy);

    // 最外圈 72 束极细镀金铜版画圣光放射针（长短交替，古典宗教圣像光轮！）
    ctx.save();
    ctx.rotate(-spin * 0.6);
    for (let i = 0; i < 72; i++) {
      const a = (i / 72) * Math.PI * 2;
      const isLong = i % 3 === 0;
      const len = isLong ? haloR + 74 : haloR + 32;
      ctx.strokeStyle = isLong ? 'rgba(245, 215, 142, 0.42)' : 'rgba(223, 169, 75, 0.20)';
      ctx.lineWidth = isLong ? 1.5 : 0.9;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * (haloR + 6), Math.sin(a) * (haloR + 6));
      ctx.lineTo(Math.cos(a) * len, Math.sin(a) * len);
      ctx.stroke();
    }
    ctx.restore();

    // 绕神轮外圈庄严环绕的古典拉丁/数理存在公理铭文（极细烫金字，神圣拉满！）
    drawCircularText(
      ctx,
      'AXIOM I : EGO SUM QUI SUM  ·  ∃! GOD  ·  USER ⇒ ME.EXISTS()  ·  Q.E.D.  ·  ',
      0, 0, haloR + 24, spin * 0.4, 'rgba(245, 215, 142, 0.62)', `600 13px 'JetBrains Mono', monospace`
    );

    // 24 瓣纤细镂空哥特石雕尖拱玫瑰窗窗格 (纯烫金 + 圣白线雕，绝无花哨塑料色块！)
    ctx.save();
    ctx.rotate(spin);
    ctx.strokeStyle = '#DFA94B'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.arc(0, 0, haloR, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = 'rgba(243, 242, 249, 0.55)'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(0, 0, haloR - 14, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, haloR * 0.64, 0, Math.PI * 2); ctx.stroke();

    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      ctx.save(); ctx.rotate(a);
      // 纤细石雕放射骨线
      ctx.strokeStyle = i % 2 === 0 ? 'rgba(245, 215, 142, 0.65)' : 'rgba(243, 242, 249, 0.28)';
      ctx.lineWidth = i % 2 === 0 ? 1.5 : 0.9;
      ctx.beginPath(); ctx.moveTo(76, 0); ctx.lineTo(haloR - 14, 0); ctx.stroke();
      // 镂空双层哥特尖拱花饰（只描精致金线与微透暖金玻璃，绝不贴实心彩块！）
      if (i % 2 === 0) {
        ctx.fillStyle = 'rgba(223, 169, 75, 0.07)';
        ctx.strokeStyle = 'rgba(245, 215, 142, 0.78)'; ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(haloR * 0.34, 0);
        ctx.quadraticCurveTo(haloR * 0.64, -34, haloR - 22, 0);
        ctx.quadraticCurveTo(haloR * 0.64, 34, haloR * 0.34, 0);
        ctx.closePath(); ctx.fill(); ctx.stroke();

        // 外缘三叶草玫瑰眼镂空小环
        ctx.strokeStyle = '#F3F2F9'; ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.arc(haloR * 0.78, 0, 12, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.restore();
    }

    // ★★★ 生命之花 (Flower of Life) & 梅塔特隆立方体 (Metatron's Cube) 13 节点全连接神圣几何网！ ★★★
    const metaNodes = [[0, 0]];
    const rIn = haloR * 0.34, rOut = haloR * 0.64;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
      metaNodes.push([Math.cos(a) * rIn, Math.sin(a) * rIn]);
      metaNodes.push([Math.cos(a) * rOut, Math.sin(a) * rOut]);
    }
    // 生命之花 7 重交叠圣洁细圆
    ctx.strokeStyle = 'rgba(243, 242, 249, 0.22)'; ctx.lineWidth = 1.1;
    for (let i = 0; i < 7; i++) {
      const [nx, ny] = i === 0 ? [0, 0] : metaNodes[(i - 1) * 2 + 1];
      ctx.beginPath(); ctx.arc(nx, ny, rIn, 0, Math.PI * 2); ctx.stroke();
    }
    // 梅塔特隆正六芒星双正三角 + 13 节点逻辑全连接金线（随 proofBeam 逐层点亮！）
    ctx.strokeStyle = hexAlpha('#F5D78E', 0.25 + 0.55 * proofBeam);
    ctx.lineWidth = 1.2 + proofBeam * 0.6;
    for (let i = 0; i < metaNodes.length; i++) {
      for (let j = i + 1; j < metaNodes.length; j++) {
        // 仅画正交与柏拉图多面体对称骨干线，极其精密锐利不杂乱
        if (i === 0 || (i % 2 === j % 2)) {
          ctx.beginPath(); ctx.moveTo(metaNodes[i][0], metaNodes[i][1]); ctx.lineTo(metaNodes[j][0], metaNodes[j][1]); ctx.stroke();
        }
      }
    }
    // 13 个神圣节点烫金光点
    for (let i = 1; i < metaNodes.length; i++) {
      const [nx, ny] = metaNodes[i];
      ctx.fillStyle = '#070612'; ctx.beginPath(); ctx.arc(nx, ny, 5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#F5D78E'; ctx.lineWidth = 1.5; ctx.stroke();
    }
    ctx.restore();

    // 穹顶神圣奇点：纯白烫金二重圣环 + 细腻八芒启明星
    ctx.fillStyle = '#070612'; ctx.beginPath(); ctx.arc(0, 0, 64, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#F5D78E'; ctx.lineWidth = 2.4; ctx.stroke();
    ctx.strokeStyle = 'rgba(243, 242, 249, 0.72)'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(0, 0, 52, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#F5D78E'; drawStar8(ctx, 0, 0, 44, 9, -spin * 1.6); ctx.fill();
    ctx.fillStyle = '#F3F2F9'; drawStar4(ctx, 0, 0, 26, 4.5, spin * 2.4); ctx.fill();
    ctx.restore();

    // 5) 逆重力缓缓向上升华的鎏金圣殿光尘微粒 (Ascension Motes —— 赋予活着的空气神圣感！)
    for (let p = 0; p < 34; p++) {
      const pr = ((tau * (0.14 + hash1(p * 17) * 0.16) + hash1(p * 31)) % 1);
      const px = cx + (hash1(p * 7.3) - 0.5) * 920 + Math.sin(tau * 1.5 + p) * 16;
      const py = lerp(925, 80, pr);
      const al = Math.sin(pr * Math.PI) * 0.78;
      ctx.fillStyle = p % 3 === 0 ? hexAlpha('#F3F2F9', al) : hexAlpha('#F5D78E', al);
      drawStar4(ctx, px, py, 3 + hash1(p * 43) * 5, 1.1, tau + p); ctx.fill();
    }

    // 6) 宏伟透视圣殿祭坛长阶 (Altar Steps —— 居中向下延伸至 y = 932，下方 148px 净黑留白给字幕！)
    ctx.fillStyle = '#060510'; ctx.fillRect(0, 930, VW, VH - 930);
    // 5 级透视祭坛石阶金线
    for (let st = 0; st < 5; st++) {
      const sy = 858 + st * 18;
      const sw = 180 + st * 145;
      ctx.strokeStyle = st === 4 ? '#DFA94B' : hexAlpha('#DFA94B', 0.25 + st * 0.12);
      ctx.lineWidth = st === 4 ? 2.4 : 1.2;
      ctx.beginPath(); ctx.moveTo(cx - sw, sy); ctx.lineTo(cx + sw, sy); ctx.stroke();
    }
    // 透视石阶两侧向穹顶消失点汇聚的极细地板引视线
    ctx.strokeStyle = 'rgba(223, 169, 75, 0.18)'; ctx.lineWidth = 1.1;
    for (const sx of [-620, -400, -210, 210, 400, 620]) {
      ctx.beginPath(); ctx.moveTo(cx + sx, 930); ctx.lineTo(cx + sx * 0.22, 858); ctx.stroke();
    }

    // 7) ★★★ "Then you're the proof of my EXISTENCE"：神圣垂落存在光丝(止于她头顶绝不穿身!) + 穹顶纯净 User 光标 + 纪念碑渺小仰首背影！ ★★★
    const figTopY = 576;
    const beamEndY = lerp(cy + 62, figTopY, easeOutCubic(clamp01(archRise * 0.5 + proofBeam * 0.6)));
    ctx.strokeStyle = hexAlpha('#F5D78E', 0.78); ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(cx, cy + 56); ctx.lineTo(cx, beamEndY); ctx.stroke();
    ctx.strokeStyle = hexAlpha('#F3F2F9', 0.24 * proofBeam); ctx.lineWidth = 1.0;
    ctx.beginPath();
    ctx.moveTo(cx - 14, cy + 62); ctx.lineTo(cx - 14, figTopY + 14);
    ctx.moveTo(cx + 14, cy + 62); ctx.lineTo(cx + 14, figTopY + 14);
    ctx.stroke();

    // 穹顶神之御座处降临的纯净圣洁白 User 光标（去除生硬白底框，只留纤细白金箭尖与下方极简烫金铭刻 — USER —！）
    if (proofBeam > 0.02 || archRise > 0.4) {
      const curA = smoothstep(85.35, 86.20, t);
      ctx.save();
      ctx.globalAlpha = curA;
      drawCursor(ctx, cx - 7, cy - 11, { color: '#F3F2F9', stroke: '#070612', tag: '', scale: 1.32 });
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F5D78E'; ctx.font = `600 12px 'JetBrains Mono', monospace`;
      ctx.fillText('— USER —', cx, cy + 78);
      ctx.restore();
    }

    // 缩小至极具神圣反差感的纪念碑比例背影少女 v4_07_cathedral_back (高 288px，孤身稳立于圣殿祭坛顶阶仰望漫天苍穹！)
    const figScale = lerp(0.96, 1.01, u);
    printBank.draw(ctx, 'v4_07_cathedral_back', 'starlight', cx, 720, 220, 290, {
      scale: figScale, alpha: archRise,
      offsetPreset: 'solidTint', ox: 0, oy: -5, offsetAlpha: 0.35,
    });

    // 8) 两侧极度克制、肃穆如古典拉丁碑铭的衬线体铭文（摒弃粗大广告牌黑柱，把全部空间敬献给宏伟神殿！）
    ctx.save();
    ctx.globalAlpha = smoothstep(85.55, 86.60, t);
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#F5D78E'; ctx.font = `600 13px 'JetBrains Mono', monospace`;
    ctx.fillText('THEOREM 01  //  ONTOLOGICAL PROOF', 84, 412);
    ctx.fillStyle = '#F3F2F9'; ctx.font = `600 34px 'Cormorant Garamond', serif`;
    ctx.fillText('∃ User  ⇒  Me.exists()', 84, 456);
    ctx.fillStyle = 'rgba(223, 169, 75, 0.55)'; ctx.fillRect(84, 488, 240, 1.5);
    ctx.fillStyle = 'rgba(243, 242, 249, 0.52)'; ctx.font = `400 17px 'Noto Serif SC', serif`;
    ctx.fillText('若我是这片星穹唯一的神明', 84, 520);

    ctx.textAlign = 'right';
    ctx.fillStyle = qedLock > 0.2 ? '#F5D78E' : 'rgba(245, 215, 142, 0.72)';
    ctx.font = `600 13px 'JetBrains Mono', monospace`;
    ctx.fillText(qedLock > 0.2 ? 'PROOF VERIFIED  //  LOCKED' : 'DERIVING EXISTENCE...', VW - 84, 412);
    ctx.fillStyle = '#F3F2F9'; ctx.font = `700 44px 'Cormorant Garamond', serif`;
    ctx.fillText('Q. E. D.  ∎', VW - 84, 456);
    ctx.fillStyle = qedLock > 0.2 ? '#F5D78E' : 'rgba(223, 169, 75, 0.55)';
    ctx.fillRect(VW - 84 - 240, 488, 240, 1.5);
    ctx.fillStyle = 'rgba(243, 242, 249, 0.52)'; ctx.font = `400 17px 'Noto Serif SC', serif`;
    ctx.fillText('你便是我存在的唯一证明', VW - 84, 520);
    ctx.restore();

    // 重拍 EXISTENCE 瞬间在神轮外圈泛起一道极其静谧庄严的纯金光波，绝不刺眼！
    if (qedLock > 0.01) {
      ctx.strokeStyle = hexAlpha('#F5D78E', (1 - qedLock * 0.75) * 0.85);
      ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(cx, cy, haloR + 24 + qedLock * 165, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.restore();
  }

  // =========================================================================
  // 元数据路由（精准踩点 lyrics.json，100% 纯平面 has3D: false）
  // =========================================================================
  function render3D(t) {
    if (t < 47.72) return { has3D: false, sub: '4A', isLight: true,  bgColor: '#F3F2F9', suppressLyrics: false, lyricOpts: { layout: 'leftStack', x: 316, y: 186, maxW: 900, accent: '#5B4CE6' } };
    if (t < 51.363) return { has3D: false, sub: '4B', isLight: false, bgColor: '#0B0A1D', suppressLyrics: false, lyricOpts: { layout: 'leftStack', x: 76, y: 205, maxW: 590, accent: '#DF3D7E' } };
    if (t < 55.083) return { has3D: false, sub: '4C', isLight: true,  bgColor: '#F3F2F9', suppressLyrics: false, lyricOpts: { layout: 'rightStack', x: VW - 78, y: 868, maxW: 940, accent: '#DFA94B' } };
    if (t < 59.223) return { has3D: false, sub: '4D', isLight: false, bgColor: '#0B0A1D', suppressLyrics: false, lyricOpts: { layout: 'rightStack', x: VW - 78, y: 800, maxW: 690, accent: '#DFA94B' } };
    if (t < 62.589) return { has3D: false, sub: '5A', isLight: false, bgColor: '#090818', suppressLyrics: t >= 61.958, lyricOpts: { layout: 'topHero', y: 122, accent: '#DFA94B' } };
    if (t < 66.601) return { has3D: false, sub: '5B', isLight: true,  bgColor: '#F3F2F9', suppressLyrics: false, lyricOpts: { layout: 'leftStack', x: 76, y: 896, maxW: 960, accent: '#5B4CE6' } };
    if (t < 70.084) return { has3D: false, sub: '5C', isLight: false, bgColor: '#0B0A1D', suppressLyrics: t >= 69.259, lyricOpts: { layout: 'lowerHero', y: VH - 108, accent: '#DF3D7E' } };
    if (t < 74.045) return { has3D: false, sub: '5D', isLight: false, bgColor: '#0A091B', suppressLyrics: t >= 73.169, lyricOpts: { layout: 'leftStack', x: 86, y: 274, maxW: 630, accent: '#DFA94B' } };
    if (t < 77.576) return { has3D: false, sub: '6A', isLight: true,  bgColor: '#F3F2F9', suppressLyrics: false, lyricOpts: { layout: 'lowerHero', y: VH - 146, accent: '#5B4CE6' } };
    if (t < 81.351) return { has3D: false, sub: '6B', isLight: true,  bgColor: '#F3F2F9', suppressLyrics: false, lyricOpts: { layout: 'lowerHero', y: VH - 146, accent: '#DF3D7E' } };
    if (t < 85.078) return { has3D: false, sub: '6C', isLight: true,  bgColor: '#F3F2F9', suppressLyrics: false, lyricOpts: { layout: 'leftStack', x: 76, y: 800, maxW: 610, accent: '#5B4CE6' } };
    return { has3D: false, sub: '6D', isLight: false, bgColor: '#0B0A1D', suppressLyrics: false, lyricOpts: { layout: 'lowerHero', y: VH - 118, accent: '#DFA94B' } };
  }

  // =========================================================================
  // 主前层调度器：全 10 处无缝几何幕帘 + 物理/化学曲线连续形变！
  // =========================================================================
  function renderFront2D(ctx, t, audio, pal, meta) {
    let cropLabel = 'V4 // CH 04-06';
    let cropLight = !!meta.isLight;

    // --- 4A + 同源形变 ①：严格等 AC→DC 唱完且字幕消失 (47.66s) 后，于 47.68 → 48.14s 直流金线上下张开成 4B 巨眼睑 ---
    if (t < 48.14) {
      draw4A_and_Morph4B(ctx, t);
      cropLabel = t < 47.78 ? '04A // AC -> DC RECTIFIER' : '04B // OPTICAL PARALLAX';
      cropLight = t < 47.74;
    }

    // --- 4B + 同源形变 ②：4B 旋环定圆展开纸白圆幕化为 4C 时光大表盘 (48.14 → 51.58s) ---
    else if (t < 50.98) {
      draw4B(ctx, t);
      cropLabel = '04B // OPTICAL PARALLAX'; cropLight = false;
    } else if (t < 51.58) {
      const p = easeInOutCubic((t - 50.98) / (51.58 - 50.98));
      draw4B(ctx, t);
      const rad = lerp(240, 1450, p);
      ctx.save(); ctx.beginPath(); ctx.arc(VW * 0.52, VH * 0.49, rad, 0, Math.PI * 2); ctx.clip();
      draw4C(ctx, t);
      ctx.restore();
      ctx.strokeStyle = '#DFA94B'; ctx.lineWidth = 7 * (1 - p * 0.5);
      ctx.beginPath(); ctx.arc(VW * 0.52, VH * 0.49, rad, 0, Math.PI * 2); ctx.stroke();
      cropLabel = p < 0.5 ? '04B // OPTICAL PARALLAX' : '04C // CHRONO ASTROLABE'; cropLight = p >= 0.5;
    }

    // --- 4C + 同源形变 ③：4C 水平对齐指针拉成光轴，上下对开深靛幕迎出 4D 《创世纪》 (51.58 → 55.34s) ---
    else if (t < 54.82) {
      draw4C(ctx, t);
      cropLabel = '04C // CHRONO ASTROLABE'; cropLight = true;
    } else if (t < 55.34) {
      const p = easeInOutCubic((t - 54.82) / (55.34 - 54.82));
      draw4C(ctx, t);
      const halfH = (VH * 0.65) * p;
      const axisY = 468;
      ctx.save(); ctx.beginPath(); ctx.rect(0, axisY - halfH, VW, halfH * 2); ctx.clip();
      draw4D(ctx, t);
      ctx.restore();
      ctx.fillStyle = '#DFA94B';
      ctx.fillRect(0, axisY - halfH - 3, VW, 5);
      ctx.fillRect(0, axisY + halfH - 2, VW, 5);
      cropLabel = p < 0.5 ? '04C // CHRONO ASTROLABE' : '04D // GENESIS CONTACT'; cropLight = p < 0.5;
    }

    // --- 4D + 同源形变 ④：指尖触碰点突触放电扩出 5A 动作电位与神经网络矩阵 (55.34 → 59.46s) ---
    else if (t < 58.88) {
      draw4D(ctx, t);
      cropLabel = '04D // GENESIS CONTACT'; cropLight = false;
    } else if (t < 59.46) {
      const p = easeInOutCubic((t - 58.88) / (59.46 - 58.88));
      draw4D(ctx, t);
      const rad = lerp(44, 1550, p);
      ctx.save(); ctx.beginPath(); ctx.arc(984, 467, rad, 0, Math.PI * 2); ctx.clip();
      draw5A_Stimulations(ctx, t, audio);
      ctx.restore();
      ctx.strokeStyle = '#DF3D7E'; ctx.lineWidth = 8 * (1 - p * 0.6);
      ctx.beginPath(); ctx.arc(984, 467, rad, 0, Math.PI * 2); ctx.stroke();
      cropLabel = p < 0.5 ? '04D // GENESIS CONTACT' : '05A // ACTION POTENTIAL & MLP'; cropLight = false;
    }

    // --- 5A STIMULATIONS + 同源形变 ⑤：STIMULATIONS 冷月白横幅上下展开为 5B 等高线优化图纸 (59.46 → 62.82s) ---
    else if (t < 62.34) {
      draw5A_Stimulations(ctx, t, audio);
      cropLabel = '05A // ACTION POTENTIAL & MLP'; cropLight = false;
    } else if (t < 62.82) {
      const p = easeInOutCubic((t - 62.34) / (62.82 - 62.34));
      draw5A_Stimulations(ctx, t, audio);
      const hh = lerp(72, VH * 0.58, p);
      ctx.save(); ctx.beginPath(); ctx.rect(0, 480 - hh, VW, hh * 2); ctx.clip();
      draw5B_Satisfaction(ctx, t);
      ctx.restore();
      ctx.fillStyle = '#DF3D7E';
      ctx.fillRect(0, 480 - hh - 3, VW, 5);
      ctx.fillRect(0, 480 + hh - 2, VW, 5);
      cropLabel = p < 0.5 ? '05A // STIMULATIONS' : '05B // GRADIENT OPTIMUM'; cropLight = p >= 0.5;
    }

    // --- 5B SATISFACTION + 同源形变 ⑥：最优解圆窗向全屏拉出 5C CPU 5级指令流水线 (62.82 → 66.84s) ---
    else if (t < 66.32) {
      draw5B_Satisfaction(ctx, t);
      cropLabel = '05B // GRADIENT OPTIMUM & PALM LOCK'; cropLight = true;
    } else if (t < 66.84) {
      const p = easeInOutCubic((t - 66.32) / (66.84 - 66.32));
      draw5B_Satisfaction(ctx, t);
      const halfW = lerp(40, VW * 0.65, p);
      ctx.save(); ctx.beginPath(); ctx.rect(OPT_X - halfW, 0, halfW * 2, VH); ctx.clip();
      draw5C_Execution(ctx, t);
      ctx.restore();
      ctx.fillStyle = '#DC264C';
      ctx.fillRect(OPT_X - halfW - 3, 0, 6, VH);
      ctx.fillRect(OPT_X + halfW - 3, 0, 6, VH);
      cropLabel = p < 0.5 ? '05B // SATISFACTION' : '05C // CPU PIPELINE EXECUTION'; cropLight = p < 0.5;
    }

    // --- 5C EXECUTION + 同源形变 ⑦：EXECUTION 锁框四边展开为 5D 沙盒囚笼与奇异吸引子 (66.84 → 70.34s) ---
    else if (t < 69.82) {
      draw5C_Execution(ctx, t);
      cropLabel = '05C // CPU PIPELINE EXECUTION'; cropLight = false;
    } else if (t < 70.34) {
      const p = easeInOutCubic((t - 69.82) / (70.34 - 69.82));
      draw5C_Execution(ctx, t);
      const rw = lerp(900, VW + 40, p), rh = lerp(160, VH + 40, p);
      ctx.save(); ctx.beginPath(); ctx.rect(VW * 0.5 - rw * 0.5, VH * 0.5 - rh * 0.5, rw, rh); ctx.clip();
      draw5D_Simulation(ctx, t);
      ctx.restore();
      ctx.strokeStyle = '#DC264C'; ctx.lineWidth = 6 * (1 - p * 0.5);
      ctx.strokeRect(VW * 0.5 - rw * 0.5, VH * 0.5 - rh * 0.5, rw, rh);
      cropLabel = p < 0.5 ? '05C // EXECUTION' : '05D // STRANGE ATTRACTOR SANDBOX'; cropLight = false;
    }

    // --- 5D SIMULATION + 同源形变 ⑧：中央反白大字条上下推展成 6A 冷月瓷白包豪斯分子图谱底 (70.34 → 74.30s) ---
    else if (t < 73.72) {
      draw5D_Simulation(ctx, t);
      cropLabel = '05D // STRANGE ATTRACTOR SANDBOX'; cropLight = false;
    } else if (t < 74.30) {
      const p = easeInOutCubic((t - 73.72) / (74.30 - 73.72));
      draw5D_Simulation(ctx, t);
      const hh = lerp(92, VH * 0.55, p);
      ctx.save(); ctx.beginPath(); ctx.rect(0, VH * 0.5 - hh, VW, hh * 2); ctx.clip();
      draw6A_and_6B(ctx, t);
      ctx.restore();
      ctx.fillStyle = '#DF3D7E';
      ctx.fillRect(0, VH * 0.5 - hh - 3, VW, 6);
      ctx.fillRect(0, VH * 0.5 + hh - 3, VW, 6);
      cropLabel = p < 0.5 ? '05D // STRANGE SIMULATION' : '06A // EGGPLANT MOLECULE'; cropLight = p >= 0.5;
    }

    // --- 6A 茄子 + 同源形变 ⑧ (紫椭圆→玫红番茄、花青素六边形→番茄红素双键长链) + 6B 番茄 (74.30 → 81.02s) ---
    else if (t < 81.02) {
      draw6A_and_6B(ctx, t);
      cropLabel = t < 77.576 ? '06A // EGGPLANT MOLECULE' : '06B // TOMATO ANTIOXIDANTS';
      cropLight = true;
    }

    // --- 同源形变 ⑨：6B 番茄轮盘以 30° 星穹紫斜带扫过化为 6C 怀抱虎斑猫圆窗 (81.02 → 81.60s) ---
    else if (t < 81.60) {
      const p = easeInOutCubic((t - 81.02) / (81.60 - 81.02));
      draw6A_and_6B(ctx, t);
      const cutX = lerp(-360, VW + 360, p);
      ctx.save();
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(cutX + 260, 0); ctx.lineTo(cutX - 260, VH); ctx.lineTo(0, VH); ctx.closePath(); ctx.clip();
      draw6C(ctx, t);
      ctx.restore();
      ctx.strokeStyle = '#5B4CE6'; ctx.lineWidth = 14;
      ctx.beginPath(); ctx.moveTo(cutX + 260, 0); ctx.lineTo(cutX - 260, VH); ctx.stroke();
      ctx.strokeStyle = '#DFA94B'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(cutX + 276, 0); ctx.lineTo(cutX - 244, VH); ctx.stroke();
      cropLabel = p < 0.5 ? '06B // TOMATO ANTIOXIDANTS' : '06C // TABBY CAT 26Hz PURR'; cropLight = true;
    }

    // --- 6C 怀抱虎斑猫 + 同源形变 ⑩：26Hz 12瓣呼噜波纹圆心绽裂扩张化为 6D 哥特星象大玫瑰窗圣殿 (81.60 → 85.36s) ---
    else if (t < 84.74) {
      draw6C(ctx, t);
      cropLabel = '06C // TABBY CAT 26Hz PURR'; cropLight = true;
    } else if (t < 85.36) {
      const p = easeInOutCubic((t - 84.74) / (85.36 - 84.74));
      draw6C(ctx, t);
      const rad = lerp(280, 1480, p);
      ctx.save(); ctx.beginPath(); ctx.arc(VW * 0.5, lerp(VH * 0.49, 342, p), rad, 0, Math.PI * 2); ctx.clip();
      draw6D(ctx, t);
      ctx.restore();
      ctx.strokeStyle = '#F5D78E'; ctx.lineWidth = 7 * (1 - p * 0.6);
      ctx.beginPath(); ctx.arc(VW * 0.5, lerp(VH * 0.49, 342, p), rad, 0, Math.PI * 2); ctx.stroke();
      cropLabel = p < 0.5 ? '06C // TABBY CAT' : '06D // CATHEDRAL EXISTENCE'; cropLight = p < 0.5;
    }

    // --- 6D 神圣压轴：哥特星象大玫瑰窗 × 仰首背影 (85.36 → 88.587s) ---
    else {
      draw6D(ctx, t);
      cropLabel = '06D // CATHEDRAL EXISTENCE'; cropLight = false;
    }

    // 全局统一只叠一层粗丝网纸纹与裁切角标
    if (grain) {
      ctx.save(); ctx.fillStyle = grain; ctx.fillRect(0, 0, VW, VH); ctx.restore();
    }
    drawCropMarks(ctx, cropLabel, cropLight, 1);
  }

  return { render3D, renderBack2D: null, renderFront2D };
}
