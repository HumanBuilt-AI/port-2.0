import { hatch } from "./hatch";

/** A carrier pigeon flapping in with a letter tied to its feet. */
export function Pigeon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 420 420" role="img" aria-label="A carrier pigeon flying in with a letter">
      <path d={hatch} className="rp-hatch ca-hatch" />
      <g className="pg-bird">
                {/* tail and body */}
        <path className="rp-ink" d="M150 244 L82 254 L92 272 L74 292 L150 278 Z" />
        <path className="rp-ink" d="M298 168 C254 166 184 196 146 242 C136 256 140 276 156 282 C226 312 316 282 322 220 Z" />
        <circle cx="306" cy="192" r="27" className="rp-ink" />
        <path d="M332 184 L360 198 L332 208 Z" className="rp-ink" />
        <circle cx="314" cy="184" r="7" className="rp-paper" />
        <circle cx="316" cy="184" r="2.5" className="rp-ink" />
        <path d="M286 170 Q276 198 290 224" className="rp-stitch" />
        {/* legs and letter */}
        <g className="pg-letter">
          <path d="M206 286 L214 314 M226 282 L236 310" className="rp-cord" />
          <g transform="translate(184 306) rotate(6)">
            <rect x="0" y="0" width="74" height="48" rx="3" className="rp-paper" />
            <path d="M0 2 L37 28 L74 2" className="rp-line" />
            <rect x="52" y="30" width="14" height="12" className="rp-ink" />
          </g>
        </g>
        {/* near wing, up */}
        <g className="pg-wing">
          <path className="rp-paper" d="M240 214 C214 162 176 120 112 98 C134 130 142 150 144 168 C124 162 108 162 92 166 C128 196 178 216 240 214 Z" />
          <path className="pg-feather" d="M144 168 L198 190 M128 128 L184 172 M172 132 L214 186" />
        </g>
      </g>
      <path d="M40 220 H76 M28 240 H64 M46 312 H70" className="rp-speed pg-speed" />
    </svg>
  );
}
