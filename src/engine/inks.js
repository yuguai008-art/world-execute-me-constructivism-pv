// 三色丝网版画印版分离器（受三版套印版画体系启发，适配星辰新构成主义色彩状态机）
// 输入：纯白底、严格三色纯平丝网版画（strict 3-ink flat screenprint）原画
// 能力：
//   1. 发丝级洪水去背 + 内部封闭纯白背景空洞清理（保护瓷白皮肤与亮面衣料）
//   2. 精准提取 4 层可独立换色套印的逻辑图层（暗墨层 dark / 亮瓷白层 light / 主题色层 theme / 异色点睛层 accent）
//   3. 支持一键切换：
//      - 'starlight' : 深靛黑 + 冷月瓷白 + 星穹钴紫 + 保留粉金异色眸（日常星辰态）
//      - 'override'  : 纯黑 + 锐白 + 深绯红 #DC264C（高潮覆写三色版画态）
//      - 'mono'      : 沉静冷灰蓝抽色态（失联孤寂段）
//      - 'solid'     : 100% 纯平单色块剪影（零内部杂线，用于远景/失联/正负形斜切）

function hexToRgb(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

// 1. 纯白背景洪水填充去背（保护角色内部瓷白皮肤与衣料）
export function cutoutScreenprint(img, threshold = 246, feather = 14) {
  if (!img || !img.naturalWidth) return null;
  const cw = img.naturalWidth;
  const ch = img.naturalHeight;
  const c = document.createElement('canvas');
  c.width = cw; c.height = ch;
  const ctx = c.getContext('2d');
  ctx.drawImage(img, 0, 0);
  const id = ctx.getImageData(0, 0, cw, ch);
  const d = id.data;

  const visited = new Uint8Array(cw * ch);
  const queue = new Int32Array(cw * ch);
  let head = 0, tail = 0;

  const isPureWhiteBg = (p) => {
    const r = d[p * 4], g = d[p * 4 + 1], b = d[p * 4 + 2];
    const minC = r < g ? (r < b ? r : b) : (g < b ? g : b);
    const maxC = r > g ? (r > b ? r : b) : (g > b ? g : b);
    return minC >= threshold - feather && (maxC - minC) <= 18;
  };
  const push = (idx) => {
    if (!visited[idx] && isPureWhiteBg(idx)) {
      visited[idx] = 1;
      queue[tail++] = idx;
    }
  };
  for (let x = 0; x < cw; x++) { push(x); push((ch - 1) * cw + x); }
  for (let y = 0; y < ch; y++) { push(y * cw); push(y * cw + (cw - 1)); }

  while (head < tail) {
    const cur = queue[head++];
    const x = cur % cw;
    const y = (cur - x) / cw;
    if (x > 0) push(cur - 1);
    if (x < cw - 1) push(cur + 1);
    if (y > 0) push(cur - cw);
    if (y < ch - 1) push(cur + cw);
  }

  for (let p = 0; p < cw * ch; p++) {
    if (!visited[p]) continue;
    const lum = (d[p * 4] + d[p * 4 + 1] + d[p * 4 + 2]) / 3;
    if (lum >= threshold) d[p * 4 + 3] = 0;
    else d[p * 4 + 3] = Math.round(Math.max(0, Math.min(1, (threshold - lum) / feather)) * 255);
  }
  ctx.putImageData(id, 0, 0);

  let minX = cw, minY = ch, maxX = 0, maxY = 0;
  for (let y = 0; y < ch; y++) {
    for (let x = 0; x < cw; x++) {
      if (d[(y * cw + x) * 4 + 3] > 28) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  if (maxX <= minX || maxY <= minY) return c;
  const tw = maxX - minX + 1;
  const th = maxY - minY + 1;
  const trimmed = document.createElement('canvas');
  trimmed.width = tw; trimmed.height = th;
  trimmed.getContext('2d').drawImage(c, minX, minY, tw, th, 0, 0, tw, th);
  return trimmed;
}

// 2. 将去背后的三色版画原画重新映射为指定状态的三块纯平印版油墨（实现「颜色即状态」零割裂）
export function reprintThreeInk(sprite, palette, opts = {}) {
  if (!sprite) return null;
  const w = sprite.width;
  const h = sprite.height;
  const out = document.createElement('canvas');
  out.width = w; out.height = h;
  const ctx = out.getContext('2d');
  ctx.drawImage(sprite, 0, 0);

  // 如果是纯单色块剪影模式，一步到位，绝不留任何内部暗线
  if (palette.solid) {
    ctx.globalCompositeOperation = 'source-in';
    ctx.fillStyle = palette.solid;
    ctx.fillRect(0, 0, w, h);
    ctx.globalCompositeOperation = 'source-over';
    return out;
  }

  const id = ctx.getImageData(0, 0, w, h);
  const d = id.data;
  const cDark = hexToRgb(palette.dark || '#111026');
  const cLight = hexToRgb(palette.light || '#F3F2F9');
  const cTheme = hexToRgb(palette.theme || '#5B4CE6');
  const cAccentA = palette.accentA ? hexToRgb(palette.accentA) : null;
  const cAccentB = palette.accentB ? hexToRgb(palette.accentB) : null;
  const keepAccents = opts.keepAccents !== false;

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const p = y * w + x;
      const k = p * 4;
      const a = d[k + 3];
      if (a < 8) continue;
      const r = d[k], g = d[k + 1], b = d[k + 2];
      const maxC = Math.max(r, g, b);
      const minC = Math.min(r, g, b);
      const lum = 0.299 * r + 0.587 * g + 0.114 * b;
      const sat = maxC > 0 ? (maxC - minC) / maxC : 0;

      // 判定是否为紧贴透明背景的外轮廓/半透明抗锯齿像素，杜绝深色底白边毛刺
      const adjTrans = x === 0 || y === 0 || x === w - 1 || y === h - 1 ||
        d[k - 4 + 3] < 32 || d[k + 4 + 3] < 32 || d[k - w * 4 + 3] < 32 || d[k + w * 4 + 3] < 32;

      // 1. 识别极克制的鎏金/玫红眼瞳与星芒点睛
      const isGold = keepAccents && r > 165 && g > 118 && b < 110 && (r - b) > 65;
      const isRose = keepAccents && r > 165 && g < 115 && (r - g) > 62 && (r - b) > 15;

      let outRgb;
      if (isGold) {
        outRgb = cAccentB || [r, g, b];
      } else if (isRose) {
        outRgb = cAccentA || [r, g, b];
      } else if (lum < 86) {
        outRgb = cDark;
      } else if (b > r * 0.85 && sat >= 0.17) {
        outRgb = cTheme;
      } else if ((a < 235 || adjTrans) && lum < 228) {
        outRgb = cDark;
      } else if (lum > 196 && sat < 0.24) {
        outRgb = cLight;
      } else if (lum >= 138) {
        outRgb = cLight;
      } else {
        outRgb = cDark;
      }

      d[k] = outRgb[0];
      d[k + 1] = outRgb[1];
      d[k + 2] = outRgb[2];
    }
  }
  ctx.putImageData(id, 0, 0);
  return out;
}
