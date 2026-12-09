import { hatch, fan } from "./hatch";

/** One can, axis along +x: open end at x=0, closed bottom at x=110 (string ties on there). */
function Can() {
  return (
    <g>
      <path d="M0 -40 H110 A16 40 0 0 1 110 40 H0 Z" className="rp-ink" />
      <path d="M34 -36 Q42 0 34 36 M76 -36 Q84 0 76 36" className="rp-stitch" />
      <ellipse cx="0" cy="0" rx="16" ry="40" className="rp-paper" />
      <ellipse cx="2" cy="0" rx="9" ry="28" className="rp-ink" />
    </g>
  );
}

/** Tin-can telephone: the string twangs, a "hi" travels down it and buzzes out of the near can. */
export function TinCans({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 420 420" role="img" aria-label="A tin-can telephone, the string buzzing between two cans">
      <path d={hatch} className="rp-hatch ca-hatch" />
      <g className="tc-string">
        <path d="M208 256 Q276 232 300 126" className="rp-cord" />
      </g>
      <g className="tc-ticks">
        <path d="M276 168 l14 6 M258 212 l12 10 M236 238 l8 13" className="rp-ring" />
      </g>
      <g className="tc-far"><g transform="translate(356 90) rotate(152) scale(.6)"><Can /></g></g>
      <g className="tc-near"><g transform="translate(110 300) rotate(-28)"><Can /></g></g>
      <path d={fan(98, 312, 110, 210, 6, 30, 60, 48)} className="rp-ring tc-buzz" />
    </svg>
  );
}
