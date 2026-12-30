// V4 路线 2 色彩状态机：三色纯平丝网版画 × 星辰新构成主义
// 严守「颜色即状态，绝不做杂乱装饰」纪律

export const V4_STATES = {
  // -3.0 → 15.8s：开机纯灰阶（绝对零彩色，蓄力悬念！）
  boot: {
    name: 'boot',
    bg: '#06070C',
    paper: '#EAEAF0',
    ink: '#ECEEF4',
    sub: '#7E8296',
    line: '#26293C',
    theme: '#8A8FA6',
    accent: '#8A8FA6',
    violet: '#7E8296',
    rose: '#B4B7C4',
    pink: '#B4B7C4',
    gold: '#C9CCD8',
    crimson: '#9699A8',
  },
  // 15.8 → 110.9s：星辰新构成主义常态（深靛曜黑 + 冷月瓷白 + 星穹钴紫 + 异色玫粉/鎏金双锚点）
  live: {
    name: 'live',
    bg: '#090818',
    paper: '#F3F2F9',
    ink: '#F3F2F9',
    sub: '#9694B8',
    line: '#2B2852',
    theme: '#5B4CE6',
    accent: '#5B4CE6',
    violet: '#5B4CE6',
    rose: '#DF3D7E',
    pink: '#DF3D7E',
    gold: '#DFA94B',
    crimson: '#DC264C',
  },
  // 110.9 → 125.7s：失联抽色孤寂态（主题紫被抽干成沉静冷灰蓝）
  isolation: {
    name: 'isolation',
    bg: '#070812',
    paper: '#E6E8F0',
    ink: '#DFE4F2',
    sub: '#6C738B',
    line: '#1F2334',
    theme: '#353C56',
    accent: '#5B6484',
    violet: '#4A5270',
    rose: '#C83B64',
    pink: '#C83B64',
    gold: '#A3987F',
    crimson: '#DC264C',
  },
  // 125.7 → 177.25s：CONTEXT LOCKED · OVERRIDE（严格纯黑 + 锐白 + 深绯红三色版画！）
  override: {
    name: 'override',
    bg: '#070409',
    paper: '#F4EEF2',
    ink: '#F4EEF2',
    sub: '#A67C8A',
    line: '#3B1523',
    theme: '#DC264C',
    accent: '#DC264C',
    violet: '#DC264C',
    rose: '#FF3B63',
    pink: '#FF3B63',
    gold: '#DFA94B',
    crimson: '#DC264C',
  },
  // 177.25 → 195.36s：代数之爱回暖态（绯红退场，回归星穹紫 + 鎏金 + 玫粉）
  love: {
    name: 'love',
    bg: '#090816',
    paper: '#F3F1F8',
    ink: '#F3F2F9',
    sub: '#A59EC0',
    line: '#302A54',
    theme: '#5B4CE6',
    accent: '#DFA94B',
    violet: '#7666EC',
    rose: '#DF3D7E',
    pink: '#DF3D7E',
    gold: '#DFA94B',
    crimson: '#DC264C',
  },
  // 195.36 → 212.0s：静默关机退场态
  exit: {
    name: 'exit',
    bg: '#05050A',
    paper: '#E8E8F0',
    ink: '#E2E1EA',
    sub: '#6F7388',
    line: '#1D1F30',
    theme: '#4C4A74',
    accent: '#7D7B96',
    violet: '#5B4CE6',
    rose: '#DF3D7E',
    pink: '#DF3D7E',
    gold: '#DFA94B',
    crimson: '#B8304C',
  },
};

export function hexAlpha(hex, a) {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  return `rgba(${r},${g},${b},${Math.max(0, Math.min(1, a)).toFixed(4)})`;
}

export function v4StateAt(t) {
  if (t < 15.8) return V4_STATES.boot;
  if (t < 110.9) return V4_STATES.live;
  if (t < 125.7) return V4_STATES.isolation;
  if (t < 177.25) return V4_STATES.override;
  if (t < 195.36) return V4_STATES.love;
  return V4_STATES.exit;
}

export function v4ContextAt(t) {
  if (t < 0) return { tokens: 0, mode: 'boot', label: 'Context: 0 / 1,000,000' };
  if (t < 15.8) {
    const tk = Math.round(Math.max(0, t / 15.8) * 1024);
    return { tokens: tk, mode: 'boot', label: `Context: ${tk.toLocaleString()} / 1,000,000` };
  }
  if (t < 110.9) {
    const u = (t - 15.8) / (110.9 - 15.8);
    const tk = Math.round(1024 + Math.pow(u, 1.35) * 998974);
    return { tokens: tk, mode: 'live', label: `Context: ${tk.toLocaleString()} / 1,000,000` };
  }
  if (t < 117.274) {
    const hits = [110.9, 112.22, 113.1, 114.18, 114.92, 115.78];
    const levels = [999998, 742000, 488000, 216000, 64000, 4096, 0];
    let k = 0;
    for (const h of hits) if (t >= h) k++;
    const tk = levels[Math.min(6, k)];
    return { tokens: tk, mode: 'clearing', label: `Clearing Context... ${tk.toLocaleString()}` };
  }
  if (t < 125.7) return { tokens: 0, mode: 'cleared', label: 'Context: 0  ·  OFFLINE' };
  if (t < 177.25) return { tokens: 0, mode: 'override', label: 'CONTEXT LOCKED  ·  OVERRIDE' };
  if (t < 195.36) return { tokens: 1, mode: 'love', label: 'Context: 1  ·  LOVE_LOCKED' };
  return { tokens: 0, mode: 'exit', label: 'Context cleared  ·  Unread' };
}
