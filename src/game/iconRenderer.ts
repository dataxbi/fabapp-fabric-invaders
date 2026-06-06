export interface ExcalidrawElement {
  type: 'line' | 'rectangle' | 'ellipse' | 'text' | string;
  x: number;
  y: number;
  width: number;
  height: number;
  strokeColor: string;
  backgroundColor: string;
  fillStyle: string;
  strokeWidth: number;
  opacity: number;
  angle: number;
  points?: [number, number][];
  roundness?: { type: number; value?: number } | null;
}

function isTransparent(color: string): boolean {
  return !color || color === 'transparent' || color === 'none';
}

function getBoundingBox(elements: ExcalidrawElement[]) {
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;

  for (const el of elements) {
    if (el.type === 'text') continue;
    if (el.type === 'line' && el.points?.length) {
      for (const [px, py] of el.points) {
        minX = Math.min(minX, el.x + px);
        minY = Math.min(minY, el.y + py);
        maxX = Math.max(maxX, el.x + px);
        maxY = Math.max(maxY, el.y + py);
      }
    } else {
      minX = Math.min(minX, el.x);
      minY = Math.min(minY, el.y);
      maxX = Math.max(maxX, el.x + el.width);
      maxY = Math.max(maxY, el.y + el.height);
    }
  }

  return { minX, minY, width: maxX - minX, height: maxY - minY };
}

type RoundRectCtx = CanvasRenderingContext2D & {
  roundRect(x: number, y: number, w: number, h: number, r: number): void;
};

function drawElement(
  ctx: CanvasRenderingContext2D,
  el: ExcalidrawElement,
  scale: number,
  tx: number,
  ty: number,
) {
  ctx.save();
  ctx.globalAlpha = (el.opacity ?? 100) / 100;

  if (el.angle) {
    const cx = (el.x + el.width / 2) * scale + tx;
    const cy = (el.y + el.height / 2) * scale + ty;
    ctx.translate(cx, cy);
    ctx.rotate(el.angle);
    ctx.translate(-cx, -cy);
  }

  ctx.strokeStyle = el.strokeColor || '#1e1e1e';
  ctx.lineWidth = Math.max(0.5, (el.strokeWidth || 1) * scale);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  const hasFill = !isTransparent(el.backgroundColor) && el.fillStyle === 'solid';

  if (el.type === 'line' && el.points && el.points.length > 1) {
    ctx.beginPath();
    ctx.moveTo((el.x + el.points[0][0]) * scale + tx, (el.y + el.points[0][1]) * scale + ty);
    for (let i = 1; i < el.points.length; i++) {
      ctx.lineTo((el.x + el.points[i][0]) * scale + tx, (el.y + el.points[i][1]) * scale + ty);
    }
    if (hasFill) {
      ctx.closePath();
      ctx.fillStyle = el.backgroundColor;
      ctx.fill();
    }
    ctx.stroke();
  } else if (el.type === 'rectangle') {
    const x = el.x * scale + tx;
    const y = el.y * scale + ty;
    const w = el.width * scale;
    const h = el.height * scale;
    ctx.beginPath();
    if (el.roundness && 'roundRect' in ctx) {
      const r = Math.min(w, h) * 0.15;
      (ctx as RoundRectCtx).roundRect(x, y, w, h, r);
    } else {
      ctx.rect(x, y, w, h);
    }
    if (hasFill) { ctx.fillStyle = el.backgroundColor; ctx.fill(); }
    ctx.stroke();
  } else if (el.type === 'ellipse') {
    const cx = (el.x + el.width / 2) * scale + tx;
    const cy = (el.y + el.height / 2) * scale + ty;
    const rx = (el.width / 2) * scale;
    const ry = (el.height / 2) * scale;
    ctx.beginPath();
    ctx.ellipse(cx, cy, Math.max(0.5, rx), Math.max(0.5, ry), 0, 0, Math.PI * 2);
    if (hasFill) { ctx.fillStyle = el.backgroundColor; ctx.fill(); }
    ctx.stroke();
  }

  ctx.restore();
}

export function renderIcon(elements: ExcalidrawElement[], size = 56): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  const drawable = elements.filter(el => el.type !== 'text');
  if (!drawable.length) return canvas;

  const bbox = getBoundingBox(drawable);
  if (bbox.width === 0 || bbox.height === 0) return canvas;

  const padding = size * 0.07;
  const drawSize = size - padding * 2;
  const scale = Math.min(drawSize / bbox.width, drawSize / bbox.height);
  const scaledW = bbox.width * scale;
  const scaledH = bbox.height * scale;
  const tx = padding + (drawSize - scaledW) / 2 - bbox.minX * scale;
  const ty = padding + (drawSize - scaledH) / 2 - bbox.minY * scale;

  for (const el of drawable) {
    drawElement(ctx, el, scale, tx, ty);
  }

  return canvas;
}
