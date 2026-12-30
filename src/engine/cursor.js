// 极简系统光标与越权红标绘制器（User / override）

export function drawCursor(ctx, x, y, opts = {}) {
  const scale = opts.scale ?? 1;
  const isOverride = opts.override ?? false;
  const col = opts.color || (isOverride ? '#DC264C' : '#63A8F5');
  const stroke = opts.stroke || '#FFFFFF';
  const tag = opts.tag ?? (isOverride ? 'override' : 'User');

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, 26);
  ctx.lineTo(7, 20);
  ctx.lineTo(13, 31);
  ctx.lineTo(17, 29);
  ctx.lineTo(11, 18);
  ctx.lineTo(20, 18);
  ctx.closePath();
  ctx.fillStyle = col;
  ctx.fill();
  ctx.lineWidth = 1.6;
  ctx.strokeStyle = stroke;
  ctx.stroke();

  if (tag) {
    ctx.font = `700 12px 'JetBrains Mono', monospace`;
    const tw = ctx.measureText(tag).width + 14;
    ctx.fillStyle = col;
    ctx.fillRect(16, 22, tw, 20);
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(tag, 23, 32);
  }
  ctx.restore();
}
