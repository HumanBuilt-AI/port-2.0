/** Shared hatched disc behind every contact illustration (same as RingingPhone). */
const C = { x: 210, y: 212, r: 150 };
export const hatch = Array.from({ length: 37 }, (_, i) => {
  const x = C.x - C.r + 4 + i * 8.2;
  const h = Math.sqrt(Math.max(0, C.r * C.r - (x - C.x) ** 2));
  return `M${x.toFixed(1)} ${(C.y - h).toFixed(1)} V${(C.y + h).toFixed(1)}`;
}).join(" ");

