/**
 * Thin arrow in a circle, from the reference's type kit. `dir` sets where it points.
 * Drawn 1:1 (16 units = 16px) with a 1px stroke on half-pixel lines, so straight arrows (n, w)
 * land on whole device pixels instead of smearing across two, and match the circle's 1px line.
 */
export function ArrowCircle({ dir = "ne", label, small }: { dir?: "ne" | "n" | "sw" | "se" | "w"; label?: string; small?: boolean }) {
  const rot = { ne: -45, n: -90, se: 45, sw: 135, w: 180 }[dir];
  return (
    <span className={small ? "arc sm" : "arc"} aria-hidden={label ? undefined : true} aria-label={label} role={label ? "img" : undefined}>
      {/* `small` = 24px circle: arrow redrawn 1:1 at 12px rather than shrinking the 16px one (keeps the 1px stroke). */}
      {small ? (
        <svg viewBox="0 0 12 12" style={{ transform: `rotate(${rot}deg)` }}>
          <path d="M2.5 6 H9.5 M7 3.5 L9.5 6 L7 8.5" />
        </svg>
      ) : (
        <svg viewBox="0 0 16 16" style={{ transform: `rotate(${rot}deg)` }}>
          <path d="M3.5 8.5 H12.5 M9 5 L12.5 8.5 L9 12" />
        </svg>
      )}
    </span>
  );
}
