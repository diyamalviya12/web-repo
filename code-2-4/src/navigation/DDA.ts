export interface Point {
  x: number;
  y: number;
}

export function generateLine(x0: number, y0: number, x1: number, y1: number): Point[] {
  const pixels: Point[] = [];
  const dx = x1 - x0;
  const dy = y1 - y0;
  const steps = Math.max(Math.abs(dx), Math.abs(dy));

  if (steps === 0) {
    pixels.push({ x: Math.round(x0), y: Math.round(y0) });
    return pixels;
  }

  const xInc = dx / steps;
  const yInc = dy / steps;

  let x = x0;
  let y = y0;

  for (let i = 0; i <= steps; i++) {
    pixels.push({ x: Math.round(x), y: Math.round(y) });
    x += xInc;
    y += yInc;
  }

  return pixels;
}

