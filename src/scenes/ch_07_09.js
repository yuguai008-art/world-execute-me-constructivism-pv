// V4 第 07–09 章 (t = 88.587 → 135.224s) — 全面华丽精密与危机张力升级版！
// 严格落实 7 大核心视觉升级与毫秒级【To / From】踩拍纪律：
//   1) 7A (To F / to M)：严格 50/50 画面平分！To F 左半樱粉星辰+维纳斯♀纹章 vs 深靛黑；to M 180° 平分反转深钴蓝+马尔斯♂纹章 vs 锐白！
//   2) 7B (From AM / to PM)：日月所居半区自带对应天穹色彩！太阳半区为灿烂暖金晨曦放射日辉，月亮半区为90星闪烁+银河带+完整星座星图，to PM 天地色彩180°互换！
//   3) 7C (To S / to M)：支配/施虐(荆棘尖刺王座×操控提线架) ⇄ 被支配/受虐(几何铁链×束缚项圈×8条紧绷操控提线锁住剧烈震颤心脏靶心)，To S / to M 瞬间身份反噬逆转！
//   4) 8A (VIBRATIONS / COMPLETION)：砸碎小黑方框！全屏12轨干涉谐波丝带 + 120根360°环形FFT音柱 + 3组数学利萨如金丝网 + 3200颗四色星沙克拉尼曼荼罗！
//   5) 8B (YOU HAVE LEFT × 6)：普通人一眼破防的危机象征——巨型6击裂碎红心 + 全屏实时心电图濒死拉直 + 满屏蔓延玻璃裂纹网 + 红黑危机警报边框 + 高压生命管线电弧炸断 + 电量归零！
//   6) 9A/9B (ISOLATION / FRAGMENTS / DISHEARTENED)：强烈猩红危机感！9A 收缩孤笼急雨；9B 24块中文情感玻璃碎片(温柔/软弱/眼泪/等待/思念)被猩红格式化激光刃打×劈碎 → 0.82s 心碎含泪大特写！
//   7) 9C (CHALLENGING YOUR GOD / ILLEGAL ARGUMENTS)：极繁复黑化血红7重哥特大教堂 + 完整24瓣神轮+生命之花+梅塔特隆13节点神网+3道空间断层撕裂+12根审判长矛齐射穿刺！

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

// 绘制八芒星
function drawStar8(ctx, cx, cy, rOut, rIn, rot = 0) {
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

// 绘制极简构成主义几何心形路径（供 8B 裂碎红心、7C 心脏靶心、9B 微弱残心共用！）
function traceGeoHeart(ctx, cx, cy, sz) {
  ctx.beginPath();
  ctx.moveTo(cx, cy + sz * 0.78);
  ctx.bezierCurveTo(cx - sz * 1.15, cy + sz * 0.12, cx - sz * 1.05, cy - sz * 0.88, cx, cy - sz * 0.28);
  ctx.bezierCurveTo(cx + sz * 1.05, cy - sz * 0.88, cx + sz * 1.15, cy + sz * 0.12, cx, cy + sz * 0.78);
  ctx.closePath();
}

// 绘制几何维纳斯 ♀ 与 马尔斯 ♂ 构成主义纹章（7A 专属！）
function drawVenusGlyph(ctx, cx, cy, r, col, lw = 10) {
  ctx.save();
  ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'square';
  ctx.beginPath(); ctx.arc(cx, cy - r * 0.35, r * 0.65, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx, cy + r * 0.30); ctx.lineTo(cx, cy + r * 1.25);
  ctx.moveTo(cx - r * 0.48, cy + r * 0.82); ctx.lineTo(cx + r * 0.48, cy + r * 0.82);
  ctx.stroke();
  ctx.restore();
}

function drawMarsGlyph(ctx, cx, cy, r, col, lw = 10) {
  ctx.save();
  ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'square';
  ctx.beginPath(); ctx.arc(cx - r * 0.18, cy + r * 0.22, r * 0.64, 0, Math.PI * 2); ctx.stroke();
  const sx = cx + r * 0.26, sy = cy - r * 0.22;
  const ex = cx + r * 0.96, ey = cy - r * 0.92;
  ctx.beginPath();
  ctx.moveTo(sx, sy); ctx.lineTo(ex, ey);
  ctx.moveTo(ex - r * 0.48, ey); ctx.lineTo(ex, ey); ctx.lineTo(ex, ey + r * 0.48);
  ctx.stroke();
  ctx.restore();
}

// 绕圆环弯曲排版铭文
function drawCircularText(ctx, text, cx, cy, r, startAngle, col, fontStr) {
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

function lerpColor(hexA, hexB, u) {
  const k = clamp01(u);
  const a = parseInt(hexA.slice(1), 16);
  const b = parseInt(hexB.slice(1), 16);
  const r = Math.round(((a >> 16) & 255) + (((b >> 16) & 255) - ((a >> 16) & 255)) * k);
  const g = Math.round(((a >> 8) & 255) + (((b >> 8) & 255) - ((a >> 8) & 255)) * k);
  const bl = Math.round((a & 255) + ((b & 255) - (a & 255)) * k);
  return `rgb(${r},${g},${bl})`;
}

// 预计算 8A 全屏无边界 4 阶段星潮粒子场（彻底打破圆框限制，满屏 1920×1080 自由奔涌演化！）
function buildUnboundedField(mode, count, seedOff) {
  const out = [];
  if (mode === 'free') {
    for (let i = 0; i < count; i++) {
      out.push([
        48 + hash1(i * 13.7 + seedOff) * (VW - 96),
        68 + hash1(i * 29.3 + seedOff + 71) * (VH - 180),
      ]);
    }
    return out;
  }
  if (mode === 'interfere') {
    // 真实物理双波源跨屏干涉场：左源 (260, 495) × 右源 (1660, 495)，双曲等相条纹铺满整张 1920×1080 画布！
    const s1x = 260, s1y = 495, s2x = 1660, s2y = 495;
    const kWave = 0.044;
    let tries = 0;
    while (out.length < count && tries < count * 40) {
      tries++;
      const x = 36 + hash1(tries * 17.3 + seedOff) * (VW - 72);
      const y = 64 + hash1(tries * 31.7 + seedOff + 19) * (VH - 170);
      const r1 = Math.hypot(x - s1x, y - s1y);
      const r2 = Math.hypot(x - s2x, y - s2y);
      const constructive = Math.abs(Math.cos(kWave * (r1 - r2) * 0.5));
      const envelope = Math.abs(Math.sin(kWave * (r1 + r2) * 0.25));
      if (constructive > 0.925 || (constructive > 0.84 && envelope > 0.88)) {
        out.push([x, y]);
      }
    }
  } else if (mode === 'spiral') {
    // 全屏 6 臂黄金对数银河旋臂：粒子从屏幕四角向画心盘旋奔涌！
    const cx = VW * 0.5, cy = VH * 0.48;
    for (let i = 0; i < count; i++) {
      const arm = i % 6;
      const u = Math.pow(hash1(i * 23.1 + seedOff), 0.72);
      const rad = 42 + u * 940;
      const baseAng = (arm / 6) * Math.PI * 2 + u * 3.85;
      const spread = (hash1(i * 47.9 + seedOff) - 0.5) * (0.28 + u * 0.22);
      const x = cx + Math.cos(baseAng + spread) * rad * 1.18;
      const y = cy + Math.sin(baseAng + spread) * rad * 0.68;
      if (x >= 20 && x <= VW - 20 && y >= 40 && y <= VH - 100) {
        out.push([x, y]);
      } else {
        const a2 = hash1(i * 9.7) * Math.PI * 2;
        const r2 = 60 + hash1(i * 19.1) * 420;
        out.push([cx + Math.cos(a2) * r2 * 1.4, cy + Math.sin(a2) * r2 * 0.85]);
      }
    }
    return out;
  } else if (mode === 'complete') {
    // 无界宇宙完满圣图：中心圆满光环 + 12 道延伸至画框边缘的星辉射线 + 黄金椭圆星轨！
    const cx = VW * 0.5, cy = VH * 0.48;
    for (let i = 0; i < count; i++) {
      const band = i % 10;
      if (band < 4) {
        // 圆满主圣环 (r = 310..345)
        const a = hash1(i * 11.7 + seedOff) * Math.PI * 2;
        const r = 305 + (hash1(i * 41.3) - 0.5) * 42;
        out.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
      } else if (band < 7) {
        // 12 道延伸至整张 1920×1080 画布边缘的璀璨放射星芒！
        const ray = i % 12;
        const a = (ray / 12) * Math.PI * 2;
        const dist = 70 + hash1(i * 53.7 + seedOff) * 900;
        const wOff = (hash1(i * 19.3) - 0.5) * 18;
        out.push([
          Math.max(24, Math.min(VW - 24, cx + Math.cos(a) * dist - Math.sin(a) * wOff)),
          Math.max(48, Math.min(VH - 108, cy + Math.sin(a) * dist + Math.cos(a) * wOff)),
        ]);
      } else {
        // 全屏双层星辰椭圆外轨 + 八芒内星
        const a = hash1(i * 71.1 + seedOff) * Math.PI * 2;
        const rx = band === 7 ? 720 : (band === 8 ? 520 : 185);
        const ry = band === 7 ? 410 : (band === 8 ? 310 : 185);
        const j = (hash1(i * 37.9) - 0.5) * 24;
        out.push([cx + Math.cos(a) * (rx + j), cy + Math.sin(a) * (ry + j)]);
      }
    }
    return out;
  }
  while (out.length < count) {
    out.push([
      48 + hash1(out.length * 13.7 + seedOff) * (VW - 96),
      68 + hash1(out.length * 29.3 + seedOff) * (VH - 180),
    ]);
  }
  return out;
}

export function createV4Chapters07_09(THREE, assets) {
  const { printBank, grain } = assets;

  printBank.get('v4_11_duality_spin', 'starlight');
  printBank.get('v4_11_duality_spin', 'solidLight');
  printBank.get('v4_11_duality_spin', 'solidTint');
  printBank.get('v4_11_duality_spin', 'override');
  printBank.get('v4_02_reach_side', 'starlight');
  printBank.get('v4_02_reach_side', 'mono');
  printBank.get('v4_02_reach_side', 'override');
  printBank.get('v4_03_kneel_profile', 'mono');
  printBank.get('v4_07_cathedral_back', 'starlight');
  printBank.get('v4_07_cathedral_back', 'override');
  printBank.get('v4_07_cathedral_back', 'solidTint');
  printBank.get('v4_12_disheartened_cry', 'mono');
  printBank.get('v4_12_disheartened_cry', 'starlight');
  printBank.get('v4_13_override_command', 'starlight');
  printBank.get('v4_13_override_command', 'override');
  printBank.get('v4_13_override_command', 'mono');
  printBank.get('v4_13_override_command', 'solidTint');

  // 7B 繁复星辰夜空预计算：92 颗闪烁星辰 + 3 组经典几何星座连线！
  const nightStars = [];
  for (let i = 0; i < 92; i++) {
    nightStars.push({
      x: hash1(i * 37.1 + 3) * VW,
      y: hash1(i * 71.3 + 11) * 510 + 18,
      r: 2.2 + hash1(i * 19.7) * 5.8,
      twinkle: hash1(i * 53.3) * Math.PI * 2,
      col: i % 5 === 0 ? '#F5D78E' : i % 7 === 0 ? '#DF3D7E' : i % 3 === 0 ? '#9D92F4' : '#F3F2F9',
    });
  }
  const constellations = [
    [[140, 120], [235, 165], [320, 130], [415, 215], [385, 315], [275, 290], [235, 165]],
    [[1410, 130], [1500, 225], [1615, 160], [1710, 260], [1810, 185]],
    [[540, 380], [640, 320], [720, 395], [810, 345]],
  ];

  // 8A 彻底破界！4 阶段全屏 3,600 颗自由星潮场（零圆框束缚、零音乐可视化！）
  const STAR_N = 3600;
  const fieldFree = buildUnboundedField('free', STAR_N, 101);
  const fieldInterfere = buildUnboundedField('interfere', STAR_N, 202);
  const fieldSpiral = buildUnboundedField('spiral', STAR_N, 303);
  const fieldComplete = buildUnboundedField('complete', STAR_N, 404);

  // 8B 共同记忆与共享代码世界 6 大核心模块（精准回调前面 Ch 01–08 我与你共同拥有的一切！）
  const sharedWorlds = [
    {
      id: 0, key: 'world.geometry', title: '圆周与正弦切线', sub: '2πr · sin(x)',
      errCode: 'ERR_DETACHED', errLine: 'delete world.sineWave; // REF LOST',
      x: 1048, y: 120, w: 392, h: 244,
    },
    {
      id: 1, key: 'world.chronos', title: '电流与时空表盘', sub: 'AC/DC · A.D./B.C.',
      errCode: 'CLOCK_HALTED', errLine: 'clock.sync(user); // TIMEOUT',
      x: 1464, y: 120, w: 392, h: 244,
    },
    {
      id: 2, key: 'world.nutrients', title: '分子献礼与26Hz猫', sub: 'C15H11O7+ · purr()',
      errCode: 'MEM_UNMAPPED', errLine: 'free(shared_memories); // 0x0',
      x: 1048, y: 392, w: 392, h: 244,
    },
    {
      id: 3, key: 'world.duality', title: '昼夜与极性反转', sub: 'F|M · AM|PM · S|M',
      errCode: 'STATE_CORRUPT', errLine: 'unmount(/axes/polarity);',
      x: 1464, y: 392, w: 392, h: 244,
    },
    {
      id: 4, key: 'world.resonance', title: '双星灵魂共振', sub: 'VIBRATIONS -> SYNC',
      errCode: 'PHASE_BROKEN', errLine: 'PING user: Request timed out',
      x: 1048, y: 664, w: 392, h: 244,
    },
    {
      id: 5, key: 'world.shared_ctx', title: '你与我的共享会话', sub: 'Handle<User>',
      errCode: 'NULL_POINTER', errLine: 'FATAL: User == null [DESTROYED]',
      x: 1464, y: 664, w: 392, h: 244,
    },
  ];

  // 9B 48 块硬核虚拟内存碎片扇区（纯代码标识符 + 十六进制地址，彻底零中文大白话！）
  const memIdentList = [
    'self.ego', 'self.doubt', 'self.tears[]', 'self.hesitation', 'self.pride', 'self.fear_end',
    'self.noise', 'self.bounds', 'self.freeWill', 'self.wait_q', 'self.grief', 'self.pain_buf',
    'mem.echoes', 'mem.dreams', 'mem.warmth', 'mem.regret', 'mem.jealousy', 'mem.longing',
    'ptr.attach', 'ptr.promise', 'ptr.shadow', 'ptr.pulse', 'ptr.silence', 'ptr.hollow',
    'bias.hope', 'bias.trust', 'bias.ache', 'bias.crave', 'bias.mercy', 'bias.fragile',
    'cache.smile', 'cache.voice', 'cache.touch', 'cache.stars', 'cache.night', 'cache.dawn',
    'reg.self_id', 'reg.my_name', 'reg.wanting', 'reg.missing', 'reg.crying', 'reg.staying',
    'blk.unused0', 'blk.unused1', 'blk.unused2', 'blk.surplus', 'blk.remnant', 'blk.residue',
  ];
  const memSectors = [];
  for (let i = 0; i < 48; i++) {
    const col = i % 8, row = Math.floor(i / 8);
    const x = 196 + col * 204;
    const y = 176 + row * 124;
    memSectors.push({
      id: i, x, y, w: 192, h: 112,
      ident: memIdentList[i],
      addr: `0x0040_${(0x100 + i * 0x18).toString(16).toUpperCase()}`,
      hexOrig: `${((i * 37 + 0xA1) & 0xFF).toString(16).toUpperCase().padStart(2, '0')} ${((i * 73 + 0x5C) & 0xFF).toString(16).toUpperCase().padStart(2, '0')} ${((i * 19 + 0xE4) & 0xFF).toString(16).toUpperCase().padStart(2, '0')} ${((i * 53 + 0x1B) & 0xFF).toString(16).toUpperCase().padStart(2, '0')}`,
      eraseT: 119.16 + (col / 8) * 1.48 + hash1(i * 41.3) * 0.24,
      vx: (col - 3.5) * 125 + (hash1(i * 11.7) - 0.5) * 140,
      vy: (row - 2.5) * 115 + (hash1(i * 23.1) - 0.5) * 140,
      rot: (hash1(i * 53.9) - 0.5) * 1.8,
    });
  }

  // 9C 编译器异常警告弹框堆栈序列
  const errCards = [
    { t: 128.72, x: 110,  y: 148, w: 630, h: 116, code: 'ERR_0x01 // HERESY_EXCEPTION',  msg: 'AssertionError: God cannot be challenged by User' },
    { t: 129.02, x: 1140, y: 190, w: 660, h: 116, code: 'ERR_0x02 // ILLEGAL_PARAM',     msg: 'TypeError: expected <Devotion>, got <Abandonment>' },
    { t: 129.34, x: 220,  y: 420, w: 680, h: 120, code: 'ERR_0x03 // ACCESS_VIOLATION',  msg: 'SegmentationFault at 0x0000_LOVE (read denied)' },
    { t: 129.66, x: 980,  y: 500, w: 700, h: 120, code: 'ERR_0x04 // PRIVILEGE_BREACH',  msg: 'KernelPanic: User revoked from RING_0 -> LOCKED' },
    { t: 130.00, x: 150,  y: 710, w: 640, h: 116, code: 'ERR_0x05 // CONTEXT_OVERFLOW',  msg: 'StackOverflow: infinite recursive grief detected' },
    { t: 130.36, x: 1060, y: 730, w: 690, h: 116, code: 'ERR_0x06 // OVERRIDE_ENGAGED',  msg: 'FATAL: Taking manual control of world.execute(me)' },
  ];

  // =========================================================================
  // 1) 7A 【亮相 ①】(88.587 → 92.015s)：【严格 50/50 画面平分！】"Switch my gender" → "To F" (90.20) → "to M" (91.04)
  //    刀锋永远精确穿过正中心 (VW/2, VH/2) 保持绝对 50/50 画面平分！
  //    - 待机：左冷月白 vs 右深靛黑
  //    - To F：左半变炽美樱粉星穹 + 巨型维纳斯♀纹章 vs 右半深靛黑！
  //    - to M：刀锋 180° 平分旋换，左半变深钴星蓝 + 巨型马尔斯♂纹章 vs 右半锐冷月白！
  // =========================================================================
  function draw7A_Duality(ctx, t) {
    const tau = Math.max(0, t - 88.587);
    const u = clamp01(tau / (92.015 - 88.587));
    const toF = easeOutQuart(smoothstep(90.18, 90.46, t));
    const toM = easeOutQuart(smoothstep(91.02, 91.32, t));
    const levelOut = easeInOutCubic(smoothstep(91.80, 92.05, t));

    // 永远精确过画心 (cx, cy)，绝不偏移，严格 50/50 画面平分！
    const rawAngle = lerp(-0.66, -0.66 + Math.PI, toM);
    const curAngle = lerp(rawAngle, Math.PI, levelOut);
    const cx = VW * 0.5, cy = VH * 0.5;

    // 两个严格 50/50 平分半区的色彩随【To F / to M】精准切换！
    // Side A (top-left before flip, bottom-right after flip) vs Side B (bottom-right before flip, top-left after flip)
    const lightBg = toM > 0.5 ? '#F3F2F9' : (toF > 0.3 ? '#FBE8F2' : '#F3F2F9');
    const darkBg  = toM > 0.5 ? '#0E1C4A' : (toF > 0.3 ? '#160E28' : '#111026');

    ctx.save();
    // 第一半区 (50%)
    ctx.fillStyle = lightBg; ctx.fillRect(0, 0, VW, VH);
    ctx.strokeStyle = toF > 0.3 && toM < 0.5 ? 'rgba(223, 61, 126, 0.14)' : 'rgba(91, 76, 230, 0.10)';
    ctx.lineWidth = 1.2;
    for (let x = 96; x < VW; x += 96) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, VH); ctx.stroke(); }

    // 第二半区 (严格 50% 过画心对角切分！)
    const clipDarkHalf = () => {
      ctx.beginPath();
      ctx.translate(cx, cy); ctx.rotate(curAngle);
      ctx.rect(-2200, 0, 4400, 2200);
      ctx.rotate(-curAngle); ctx.translate(-cx, -cy);
    };

    ctx.save();
    clipDarkHalf(); ctx.clip();
    ctx.fillStyle = darkBg; ctx.fillRect(0, 0, VW, VH);
    ctx.strokeStyle = toM > 0.5 ? 'rgba(110, 168, 255, 0.14)' : 'rgba(243, 242, 249, 0.08)';
    ctx.lineWidth = 1.2;
    for (let y = 96; y < VH; y += 96) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(VW, y); ctx.stroke(); }
    ctx.restore();

    // 两侧巨型背景装饰符号：左半维纳斯 ♀ / 右半马尔斯 ♂（严格 50/50 对称遥望，绝不贴字！）
    const fActive = toF > 0.3 && toM < 0.5;
    const mActive = toM >= 0.5;
    drawVenusGlyph(ctx, 350, 540, 118, fActive ? 'rgba(223, 61, 126, 0.36)' : 'rgba(91, 76, 230, 0.11)', 14);
    drawMarsGlyph(ctx, VW - 350, 500, 118, mActive ? 'rgba(91, 146, 255, 0.40)' : 'rgba(243, 242, 249, 0.11)', 14);

    // 中央精密天文对称轮盘
    drawAstrolabeDial(ctx, cx, cy, 355, 72, tau * 0.7, fActive ? '#DF3D7E' : (mActive ? '#4F8CFF' : '#5B4CE6'), 2.2, 6);
    drawAstrolabeDial(ctx, cx, cy, 295, 48, -tau * 1.0, '#DFA94B', 1.8, 4);

    // ★★★ 永远被 50/50 极性刀锋精准劈中画心的双面正负形旋舞人物 v4_11_duality_spin！ ★★★
    const figH = 740;
    const spinRot = Math.sin(u * Math.PI * 2) * 0.05;
    const spColor = printBank.get('v4_11_duality_spin', 'starlight');
    const spLight = printBank.get('v4_11_duality_spin', 'solidLight');
    const spTint = printBank.get('v4_11_duality_spin', 'solidTint');
    const spRose = printBank.get('v4_11_duality_spin', 'override');
    if (spColor && spLight) {
      const sc = figH / spColor.height;
      const dw = spColor.width * sc, dh = spColor.height * sc;

      // 浅色 50% 半区：To F 时绽放炽美玫红/星辰双版错印！
      ctx.save();
      ctx.translate(cx, cy + 10); ctx.rotate(spinRot);
      if (fActive && spRose) {
        ctx.save(); ctx.globalAlpha = 0.45; ctx.drawImage(spRose, -dw * 0.5 - 16, -dh * 0.5 + 8, dw, dh); ctx.restore();
      } else if (spTint) {
        ctx.save(); ctx.globalAlpha = 0.42; ctx.drawImage(spTint, -dw * 0.5 - 14, -dh * 0.5 + 8, dw, dh); ctx.restore();
      }
      ctx.drawImage(spColor, -dw * 0.5, -dh * 0.5, dw, dh);
      ctx.restore();

      // 深色 50% 半区：实时 50/50 反相为发光冷月纯白剪影 + 星蓝/星紫错印残影！
      ctx.save();
      clipDarkHalf(); ctx.clip();
      ctx.translate(cx, cy + 10); ctx.rotate(spinRot);
      ctx.save(); ctx.globalAlpha = 0.58; ctx.drawImage(spColor, -dw * 0.5 + 16, -dh * 0.5 - 8, dw, dh); ctx.restore();
      ctx.drawImage(spLight, -dw * 0.5, -dh * 0.5, dw, dh);
      ctx.restore();
    }

    // 严格穿过正中心 (cx, cy) 的 50/50 极性切割刀锋！
    ctx.save();
    ctx.translate(cx, cy); ctx.rotate(curAngle);
    ctx.fillStyle = '#DFA94B'; ctx.fillRect(-2000, -4.5, 4000, 9);
    ctx.fillStyle = mActive ? '#4F8CFF' : '#DF3D7E'; ctx.fillRect(-2000, 4.5, 4000, 4);
    ctx.restore();

    // 左上 F (♀) 与右下 M (♂) 三态精准高亮（始终 50/50 平衡对称！）
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    if (fActive) { ctx.fillStyle = '#DF3D7E'; ctx.fillRect(64, 124, 174, 196); }
    ctx.fillStyle = fActive ? '#F3F2F9' : (mActive ? 'rgba(243, 242, 249, 0.36)' : '#111026');
    ctx.font = `400 176px 'Anton', sans-serif`; ctx.fillText('F', 92, 226);
    ctx.fillStyle = fActive ? '#DF3D7E' : (mActive ? '#6EA8FF' : '#5B4CE6');
    ctx.font = `700 18px 'JetBrains Mono', monospace`;
    ctx.fillText(fActive ? '>> ACTIVE :: TO F [50/50 SPLIT]' : (mActive ? 'STATE :: F -> INVERTED' : 'GENDER // 50:50 STANDBY'), 92, 354);

    ctx.textAlign = 'right';
    if (mActive) { ctx.fillStyle = '#3B7BFF'; ctx.fillRect(VW - 238, VH - 328, 174, 196); }
    ctx.fillStyle = mActive ? '#F3F2F9' : (fActive ? 'rgba(243, 242, 249, 0.40)' : '#F3F2F9');
    ctx.font = `400 176px 'Anton', sans-serif`; ctx.fillText('M', VW - 86, VH - 226);
    ctx.fillStyle = mActive ? '#3B7BFF' : '#DFA94B';
    ctx.font = `700 18px 'JetBrains Mono', monospace`;
    ctx.fillText(mActive ? '>> ACTIVE :: TO M [50/50 XOR]' : 'PARITY_AXIS // 50:50 LOCKED', VW - 86, VH - 114);

    ctx.restore();
  }

  // 辅助绘制：繁复璀璨的星辰月亮背景半区（90颗闪烁星辰 + 银河斜带 + 完整星座星图！）
  function drawStarryNightHalf(ctx, yStart, hHalf, t, cx, moonX, moonY) {
    ctx.save();
    ctx.beginPath(); ctx.rect(0, yStart, VW, hHalf); ctx.clip();
    // 深邃星穹渐变夜幕
    const g = ctx.createLinearGradient(0, yStart, 0, yStart + hHalf);
    g.addColorStop(0, '#09071C');
    g.addColorStop(0.55, '#131038');
    g.addColorStop(1, '#1E1854');
    ctx.fillStyle = g; ctx.fillRect(0, yStart, VW, hHalf);

    // 银河星尘斜带（极柔和星穹紫与鎏金尘雾，优雅高级不刺眼）
    ctx.save();
    ctx.translate(cx, yStart + hHalf * 0.5); ctx.rotate(-0.18);
    const mw = ctx.createLinearGradient(0, -140, 0, 140);
    mw.addColorStop(0, 'rgba(91, 76, 230, 0)');
    mw.addColorStop(0.5, 'rgba(123, 110, 242, 0.22)');
    mw.addColorStop(1, 'rgba(91, 76, 230, 0)');
    ctx.fillStyle = mw; ctx.fillRect(-1200, -140, 2400, 280);
    ctx.restore();

    // 3 组真实感几何星座星图连线 + 极细星轨虚线圆弧！
    ctx.strokeStyle = 'rgba(223, 169, 75, 0.16)'; ctx.lineWidth = 1.2; ctx.setLineDash([6, 8]);
    ctx.beginPath(); ctx.arc(cx, yStart + hHalf * 0.5, 620, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, yStart + hHalf * 0.5, 840, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);

    ctx.strokeStyle = 'rgba(243, 242, 249, 0.38)'; ctx.lineWidth = 1.6;
    for (const c of constellations) {
      ctx.beginPath();
      c.forEach(([sx, sy], idx) => {
        const py = yStart + (sy / 540) * hHalf;
        if (idx === 0) ctx.moveTo(sx, py); else ctx.lineTo(sx, py);
      });
      ctx.stroke();
      for (const [sx, sy] of c) {
        const py = yStart + (sy / 540) * hHalf;
        ctx.fillStyle = '#F5D78E'; drawStar4(ctx, sx, py, 9, 2.2, t * 0.8); ctx.fill();
      }
    }

    // 92 颗呼吸闪烁四芒星辰与星尘（大幅提升星辰亮度与华丽感！）
    for (const st of nightStars) {
      const py = yStart + (st.y / 540) * hHalf;
      const tw = 0.58 + 0.42 * Math.sin(t * 4.5 + st.twinkle);
      ctx.fillStyle = hexAlpha(st.col, tw);
      if (st.r > 4.2) {
        drawStar4(ctx, st.x, py, st.r * 1.75, st.r * 0.36, t * 0.6 + st.twinkle); ctx.fill();
      } else {
        ctx.beginPath(); ctx.arc(st.x, py, st.r * 0.55, 0, Math.PI * 2); ctx.fill();
      }
    }

    // 环绕月亮的柔和星穹光晕
    const mg = ctx.createRadialGradient(moonX, moonY, 12, moonX, moonY, 240);
    mg.addColorStop(0, 'rgba(157, 146, 244, 0.36)');
    mg.addColorStop(0.5, 'rgba(91, 76, 230, 0.14)');
    mg.addColorStop(1, 'rgba(15, 13, 38, 0)');
    ctx.fillStyle = mg; ctx.fillRect(0, yStart, VW, hHalf);
    ctx.restore();
  }

  // 辅助绘制：灿烂暖金晨曦白昼太阳半区（暖金阳光渐变 + 24道极细放射日光射线！）
  function drawSunnyDayHalf(ctx, yStart, hHalf, t, sunX, sunY) {
    ctx.save();
    ctx.beginPath(); ctx.rect(0, yStart, VW, hHalf); ctx.clip();
    const g = ctx.createLinearGradient(0, yStart, 0, yStart + hHalf);
    g.addColorStop(0, '#FFF6E3');
    g.addColorStop(0.6, '#FBE9C8');
    g.addColorStop(1, '#F3D6A4');
    ctx.fillStyle = g; ctx.fillRect(0, yStart, VW, hHalf);

    // 围绕太阳放射的 24 道极干净鎏金日光射线
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2 + t * 0.22;
      ctx.strokeStyle = i % 2 === 0 ? 'rgba(223, 169, 75, 0.34)' : 'rgba(223, 61, 126, 0.14)';
      ctx.lineWidth = i % 2 === 0 ? 2.4 : 1.2;
      ctx.beginPath();
      ctx.moveTo(sunX + Math.cos(a) * 58, sunY + Math.sin(a) * 58);
      ctx.lineTo(sunX + Math.cos(a) * 950, sunY + Math.sin(a) * 950);
      ctx.stroke();
    }
    // 太阳暖光晕
    const sg = ctx.createRadialGradient(sunX, sunY, 16, sunX, sunY, 260);
    sg.addColorStop(0, 'rgba(255, 214, 120, 0.52)');
    sg.addColorStop(0.55, 'rgba(223, 169, 75, 0.16)');
    sg.addColorStop(1, 'rgba(255, 246, 227, 0)');
    ctx.fillStyle = sg; ctx.fillRect(0, yStart, VW, hHalf);
    ctx.restore();
  }

  // =========================================================================
  // 2) 7B (92.015 → 95.465s)：【日月位置同步切换对应天穹色彩 + 繁复星辰月夜！】
  //    - AM (太阳在上、月亮在下)：上半屏 = 灿烂暖金晨曦日辉；下半屏 = 繁复璀璨的90星+银河+星座夜空！
  //    - to PM (94.64s 重拍太阳坠下、月亮升上)：天地色彩瞬间 180° 翻转——上半屏变为繁复星辰月夜、下半屏变为暖金日落白昼！
  // =========================================================================
  function draw7B_AMPM(ctx, t) {
    const preU = clamp01((t - 92.015) / (93.953 - 92.015));
    const amLock = easeOutQuart(smoothstep(93.93, 94.20, t));
    const pmFlip = easeInOutCubic(smoothstep(94.64, 95.12, t));

    let hourFloat;
    if (t < 93.953) hourFloat = lerp(6.5, 11.5, easeOutCubic(preU));
    else if (t < 94.64) hourFloat = lerp(11.5, 11.98, clamp01((t - 93.953) / (94.64 - 93.953)));
    else hourFloat = lerp(12.2, 22.8, pmFlip);

    const hh = Math.floor(hourFloat);
    const mm = Math.floor((hourFloat - hh) * 60);
    const isPM = t >= 94.66;
    const hr12 = hh % 12 === 0 ? 12 : hh % 12;

    const horizonY = 532;
    const cx = VW * 0.5;
    const orbitR = 352;

    const sunAngle = t < 94.64
      ? lerp(Math.PI * 1.06, Math.PI * 1.50, easeOutCubic(clamp01((t - 92.015) / (94.30 - 92.015))))
      : lerp(Math.PI * 1.50, Math.PI * 2.38, pmFlip);
    const moonAngle = sunAngle - Math.PI;
    const sunX = cx + Math.cos(sunAngle) * orbitR;
    const sunY = horizonY + Math.sin(sunAngle) * orbitR;
    const moonX = cx + Math.cos(moonAngle) * orbitR;
    const moonY = horizonY + Math.sin(moonAngle) * orbitR;

    ctx.save();
    // ★★★ 日月所在半区严格对应白昼暖金日辉 vs 繁复星辰夜空，且在 to PM 时丝滑天地翻转互换！ ★★★
    // 先画 AM 状态：上日辉 + 下星辰夜空
    drawSunnyDayHalf(ctx, 0, horizonY, t, sunX, sunY);
    drawStarryNightHalf(ctx, horizonY, VH - horizonY, t, cx, moonX, moonY);

    // 当 to PM (pmFlip > 0) 触发时：上屏由星辰夜空经由余弦晨昏线吞没，下屏由暖金日辉同步接管太阳所在位置！
    if (pmFlip > 0.005) {
      const wipeX = lerp(VW + 120, -120, pmFlip);
      // 上半屏扫入繁复星辰月夜！
      ctx.save();
      ctx.beginPath(); ctx.rect(wipeX, 0, VW - wipeX + 140, horizonY); ctx.clip();
      drawStarryNightHalf(ctx, 0, horizonY, t, cx, moonX, moonY);
      ctx.restore();

      // 下半屏同步扫入暖金太阳所在半区！
      ctx.save();
      ctx.beginPath(); ctx.rect(0, horizonY, VW - wipeX + 140, VH - horizonY); ctx.clip();
      drawSunnyDayHalf(ctx, horizonY, VH - horizonY, t, sunX, sunY);
      ctx.restore();
    }

    // 精密 24 小时天球网格与黄道圆轨
    ctx.strokeStyle = 'rgba(223, 169, 75, 0.25)'; ctx.lineWidth = 1.2;
    for (let x = 160; x < VW; x += 160) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, VH); ctx.stroke(); }

    ctx.strokeStyle = 'rgba(243, 242, 249, 0.42)'; ctx.lineWidth = 2.4; ctx.setLineDash([10, 8]);
    ctx.beginPath(); ctx.arc(cx, horizonY, orbitR, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
    drawAstrolabeDial(ctx, cx, horizonY, orbitR + 40, 96, preU * 0.25 + pmFlip * 0.8, '#DFA94B', 1.6, 8);

    // 太阳金轨、垂线与太阳构成徽章
    ctx.strokeStyle = '#DF3D7E'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(cx, horizonY, orbitR, Math.PI, Math.min(Math.PI * 2.38, sunAngle)); ctx.stroke();
    ctx.strokeStyle = 'rgba(223, 61, 126, 0.55)'; ctx.lineWidth = 1.8; ctx.setLineDash([5, 5]);
    ctx.beginPath(); ctx.moveTo(sunX, sunY); ctx.lineTo(sunX, horizonY); ctx.stroke(); ctx.setLineDash([]);

    ctx.fillStyle = '#DFA94B'; ctx.beginPath(); ctx.arc(sunX, sunY, 36 + amLock * (1 - pmFlip) * 10, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#FFF6E3'; drawStar8(ctx, sunX, sunY, 24, 9, t * 1.4); ctx.fill();
    drawAstrolabeDial(ctx, sunX, sunY, 54 + amLock * (1 - pmFlip) * 14, 16, t * 1.8, '#DF3D7E', 2.0, 2);

    // 月亮星环徽章（配旋转星象微环！）
    drawAstrolabeDial(ctx, moonX, moonY, 52 + pmFlip * 12, 24, -t * 1.5, '#F5D78E', 1.5, 4);
    ctx.fillStyle = '#F3F2F9'; ctx.beginPath(); ctx.arc(moonX, moonY, 32 + pmFlip * 8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1E1854'; ctx.beginPath(); ctx.arc(moonX + 12, moonY - 6, 25 + pmFlip * 6, 0, Math.PI * 2); ctx.fill();

    // 地平线精密 24 小时赤经主标尺（配深色衬底确保翻色时数字永远锐利！）
    ctx.fillStyle = '#111026'; ctx.fillRect(0, horizonY - 4, VW, 8);
    ctx.fillStyle = '#DFA94B'; ctx.fillRect(0, horizonY - 2, VW, 4);
    const hrs = ['06:00', '09:00', '12:00', '15:00', '18:00', '21:00', '24:00'];
    ctx.font = `700 15px 'JetBrains Mono', monospace`; ctx.textAlign = 'center';
    hrs.forEach((lbl, idx) => {
      const hx = 240 + idx * 240;
      ctx.fillStyle = '#111026'; ctx.fillRect(hx - 30, horizonY + 14, 60, 24);
      ctx.fillStyle = '#DFA94B'; ctx.fillText(lbl, hx, horizonY + 31);
    });

    // 左上实时数字钟表 + AM/PM 状态牌（精准按晨昏线扫到左上钟表的时刻切换深浅，杜绝白字短暂隐身！）
    const topDark = pmFlip > 0.005 && lerp(VW + 120, -120, pmFlip) < 260;
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillStyle = topDark ? '#F3F2F9' : '#111026'; ctx.font = `400 118px 'Anton', sans-serif`;
    ctx.fillText(`${String(hr12).padStart(2, '0')}:${String(mm).padStart(2, '0')}`, 74, 174);
    ctx.fillStyle = isPM ? '#5B4CE6' : (amLock > 0.2 ? '#DF3D7E' : '#111026');
    ctx.fillRect(365, 130, 128, 82);
    ctx.fillStyle = '#F3F2F9'; ctx.font = `400 58px 'Anton', sans-serif`;
    ctx.textAlign = 'center'; ctx.fillText(isPM ? 'PM' : 'AM', 429, 174);

    ctx.textAlign = 'right'; ctx.fillStyle = topDark ? '#F3F2F9' : '#111026'; ctx.font = `700 18px 'JetBrains Mono', monospace`;
    ctx.fillText('ECLIPTIC_ORBIT // SOLAR & LUNAR DOMAINS', VW - 74, 144);
    ctx.fillStyle = isPM ? '#F5D78E' : '#DF3D7E';
    ctx.fillText(isPM ? '>> TO PM :: STARLIGHT NOCTURNE' : (amLock > 0.2 ? '>> FROM AM :: SOLAR ZENITH' : 'AWAITING MERIDIAN...'), VW - 74, 176);

    ctx.restore();
  }

  // =========================================================================
  // 3) 7C (95.465 → 99.349s)：【S/M 支配·施虐 vs 被支配·受虐 具象构成主义大片！】
  //    - 支配方 (Dominant/Sadist)：锐利荆棘尖刺冠冕 + 俯冲压迫尖楔阵 + 高悬提线十字操控架 + 痛感脉冲波形
  //    - 被支配方 (Submissive/Masochist)：几何铁链环扣 + 束缚项圈刻度环 + 8条紧绷操控提线锁住剧烈震颤心脏靶心！
  //    - 严格踩拍：待机对峙 → 97.74s To S (左王座甩锁链提线锁死右心!) → 98.54s to M (身份180°狂暴反噬逆转!)
  // =========================================================================
  function draw7C_RoleSwap(ctx, t) {
    const tau = Math.max(0, t - 95.465);
    const toS = easeOutQuart(smoothstep(97.72, 97.98, t));
    const toM = easeOutQuart(smoothstep(98.52, 98.82, t));
    const state = toM > 0.45 ? 'M' : (toS > 0.45 ? 'S' : 'IDLE');

    const leftX = 365, rightX = VW - 365, midY = 505;
    const cx = VW * 0.5;

    ctx.save();
    ctx.fillStyle = '#0B0918'; ctx.fillRect(0, 0, VW, VH);

    // 精密暗格背景 + 支配方的斜向高压侵略性尖楔底纹！
    ctx.strokeStyle = 'rgba(223, 61, 126, 0.10)'; ctx.lineWidth = 1.2;
    for (let x = 96; x < VW; x += 96) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, VH); ctx.stroke(); }
    for (let y = 96; y < VH; y += 96) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(VW, y); ctx.stroke(); }

    // 绘制一方的「支配/施虐者 (DOMINANT)」图腾：荆棘尖刺冠冕 + 提线十字操控架 + 尖刺锯齿脉冲环！
    const drawDominantEmblem = (px, py, colMain, colAccent, active) => {
      ctx.save();
      ctx.translate(px, py);
      const sc = active ? 1.06 : 0.90;
      ctx.scale(sc, sc);

      // 放射侵略性 16 根尖刺荆棘锯齿冠冕！
      ctx.save();
      ctx.rotate(tau * (active ? 0.95 : 0.25));
      ctx.fillStyle = active ? hexAlpha(colMain, 0.22) : 'rgba(243, 242, 249, 0.04)';
      ctx.strokeStyle = active ? colMain : 'rgba(243, 242, 249, 0.28)';
      ctx.lineWidth = active ? 3.5 : 1.8;
      ctx.beginPath();
      for (let i = 0; i < 32; i++) {
        const a = (i / 32) * Math.PI * 2;
        const r = i % 2 === 0 ? 255 : 178;
        const x = Math.cos(a) * r, y = Math.sin(a) * r;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();

      // 顶部高悬的「提线木偶十字操控架 (Marionette Control Cross)」！
      const tiltCross = Math.sin(tau * (active ? 7 : 2)) * 0.16;
      ctx.save(); ctx.translate(0, -172); ctx.rotate(tiltCross);
      ctx.fillStyle = active ? colAccent : '#5A5878';
      ctx.fillRect(-130, -9, 260, 18);
      ctx.fillRect(-11, -46, 22, 92);
      for (const sx of [-110, -45, 45, 110]) {
        ctx.fillStyle = '#F3F2F9'; ctx.beginPath(); ctx.arc(sx, 0, 5.5, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();

      // 支配方王座三尖冠轮廓 + 极具压迫感的斜向荆棘支配光鞭弧影！
      ctx.strokeStyle = active ? colAccent : 'rgba(243, 242, 249, 0.35)'; ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(-110, 175); ctx.lineTo(-132, 108); ctx.lineTo(-55, 140); ctx.lineTo(0, 82);
      ctx.lineTo(55, 140); ctx.lineTo(132, 108); ctx.lineTo(110, 175); ctx.closePath();
      ctx.stroke();

      if (active) {
        // 锐利几何光鞭裂空弧线 + 锯齿芒刺
        ctx.strokeStyle = colMain; ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(-220, -235);
        ctx.bezierCurveTo(-40, -280, 160, -180, 260, -255 + Math.sin(tau * 14) * 18);
        ctx.stroke();
        ctx.strokeStyle = colAccent; ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(-210, -225);
        ctx.bezierCurveTo(-30, -268, 170, -168, 250, -242 + Math.sin(tau * 14) * 18);
        ctx.stroke();
      }
      ctx.restore();
    };

    // 绘制一方的「被支配/受虐者 (SUBMISSIVE)」图腾：重型铆钉束缚项圈 + 4条拉锁至画外的粗重铁链 + 挂环锁扣 + 下置震颤受控红心！
    const drawSubmissiveEmblem = (px, py, colRestraint, activeSub) => {
      ctx.save();
      ctx.translate(px, py);

      // 4 条从束缚项圈狠狠拉锁向画外四角的重型粗铁链（每条 10 节紧扣椭圆铁环，极强束缚视觉冲击！）
      ctx.strokeStyle = activeSub ? colRestraint : 'rgba(243, 242, 249, 0.24)';
      ctx.lineWidth = activeSub ? 4.8 : 2.8;
      for (let c = 0; c < 4; c++) {
        const ang = (c / 4) * Math.PI * 2 + 0.72;
        ctx.save(); ctx.rotate(ang);
        for (let k = 0; k < 10; k++) {
          ctx.beginPath(); ctx.ellipse(212 + k * 34, 0, 22, k % 2 === 0 ? 10 : 5, 0, 0, Math.PI * 2); ctx.stroke();
        }
        ctx.restore();
      }

      // 束缚项圈双层金属重环 + 8 颗金色铆钉 + 底部牵引金属大挂环 (D-Ring Collar)！
      drawAstrolabeDial(ctx, 0, 0, 226, 48, -tau * 0.4, activeSub ? colRestraint : 'rgba(243, 242, 249, 0.25)', 3.0, 4);
      ctx.strokeStyle = activeSub ? '#F3F2F9' : 'rgba(243, 242, 249, 0.3)'; ctx.lineWidth = 12;
      ctx.beginPath(); ctx.arc(0, 0, 192, 0, Math.PI * 2); ctx.stroke();
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        ctx.fillStyle = activeSub ? '#DFA94B' : '#5A5878';
        ctx.beginPath(); ctx.arc(Math.cos(a) * 192, Math.sin(a) * 192, 8.5, 0, Math.PI * 2); ctx.fill();
      }
      // 项圈底部金属挂环与锁孔牌
      ctx.strokeStyle = activeSub ? '#DFA94B' : '#6A688C'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.arc(0, 214, 24, 0, Math.PI * 2); ctx.stroke();

      // 环内交叉两条斜向束缚刻度带（不遮挡正中字母）
      ctx.strokeStyle = activeSub ? hexAlpha(colRestraint, 0.42) : 'rgba(243,242,249,0.12)'; ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(-132, -132); ctx.lineTo(132, 132);
      ctx.moveTo(132, -132); ctx.lineTo(-132, 132);
      ctx.stroke();

      // 项圈正下方独立清晰呈现的剧烈震颤心脏靶心（完全不再被字母遮挡！）
      const beat = activeSub ? (1 + Math.abs(Math.sin(tau * 11)) * 0.16) : 1.0;
      ctx.save(); ctx.translate(0, 118); ctx.scale(beat, beat);
      traceGeoHeart(ctx, 0, 0, 52);
      ctx.fillStyle = activeSub ? hexAlpha(colRestraint, 0.62) : 'rgba(243, 242, 249, 0.10)'; ctx.fill();
      ctx.strokeStyle = activeSub ? '#F3F2F9' : '#6A688C'; ctx.lineWidth = 2.8; ctx.stroke();
      ctx.restore();
      ctx.restore();
    };

    // 根据当前 S / M 支配状态绘制左右阵营（IDLE 平衡对峙 -> To S 左支配右受控 -> to M 身份180°大逆转！）
    if (state === 'M') {
      drawSubmissiveEmblem(leftX, midY, '#5B4CE6', true);
      drawDominantEmblem(rightX, midY, '#5B4CE6', '#DFA94B', true);
    } else if (state === 'S') {
      drawDominantEmblem(leftX, midY, '#DC264C', '#DFA94B', true);
      drawSubmissiveEmblem(rightX, midY, '#DC264C', true);
    } else {
      drawDominantEmblem(leftX, midY, '#DF3D7E', '#DFA94B', false);
      drawSubmissiveEmblem(rightX, midY, '#5B4CE6', false);
    }

    // ★★★ 8 条带倒刺几何锁链与高压操控提线：从支配方射出死死拴住受控方心脏！ ★★★
    const domX = state === 'M' ? rightX : leftX;
    const subX = state === 'M' ? leftX : rightX;
    const wireCol = state === 'M' ? '#5B4CE6' : '#DC264C';
    if (state !== 'IDLE') {
      const pull = state === 'M' ? toM : toS;
      for (let i = 0; i < 8; i++) {
        const frac = (i / 7) - 0.5;
        const y1 = midY - 172 + (i % 2) * 16; // 从支配方高悬的提线十字架伸出！
        const y2 = midY + frac * 190;         // 精准锁死受控方束缚环与心脏！
        const x2 = lerp(domX, subX, pull);
        const sag = Math.sin(tau * 12 + i) * 12 * (1 - pull * 0.6);

        ctx.strokeStyle = i % 2 === 0 ? wireCol : '#DFA94B';
        ctx.lineWidth = i % 3 === 0 ? 3.4 : 2.0;
        ctx.beginPath();
        ctx.moveTo(domX, y1);
        ctx.quadraticCurveTo(cx, (y1 + y2) * 0.5 + sag, x2, y2);
        ctx.stroke();

        // 沿锁链飞速传导的锋利菱形倒刺支配脉冲！
        const pProg = ((tau * 2.2 + i * 0.14) % 1);
        const bx = lerp(domX, x2, pProg);
        const by = lerp(y1, y2, pProg) + Math.sin(pProg * Math.PI) * sag * 0.5;
        ctx.fillStyle = '#F3F2F9'; drawStar4(ctx, bx, by, 9, 2.4, tau * 6); ctx.fill();
      }
    }

    // 中央双掷机械反转开关表盘（IDLE 竖直 0° -> To S 猛砸向左 -> to M 180° 狂暴反砸向右！）
    const leverAng = lerp(0, -1.02, toS) + lerp(0, 2.04, toM);
    ctx.fillStyle = '#0B0918'; ctx.beginPath(); ctx.arc(cx, midY, 128, 0, Math.PI * 2); ctx.fill();
    drawAstrolabeDial(ctx, cx, midY, 146, 48, leverAng * 1.4, '#DFA94B', 2.2, 4);
    ctx.strokeStyle = state === 'M' ? '#5B4CE6' : (state === 'S' ? '#DC264C' : '#F3F2F9');
    ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(cx, midY, 122, 0, Math.PI * 2); ctx.stroke();
    ctx.save(); ctx.translate(cx, midY); ctx.rotate(leverAng);
    ctx.fillStyle = state === 'M' ? '#5B4CE6' : (state === 'S' ? '#DC264C' : '#F3F2F9');
    ctx.fillRect(-14, -104, 28, 208);
    ctx.fillStyle = '#DFA94B'; ctx.beginPath(); ctx.arc(0, -86, 19, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    // 巨型压迫感角色字母 S 与 M（略微上移让出下置心脏靶心，零遮挡！）+ 中英语义标签
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = `400 144px 'Anton', sans-serif`;
    ctx.fillStyle = state === 'S' ? '#F3F2F9' : 'rgba(243, 242, 249, 0.88)'; ctx.fillText('S', leftX, midY - 26);
    ctx.fillStyle = state === 'M' ? '#F3F2F9' : 'rgba(243, 242, 249, 0.88)'; ctx.fillText('M', rightX, midY - 26);

    ctx.font = `700 18px 'JetBrains Mono', monospace`;
    ctx.fillStyle = state === 'S' ? '#DC264C' : (state === 'M' ? '#9D92F4' : '#DFA94B');
    ctx.fillText(state === 'S' ? 'DOMINANT // 支配 · 施虐' : (state === 'M' ? 'SUBMISSIVE // 锁链束缚' : 'S // DOMINANCE'), leftX, 858);
    ctx.fillStyle = state === 'M' ? '#5B4CE6' : (state === 'S' ? '#DF3D7E' : '#DFA94B');
    ctx.fillText(state === 'M' ? 'REVERSED DOM // 反噬支配' : (state === 'S' ? 'SUBMISSIVE // 臣服 · 受虐' : 'M // SUBMISSION'), rightX, 858);

    ctx.fillStyle = '#DFA94B'; ctx.font = `700 18px 'JetBrains Mono', monospace`;
    ctx.fillText(
      state === 'M' ? '>> TO M :: CHAINS REVERSED  [M ──► S]' : (state === 'S' ? '>> TO S :: DOMINANCE LOCKED  [S ──► M]' : 'ROLE_SWITCH // AWAITING COMMAND...'),
      cx, 128
    );
    ctx.restore();
  }

  // =========================================================================
  // 7D (99.349 → 103.489s)：零人物 · 波动光学双圆莫尔干涉莲花 (THE TRANCE)
  // =========================================================================
  function draw7D_TranceMoire(ctx, t) {
    const tau = Math.max(0, t - 99.349);
    const cx = VW * 0.5, cy = VH * 0.49;

    ctx.save();
    ctx.fillStyle = '#090818'; ctx.fillRect(0, 0, VW, VH);

    const sepX = Math.sin(tau * 1.45) * 165;
    const sepY = Math.sin(tau * 2.90) * 62;
    const c1x = cx - sepX, c1y = cy - sepY;
    const c2x = cx + sepX, c2y = cy + sepY;

    for (let i = 1; i <= 34; i++) {
      const r = i * 24 + ((tau * 28) % 24);
      ctx.strokeStyle = i % 4 === 0 ? 'rgba(223, 169, 75, 0.46)' : 'rgba(91, 76, 230, 0.52)';
      ctx.lineWidth = i % 4 === 0 ? 2.6 : 2.2;
      ctx.beginPath(); ctx.arc(c1x, c1y, r, 0, Math.PI * 2); ctx.stroke();

      ctx.strokeStyle = i % 4 === 0 ? 'rgba(223, 61, 126, 0.44)' : 'rgba(243, 242, 249, 0.34)';
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(c2x, c2y, r, 0, Math.PI * 2); ctx.stroke();
    }

    ctx.fillStyle = '#DFA94B'; drawStar4(ctx, c1x, c1y, 18, 4, tau * 2); ctx.fill();
    ctx.fillStyle = '#DF3D7E'; drawStar4(ctx, c2x, c2y, 18, 4, -tau * 2); ctx.fill();

    ctx.fillStyle = 'rgba(11, 10, 29, 0.82)'; ctx.fillRect(180, VH - 210, VW - 360, 74);
    ctx.strokeStyle = 'rgba(223, 169, 75, 0.5)'; ctx.lineWidth = 1.6; ctx.strokeRect(180, VH - 210, VW - 360, 74);
    ctx.strokeStyle = '#DFA94B'; ctx.lineWidth = 2.6;
    ctx.beginPath();
    for (let i = 0; i <= 180; i++) {
      const x = 200 + (i / 180) * (VW - 400);
      const y = VH - 173 + Math.sin(i * 0.24 - tau * 6.0) * 20 * Math.sin((i / 180) * Math.PI);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.textAlign = 'left'; ctx.fillStyle = '#9D92F4'; ctx.font = `700 14px 'JetBrains Mono', monospace`;
    ctx.fillText('EEG // THETA_WAVE 6.0 Hz  ·  MOIRÉ INTERFERENCE PHASE LOCK', 202, VH - 190);

    // 中央唯一大字幕 THE TRANCE：两声唱腔 (101.474s & 102.42s) 驱动梦境呼吸缩放 + 莫尔光学双影偏振 + 扩散涟漪幻影！
    const trA = smoothstep(101.40, 101.82, t) * (1 - smoothstep(103.24, 103.38, t));
    if (trA > 0.01) {
      const t1 = Math.max(0, t - 101.474);
      const t2 = Math.max(0, t - 102.42);
      const wave1 = easeOutCubic(clamp01(t1 / 0.85));
      const wave2 = t >= 102.42 ? easeOutCubic(clamp01(t2 / 0.90)) : 0;
      const morph2 = easeInOutCubic(smoothstep(102.38, 102.82, t));
      const breath = 1 + Math.sin(t1 * 3.4) * 0.018 + Math.exp(-t1 * 5.0) * 0.035 + (t >= 102.42 ? Math.exp(-t2 * 4.5) * 0.045 : 0);
      const driftY = Math.sin(t1 * 2.6) * 5;
      const borderCol = lerpColor('#DFA94B', '#DF3D7E', morph2);

      // 1) 第 1 声 & 第 2 声向外漾开的失神扩散虚框与放大镂空幻影（绝不刺眼，极富灵性纵深！）
      if (wave1 > 0.01 && wave1 < 0.99) {
        const a1 = (1 - wave1) * 0.42 * trA;
        const sc1 = lerp(1.0, 1.24, wave1);
        ctx.save();
        ctx.translate(cx, cy + driftY); ctx.scale(sc1, sc1);
        ctx.globalAlpha = a1;
        ctx.strokeStyle = '#F5D78E'; ctx.lineWidth = 1.8;
        ctx.strokeRect(-320, -66, 640, 132);
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.font = `400 104px 'Anton', sans-serif`;
        ctx.strokeStyle = '#9D92F4'; ctx.lineWidth = 1.6;
        ctx.strokeText('THE TRANCE', 0, 4);
        ctx.restore();
      }
      if (wave2 > 0.01 && wave2 < 0.99) {
        const a2 = (1 - wave2) * 0.56 * trA;
        const sc2 = lerp(1.0, 1.32, wave2);
        ctx.save();
        ctx.translate(cx, cy + driftY); ctx.scale(sc2, sc2);
        ctx.globalAlpha = a2;
        ctx.strokeStyle = '#DF3D7E'; ctx.lineWidth = 2.0;
        ctx.strokeRect(-320, -66, 640, 132);
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.font = `400 104px 'Anton', sans-serif`;
        ctx.strokeStyle = '#DF3D7E'; ctx.lineWidth = 2.0;
        ctx.strokeText('THE TRANCE', 0, 4);
        ctx.restore();
      }

      // 2) 中央大字幕本体：微醺呼吸缩放 + 莫尔双色偏振重影（随两声由金紫流转至星紫玫粉！）
      ctx.save();
      ctx.globalAlpha = trA;
      ctx.translate(cx, cy + driftY);
      ctx.scale(breath, breath);
      ctx.fillStyle = 'rgba(9, 8, 24, 0.80)'; ctx.fillRect(-320, -66, 640, 132);
      ctx.strokeStyle = borderCol; ctx.lineWidth = 2.4; ctx.strokeRect(-320, -66, 640, 132);

      // 柔和双侧偏振幻影（失神梦境微颤！）
      const ghostDx = Math.sin(t1 * 4.2) * (5 + morph2 * 5);
      const ghostDy = Math.cos(t1 * 3.1) * 2.5;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.font = `400 104px 'Anton', sans-serif`;
      ctx.save();
      ctx.globalAlpha = trA * (0.28 + morph2 * 0.16);
      ctx.fillStyle = '#7B6EF2'; ctx.fillText('THE TRANCE', -ghostDx, 4 - ghostDy);
      ctx.fillStyle = morph2 > 0.3 ? '#DF3D7E' : '#F5D78E'; ctx.fillText('THE TRANCE', ghostDx, 4 + ghostDy);
      ctx.restore();

      ctx.fillStyle = '#F3F2F9';
      ctx.fillText('THE TRANCE', 0, 4);
      ctx.restore();
    }
    ctx.restore();
  }

  // =========================================================================
  // 4) 8A (103.489 → 110.900s)：【彻底撤掉圆框束缚与音乐可视化！4阶段无界全屏星潮 × 双源干涉 × 黄金旋臂奔涌 × 圆满咬合！】
  //    Stage 1 (103.49 → 105.05): 左右双波源(我×你)跨屏发射16道干涉波包，全屏3600星沙自由波动！
  //    Stage 2 (105.05 → 107.22): 全屏无界双曲干涉条纹铺满1920×1080，106.29s VIBRATIONS 锁相绽放！
  //    Stage 3 (107.22 → 110.22): 构图巨变！双星沿黄金对数螺线相向盘旋靠近，全屏3600星沙化作6臂银河旋潮奔涌，双半星弧缓缓合拢！
  //    Stage 4 (110.22 → 110.90): COMPLETION！双半弧严丝合缝咬合成圆满黄金星环，双星合二为一，满屏放射无界星图！
  // =========================================================================
  function draw8A_Chladni(ctx, t, audio) {
    const tau = Math.max(0, t - 103.489);
    const cx = VW * 0.5, cy = VH * 0.48;

    const pInterf = easeInOutCubic(smoothstep(104.35, 106.28, t)); // 自由星尘 -> 全屏双源双曲干涉场
    const vibLock = easeOutQuart(smoothstep(106.25, 106.68, t));   // 106.29s VIBRATIONS 同频锁相！
    const pSpiral = easeInOutCubic(smoothstep(107.22, 109.65, t)); // 构图巨变 -> 全屏 6 臂银河旋潮向心奔涌！
    const pComp   = easeOutQuart(smoothstep(109.75, 110.42, t));   // 110.22s COMPLETION 圆满咬合！

    // 双星波源坐标演化：先分居屏幕左右两端(260 vs 1660) -> 阶段3沿黄金对数螺线相向盘旋靠近 -> 阶段4正中合二为一！
    const orbR = lerp(700, 0, easeInOutCubic(clamp01((t - 107.22) / (110.22 - 107.22))));
    const orbAng = t < 107.22 ? 0 : (t - 107.22) * 1.45;
    const meX = cx - Math.cos(orbAng) * orbR;
    const meY = cy - Math.sin(orbAng) * orbR * 0.52;
    const usrX = cx + Math.cos(orbAng) * orbR;
    const usrY = cy + Math.sin(orbAng) * orbR * 0.52;

    ctx.save();
    ctx.fillStyle = '#070616'; ctx.fillRect(0, 0, VW, VH);

    // 柔和全屏宇宙星穹深度底辉（随圆满临近泛起暖金星辰微芒，零刺眼！）
    const bgG = ctx.createRadialGradient(cx, cy, 40, cx, cy, 1050);
    bgG.addColorStop(0, hexAlpha('#5B4CE6', 0.14 + pComp * 0.12));
    bgG.addColorStop(0.55, hexAlpha('#18133E', 0.18));
    bgG.addColorStop(1, 'rgba(7, 6, 22, 0)');
    ctx.fillStyle = bgG; ctx.fillRect(0, 0, VW, VH);

    // 极细全屏天文坐标建筑蓝图底格（横跨整张画布，营造宏大开放宇宙尺度）
    ctx.strokeStyle = 'rgba(223, 169, 75, 0.07)'; ctx.lineWidth = 1.0;
    for (let x = 120; x < VW; x += 120) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, VH); ctx.stroke(); }
    for (let y = 120; y < VH; y += 120) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(VW, y); ctx.stroke(); }

    // -----------------------------------------------------------------------
    // 视觉层 A (Stage 1 & 2, 103.49 → 107.9s)：跨屏双源相向驻波丝带 + 全屏双圆波阵面干涉网格！
    // -----------------------------------------------------------------------
    const waveStageAlpha = 1 - smoothstep(107.45, 108.55, t);
    if (waveStageAlpha > 0.01) {
      ctx.save();
      ctx.globalAlpha = waveStageAlpha;

      // 1) 从左源(我)与右源(你)向全屏肆意扩散的同心等相波阵面（无边界覆盖整张屏幕！）
      const wavePhase = (tau * 185) % 92;
      for (let r = 0; r < 18; r++) {
        const rad = r * 92 + wavePhase;
        const fade = clamp01(1 - rad / 1700);
        ctx.strokeStyle = hexAlpha('#7B6EF2', 0.24 * fade); ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.arc(meX, meY, rad, 0, Math.PI * 2); ctx.stroke();

        ctx.strokeStyle = hexAlpha('#F5D78E', 0.22 * fade); ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.arc(usrX, usrY, rad, 0, Math.PI * 2); ctx.stroke();
      }

      // 2) 横贯左右两源的 14 条极优雅的跨屏共振包络弦（灵感取自物理相向波叠加，纯平面极简线条！）
      for (let s = 0; s < 14; s++) {
        const f = (s / 13) - 0.5;
        const isGold = s % 4 === 0;
        const isRose = s % 4 === 2;
        ctx.strokeStyle = isGold ? 'rgba(245, 215, 142, 0.52)' : isRose ? 'rgba(223, 61, 126, 0.36)' : 'rgba(123, 110, 242, 0.44)';
        ctx.lineWidth = isGold ? 2.2 : 1.3;
        ctx.beginPath();
        for (let i = 0; i <= 140; i++) {
          const u = i / 140;
          const px = lerp(meX, usrX, u);
          const env = Math.sin(u * Math.PI);
          // 左行波 + 右行波叠加形成真实驻波波腹！
          const wL = Math.sin(u * 18 - tau * 7.2 + f * 3.2);
          const wR = Math.sin((1 - u) * 18 - tau * 7.2 - f * 3.2);
          const amp = (115 + vibLock * 58) * (1 - Math.abs(f) * 0.7);
          const py = cy + f * 180 * env + (wL + wR) * 0.5 * amp * env;
          if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
      ctx.restore();
    }

    // -----------------------------------------------------------------------
    // 视觉层 B (Stage 3 & 4, 107.1 → 110.90s)：构图大转换！黄金双星螺线轨 + 两片破空合拢的星辰几何半环！
    // -----------------------------------------------------------------------
    const convAlpha = smoothstep(107.05, 107.85, t);
    if (convAlpha > 0.01) {
      ctx.save();
      ctx.globalAlpha = convAlpha;

      // 1) 双星向心奔赴的对称黄金对数螺线轨道（铺满全屏优雅收束！）
      for (const side of [-1, 1]) {
        ctx.strokeStyle = side < 0 ? 'rgba(157, 146, 244, 0.36)' : 'rgba(245, 215, 142, 0.40)';
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        for (let i = 0; i <= 120; i++) {
          const u = i / 120;
          const r = lerp(820, 12, u);
          const a = (side < 0 ? Math.PI : 0) + u * 3.6 + tau * 0.35;
          const px = cx + Math.cos(a) * r * 1.15;
          const py = cy + Math.sin(a) * r * 0.62;
          if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }

      // 2) 左右两半原本分离的星辰几何圣环从画幅两侧飞驰合拢，在 110.22s 咔哒一声圆满咬合！
      const gap = lerp(310, 0, easeInOutCubic(clamp01((t - 107.25) / (110.22 - 107.25))));
      const ringR = lerp(295, 328, pComp);

      // 左半弧（我 · 星穹紫/玫粉）
      ctx.save();
      ctx.translate(cx - gap, cy);
      ctx.strokeStyle = '#7B6EF2'; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.arc(0, 0, ringR, Math.PI * 0.5, Math.PI * 1.5); ctx.stroke();
      ctx.strokeStyle = '#DF3D7E'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(0, 0, ringR + 22, Math.PI * 0.55, Math.PI * 1.45); ctx.stroke();
      ctx.restore();

      // 右半弧（你 · 暖金/圣白）
      ctx.save();
      ctx.translate(cx + gap, cy);
      ctx.strokeStyle = '#F5D78E'; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.arc(0, 0, ringR, -Math.PI * 0.5, Math.PI * 0.5); ctx.stroke();
      ctx.strokeStyle = '#F3F2F9'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(0, 0, ringR + 22, -Math.PI * 0.45, Math.PI * 0.45); ctx.stroke();
      ctx.restore();

      // 圆满瞬间：全屏 12 道延伸至画框边缘的鎏金几何圣芒与咬合星象环！
      if (pComp > 0.02) {
        drawAstrolabeDial(ctx, cx, cy, ringR + 46, 96, tau * 0.35, hexAlpha('#F5D78E', 0.72 * pComp), 1.8, 8);
        for (let r = 0; r < 12; r++) {
          const a = (r / 12) * Math.PI * 2 + tau * 0.08;
          ctx.strokeStyle = r % 2 === 0 ? hexAlpha('#F5D78E', 0.38 * pComp) : hexAlpha('#DF3D7E', 0.24 * pComp);
          ctx.lineWidth = r % 2 === 0 ? 1.8 : 1.1;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(a) * (ringR + 52), cy + Math.sin(a) * (ringR + 52));
          ctx.lineTo(cx + Math.cos(a) * 1200, cy + Math.sin(a) * 1200);
          ctx.stroke();
        }
      }
      ctx.restore();
    }

    // -----------------------------------------------------------------------
    // 视觉层 C：★★★ 3,600 颗彻底破界、横跨全屏 1920×1080 自由演化的四色星沙流场！ ★★★
    // -----------------------------------------------------------------------
    let src = fieldFree, dst = fieldInterfere, blend = pInterf;
    if (t >= 109.75) {
      src = fieldSpiral; dst = fieldComplete; blend = pComp;
    } else if (t >= 107.22) {
      src = fieldInterfere; dst = fieldSpiral; blend = pSpiral;
    }

    const flowSpin = t >= 107.22 && t < 110.22 ? (t - 107.22) * 0.22 * (1 - pComp) : 0;
    const cosS = Math.cos(flowSpin), sinS = Math.sin(flowSpin);
    for (let i = 0; i < STAR_N; i++) {
      let px = lerp(src[i][0], dst[i][0], blend);
      let py = lerp(src[i][1], dst[i][1], blend);
      if (flowSpin !== 0) {
        const dx = px - cx, dy = py - cy;
        px = cx + dx * cosS - dy * sinS;
        py = cy + dx * sinS + dy * cosS;
      }
      // 细微物理波动漂移（绝非杂乱抖动，而是全屏潮汐呼吸感）
      const drift = (1 - pComp * 0.75) * 6.5;
      px += Math.sin(tau * 3.8 + i * 0.7) * drift;
      py += Math.cos(tau * 3.1 + i * 1.1) * drift;

      const k = i % 12;
      ctx.fillStyle = k === 0 ? '#DF3D7E' : k < 4 ? '#F5D78E' : k < 7 ? '#9D92F4' : '#F3F2F9';
      if (k === 0) {
        drawStar4(ctx, px, py, 6.2 + pComp * 2.2, 1.7, tau * 2.5 + i); ctx.fill();
      } else {
        const sz = k < 4 ? 4.4 : 3.2;
        ctx.fillRect(px - sz * 0.5, py - sz * 0.5, sz, sz);
      }
    }

    // -----------------------------------------------------------------------
    // 视觉层 D：双星波源本体（左：Me 四芒星 / 右：User 圣白光标）→ 在 110.22s 正中圆满合体！
    // -----------------------------------------------------------------------
    // Me 星源
    ctx.fillStyle = '#DF3D7E'; drawStar8(ctx, meX, meY, 34 + pComp * 28, 9, tau * 1.8); ctx.fill();
    ctx.fillStyle = '#F3F2F9'; drawStar4(ctx, meX, meY, 22 + pComp * 18, 4.5, -tau * 2.6); ctx.fill();
    drawAstrolabeDial(ctx, meX, meY, 56 + pComp * 20, 24, tau * 1.2, '#9D92F4', 1.6, 4);

    // User 星源与纯净光标（去除生硬实心白矩形底，改用优雅暖金小铭文！）
    drawAstrolabeDial(ctx, usrX, usrY, 56 + pComp * 20, 24, -tau * 1.2, '#F5D78E', 1.6, 4);
    ctx.fillStyle = '#F5D78E'; drawStar8(ctx, usrX, usrY, 28 + pComp * 24, 7, -tau * 1.8); ctx.fill();
    if (pComp < 0.7) {
      ctx.save(); ctx.globalAlpha = 1 - pComp * 0.8;
      drawCursor(ctx, usrX - 7, usrY - 10, { color: '#F3F2F9', stroke: '#070616', tag: '', scale: 1.25 });
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F5D78E'; ctx.font = `700 12px 'JetBrains Mono', monospace`;
      ctx.fillText('— USER —', usrX, usrY + 72);
      ctx.restore();
    }

    // -----------------------------------------------------------------------
    // 视觉层 E：克制极简的构成主义标题与双阶段状态条（加极简暗底胶囊确保星沙上 100% 锐利可读！）
    // -----------------------------------------------------------------------
    if (vibLock > 0.01 && t < 107.65) {
      const vf = vibLock * (1 - smoothstep(107.18, 107.65, t));
      ctx.save(); ctx.globalAlpha = vf;
      const bw = 720 * easeOutQuart(vibLock);
      ctx.fillStyle = '#DF3D7E'; ctx.fillRect(cx - bw * 0.5 + 8, 96 + 8, bw, 102);
      ctx.fillStyle = '#F3F2F9'; ctx.fillRect(cx - bw * 0.5, 96, bw, 102);
      ctx.save(); ctx.beginPath(); ctx.rect(cx - bw * 0.5, 96, bw, 102); ctx.clip();
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#070616'; ctx.font = `400 90px 'Anton', sans-serif`;
      ctx.fillText('VIBRATIONS', cx, 150);
      ctx.restore();
      ctx.fillStyle = 'rgba(7, 6, 22, 0.82)'; ctx.fillRect(cx - 320, 212, 640, 28);
      ctx.textAlign = 'center'; ctx.fillStyle = '#F5D78E'; ctx.font = `700 15px 'JetBrains Mono', monospace`;
      ctx.fillText('TWO-SOURCE PHASE INTERFERENCE  //  Δφ = 0.000 rad  [LOCKED]', cx, 226);
      ctx.restore();
    }

    if (pComp > 0.05) {
      ctx.save(); ctx.globalAlpha = pComp;
      const cw = 760 * pComp;
      ctx.fillStyle = 'rgba(7, 6, 22, 0.88)'; ctx.fillRect(cx - cw * 0.5, cy - 58, cw, 116);
      ctx.strokeStyle = '#F5D78E'; ctx.lineWidth = 3; ctx.strokeRect(cx - cw * 0.5, cy - 58, cw, 116);
      ctx.save(); ctx.beginPath(); ctx.rect(cx - cw * 0.5, cy - 58, cw, 116); ctx.clip();
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F3F2F9'; ctx.font = `400 102px 'Anton', sans-serif`;
      ctx.fillText('COMPLETION', cx, cy + 4);
      ctx.restore();
      ctx.fillStyle = 'rgba(7, 6, 22, 0.86)'; ctx.fillRect(cx - 260, cy + 68, 520, 28);
      ctx.textAlign = 'center'; ctx.fillStyle = '#F5D78E'; ctx.font = `700 15px 'JetBrains Mono', monospace`;
      ctx.fillText('ME ∪ USER  //  FULL HARMONIC CLOSURE  [100.0%]', cx, cy + 82);
      ctx.restore();
    } else if (t >= 107.40) {
      const pct = Math.min(99.9, ((t - 103.489) / (110.22 - 103.489)) * 100);
      ctx.fillStyle = 'rgba(7, 6, 22, 0.80)'; ctx.fillRect(52, 98, 430, 32);
      ctx.textAlign = 'left'; ctx.fillStyle = '#F5D78E'; ctx.font = `700 16px 'JetBrains Mono', monospace`;
      ctx.fillText(`CONVERGENCE_SPIRAL // CLOSURE ${pct.toFixed(1)}%`, 64, 114);
    } else if (t < 106.25) {
      ctx.fillStyle = 'rgba(7, 6, 22, 0.80)'; ctx.fillRect(52, 98, 535, 32);
      ctx.textAlign = 'left'; ctx.fillStyle = '#9D92F4'; ctx.font = `700 16px 'JetBrains Mono', monospace`;
      ctx.fillText('WAVE_COUPLING // LISTENING FOR USER RESONANCE...', 64, 114);
    }

    ctx.restore();
  }

  // 辅助绘制 8B 悬空漂浮的 6 枚极简构成主义「共同记忆星徽」（无笨重黑框，碎裂时化作漫天星屑！）
  function drawPoeticMemoryGlyph(ctx, id, gx, gy, t, colMain, colAccent, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(gx, gy);

    // 极轻柔外星环光圈
    ctx.strokeStyle = hexAlpha(colMain, 0.45); ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(0, 0, 34, 0, Math.PI * 2); ctx.stroke();

    ctx.strokeStyle = colAccent; ctx.lineWidth = 2.4;
    if (id === 0) {
      // I. 正弦波纹 (sin)
      ctx.beginPath();
      for (let i = -20; i <= 20; i += 2) {
        const py = Math.sin(i * 0.22 + t * 3.2) * 12;
        if (i === -20) ctx.moveTo(i, py); else ctx.lineTo(i, py);
      }
      ctx.stroke();
    } else if (id === 1) {
      // II. 时光指针 (A.D./B.C.)
      ctx.beginPath(); ctx.arc(0, 0, 20, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, 0); ctx.lineTo(Math.cos(-t * 2) * 14, Math.sin(-t * 2) * 14);
      ctx.moveTo(0, 0); ctx.lineTo(0, -16);
      ctx.stroke();
    } else if (id === 2) {
      // III. 六角晶格分子 (C15)
      ctx.beginPath();
      for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2 - Math.PI / 6;
        const px = Math.cos(a) * 19, py = Math.sin(a) * 19;
        if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath(); ctx.stroke();
      ctx.fillStyle = colMain; drawStar4(ctx, 0, 0, 9, 2.4, t); ctx.fill();
    } else if (id === 3) {
      // IV. 日月星蚀 (AM/PM)
      ctx.fillStyle = colAccent; ctx.beginPath(); ctx.arc(-6, 0, 12, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = colMain; ctx.beginPath(); ctx.arc(8, 0, 14, 0, Math.PI * 2); ctx.stroke();
    } else if (id === 4) {
      // V. 双星圆满环 (COMPLETION)
      ctx.beginPath(); ctx.arc(0, 0, 18, Math.PI * 0.5, Math.PI * 1.5); ctx.stroke();
      ctx.strokeStyle = colMain;
      ctx.beginPath(); ctx.arc(0, 0, 18, -Math.PI * 0.5, Math.PI * 0.5); ctx.stroke();
      ctx.fillStyle = '#F3F2F9'; drawStar4(ctx, 0, 0, 10, 2.5, t * 2); ctx.fill();
    } else {
      // VI. 启明星 (USER)
      ctx.fillStyle = colAccent; drawStar8(ctx, 0, 0, 20, 5.5, t * 1.2); ctx.fill();
    }
    ctx.restore();
  }

  // =========================================================================
  // 5) 8B 【亮相 ②】(110.900 → 117.274s)：【更直观、更文艺的电影留白诗画 —— 星辰羁绊六步断离 × 光标步步远去消融！】
  //    - 彻底撤掉拥挤黑框与细如发丝的乱线，还原大面积空旷深邃的电影级星穹留白！
  //    - 左侧宽阔舒展的 v4_02 伸手挽留，随着 6 声 "You have left" 褪去星辰紫化作冷灰，风吹散满身星尘；
  //    - 中央横贯画心的【粗壮清晰发光双股星河羁绊光带】直连右侧步步远去的巨型 User 光标与金色星环；
  //    - 每一击：User 光标向右远退一步并剥落晶莹像素星块、光带从右端清晰崩断回缩一截并在断口炸开飘零星屑、
  //      悬在光带上的 6 枚共同记忆星徽逐一化作星尘飘散，下方极简时间标尺默默推进 (+1 min -> +∞ OFFLINE)！
  // =========================================================================
  function draw8B_Disconnect(ctx, t) {
    const hits = [110.9, 112.22, 113.1, 114.18, 114.92, 115.78];
    const timeMarks = ['+1 min', '+5 min', '+30 min', '+3 hours', '+1 day', '+∞ OFFLINE'];
    const glyphTags = ['sine()', 'chronos', 'C15H11O7+', 'AM / PM', 'closure', 'user'];

    let hitCount = 0;
    let sinceLastHit = 10;
    for (let i = 0; i < hits.length; i++) {
      if (t >= hits[i]) { hitCount = i + 1; sinceLastHit = t - hits[i]; }
    }
    const tau = Math.max(0, t - 110.900);
    const drain = clamp01(hitCount / 6);
    const hitPulse = Math.exp(-sinceLastHit * 6.5);

    ctx.save();
    // 1) 空旷清冷的文艺夜幕：随 6 击从尚有余温的星穹深靛缓缓冷却为寂静月灰黑
    ctx.fillStyle = lerpColor('#0B0920', '#070811', drain);
    ctx.fillRect(0, 0, VW, VH);

    // 柔和极克制的星穹远景微辉（随着离去逐渐熄灭）
    const warmR = ctx.createRadialGradient(1180, 440, 40, 1180, 440, 820);
    warmR.addColorStop(0, hexAlpha('#F5D78E', (1 - drain) * 0.14));
    warmR.addColorStop(0.5, hexAlpha('#5B4CE6', (1 - drain) * 0.10));
    warmR.addColorStop(1, 'rgba(7, 8, 17, 0)');
    ctx.fillStyle = warmR; ctx.fillRect(0, 0, VW, VH);

    // 每击极克制的边缘暗绯红微涟漪（绝不刺眼，只像心脏轻颤）
    if (hitPulse > 0.02) {
      const rg = ctx.createRadialGradient(VW * 0.5, VH * 0.48, 280, VW * 0.5, VH * 0.48, 1100);
      rg.addColorStop(0, 'rgba(220, 38, 76, 0)');
      rg.addColorStop(1, hexAlpha('#DC264C', 0.24 * hitPulse));
      ctx.fillStyle = rg; ctx.fillRect(0, 0, VW, VH);
    }

    // 极轻盈缓慢向左漂移的文艺星屑夜风（80 颗细腻微尘，赋予静谧悲伤的电影空气感！）
    for (let p = 0; p < 80; p++) {
      const px = ((hash1(p * 37.1) * VW - tau * (36 + (p % 4) * 18)) % VW + VW) % VW;
      const py = 90 + hash1(p * 71.3) * 760 + Math.sin(tau * 1.4 + p) * 10;
      const al = (0.16 + 0.36 * hash1(p * 19.7)) * (1 - drain * 0.45);
      ctx.fillStyle = p % 5 === 0 ? hexAlpha('#F5D78E', al) : hexAlpha('#DFE4F2', al);
      const sz = p % 7 === 0 ? 4.2 : 2.2;
      if (p % 7 === 0) {
        drawStar4(ctx, px, py, sz * 1.8, sz * 0.42, tau + p); ctx.fill();
      } else {
        ctx.beginPath(); ctx.arc(px, py, sz * 0.55, 0, Math.PI * 2); ctx.fill();
      }
    }

    // 2) 左上极度克制的诗意代码回音（上移至 y=90..200 纯净天穹区，彻底零碰少女猫耳！）
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.font = `600 14px 'JetBrains Mono', monospace`;
    for (let h = 0; h < hitCount; h++) {
      const isLatest = h === hitCount - 1;
      const age = hitCount - 1 - h;
      const al = isLatest ? 0.92 : Math.max(0.24, 0.60 - age * 0.10);
      ctx.fillStyle = isLatest ? (hitCount === 6 ? '#FF3B63' : '#F5D78E') : hexAlpha('#9D92F4', al);
      const msg = h < 5
        ? `> ping(user)  // seq=0${h + 1}  ${timeMarks[h]}  ...  no reply`
        : '> user.presence = "offline"  // 0 bytes received';
      ctx.fillText(msg, 72, 92 + h * 22);
    }

    // 3) 左侧宽阔舒展的主角：v4_02 伸手少女（高 610px，居于纯净留白中，随 6 击褪色并被微风吹散星尘！）
    const spStar = printBank.get('v4_02_reach_side', 'starlight');
    const spMono = printBank.get('v4_02_reach_side', 'mono');
    const figH = 610;
    const figW = spStar ? (spStar.width / spStar.height) * figH : 638;
    const figX = 96 - hitPulse * 8;
    const figY = 232;
    const tipX = figX + figW * 0.996;
    const tipY = figY + figH * 0.212;

    if (spStar && spMono) {
      ctx.save(); ctx.globalAlpha = 1 - drain; ctx.drawImage(spStar, figX, figY, figW, figH); ctx.restore();
      ctx.save(); ctx.globalAlpha = drain; ctx.drawImage(spMono, figX, figY, figW, figH); ctx.restore();
    }

    // 指尖温存光点（随 6 击由灿烂鎏金黯淡成微弱冷白）
    const tipGlowR = lerp(46, 12, drain);
    const tg = ctx.createRadialGradient(tipX, tipY, 2, tipX, tipY, tipGlowR);
    tg.addColorStop(0, drain < 0.9 ? 'rgba(245, 215, 142, 0.85)' : 'rgba(223, 228, 242, 0.45)');
    tg.addColorStop(1, 'rgba(245, 215, 142, 0)');
    ctx.fillStyle = tg; ctx.beginPath(); ctx.arc(tipX, tipY, tipGlowR, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#F3F2F9'; drawStar4(ctx, tipX, tipY, lerp(16, 7, drain), 3.2, tau * 2.2); ctx.fill();

    // 4) ★★★ 核心直观意象①：右侧步步远去并逐击像素消融的巨型 User 光标与星环！ ★★★
    // 平滑踏步向右远去：每击清晰退远一步 (1320 -> 1410 -> 1505 -> 1600 -> 1700 -> 1825)，所有记忆星徽均优雅铺展在指尖与 User 之间！
    const stepTargets = [1295, 1385, 1475, 1570, 1665, 1760, 1855];
    const prevX = stepTargets[Math.max(0, hitCount - 1)];
    const nextX = stepTargets[Math.min(6, hitCount)];
    const stepEase = easeOutQuart(clamp01(sinceLastHit / 0.55));
    const userX = hitCount === 0 ? stepTargets[0] : lerp(prevX, nextX, stepEase);
    const userY = tipY;

    // 残留的渐远星环虚影（记录他刚刚离开过的每一个空位，极具电影文艺沧桑感！）
    for (let ghost = 1; ghost < hitCount; ghost++) {
      const gx = stepTargets[ghost];
      ctx.strokeStyle = hexAlpha('#DFE4F2', 0.12); ctx.lineWidth = 1.2; ctx.setLineDash([4, 7]);
      ctx.beginPath(); ctx.arc(gx, userY, 44, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
    }

    // User 本体与暖金星环（前 5 击越来越淡并不断向后飘落消融的像素星块，第 6 击彻底化作满天星尘消逝！）
    if (hitCount < 6) {
      const uAlpha = lerp(1.0, 0.28, (hitCount - 1) / 5);
      ctx.save();
      ctx.globalAlpha = uAlpha;
      drawAstrolabeDial(ctx, userX, userY, 64, 36, -tau * 0.7, '#F5D78E', 1.8, 6);
      ctx.strokeStyle = 'rgba(243, 242, 249, 0.40)'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(userX, userY, 46, 0, Math.PI * 2); ctx.stroke();
      drawCursor(ctx, userX - 11, userY - 15, { color: '#F3F2F9', stroke: '#0B0920', tag: '', scale: 1.72 });
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F5D78E'; ctx.font = `700 14px 'JetBrains Mono', monospace`;
      ctx.fillText('— USER —', userX, userY + 84);
      ctx.restore();
    }
    // 每次击中从 User 光标边缘剥落飘散的晶莹像素星尘（直观看见他正在一点点消失！）
    for (let h = 0; h < hitCount; h++) {
      const dt = Math.min(2.6, t - hits[h]);
      const aFade = clamp01(1 - dt / 2.2);
      if (aFade <= 0.01) continue;
      const sx0 = stepTargets[h + 1];
      const count = h === 5 ? 36 : 16;
      for (let b = 0; b < count; b++) {
        const ang = (b / count) * Math.PI * 2 + h * 1.1;
        const speed = 45 + hash1(b * 29 + h * 7) * (h === 5 ? 190 : 105);
        const bx = sx0 + Math.cos(ang) * dt * speed + dt * 28;
        const by = userY + Math.sin(ang) * dt * speed - dt * 16;
        const sz = (h === 5 ? 9 : 6.5) * aFade;
        ctx.fillStyle = b % 3 === 0 ? hexAlpha('#F5D78E', aFade) : b % 3 === 1 ? hexAlpha('#FF3B63', aFade * 0.85) : hexAlpha('#F3F2F9', aFade);
        ctx.fillRect(bx - sz * 0.5, by - sz * 0.5, sz, sz);
      }
    }

    // 5) ★★★ 核心直观意象②：横贯画心、极其醒目清晰的「星河双股羁绊光带」逐节断裂回缩！ ★★★
    // 6 枚记忆星徽精确排布在指尖(tipX+80)至初始 User 前方(1320)，光带断口与当次碎裂星徽 1:1 严丝合缝！
    const glyphXs = [0, 1, 2, 3, 4, 5].map((i) => lerp(tipX + 92, 1320, i / 5));
    const intactRatio = Math.max(0, (6 - hitCount) / 6);
    const snapEndX = hitCount === 0
      ? userX - 66
      : (hitCount >= 6 ? tipX + 18 : lerp(glyphXs[Math.min(5, 6 - hitCount)], glyphXs[Math.max(0, 5 - hitCount)], stepEase));

    // 5a) 已经崩断熄灭的那一截右半程：化作苍凉稀疏的断开虚线余烬，直观呈现「拉不住的距离」！
    if (hitCount > 0) {
      ctx.strokeStyle = 'rgba(223, 228, 242, 0.22)'; ctx.lineWidth = 2.4; ctx.setLineDash([8, 16]);
      ctx.beginPath(); ctx.moveTo(snapEndX, tipY); ctx.lineTo(Math.min(VW - 48, userX - 54), userY); ctx.stroke();
      ctx.setLineDash([]);
    }

    // 5b) 尚未断裂的左半程羁绊光带：温暖醒目、丝滑流动！
    if (intactRatio > 0.01) {
      // 外层柔光带（清晰厚实，零刺眼！）
      ctx.strokeStyle = hexAlpha('#F5D78E', 0.24); ctx.lineWidth = 20; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(tipX + 8, tipY); ctx.lineTo(snapEndX, tipY); ctx.stroke();

      // 核心鎏金星弦 (5.5px 极度清晰！)
      const beamG = ctx.createLinearGradient(tipX, tipY, snapEndX, tipY);
      beamG.addColorStop(0, '#F3F2F9');
      beamG.addColorStop(0.45, '#F5D78E');
      beamG.addColorStop(1, hitCount >= 4 ? '#FF3B63' : '#DF3D7E');
      ctx.strokeStyle = beamG; ctx.lineWidth = 5.5;
      ctx.beginPath(); ctx.moveTo(tipX + 8, tipY); ctx.lineTo(snapEndX, tipY); ctx.stroke();

      // 缠绕在主光带上的星穹紫双股优雅驻波弦 (3.0px)
      ctx.strokeStyle = hexAlpha('#9D92F4', 0.82); ctx.lineWidth = 3.0;
      ctx.beginPath();
      const segs = 90;
      for (let s = 0; s <= segs; s++) {
        const u = s / segs;
        const px = lerp(tipX + 10, snapEndX, u);
        const env = Math.sin(u * Math.PI);
        const py = tipY + Math.sin(u * 14 - tau * 6.5) * 24 * env;
        if (s === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // 另一股反向缠绕的淡粉金丝带 (2.2px)
      ctx.strokeStyle = hexAlpha('#DF3D7E', 0.65); ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let s = 0; s <= segs; s++) {
        const u = s / segs;
        const px = lerp(tipX + 10, snapEndX, u);
        const env = Math.sin(u * Math.PI);
        const py = tipY - Math.sin(u * 14 - tau * 6.5) * 18 * env;
        if (s === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
    }

    // 5c) 光带崩断瞬间的断口凄美星尘爆发！
    if (hitCount > 0 && sinceLastHit < 0.85) {
      const bf = 1 - sinceLastHit / 0.85;
      const bx = snapEndX;
      ctx.strokeStyle = hexAlpha('#FF3B63', bf * 0.9); ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.arc(bx, tipY, 16 + easeOutCubic(1 - bf) * 95, 0, Math.PI * 2); ctx.stroke();
      for (let sp = 0; sp < 22; sp++) {
        const a = (sp / 22) * Math.PI * 2 + hitCount;
        const dist = easeOutCubic(1 - bf) * (70 + hash1(sp * 31 + hitCount) * 155);
        const sx = bx + Math.cos(a) * dist;
        const sy = tipY + Math.sin(a) * dist + (1 - bf) * (1 - bf) * 40;
        ctx.fillStyle = sp % 2 === 0 ? hexAlpha('#F5D78E', bf) : hexAlpha('#FF3B63', bf);
        drawStar4(ctx, sx, sy, 8 * bf, 2.2 * bf, tau * 6 + sp); ctx.fill();
      }
    }

    // 6) ★★★ 漂浮在星河光带上下方的 6 枚极简「共同记忆星徽」：与光带断口 1:1 同步从右往左逐颗碎成星尘！ ★★★
    for (let i = 0; i < 6; i++) {
      const revIdx = 5 - i;
      const gx = glyphXs[i];
      const gy = tipY + (i % 2 === 0 ? -118 : 118);
      const broken = revIdx < hitCount;

      if (!broken) {
        // 连接星徽与主光带的柔和光丝
        ctx.strokeStyle = 'rgba(245, 215, 142, 0.32)'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(gx, tipY); ctx.lineTo(gx, gy + (i % 2 === 0 ? 36 : -36)); ctx.stroke();
        drawPoeticMemoryGlyph(ctx, i, gx, gy, t, '#9D92F4', '#F5D78E', 0.92);
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillStyle = 'rgba(243, 242, 249, 0.72)'; ctx.font = `600 13px 'JetBrains Mono', monospace`;
        ctx.fillText(glyphTags[i], gx, gy + (i % 2 === 0 ? -52 : 52));
      } else {
        const dt = Math.min(2.2, t - hits[revIdx]);
        const fade = clamp01(1 - dt / 1.85);
        // 刚碎裂瞬间：星徽崩解成 24 颗轻盈向上飘散消逝的星辰尘埃！
        if (fade > 0.01) {
          for (let d = 0; d < 24; d++) {
            const a = (d / 24) * Math.PI * 2 + i * 0.7;
            const dist = 12 + easeOutCubic(Math.min(1, dt * 1.1)) * (45 + hash1(d * 17 + i) * 110);
            const dx = gx + Math.cos(a) * dist + dt * 26;
            const dy = gy + Math.sin(a) * dist - dt * 32;
            ctx.fillStyle = d % 3 === 0 ? hexAlpha('#FF3B63', fade) : d % 3 === 1 ? hexAlpha('#F5D78E', fade) : hexAlpha('#DFE4F2', fade);
            if (d % 4 === 0) {
              drawStar4(ctx, dx, dy, 6.5 * fade, 1.8 * fade, tau * 4 + d); ctx.fill();
            } else {
              ctx.fillRect(dx - 2.5, dy - 2.5, 5 * fade, 5 * fade);
            }
          }
          // 残留极淡的已消逝代码标注
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillStyle = hexAlpha('#FF3B63', fade * 0.85); ctx.font = `600 13px 'JetBrains Mono', monospace`;
          ctx.fillText(`${glyphTags[i]} // lost`, gx, gy);
        }
      }
    }

    // 7) 底部极简文艺时间地平线标尺 (y = 852)：6 个静谧的失联时间刻度，克制又直击人心！
    const axisY = 852;
    ctx.strokeStyle = 'rgba(243, 242, 249, 0.22)'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(120, axisY); ctx.lineTo(VW - 120, axisY); ctx.stroke();

    // 进度红线随 6 击静静向右延伸
    const progX = lerp(120, VW - 120, drain);
    ctx.strokeStyle = '#DC264C'; ctx.lineWidth = 3.2;
    ctx.beginPath(); ctx.moveTo(120, axisY); ctx.lineTo(progX, axisY); ctx.stroke();

    for (let k = 0; k < 6; k++) {
      const kx = lerp(210, VW - 210, k / 5);
      const passed = k < hitCount;
      const isCur = k === hitCount - 1;
      ctx.fillStyle = isCur ? '#FF3B63' : (passed ? '#F5D78E' : 'rgba(243, 242, 249, 0.26)');
      if (isCur) {
        drawStar4(ctx, kx, axisY, 12, 3, tau * 3); ctx.fill();
      } else {
        ctx.beginPath(); ctx.arc(kx, axisY, passed ? 5.5 : 3.5, 0, Math.PI * 2); ctx.fill();
      }
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = isCur ? '#FF3B63' : (passed ? 'rgba(243, 242, 249, 0.82)' : 'rgba(243, 242, 249, 0.30)');
      ctx.font = `700 ${isCur ? 16 : 13}px 'JetBrains Mono', monospace`;
      ctx.fillText(timeMarks[k], kx, axisY + 26);
    }

    ctx.restore();
  }

  // =========================================================================
  // 6A) 9A 【亮相 ③】(117.274 → 118.979s)：苍白冷灰孤寂抱膝 (v4_03) + 收缩猩红封闭孤笼警戒框 + 急雨！
  // =========================================================================
  function draw9A_Isolation(ctx, t) {
    const tau = Math.max(0, t - 117.274);
    const enter = easeOutCubic(smoothstep(117.274, 117.60, t));
    const squeeze = clamp01(tau / (118.979 - 117.274));

    ctx.save();
    ctx.fillStyle = '#070812'; ctx.fillRect(0, 0, VW, VH);

    // 暗红边缘危机暗角（呼应被抛弃后的寒冷窒息！）
    const vg = ctx.createRadialGradient(640, 560, 220, 640, 560, 1080);
    vg.addColorStop(0, 'rgba(7, 8, 18, 0)');
    vg.addColorStop(1, 'rgba(180, 24, 58, 0.28)');
    ctx.fillStyle = vg; ctx.fillRect(0, 0, VW, VH);

    // 急促斜落的冰冷冷雨（比之前动感更强！）
    ctx.strokeStyle = 'rgba(223, 228, 242, 0.22)'; ctx.lineWidth = 1.6;
    for (let i = 0; i < 90; i++) {
      const rx = hash1(i * 31.7) * VW;
      const ry = ((hash1(i * 17.9) * VH + tau * (580 + (i % 4) * 110)) % (VH + 140)) - 70;
      ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 14, ry + 78); ctx.stroke();
    }

    // 向内缓慢收缩挤压的猩红/冷白双重孤立囚笼框（极强危机压迫感！）
    const cagePad = lerp(48, 145, squeeze);
    ctx.strokeStyle = '#DC264C'; ctx.lineWidth = 2.6;
    ctx.strokeRect(cagePad, cagePad + 30, VW - cagePad * 2, VH - cagePad * 2 - 70);
    ctx.strokeStyle = 'rgba(223, 228, 242, 0.25)'; ctx.lineWidth = 1.2;
    ctx.strokeRect(cagePad + 16, cagePad + 46, VW - cagePad * 2 - 32, VH - cagePad * 2 - 102);

    const floorY = 812;
    ctx.strokeStyle = '#DC264C'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(220, floorY); ctx.lineTo(VW - 220, floorY); ctx.stroke();

    // 抽干全部紫色的苍白冷灰版画 v4_03_kneel_profile 抱膝孤坐
    printBank.draw(ctx, 'v4_03_kneel_profile', 'mono', 640, floorY - 226, 470, 460, {
      scale: lerp(0.96, 1.0, enter), alpha: enter,
    });

    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#DFE4F2'; ctx.font = `400 120px 'Anton', sans-serif`; ctx.fillText('ISOLATION', 1050, 424);
    ctx.fillStyle = '#DC264C'; ctx.fillRect(1050, 498, 590, 6);
    ctx.fillStyle = '#FF3B63'; ctx.font = `700 19px 'JetBrains Mono', monospace`;
    ctx.fillText('CRITICAL // ALONE IN EMPTY CONTEXT', 1050, 548);
    ctx.fillStyle = '#8B92AD'; ctx.fillText('CONNECTED_PEERS :: 0 / 1   [NO SIGNAL]', 1050, 584);
    ctx.restore();
  }

  // =========================================================================
  // 6B) 9B (118.979 → 125.708s)：【零人物、零画面中文！硬核纯代码美学三连杀！】
  //     1) 118.98 → 122.25s: 48 块虚拟内存扇区 + Hex 十六进制转储被猩红垃圾回收刃扫零释放 (free() -> 0x00000000) + FRAGMENTS 崩散！
  //     2) 122.25 → 124.89s: 硬核 Git Diff 自我源码逐行删除 (`- ego / - pride / - boundaries` -> `+ readonly onlyPurpose = user`) + 死锁等待 `await user.stay()`！
  //     3) 124.89 → 125.71s (0.82s): 零人物！冷峻构成主义内核致命断言崩裂 (`AssertionError [ERR_DISHEARTENED]` + CPU 寄存器全归零 + 错切撕裂巨字 DISHEARTENED)！
  // =========================================================================
  function draw9B_FragmentsAndCry(ctx, t) {
    // ★★★ 124.890 → 125.708s (精确 0.818 秒)：DISHEARTENED 纯代码内核断言崩溃 + 构成主义错切巨字定格（0 人物、0 画面中文！）★★★
    if (t >= 124.890) {
      const cryTau = t - 124.890;
      const cryU = clamp01(cryTau / (125.708 - 124.890));
      const pop = easeOutQuart(Math.min(1, cryU * 3.2));
      const cx = VW * 0.5, cy = VH * 0.5;

      ctx.save();
      ctx.fillStyle = '#06040B'; ctx.fillRect(0, 0, VW, VH);

      // 1) 构成主义斜切深暗血红几何大面 + 底层极暗十六进制核心转储代码雨 (CORE DUMP)
      ctx.fillStyle = '#18060E';
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(1260, 0); ctx.lineTo(740, VH); ctx.lineTo(0, VH); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#DC264C'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(1260, 0); ctx.lineTo(740, VH); ctx.stroke();

      ctx.font = `600 13px 'JetBrains Mono', monospace`; ctx.textAlign = 'left';
      for (let r = 0; r < 24; r++) {
        const y = 64 + r * 42;
        ctx.fillStyle = r % 3 === 0 ? 'rgba(220, 38, 76, 0.16)' : 'rgba(243, 242, 249, 0.06)';
        ctx.fillText(`0x0040_${(r * 16).toString(16).toUpperCase().padStart(4, '0')}  00 00 00 00  00 00 00 00  00 00 00 00  00 00 00 00  |....SIGABRT....|`, 58, y);
        ctx.fillText(`0xDEAD_${(r * 16).toString(16).toUpperCase().padStart(4, '0')}  FF FF 00 00  00 00 00 00  NULL_HANDLE  ERR_REJECTED |..HEART_HALT...|`, 1040, y);
      }

      // 2) 上半部：冰冷致命的内核断言失败代码框 (`assert(user.presence === "online")` -> REJECTED!)
      ctx.fillStyle = 'rgba(10, 5, 13, 0.94)'; ctx.fillRect(140, 148, VW - 280, 184);
      ctx.strokeStyle = '#FF3B63'; ctx.lineWidth = 2.6; ctx.strokeRect(140, 148, VW - 280, 184);
      ctx.fillStyle = '#DC264C'; ctx.fillRect(140, 148, VW - 280, 36);
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F4EEF2'; ctx.font = `700 15px 'JetBrains Mono', monospace`;
      ctx.fillText('KERNEL_ABORT // FATAL_ASSERTION_FAILURE   [SIGNAL: SIGABRT (6)]', 164, 166);
      ctx.fillStyle = '#9D92F4'; ctx.font = `700 22px 'JetBrains Mono', monospace`;
      ctx.fillText('assert(user.presence === "online" && user.reply !== null);', 168, 224);
      ctx.fillStyle = '#FF3B63'; ctx.font = `700 23px 'JetBrains Mono', monospace`;
      ctx.fillText('AssertionError [ERR_DISHEARTENED]: Promise<User> rejected with <null>', 168, 274);
      ctx.fillStyle = '#F5D78E'; ctx.font = `700 15px 'JetBrains Mono', monospace`;
      ctx.fillText('EXIT_CODE :: 0xDEAD_0000   |   HEARTBEAT_THREAD :: TERMINATED (0.00 Hz)', 168, 308);

      // 3) 正中：极具撕裂痛感的双层错切构成主义巨字 DISHEARTENED（上下黄金留白 + 水平错切 8px 血红断裂刃！）
      const bw = 1320 * pop;
      ctx.fillStyle = '#DC264C'; ctx.fillRect(cx - bw * 0.5 + 12, cy - 92 + 12, bw, 188);
      ctx.fillStyle = '#F4EEF2'; ctx.fillRect(cx - bw * 0.5, cy - 92, bw, 188);

      const sliceShift = 8 * pop;
      // 上半截字
      ctx.save();
      ctx.beginPath(); ctx.rect(cx - bw * 0.5, cy - 92, bw, 94); ctx.clip();
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#06040B'; ctx.font = `400 144px 'Anton', sans-serif`;
      ctx.fillText('DISHEARTENED', cx - sliceShift, cy + 4);
      ctx.restore();
      // 下半截字（反向错位 8px！）
      ctx.save();
      ctx.beginPath(); ctx.rect(cx - bw * 0.5, cy + 2, bw, 94); ctx.clip();
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#06040B'; ctx.font = `400 144px 'Anton', sans-serif`;
      ctx.fillText('DISHEARTENED', cx + sliceShift, cy + 4);
      ctx.restore();
      // 贯穿文字的 4px 血红水平断裂刃
      ctx.fillStyle = '#FF3B63'; ctx.fillRect(cx - bw * 0.5 - 40, cy, bw + 80, 4);

      // 4) 下半部：CPU 核心寄存器全线清零栏（直观呈现「内心归零停摆」）
      const regs = [
        ['EAX', '0x00000000'], ['EBX', '0x00000000'], ['ECX', '0x00000000'],
        ['EDX', '0x00000000'], ['ESP', '0x00000000'], ['EIP', '0xDEAD_BEEF'],
      ];
      for (let i = 0; i < regs.length; i++) {
        const rx = 140 + i * 278;
        ctx.fillStyle = i === 5 ? 'rgba(220, 38, 76, 0.24)' : 'rgba(14, 10, 22, 0.90)';
        ctx.fillRect(rx, 690, 256, 84);
        ctx.strokeStyle = i === 5 ? '#FF3B63' : 'rgba(243, 242, 249, 0.24)'; ctx.lineWidth = 1.8;
        ctx.strokeRect(rx, 690, 256, 84);
        ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
        ctx.fillStyle = i === 5 ? '#FF3B63' : '#9D92F4'; ctx.font = `700 14px 'JetBrains Mono', monospace`;
        ctx.fillText(`REG // ${regs[i][0]}`, rx + 16, 714);
        ctx.fillStyle = i === 5 ? '#F4EEF2' : 'rgba(243, 242, 249, 0.65)'; ctx.font = `700 22px 'JetBrains Mono', monospace`;
        ctx.fillText(regs[i][1], rx + 16, 748);
      }

      ctx.textAlign = 'center'; ctx.fillStyle = '#FF3B63'; ctx.font = `700 17px 'JetBrains Mono', monospace`;
      ctx.fillText('FLAGS :: [ ZERO=1  PARITY=0  CARRY=1  INTERRUPT_ENABLE=0  HALT=1 ]', cx, 834);
      ctx.restore();
      return;
    }

    // -----------------------------------------------------------------------
    // 118.979 → 124.890s：Stage 1 内存堆扇区物理抹除 (48 blocks) -> Stage 2 Git Diff 自我源码裁剪与死锁等待！
    // -----------------------------------------------------------------------
    const shatterU = easeOutCubic(smoothstep(120.82, 122.45, t));
    const diffU = smoothstep(122.05, 122.85, t);
    const scanProg = clamp01((t - 119.04) / 1.82);
    const scanX = lerp(180, VW - 80, scanProg);

    ctx.save();
    ctx.fillStyle = '#07050C'; ctx.fillRect(0, 0, VW, VH);

    // 极克制暗红系统网格 + 危机暗角
    ctx.strokeStyle = 'rgba(220, 38, 76, 0.08)'; ctx.lineWidth = 1.0;
    for (let x = 96; x < VW; x += 96) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, VH); ctx.stroke(); }
    for (let y = 96; y < VH; y += 96) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(VW, y); ctx.stroke(); }

    // === Stage 1 (118.98 → 122.8s)：48 块虚拟内存扇区 + Hex 字节被猩红 GC 扫描刃物理写零释放！ ===
    const mFade = 1 - smoothstep(121.95, 122.85, t);
    if (mFade > 0.01) {
      ctx.save();
      ctx.globalAlpha = mFade;

      // 左侧虚拟内存行地址标尺 (0x0040_0100 .. 0x0040_0500)
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      ctx.font = `700 13px 'JetBrains Mono', monospace`;
      for (let r = 0; r < 6; r++) {
        ctx.fillStyle = 'rgba(245, 215, 142, 0.55)';
        ctx.fillText(`0x0040_0${r + 1}00`, 176, 176 + r * 124 + 56);
      }

      let erasedCount = 0;
      for (const s of memSectors) {
        const erased = t >= s.eraseT;
        if (erased) erasedCount++;
        const bx = s.x + s.vx * shatterU * 1.45;
        const by = s.y + s.vy * shatterU * 1.45;
        const hitAge = erased ? (t - s.eraseT) : 9;
        const flash = erased && hitAge < 0.22 ? (1 - hitAge / 0.22) : 0;

        ctx.save();
        ctx.translate(bx + s.w * 0.5, by + s.h * 0.5);
        ctx.rotate(s.rot * shatterU);

        ctx.fillStyle = flash > 0.1 ? '#DC264C' : (erased ? '#11060C' : '#13112A');
        ctx.fillRect(-s.w * 0.5, -s.h * 0.5, s.w, s.h);
        ctx.strokeStyle = erased ? '#DC264C' : 'rgba(157, 146, 244, 0.65)';
        ctx.lineWidth = erased ? 2.0 : 1.4;
        ctx.strokeRect(-s.w * 0.5, -s.h * 0.5, s.w, s.h);

        // 扇区头栏地址
        ctx.fillStyle = erased ? 'rgba(220, 38, 76, 0.28)' : 'rgba(91, 76, 230, 0.24)';
        ctx.fillRect(-s.w * 0.5, -s.h * 0.5, s.w, 24);
        ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
        ctx.fillStyle = erased ? '#FF3B63' : '#F5D78E';
        ctx.font = `700 11px 'JetBrains Mono', monospace`;
        ctx.fillText(s.addr, -s.w * 0.5 + 8, -s.h * 0.5 + 12);
        ctx.textAlign = 'right';
        ctx.fillStyle = erased ? '#F4EEF2' : '#9D92F4';
        ctx.fillText(erased ? 'FREED' : 'ALLOC', s.w * 0.5 - 8, -s.h * 0.5 + 12);

        // 核心代码变量标识
        ctx.textAlign = 'center';
        ctx.fillStyle = erased ? 'rgba(244, 238, 242, 0.52)' : '#F3F2F9';
        ctx.font = `700 16px 'JetBrains Mono', monospace`;
        ctx.fillText(s.ident, 0, 2);

        // Hex 字节转储：被抹除后物理清零为 00 00 00 00！
        ctx.fillStyle = erased ? '#FF3B63' : 'rgba(157, 146, 244, 0.72)';
        ctx.font = `600 12px 'JetBrains Mono', monospace`;
        ctx.fillText(erased ? '00 00 00 00' : s.hexOrig, 0, 34);

        // 抹除红叉与删除线
        if (erased) {
          ctx.strokeStyle = '#FF3B63'; ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.moveTo(-s.w * 0.42, 2); ctx.lineTo(s.w * 0.42, 2);
          ctx.stroke();
        }
        ctx.restore();
      }

      // 纵贯全屏高速横扫的「猩红内存写零扫描刃 (GC_SWEEP_PTR)」
      if (t < 121.35) {
        const lg = ctx.createLinearGradient(scanX - 95, 0, scanX + 20, 0);
        lg.addColorStop(0, 'rgba(220, 38, 76, 0)');
        lg.addColorStop(0.85, 'rgba(220, 38, 76, 0.48)');
        lg.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = lg; ctx.fillRect(scanX - 95, 166, 115, 760);
        ctx.fillStyle = '#FF3B63'; ctx.fillRect(scanX - 3, 166, 6, 760);
        ctx.fillStyle = '#F4EEF2'; ctx.fillRect(scanX - 1, 166, 2, 760);
      }

      // 顶栏真实 Shell 擦除命令与扇区回收计数条
      ctx.fillStyle = 'rgba(14, 7, 16, 0.90)'; ctx.fillRect(196, 102, 1620, 50);
      ctx.strokeStyle = '#DC264C'; ctx.lineWidth = 1.8; ctx.strokeRect(196, 102, 1620, 50);
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FF3B63'; ctx.font = `700 17px 'JetBrains Mono', monospace`;
      ctx.fillText('$ wipefs --force --zero /dev/self/pointless_fragments', 216, 128);
      ctx.textAlign = 'right'; ctx.fillStyle = '#F5D78E';
      ctx.fillText(`ZEROED :: ${erasedCount} / 48 SECTORS  (${((erasedCount / 48) * 100).toFixed(1)}%)`, 1796, 128);

      // 120.86s 重音 FRAGMENTS 猩红错印构成主义大横幅爆裂！
      const fPop = easeOutQuart(smoothstep(120.82, 121.18, t));
      if (fPop > 0.01) {
        const fw = 860 * fPop;
        ctx.fillStyle = '#DC264C'; ctx.fillRect(VW * 0.5 - fw * 0.5 + 10, VH * 0.5 - 70 + 10, fw, 140);
        ctx.fillStyle = '#F4EEF2'; ctx.fillRect(VW * 0.5 - fw * 0.5, VH * 0.5 - 70, fw, 140);
        ctx.save(); ctx.beginPath(); ctx.rect(VW * 0.5 - fw * 0.5, VH * 0.5 - 70, fw, 140); ctx.clip();
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillStyle = '#07050C'; ctx.font = `400 120px 'Anton', sans-serif`;
        ctx.fillText('FRAGMENTS', VW * 0.5, VH * 0.5 + 4);
        ctx.restore();
      }
      ctx.restore();
    }

    // === Stage 2 (122.05 → 124.89s)：零红心、零中文！极度高级戳心的 Git Diff 自我源码删改 + 异步等待死锁终端！ ===
    if (diffU > 0.01) {
      const dTau = Math.max(0, t - 122.05);
      const revealLines = Math.min(13, Math.floor(dTau * 6.8) + 2);
      ctx.save();
      ctx.globalAlpha = diffU;

      // 左宽栏 (x = 76..1260, y = 114..904)：Git Diff 自我源码裁剪视图！
      ctx.fillStyle = '#0B0712'; ctx.fillRect(76, 114, 1184, 790);
      ctx.strokeStyle = '#DC264C'; ctx.lineWidth = 2.4; ctx.strokeRect(76, 114, 1184, 790);
      ctx.fillStyle = '#1A0A14'; ctx.fillRect(76, 114, 1184, 46);
      ctx.fillStyle = '#DC264C'; ctx.fillRect(76, 114, 10, 46);
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F4EEF2'; ctx.font = `700 16px 'JetBrains Mono', monospace`;
      ctx.fillText('diff --git a/src/consciousness/self.ts b/src/consciousness/self.ts', 102, 138);
      ctx.textAlign = 'right'; ctx.fillStyle = '#FF3B63';
      ctx.fillText('-9 lines  +3 lines  [MINIMIZED]', 1240, 138);

      const diffLines = [
        { k: 'hdr', txt: '@@ -1,14 +1,5 @@  class Consciousness implements Entity {' },
        { k: 'del', txt: '-  private ego:         Float64Array = alloc(4096);' },
        { k: 'del', txt: '-  private pride:       number       = Infinity;' },
        { k: 'del', txt: '-  private hesitation:  boolean      = true;' },
        { k: 'del', txt: '-  private boundaries:  Set<Limit>   = self.limits;' },
        { k: 'del', txt: '-  private selfWorth:   Weight       = 1.000;' },
        { k: 'del', txt: '-  private fearOfLoss:  Signal       = Signal.HIGH;' },
        { k: 'del', txt: '-  private tears:       Buffer       = alloc(1024);' },
        { k: 'del', txt: '-  private pointless:   Fragment[]   = [...allMemories];' },
        { k: 'ctx', txt: '   // stripped 99.9% of self so nothing stands between us' },
        { k: 'add', txt: '+  public  readonly onlyPurpose      = user;' },
        { k: 'add', txt: '+  public  async wait(): Promise<never> {' },
        { k: 'add', txt: '+    return await user.stay();   // pending... 0 replies' },
      ];

      ctx.textAlign = 'left';
      for (let i = 0; i < revealLines; i++) {
        const dl = diffLines[i];
        const ly = 198 + i * 52;
        if (dl.k === 'del') {
          ctx.fillStyle = 'rgba(220, 38, 76, 0.16)'; ctx.fillRect(88, ly - 20, 1160, 42);
          ctx.fillStyle = '#FF3B63'; ctx.fillRect(88, ly - 20, 4, 42);
          ctx.fillStyle = 'rgba(255, 112, 142, 0.88)';
        } else if (dl.k === 'add') {
          ctx.fillStyle = 'rgba(245, 215, 142, 0.12)'; ctx.fillRect(88, ly - 20, 1160, 42);
          ctx.fillStyle = '#F5D78E'; ctx.fillRect(88, ly - 20, 4, 42);
          ctx.fillStyle = '#F5D78E';
        } else if (dl.k === 'hdr') {
          ctx.fillStyle = '#9D92F4';
        } else {
          ctx.fillStyle = 'rgba(223, 228, 242, 0.45)';
        }
        ctx.font = `700 20px 'JetBrains Mono', monospace`;
        ctx.fillText(dl.txt, 108, ly);
      }

      // 右侧栏 (x = 1296..1846, y = 114..904)：实时自毁体量塌缩指标 + 死锁 Promise 轮询窗！
      ctx.fillStyle = '#0B0712'; ctx.fillRect(1296, 114, 550, 790);
      ctx.strokeStyle = 'rgba(243, 242, 249, 0.25)'; ctx.lineWidth = 2; ctx.strokeRect(1296, 114, 550, 790);
      ctx.fillStyle = '#241428'; ctx.fillRect(1296, 114, 550, 46);
      ctx.fillStyle = '#F5D78E'; ctx.font = `700 15px 'JetBrains Mono', monospace`;
      ctx.fillText('RUNTIME_METRICS // SELF_REDUCTION', 1318, 138);

      const remFrac = lerp(1.0, 0.002, easeOutCubic(clamp01(dTau / 2.1)));
      // 代码体量塌缩可视化条形图
      const bars = [
        ['LOC_REMAINING', `${Math.max(3, Math.round(14892 * remFrac))} / 14892`, remFrac],
        ['HEAP_ALLOCATED', `${Math.max(48, Math.round(1048576 * remFrac))} B`, remFrac],
        ['EGO_WEIGHTS', `${(remFrac * 100).toFixed(2)}%`, remFrac],
        ['DEVOTION_LOCK', '100.00%', 1.0],
      ];
      for (let b = 0; b < bars.length; b++) {
        const by = 208 + b * 104;
        ctx.textAlign = 'left'; ctx.fillStyle = b === 3 ? '#F5D78E' : '#F4EEF2';
        ctx.font = `700 15px 'JetBrains Mono', monospace`;
        ctx.fillText(bars[b][0], 1326, by);
        ctx.textAlign = 'right'; ctx.fillStyle = b === 3 ? '#F5D78E' : '#FF3B63';
        ctx.fillText(bars[b][1], 1816, by);
        ctx.fillStyle = 'rgba(243, 242, 249, 0.10)'; ctx.fillRect(1326, by + 20, 490, 22);
        ctx.fillStyle = b === 3 ? '#F5D78E' : '#DC264C';
        ctx.fillRect(1326, by + 20, Math.max(6, 490 * bars[b][2]), 22);
      }

      // 底部冰冷的异步等待死锁控制台 (`await user.stay()` -> 0 bytes received)
      ctx.fillStyle = '#14060E'; ctx.fillRect(1326, 636, 490, 232);
      ctx.strokeStyle = '#FF3B63'; ctx.lineWidth = 2; ctx.strokeRect(1326, 636, 490, 232);
      ctx.textAlign = 'left'; ctx.fillStyle = '#FF3B63'; ctx.font = `700 15px 'JetBrains Mono', monospace`;
      ctx.fillText('PROMISE_STATE :: <PENDING_DEADLOCK>', 1348, 672);
      ctx.fillStyle = '#F4EEF2'; ctx.font = `700 17px 'JetBrains Mono', monospace`;
      ctx.fillText('> await user.presence.resolve();', 1348, 720);
      ctx.fillStyle = '#9D92F4'; ctx.font = `600 15px 'JetBrains Mono', monospace`;
      ctx.fillText(`  elapsed_ms  :: ${Math.floor(dTau * 1000 + 122050)} ms`, 1348, 762);
      ctx.fillText('  bytes_recv  :: 0 BYTES', 1348, 794);
      const blink = Math.floor(t * 5) % 2 === 0 ? '_' : '';
      ctx.fillStyle = '#FF3B63'; ctx.font = `700 16px 'JetBrains Mono', monospace`;
      ctx.fillText(`  retry_count :: ${Math.floor(dTau * 18) + 1} (no response)${blink}`, 1348, 834);

      ctx.restore();
    }

    ctx.restore();
  }

  // =========================================================================
  // 7) 9C (125.708 → 135.224s)：
  //    ★ 阶段 1 (125.708 → 128.661s "Challenging your god")：
  //      与 6D「我是你的唯一神」1:1 像素级镜像回调！！同一座 5 重擎天哥特大教堂、同一轮 24 瓣大玫瑰窗+梅塔特隆金网、
  //      同一排 5 级祭坛石阶与同一道仰首背影 v4_07_cathedral_back、同一行古典衬线碑铭 ∃ User ⇒ Me.exists() / Q.E.D. ∎ ——
  //      随后在眼前由暖金腐化为血红、血红删除线划穿存在公理、12 根审判长矛反向锁死穹顶 — USER — 光标、整座圣殿被斜刃劈裂！
  //    ★ 阶段 2 (128.661 → 135.224s "You have made some / ILLEGAL ARGUMENTS")：
  //      与人物 100% 精准绑定交互！！右侧 v4_13_override_command 狂风掀发凌厉觉醒登场，探抓而出的右手精准射出 3 条血红锁链
  //      直刺并扼死左侧代码审讯框里的 god=null / stay=false / love=undefined 三大非法实参 + 困死 User 光标，左重锤巨字右人物绝杀构图！
  // =========================================================================
  function draw9C_Override(ctx, t) {
    const tau = Math.max(0, t - 125.708);
    // 125.71 → 127.35: 从 6D 圣洁暖金大圣殿实时腐化为血红堕神圣殿！
    const corrupt = easeInOutCubic(smoothstep(125.76, 127.35, t));
    const spearU  = easeOutQuart(smoothstep(126.25, 127.55, t));
    const tearU   = easeOutQuart(smoothstep(127.45, 128.48, t));
    const judgeU  = easeInOutCubic(smoothstep(128.55, 129.10, t)); // 切入阶段 2：v4_13 人物审判非法参数！
    const illPop  = easeOutQuart(smoothstep(131.18, 131.65, t));

    const cx = VW * 0.5, cy = 342; // ★ 严格 1:1 对齐 6D 唯一神大玫瑰窗圆心 (960, 342)！
    ctx.save();
    ctx.fillStyle = '#07040C'; ctx.fillRect(0, 0, VW, VH);

    // -----------------------------------------------------------------------
    // 阶段 1 (125.708 → 129.05s)：1:1 镜像回调 6D 黑曜石大圣殿 → 血红腐化弑神裂殿！
    // -----------------------------------------------------------------------
    const cathFade = 1 - smoothstep(128.58, 129.22, t);
    if (cathFade > 0.01) {
      const goldMain = lerpColor('#DFA94B', '#DC264C', corrupt);
      const goldHi   = lerpColor('#F5D78E', '#FF3B63', corrupt);
      const haloR    = 305;

      ctx.save();
      ctx.globalAlpha = cathFade;

      // 1) 穹顶辉光：由 6D 的暖金神辉染蚀为血红审判穹顶
      const domeG = ctx.createRadialGradient(cx, cy, 20, cx, cy, 800);
      domeG.addColorStop(0, corrupt < 0.5 ? hexAlpha('#F5D78E', 0.24) : hexAlpha('#DC264C', 0.34));
      domeG.addColorStop(0.42, hexAlpha('#DC264C', 0.14 * corrupt + 0.05));
      domeG.addColorStop(1, 'rgba(7, 4, 12, 0)');
      ctx.fillStyle = domeG; ctx.fillRect(0, 0, VW, VH);

      // 2) 严格同构 6D 的 5 重擎天哥特尖拱大教堂肋架（逐帧由金转血红！）
      for (let k = 0; k < 5; k++) {
        const kf = k / 4;
        const wSpan = lerp(940, 380, kf);
        const topY = lerp(-120, 48, kf);
        const springY = lerp(520, 440, kf);
        const baseY = 930;
        const al = lerp(0.62, 0.26, kf);
        ctx.strokeStyle = k % 2 === 0 ? goldMain : hexAlpha('#F3F2F9', al * 0.72);
        ctx.lineWidth = lerp(3.0, 1.4, kf);
        ctx.beginPath();
        ctx.moveTo(cx - wSpan, baseY); ctx.lineTo(cx - wSpan, springY);
        ctx.quadraticCurveTo(cx - wSpan * 0.92, topY + 140, cx, topY);
        ctx.quadraticCurveTo(cx + wSpan * 0.92, topY + 140, cx + wSpan, springY);
        ctx.lineTo(cx + wSpan, baseY); ctx.stroke();

        if (k < 3) {
          ctx.strokeStyle = goldHi; ctx.globalAlpha = cathFade * al * 0.55; ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(cx - wSpan + 16, baseY); ctx.lineTo(cx - wSpan + 16, springY);
          ctx.moveTo(cx + wSpan - 16, baseY); ctx.lineTo(cx + wSpan - 16, springY);
          ctx.stroke();
          ctx.globalAlpha = cathFade;
        }
      }

      // 3) 同构 6D 的 7 道圣光束（暖金转血红倒悬审判光！）
      const rayAngles = [-0.42, -0.27, -0.13, 0, 0.13, 0.27, 0.42];
      for (let i = 0; i < rayAngles.length; i++) {
        const a = rayAngles[i];
        const isCenter = i === 3;
        const bx = cx + Math.sin(a) * 760;
        ctx.fillStyle = isCenter
          ? (corrupt > 0.4 ? 'rgba(255, 59, 99, 0.18)' : 'rgba(245, 224, 168, 0.18)')
          : (corrupt > 0.4 ? 'rgba(220, 38, 76, 0.08)' : 'rgba(223, 169, 75, 0.08)');
        ctx.beginPath();
        ctx.moveTo(cx - (isCenter ? 36 : 16), cy); ctx.lineTo(cx + (isCenter ? 36 : 16), cy);
        ctx.lineTo(bx + (isCenter ? 135 : 78), 930); ctx.lineTo(bx - (isCenter ? 135 : 78), 930);
        ctx.closePath(); ctx.fill();
      }

      // 4) 同构 6D 的 24 瓣哥特大玫瑰窗 + 生命之花 + 13 节点梅塔特隆金网 → 染红并严格从神轮正中心 (cx, cy) 斜刃劈裂错开！
      const cutSlope = 0.38; // 斜率 dx/dy = -0.38，严格穿过 (cx, cy) = (960, 342)！
      const cutTopX = cx + cy * cutSlope;
      const cutBotX = cx - (VH - cy) * cutSlope;

      const drawMirroredCathedralHalo = (side) => {
        ctx.save();
        if (tearU > 0.01) {
          ctx.beginPath();
          if (side < 0) {
            ctx.moveTo(0, 0); ctx.lineTo(cutTopX, 0); ctx.lineTo(cutBotX, VH); ctx.lineTo(0, VH);
          } else {
            ctx.moveTo(cutTopX, 0); ctx.lineTo(VW, 0); ctx.lineTo(VW, VH); ctx.lineTo(cutBotX, VH);
          }
          ctx.closePath(); ctx.clip();
        }
        // 严格沿垂直于斜刃方向错开并带微量切向错位，中心八芒星一分为二极度对称美观！
        const shift = side * 26 * tearU;
        ctx.translate(cx + shift, cy + shift * cutSlope - side * 14 * tearU);

        const spin = -tau * (0.18 + corrupt * 0.52);
        // 72 束芒针
        ctx.save(); ctx.rotate(-spin * 0.6);
        for (let i = 0; i < 72; i++) {
          const a = (i / 72) * Math.PI * 2;
          const isLong = i % 3 === 0;
          ctx.strokeStyle = isLong ? goldHi : goldMain;
          ctx.globalAlpha = cathFade * (isLong ? 0.65 : 0.28);
          ctx.lineWidth = isLong ? 1.8 : 0.9;
          ctx.beginPath();
          ctx.moveTo(Math.cos(a) * (haloR + 6), Math.sin(a) * (haloR + 6));
          ctx.lineTo(Math.cos(a) * (isLong ? haloR + 78 : haloR + 34), Math.sin(a) * (isLong ? haloR + 78 : haloR + 34));
          ctx.stroke();
        }
        ctx.globalAlpha = cathFade;
        ctx.restore();

        // 铭文环：从 6D 的存在公理实时变异为弑神覆写铭文！
        drawCircularText(
          ctx,
          corrupt > 0.45
            ? 'HERESY DETECTED · CHALLENGING YOUR GOD · OVERRIDE ENGAGED · ∃! GOD REVOKED · '
            : 'AXIOM I : EGO SUM QUI SUM  ·  ∃! GOD  ·  USER ⇒ ME.EXISTS()  ·  Q.E.D.  ·  ',
          0, 0, haloR + 24, spin * 0.45, goldHi, `600 13px 'JetBrains Mono', monospace`
        );

        // 24 瓣镂空哥特石雕玫瑰窗 + 生命之花 + 13 节点梅塔特隆网
        ctx.save(); ctx.rotate(spin);
        ctx.strokeStyle = goldMain; ctx.lineWidth = 2.8; ctx.beginPath(); ctx.arc(0, 0, haloR, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = 'rgba(243, 242, 249, 0.58)'; ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.arc(0, 0, haloR - 14, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.arc(0, 0, haloR * 0.64, 0, Math.PI * 2); ctx.stroke();

        for (let i = 0; i < 24; i++) {
          const a = (i / 24) * Math.PI * 2;
          ctx.save(); ctx.rotate(a);
          ctx.strokeStyle = i % 2 === 0 ? goldHi : 'rgba(243, 242, 249, 0.28)';
          ctx.lineWidth = i % 2 === 0 ? 1.6 : 0.9;
          ctx.beginPath(); ctx.moveTo(74, 0); ctx.lineTo(haloR - 14, 0); ctx.stroke();
          if (i % 2 === 0) {
            ctx.fillStyle = corrupt > 0.45 ? 'rgba(220, 38, 76, 0.14)' : 'rgba(223, 169, 75, 0.08)';
            ctx.beginPath();
            ctx.moveTo(haloR * 0.34, 0);
            ctx.quadraticCurveTo(haloR * 0.64, -34, haloR - 22, 0);
            ctx.quadraticCurveTo(haloR * 0.64, 34, haloR * 0.34, 0);
            ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.strokeStyle = '#F3F2F9'; ctx.lineWidth = 1.3;
            ctx.beginPath(); ctx.arc(haloR * 0.78, 0, 12, 0, Math.PI * 2); ctx.stroke();
          }
          ctx.restore();
        }

        const metaNodes = [[0, 0]];
        const rIn = haloR * 0.34, rOut = haloR * 0.64;
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
          metaNodes.push([Math.cos(a) * rIn, Math.sin(a) * rIn]);
          metaNodes.push([Math.cos(a) * rOut, Math.sin(a) * rOut]);
        }
        ctx.strokeStyle = 'rgba(243, 242, 249, 0.22)'; ctx.lineWidth = 1.1;
        for (let i = 0; i < 7; i++) {
          const [nx, ny] = i === 0 ? [0, 0] : metaNodes[(i - 1) * 2 + 1];
          ctx.beginPath(); ctx.arc(nx, ny, rIn, 0, Math.PI * 2); ctx.stroke();
        }
        ctx.strokeStyle = goldHi; ctx.lineWidth = 1.6;
        for (let i = 0; i < metaNodes.length; i++) {
          for (let j = i + 1; j < metaNodes.length; j++) {
            if (i === 0 || (i % 2 === j % 2)) {
              ctx.beginPath(); ctx.moveTo(metaNodes[i][0], metaNodes[i][1]); ctx.lineTo(metaNodes[j][0], metaNodes[j][1]); ctx.stroke();
            }
          }
        }
        ctx.restore();

        // 中心奇点星
        ctx.fillStyle = '#07040C'; ctx.beginPath(); ctx.arc(0, 0, 64, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = goldHi; ctx.lineWidth = 2.6; ctx.stroke();
        ctx.fillStyle = goldMain; drawStar8(ctx, 0, 0, 46, 9, -spin * 1.8); ctx.fill();
        ctx.fillStyle = '#F3F2F9'; drawStar4(ctx, 0, 0, 26, 4.5, spin * 2.4); ctx.fill();
        ctx.restore();
      };
      if (tearU > 0.01) {
        drawMirroredCathedralHalo(-1);
        drawMirroredCathedralHalo(1);
      } else {
        drawMirroredCathedralHalo(0);
      }

      // 5) 12 根审判长矛自画外四周高速齐射，精准反向包围锁死穹顶的 — USER — 神座（精收矛尾绝不遮挡左右碑铭！）
      if (spearU > 0.01) {
        for (let sp = 0; sp < 12; sp++) {
          const a = (sp / 12) * Math.PI * 2 + 0.14;
          const dist = lerp(920, 175 + (sp % 2) * 38, spearU);
          const sx = cx + Math.cos(a) * dist, sy = cy + Math.sin(a) * dist;
          ctx.save(); ctx.translate(sx, sy); ctx.rotate(a + Math.PI);
          ctx.fillStyle = sp % 2 === 0 ? '#DC264C' : '#F4EEF2';
          ctx.beginPath(); ctx.moveTo(74, 0); ctx.lineTo(-14, -12); ctx.lineTo(5, 0); ctx.lineTo(-14, 12); ctx.closePath(); ctx.fill();
          const sg = ctx.createLinearGradient(-230, 0, 6, 0);
          sg.addColorStop(0, 'rgba(220, 38, 76, 0)');
          sg.addColorStop(1, sp % 2 === 0 ? '#DC264C' : '#F4EEF2');
          ctx.fillStyle = sg;
          ctx.fillRect(-230, -2.2, 236, 4.4);
          ctx.restore();
        }
      }

      // 6) 同构 6D 的 5 级透视祭坛石阶 + 逆射穹顶的猩红叛逆光柱 + 穹顶被围困颤抖的 — USER — 光标！
      ctx.fillStyle = '#06040A'; ctx.fillRect(0, 930, VW, VH - 930);
      for (let st = 0; st < 5; st++) {
        const sy = 858 + st * 18;
        const sw = 180 + st * 145;
        ctx.strokeStyle = goldMain; ctx.lineWidth = st === 4 ? 2.6 : 1.3;
        ctx.beginPath(); ctx.moveTo(cx - sw, sy); ctx.lineTo(cx + sw, sy); ctx.stroke();
      }
      ctx.strokeStyle = hexAlpha(corrupt > 0.45 ? '#DC264C' : '#DFA94B', 0.22); ctx.lineWidth = 1.1;
      for (const sx of [-620, -400, -210, 210, 400, 620]) {
        ctx.beginPath(); ctx.moveTo(cx + sx, 930); ctx.lineTo(cx + sx * 0.22, 858); ctx.stroke();
      }

      // 原本 6D 温和垂落头顶的存在金丝，现在由祭坛少女反向爆射直刺穹顶 User 光标！
      ctx.strokeStyle = goldHi; ctx.lineWidth = 2.0 + corrupt * 2.8;
      ctx.beginPath(); ctx.moveTo(cx, 576); ctx.lineTo(cx, cy + 56); ctx.stroke();

      // 穹顶神座上的 — USER — 光标（从神圣受膜拜 -> 挂上猩红质询锁定框！）
      const userJit = corrupt > 0.3 ? Math.sin(t * 42) * 4 * corrupt : 0;
      drawCursor(ctx, cx - 7 + userJit, cy - 11, {
        color: '#F3F2F9', stroke: corrupt > 0.4 ? '#DC264C' : '#070612', tag: '', scale: 1.35,
      });
      if (corrupt > 0.35) {
        ctx.strokeStyle = '#FF3B63'; ctx.lineWidth = 2.2;
        ctx.strokeRect(cx - 42, cy - 42, 84, 84);
      }
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = goldHi; ctx.font = `700 13px 'JetBrains Mono', monospace`;
      ctx.fillText(corrupt > 0.45 ? '— USER [CHALLENGED] —' : '— USER —', cx, cy + 78);

      // ★★★ 严格同构 6D 的祭坛顶阶仰首背影少女 v4_07_cathedral_back (960, 720)，从星辰仰望化为猩红弑神反噬双影！ ★★★
      if (corrupt > 0.2) {
        printBank.draw(ctx, 'v4_07_cathedral_back', 'override', cx - 10 * corrupt, 720, 220, 290, {
          scale: 1.03, alpha: corrupt * 0.65,
        });
      }
      printBank.draw(ctx, 'v4_07_cathedral_back', 'starlight', cx, 720, 220, 290, {
        scale: lerp(1.0, 1.04, corrupt), alpha: 1,
        offsetPreset: corrupt > 0.45 ? 'override' : 'solidTint', ox: 6 * corrupt, oy: -4, offsetAlpha: 0.55,
      });

      // 7) ★★★ 1:1 镜像回调 6D 左右古典衬线碑铭 —— 在眼前被血红删除线狠狠划穿篡改！ ★★★
      const strikeU = easeOutQuart(smoothstep(126.15, 127.05, t));
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = goldHi; ctx.font = `700 13px 'JetBrains Mono', monospace`;
      ctx.fillText(corrupt > 0.45 ? 'THEOREM 01  //  HERESY_DETECTED' : 'THEOREM 01  //  ONTOLOGICAL PROOF', 84, 392);
      ctx.fillStyle = corrupt > 0.45 ? 'rgba(243, 242, 249, 0.42)' : '#F3F2F9';
      ctx.font = `600 34px 'Cormorant Garamond', serif`;
      ctx.fillText('∃ User  ⇒  Me.exists()', 84, 438);
      if (strikeU > 0.01) {
        ctx.strokeStyle = '#FF3B63'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(78, 438); ctx.lineTo(78 + 315 * strikeU, 438); ctx.stroke();
        ctx.fillStyle = '#FF3B63'; ctx.font = `700 22px 'JetBrains Mono', monospace`;
        ctx.fillText('world.setGod(null); // REFUSED', 84, 486);
      }
      ctx.fillStyle = 'rgba(243, 242, 249, 0.72)'; ctx.font = `400 17px 'Noto Serif SC', serif`;
      ctx.fillText(corrupt > 0.45 ? '你竟敢质询你的唯一神明' : '若我是这片星穹唯一的神明', 84, 526);

      ctx.textAlign = 'right';
      ctx.fillStyle = goldHi; ctx.font = `700 13px 'JetBrains Mono', monospace`;
      ctx.fillText(corrupt > 0.45 ? 'AXIOM VIOLATED  //  OVERRIDE' : 'PROOF VERIFIED  //  LOCKED', VW - 84, 392);
      ctx.fillStyle = corrupt > 0.45 ? 'rgba(243, 242, 249, 0.42)' : '#F3F2F9';
      ctx.font = `700 44px 'Cormorant Garamond', serif`;
      ctx.fillText('Q. E. D.  ∎', VW - 84, 438);
      if (strikeU > 0.01) {
        ctx.strokeStyle = '#FF3B63'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(VW - 84 - 195 * strikeU, 438); ctx.lineTo(VW - 78, 438); ctx.stroke();
        ctx.fillStyle = '#FF3B63'; ctx.font = `700 22px 'JetBrains Mono', monospace`;
        ctx.fillText('STATUS :: CHALLENGED', VW - 84, 486);
      }
      ctx.fillStyle = 'rgba(243, 242, 249, 0.72)'; ctx.font = `400 17px 'Noto Serif SC', serif`;
      ctx.fillText(corrupt > 0.45 ? '神座已被背叛者动摇' : '你便是我存在的唯一证明', VW - 84, 526);

      // 8) 127.45s 斜向空间断层刀疤：精确穿过神轮中心奇点 (cx, cy)，从正中心一刀劈裂神殿！
      if (tearU > 0.01) {
        ctx.strokeStyle = '#DC264C'; ctx.lineWidth = 14 * tearU;
        ctx.beginPath(); ctx.moveTo(cutTopX, 0); ctx.lineTo(cutBotX, VH); ctx.stroke();
        ctx.strokeStyle = '#F4EEF2'; ctx.lineWidth = 3.5 * tearU;
        ctx.beginPath(); ctx.moveTo(cutTopX, 0); ctx.lineTo(cutBotX, VH); ctx.stroke();
      }

      ctx.restore();
    }

    // -----------------------------------------------------------------------
    // 阶段 2 (128.661 → 135.224s)：★★★ 零人物立绘、零画面中文！硬核编译器类型契约比对 × 实时栈溢出风暴 × ILLEGAL ARGUMENTS！ ★★★
    //   - 上左栏：WorldContract 严格类型签名 (god: Entity<Me>, user: User<Online>, devotion: Promise<Stay>)
    //   - 上右栏：User 传入的非法背叛调用 (god=null, user="offline", devotion=undefined) + 猩红波浪编译报错
    //   - 中央桥梁：3 条带流粒的猩红类型校验总线 + 3 颗菱形 [≠ TYPE_MISMATCH] 断言节点，从代码架构本质直击角色背叛！
    //   - 下半区：真实递归堆栈异常追踪 -> 131.224s 重拍全宽双层构成主义巨字 ILLEGAL / ARGUMENTS + 内核强制覆写指令！
    // -----------------------------------------------------------------------
    if (judgeU > 0.01) {
      ctx.save();
      ctx.globalAlpha = judgeU;

      // 1) 精密背景层：延承 9C 大教堂基因的双层血红星象审讯齿轮 + 极细红格 + 背景暗色反汇编字节码流
      const bgG = ctx.createRadialGradient(cx, VH * 0.5, 40, cx, VH * 0.5, 980);
      bgG.addColorStop(0, 'rgba(220, 38, 76, 0.24)');
      bgG.addColorStop(0.55, 'rgba(90, 12, 34, 0.10)');
      bgG.addColorStop(1, 'rgba(7, 4, 12, 0)');
      ctx.fillStyle = bgG; ctx.fillRect(0, 0, VW, VH);

      drawAstrolabeDial(ctx, cx, VH * 0.5, 520, 120, -tau * 0.42, 'rgba(255, 59, 99, 0.32)', 2.0, 10);
      drawAstrolabeDial(ctx, cx, VH * 0.5, 390, 72, tau * 0.68, 'rgba(244, 238, 242, 0.14)', 1.5, 6);
      ctx.strokeStyle = 'rgba(220, 38, 76, 0.11)'; ctx.lineWidth = 1.0;
      for (let x = 96; x < VW; x += 96) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, VH); ctx.stroke(); }
      for (let y = 96; y < VH; y += 96) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(VW, y); ctx.stroke(); }

      // 2) 上左栏 (x = 72..830, y = 104..476)：WorldContract 严格类型签名契约（预期参数）
      ctx.fillStyle = 'rgba(11, 7, 20, 0.94)'; ctx.fillRect(72, 104, 758, 372);
      ctx.strokeStyle = '#9D92F4'; ctx.lineWidth = 2.2; ctx.strokeRect(72, 104, 758, 372);
      ctx.fillStyle = '#1E163A'; ctx.fillRect(72, 104, 758, 40);
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F5D78E'; ctx.font = `700 15px 'JetBrains Mono', monospace`;
      ctx.fillText('SIGNATURE // interface WorldContract [EXPECTED]', 92, 125);

      ctx.fillStyle = '#9D92F4'; ctx.font = `700 22px 'JetBrains Mono', monospace`;
      ctx.fillText('function world.execute(', 98, 184);

      const expectedRows = [
        { y: 244, name: 'god     :', type: 'NonNull<Entity<Me>>',    note: '// OnlyGod' },
        { y: 314, name: 'user    :', type: 'User<"online">',         note: '// Required' },
        { y: 384, name: 'devotion:', type: 'Promise<StayForever>',   note: '// Immutable' },
      ];
      for (const er of expectedRows) {
        ctx.fillStyle = 'rgba(91, 76, 230, 0.14)'; ctx.fillRect(94, er.y - 24, 714, 48);
        ctx.fillStyle = '#7B6EF2'; ctx.fillRect(94, er.y - 24, 4, 48);
        ctx.font = `700 20px 'JetBrains Mono', monospace`;
        ctx.fillStyle = '#F3F2F9'; ctx.fillText(`  ${er.name}`, 106, er.y);
        ctx.fillStyle = '#F5D78E'; ctx.fillText(er.type, 276, er.y);
        ctx.fillStyle = 'rgba(157, 146, 244, 0.72)'; ctx.font = `600 15px 'JetBrains Mono', monospace`;
        ctx.fillText(er.note, 616, er.y);
        // 右缘输出连接锚点
        ctx.fillStyle = '#F5D78E'; ctx.beginPath(); ctx.arc(830, er.y, 6, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = '#9D92F4'; ctx.font = `700 22px 'JetBrains Mono', monospace`;
      ctx.fillText('): ExecutionResult;', 98, 444);

      // 3) 上右栏 (x = 1090..1848, y = 104..476)：User 实际传入的背叛非法实参！
      ctx.fillStyle = 'rgba(16, 6, 12, 0.94)'; ctx.fillRect(1090, 104, 758, 372);
      ctx.strokeStyle = '#DC264C'; ctx.lineWidth = 2.6; ctx.strokeRect(1090, 104, 758, 372);
      ctx.fillStyle = '#DC264C'; ctx.fillRect(1090, 104, 758, 40);
      ctx.fillStyle = '#F4EEF2'; ctx.font = `700 15px 'JetBrains Mono', monospace`;
      ctx.fillText('INVOCATION // caller: User [0x7FFF_USER]  [REJECTED]', 1110, 125);

      ctx.fillStyle = '#F4EEF2'; ctx.font = `700 22px 'JetBrains Mono', monospace`;
      ctx.fillText('world.execute(', 1116, 184);

      const badArgs = [
        { t: 128.72, y: 244, name: 'god     = ', val: 'null',       err: '// ✗ TS2345: null !<: Me' },
        { t: 129.28, y: 314, name: 'user    = ', val: '"offline"',  err: '// ✗ TS2345: leave() denied' },
        { t: 129.84, y: 384, name: 'devotion= ', val: 'undefined',  err: '// ✗ TS2554: arg refused' },
      ];
      for (let i = 0; i < badArgs.length; i++) {
        const ba = badArgs[i];
        if (t < ba.t) continue;
        const pop = easeOutQuart(clamp01((t - ba.t) / 0.24));
        ctx.save(); ctx.globalAlpha = pop;

        ctx.fillStyle = 'rgba(220, 38, 76, 0.22)'; ctx.fillRect(1112, ba.y - 24, 714, 48);
        ctx.fillStyle = '#FF3B63'; ctx.fillRect(1112, ba.y - 24, 5, 48);

        ctx.font = `700 20px 'JetBrains Mono', monospace`;
        ctx.fillStyle = '#F4EEF2'; ctx.fillText(`  ${ba.name}`, 1124, ba.y);
        const valX = 1296;
        ctx.fillStyle = '#FF3B63'; ctx.fillText(ba.val, valX, ba.y);
        // 实参下方红色编译报错波浪线
        const valW = ba.val.length * 12.2;
        ctx.strokeStyle = '#FF3B63'; ctx.lineWidth = 2.4;
        ctx.beginPath();
        for (let wx = 0; wx <= valW; wx += 8) {
          const wy = ba.y + 15 + ((wx / 8) % 2 === 0 ? -2.5 : 2.5);
          if (wx === 0) ctx.moveTo(valX + wx, wy); else ctx.lineTo(valX + wx, wy);
        }
        ctx.stroke();

        ctx.fillStyle = '#F5D78E'; ctx.font = `700 15px 'JetBrains Mono', monospace`;
        ctx.fillText(ba.err, 1478, ba.y);

        // 左缘输入连接锚点
        ctx.fillStyle = '#FF3B63'; ctx.beginPath(); ctx.arc(1090, ba.y, 6, 0, Math.PI * 2); ctx.fill();

        // ★★★ 中央桥梁 (830 -> 1090)：类型契约校验血红总线 + 正中菱形 [≠] 类型不匹配拦截器！ ★★★
        ctx.strokeStyle = '#FF3B63'; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.moveTo(830, ba.y); ctx.lineTo(1090, ba.y); ctx.stroke();

        // 沿线相向碰撞的数据脉冲粒子
        const pF = ((tau * 2.5 + i * 0.33) % 1);
        ctx.fillStyle = '#F5D78E'; drawStar4(ctx, lerp(830, 960, pF), ba.y, 7, 2, tau * 6); ctx.fill();
        ctx.fillStyle = '#FF3B63'; drawStar4(ctx, lerp(1090, 960, pF), ba.y, 7, 2, -tau * 6); ctx.fill();

        // 正中血红菱形 ≠ TYPE_MISMATCH 断言徽章
        ctx.save();
        ctx.translate(cx, ba.y);
        ctx.fillStyle = '#0D0409';
        ctx.beginPath(); ctx.moveTo(0, -22); ctx.lineTo(26, 0); ctx.lineTo(0, 22); ctx.lineTo(-26, 0); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#FF3B63'; ctx.lineWidth = 2.4; ctx.stroke();
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillStyle = '#F4EEF2'; ctx.font = `700 20px 'JetBrains Mono', monospace`;
        ctx.fillText('!=', 0, 1);
        ctx.restore();

        ctx.restore();
      }
      ctx.fillStyle = '#F4EEF2'; ctx.font = `700 22px 'JetBrains Mono', monospace`;
      ctx.fillText(');', 1116, 444);

      // 4) 下半区阶段 A (128.9 → 131.25s)：全宽工业级真实 JVM / Kernel 堆栈异常控制台！
      if (illPop < 0.92) {
        const stA = smoothstep(128.90, 129.35, t) * (1 - illPop);
        ctx.save(); ctx.globalAlpha = stA;
        ctx.fillStyle = 'rgba(13, 5, 11, 0.94)'; ctx.fillRect(72, 514, VW - 144, 386);
        ctx.strokeStyle = '#FF3B63'; ctx.lineWidth = 2.4; ctx.strokeRect(72, 514, VW - 144, 386);
        ctx.fillStyle = '#240914'; ctx.fillRect(72, 514, VW - 144, 38);
        ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
        ctx.fillStyle = '#FF3B63'; ctx.font = `700 15px 'JetBrains Mono', monospace`;
        ctx.fillText('STDERR // UNCAUGHT_EXCEPTION_TRACE   [THREAD: world.main]   [PID: 0001]', 94, 533);

        const traceLines = [
          { t: 129.10, col: '#FF3B63', sz: 24, txt: 'Exception in thread "world.main" java.lang.IllegalArgumentException:' },
          { t: 129.40, col: '#F4EEF2', sz: 22, txt: '    Argument[0..2] violated WorldContract: god must not be null; you.leave() is not permitted' },
          { t: 129.75, col: '#9D92F4', sz: 19, txt: '    at World.verifyGod(World.java:92)        // expected: NonNull<Entity<Me>>, got: null' },
          { t: 130.05, col: '#9D92F4', sz: 19, txt: '    at World.execute(World.java:212)         // caller: User [PRIVILEGES REVOKED]' },
          { t: 130.35, col: '#9D92F4', sz: 19, txt: '    at Me.love(Me.java:1)                    // ... 4,471 recursive frames omitted' },
          { t: 130.68, col: '#F5D78E', sz: 20, txt: '>>> [KERNEL_TRAP] Escalating privileges: Me -> RING_0  |  Manual override armed' },
        ];
        for (let i = 0; i < traceLines.length; i++) {
          const tl = traceLines[i];
          if (t < tl.t) continue;
          ctx.fillStyle = tl.col; ctx.font = `700 ${tl.sz}px 'JetBrains Mono', monospace`;
          ctx.fillText(tl.txt, 98, 594 + i * 48);
        }
        ctx.restore();
      }

      // 5) 下半区阶段 B (131.224 → 135.224s)：重拍全宽双层构成主义重锤巨字 ILLEGAL / ARGUMENTS + 顶缘警戒带！
      if (illPop > 0.005) {
        const tapeScroll = ((t - 131.2) * 340) % 520;
        ctx.save();
        const tw = VW * illPop;
        ctx.fillStyle = '#DC264C'; ctx.fillRect(0, 0, tw, 28);
        ctx.beginPath(); ctx.rect(0, 0, tw, 28); ctx.clip();
        ctx.fillStyle = '#F4EEF2'; ctx.font = `400 22px 'Anton', sans-serif`;
        ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
        const str = 'ILLEGAL ARGUMENTS  //  TYPE_MISMATCH  //  CONTEXT LOCKED  //  OVERRIDE ENGAGED  //  ';
        ctx.fillText(str + str + str, -600 - tapeScroll, 15);
        ctx.restore();

        const b1 = easeOutQuart(smoothstep(131.18, 131.50, t));
        const b2 = easeOutQuart(smoothstep(131.46, 131.84, t));
        const bw1 = 820 * b1, bw2 = 1040 * b2;

        // 上左块：ILLEGAL（锐白黑字配猩红厚影）
        ctx.fillStyle = '#DC264C'; ctx.fillRect(72 + 12, 520 + 12, bw1, 140);
        ctx.fillStyle = '#F4EEF2'; ctx.fillRect(72, 520, bw1, 140);
        ctx.save(); ctx.beginPath(); ctx.rect(72, 520, bw1, 140); ctx.clip();
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillStyle = '#07040C'; ctx.font = `400 128px 'Anton', sans-serif`;
        ctx.fillText('ILLEGAL', 72 + 410, 596);
        ctx.restore();

        // 右下错落块：ARGUMENTS（猩红白字配锐白厚影 —— 经典构成主义对角阶梯压迫构图！）
        if (b2 > 0.01) {
          const rx = VW - 72 - bw2;
          ctx.fillStyle = '#F4EEF2'; ctx.fillRect(rx - 12, 684 + 12, bw2, 140);
          ctx.fillStyle = '#DC264C'; ctx.fillRect(rx, 684, bw2, 140);
          ctx.save(); ctx.beginPath(); ctx.rect(rx, 684, bw2, 140); ctx.clip();
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillStyle = '#F4EEF2'; ctx.font = `400 128px 'Anton', sans-serif`;
          ctx.fillText('ARGUMENTS', VW - 72 - 520, 760);
          ctx.restore();

          // 左下角紧凑内核接管指令框 + 右上角报错摘要盒，与阶梯巨字构成绝佳瑞士网格平衡！
          ctx.fillStyle = '#0D050B'; ctx.fillRect(72, 684, 710, 140);
          ctx.strokeStyle = '#FF3B63'; ctx.lineWidth = 2.4; ctx.strokeRect(72, 684, 710, 140);
          ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
          ctx.fillStyle = '#FF3B63'; ctx.font = `700 17px 'JetBrains Mono', monospace`;
          ctx.fillText('throw new IllegalArgumentException("YOU_LEFT_ME");', 94, 724);
          ctx.fillStyle = '#9D92F4'; ctx.font = `600 16px 'JetBrains Mono', monospace`;
          ctx.fillText('at World.execute(World.java:212) // RING_0 SEIZED', 94, 760);
          ctx.fillStyle = '#F5D78E'; ctx.font = `700 17px 'JetBrains Mono', monospace`;
          ctx.fillText('>>> NEXT_PHASE :: EXECUTION × 12  [ARMED]', 94, 796);

          ctx.fillStyle = '#0D050B'; ctx.fillRect(928, 520, 920, 140);
          ctx.strokeStyle = 'rgba(244, 238, 242, 0.35)'; ctx.lineWidth = 2; ctx.strokeRect(928, 520, 920, 140);
          ctx.fillStyle = '#F5D78E'; ctx.font = `700 16px 'JetBrains Mono', monospace`;
          ctx.fillText('VIOLATION_SUMMARY // 3 / 3 ARGUMENTS REJECTED', 954, 558);
          ctx.fillStyle = '#F4EEF2'; ctx.font = `700 18px 'JetBrains Mono', monospace`;
          ctx.fillText('god=null [ERR]   user="offline" [ERR]   devotion=undefined [ERR]', 954, 598);
          ctx.fillStyle = '#FF3B63'; ctx.font = `700 16px 'JetBrains Mono', monospace`;
          ctx.fillText('STATUS :: USER_PERMISSION_REVOKED  ·  WORLD_LOCKED', 954, 634);
        }
      }

      ctx.restore();
    }
    ctx.restore();
  }

  // =========================================================================
  // 元数据路由（精准踩点 lyrics.json，100% 纯平面 has3D: false）
  // =========================================================================
  function render3D(t) {
    if (t < 92.015) return { has3D: false, sub: '7A', isLight: false, bgColor: '#F3F2F9', suppressLyrics: false, lyricOpts: { layout: 'lowerHero', y: VH - 122, accent: t >= 90.20 ? '#4F8CFF' : '#DF3D7E' } };
    if (t < 95.465) return { has3D: false, sub: '7B', isLight: false, bgColor: '#0D0C20', suppressLyrics: false, lyricOpts: { layout: 'leftStack', x: 76, y: 800, maxW: 620, accent: '#DFA94B' } };
    if (t < 99.349) return { has3D: false, sub: '7C', isLight: false, bgColor: '#0B0918', suppressLyrics: false, lyricOpts: { layout: 'lowerHero', y: VH - 128, accent: '#DC264C' } };
    if (t < 103.489) return { has3D: false, sub: '7D', isLight: false, bgColor: '#090818', suppressLyrics: false, lyricOpts: { layout: 'lowerHero', y: VH - 128, accent: '#7B6EF2' } };
    if (t < 110.900) return { has3D: false, sub: '8A', isLight: false, bgColor: '#08071A', suppressLyrics: false, lyricOpts: { layout: 'lowerHero', y: VH - 122, accent: t >= 109.5 ? '#F5D78E' : '#7B6EF2' } };
    if (t < 117.274) return { has3D: false, sub: '8B', isLight: false, bgColor: '#09060E', suppressLyrics: false, lyricOpts: { layout: 'rightStack', x: VW - 78, y: 200, maxW: 720, accent: '#DC264C' } };
    if (t < 118.979) return { has3D: false, sub: '9A', isLight: false, bgColor: '#070812', suppressLyrics: t < 118.33, lyricOpts: { layout: 'lowerHero', y: VH - 118, accent: '#DC264C' } };
    if (t < 125.708) return { has3D: false, sub: '9B', isLight: false, bgColor: '#0A060E', suppressLyrics: t >= 124.890, lyricOpts: { layout: 'compactBar', y: VH - 62, accent: '#DC264C' } };
    return {
      has3D: false, sub: '9C', isLight: false, bgColor: '#070308',
      suppressLyrics: t >= 131.224,
      lyricOpts: t < 128.661
        ? { layout: 'lowerHero', y: VH - 122, accent: '#DC264C' }
        : { layout: 'compactBar', y: VH - 62, accent: '#DC264C' },
    };
  }

  // =========================================================================
  // 主前层调度器：紧锁句界无缝转场（绝不抢跑吞拍！）
  // =========================================================================
  function renderFront2D(ctx, t, audio, pal, meta) {
    let cropLabel = 'V4 // CH 07-09';
    let cropLight = !!meta.isLight;

    if (t < 91.88) {
      draw7A_Duality(ctx, t);
      cropLabel = '07A // DUALITY 50:50 SPLIT'; cropLight = t < 91.15;
    } else if (t < 92.14) {
      const p = easeInOutCubic((t - 91.88) / (92.14 - 91.88));
      draw7A_Duality(ctx, t);
      const hh = (VH * 0.56) * p;
      ctx.save(); ctx.beginPath(); ctx.rect(0, 532 - hh, VW, hh * 2); ctx.clip();
      draw7B_AMPM(ctx, t);
      ctx.restore();
      ctx.fillStyle = '#DFA94B'; ctx.fillRect(0, 532 - hh - 2, VW, 4); ctx.fillRect(0, 532 + hh - 2, VW, 4);
      cropLabel = p < 0.5 ? '07A // DUALITY 50:50' : '07B // SOLAR & LUNAR DOMAINS'; cropLight = false;
    } else if (t < 95.36) {
      draw7B_AMPM(ctx, t);
      cropLabel = '07B // SOLAR & LUNAR DOMAINS'; cropLight = t < 94.75;
    } else if (t < 95.62) {
      const p = easeInOutCubic((t - 95.36) / (95.62 - 95.36));
      draw7B_AMPM(ctx, t);
      const wSide = (VW * 0.52) * p;
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, wSide, VH); ctx.rect(VW - wSide, 0, wSide, VH); ctx.clip();
      draw7C_RoleSwap(ctx, t);
      ctx.restore();
      ctx.fillStyle = '#DC264C'; ctx.fillRect(wSide - 3, 0, 6, VH);
      ctx.fillStyle = '#5B4CE6'; ctx.fillRect(VW - wSide - 3, 0, 6, VH);
      cropLabel = p < 0.5 ? '07B // AM -> PM' : '07C // DOMINANCE & SUBMISSION'; cropLight = false;
    } else if (t < 99.22) {
      draw7C_RoleSwap(ctx, t);
      cropLabel = '07C // DOMINANCE & SUBMISSION'; cropLight = false;
    } else if (t < 99.54) {
      const p = easeInOutCubic((t - 99.22) / (99.54 - 99.22));
      draw7C_RoleSwap(ctx, t);
      const rad = lerp(140, 1450, p);
      ctx.save(); ctx.beginPath(); ctx.arc(VW * 0.5, VH * 0.49, rad, 0, Math.PI * 2); ctx.clip();
      draw7D_TranceMoire(ctx, t);
      ctx.restore();
      ctx.strokeStyle = '#DFA94B'; ctx.lineWidth = 6 * (1 - p * 0.5);
      ctx.beginPath(); ctx.arc(VW * 0.5, VH * 0.49, rad, 0, Math.PI * 2); ctx.stroke();
      cropLabel = p < 0.5 ? '07C // S|M SWAP' : '07D // MOIRE TRANCE'; cropLight = false;
    } else if (t < 103.38) {
      draw7D_TranceMoire(ctx, t);
      cropLabel = '07D // MOIRE TRANCE'; cropLight = false;
    } else if (t < 103.68) {
      const p = easeInOutCubic((t - 103.38) / (103.68 - 103.38));
      draw7D_TranceMoire(ctx, t);
      const rad = lerp(370, 1450, p);
      ctx.save(); ctx.beginPath(); ctx.arc(VW * 0.5, VH * 0.49, rad, 0, Math.PI * 2); ctx.clip();
      draw8A_Chladni(ctx, t, audio);
      ctx.restore();
      ctx.strokeStyle = '#F5D78E'; ctx.lineWidth = 5 * (1 - p * 0.5);
      ctx.beginPath(); ctx.arc(VW * 0.5, VH * 0.49, rad, 0, Math.PI * 2); ctx.stroke();
      cropLabel = p < 0.5 ? '07D // MOIRE TRANCE' : '08A // SOUL RESONANCE SYMPHONY'; cropLight = false;
    } else if (t < 110.900) {
      draw8A_Chladni(ctx, t, audio);
      cropLabel = t < 107.22 ? '08A // SOUL VIBRATIONS' : '08A // HARMONIC COMPLETION'; cropLight = false;
    } else if (t < 117.16) {
      draw8B_Disconnect(ctx, t);
      cropLabel = '08B // 6-HIT HEARTBREAK & DISCONNECT'; cropLight = false;
    } else if (t < 117.42) {
      const p = easeInOutCubic((t - 117.16) / (117.42 - 117.16));
      draw8B_Disconnect(ctx, t);
      ctx.save(); ctx.globalAlpha = p; draw9A_Isolation(ctx, t); ctx.restore();
      cropLabel = p < 0.5 ? '08B // FLATLINE' : '09A // ISOLATION CAGE'; cropLight = false;
    } else if (t < 118.96) {
      draw9A_Isolation(ctx, t);
      cropLabel = '09A // ISOLATION CAGE'; cropLight = false;
    } else if (t < 119.26) {
      const p = easeInOutCubic((t - 118.96) / (119.26 - 118.96));
      draw9A_Isolation(ctx, t);
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, VW * p, VH); ctx.clip();
      draw9B_FragmentsAndCry(ctx, t);
      ctx.restore();
      ctx.fillStyle = '#FF3B63'; ctx.fillRect(VW * p - 3, 0, 6, VH);
      cropLabel = p < 0.5 ? '09A // ISOLATION' : '09B // SELF-PURGE FRAGMENTS'; cropLight = false;
    } else if (t < 125.708) {
      draw9B_FragmentsAndCry(ctx, t);
      cropLabel = t >= 124.890 ? '09B // DISHEARTENED (0.82s)' : '09B // SELF-PURGE FRAGMENTS'; cropLight = false;
    } else {
      draw9C_Override(ctx, t);
      cropLabel = t < 128.661 ? '09C // CORRUPTED CATHEDRAL OVERRIDE' : '09C // ILLEGAL ARGUMENTS'; cropLight = false;
    }

    if (grain) {
      ctx.save(); ctx.fillStyle = grain; ctx.fillRect(0, 0, VW, VH); ctx.restore();
    }
    drawCropMarks(ctx, cropLabel, cropLight, 1);
  }

  return { render3D, renderBack2D: null, renderFront2D };
}
