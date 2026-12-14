/**
 * Thin arrow in a circle, from the reference's type kit. `dir` sets where it points.
 * 24px circle (Scott, Dec 14). Drawn 1:1 (12 units = 12px) with a 1px stroke on half-pixel lines, so straight arrows (n, w)
 * land on whole device pixels instead of smearing across two, and match the circle's 1px line.
 */
export function ArrowCircle({ dir = "ne", label }: { dir?: "ne" | "n" | "sw" | "se" | "w"; label?: string }) {
  const rot = { ne: -45, n: -90, se: 45, sw: 135, w: 180 }[dir];
  return (
    <span className="arc" aria-hidden={label ? undefined : true} aria-label={label} role={label ? "img" : undefined}>
      <svg viewBox="0 0 12 12" style={{ transform: `rotate(${rot}deg)` }}>
        <path d="M2.5 6.5 H9.5 M7 4 L9.5 6.5 L7 9" />
      </svg>
    </span>
  );
}
