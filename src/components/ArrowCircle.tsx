/**
 * Thin arrow in a circle, from the reference's type kit. `dir` sets where it points.
 * 24px circle (Scott, Dec 14). Drawn 1:1 (12 units = 12px) with a 1px stroke on half-pixel lines, so straight arrows (n, w)
 * land on whole device pixels instead of smearing across two, and match the circle's 1px line.
 * `large`: the original 52px circle with a 1:1 16px arrow, kept for the dark Next card (.cs-next) only (Scott, Dec 15).
 */
export function ArrowCircle({ dir = "ne", label, large = false }: { dir?: "ne" | "n" | "sw" | "se" | "w"; label?: string; large?: boolean }) {
  const rot = { ne: -45, n: -90, se: 45, sw: 135, w: 180 }[dir];
  return (
    <span className={large ? "arc arc-lg" : "arc"} aria-hidden={label ? undefined : true} aria-label={label} role={label ? "img" : undefined}>
      {large ? (
        <svg viewBox="0 0 16 16" style={{ transform: `rotate(${rot}deg)` }}>
          <path d="M3.5 8.5 H12.5 M9 5 L12.5 8.5 L9 12" />
        </svg>
      ) : (
        <svg viewBox="0 0 12 12" style={{ transform: `rotate(${rot}deg)` }}>
          <path d="M2.5 6.5 H9.5 M7 4 L9.5 6.5 L7 9" />
        </svg>
      )}
    </span>
  );
}
