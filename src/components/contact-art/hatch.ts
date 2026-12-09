/** Shared hatched disc behind every contact illustration (same as RingingPhone). */
const C = { x: 210, y: 212, r: 150 };
export const hatch = Array.from({ length: 37 }, (_, i) => {
  const x = C.x - C.r + 4 + i * 8.2;
  const h = Math.sqrt(Math.max(0, C.r * C.r - (x - C.x) ** 2));
  return `M${x.toFixed(1)} ${(C.y - h).toFixed(1)} V${(C.y + h).toFixed(1)}`;
}).join(" ");

/** Short strokes fanning out from a point: the "ring" marks. */
export const fan = (x: number, y: number, from: number, to: number, n: number, r0 = 16, rl = 44, rs = 34) =>
  Array.from({ length: n }, (_, i) => {
    const a = ((from + ((to - from) * i) / (n - 1)) * Math.PI) / 180;
    const r1 = i % 2 ? rs : rl;
    return `M${(x + r0 * Math.cos(a)).toFixed(1)} ${(y + r0 * Math.sin(a)).toFixed(1)} L${(x + r1 * Math.cos(a)).toFixed(1)} ${(y + r1 * Math.sin(a)).toFixed(1)}`;
  }).join(" ");
