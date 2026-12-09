import { hatch, fan } from "./hatch";

/** A rural mailbox: the flag pops up, the door drops open and a letter slides out. */
export function Mailbox({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 420 420" role="img" aria-label="A mailbox with its flag up and a letter sliding out">
      <path d={hatch} className="rp-hatch ca-hatch" />
      {/* post and foot */}
      <rect x="212" y="250" width="28" height="124" rx="2" className="rp-ink" />
      <rect x="180" y="370" width="92" height="12" rx="3" className="rp-ink" />
      <path d="M226 270 V356" className="rp-stitch" />

      {/* body, three-quarter view: arch front on the left, long side running right */}
      <path d="M144 152 H300 A44 44 0 0 1 344 196 V260 H144 Z" className="rp-ink" />
      <path d="M190 168 H298 A28 28 0 0 1 326 196 V244" className="rp-stitch" />
      {/* open mouth: dark inside, letter waiting */}
      <path d="M100 260 V196 A44 44 0 0 1 188 196 V260 Z" className="rp-paper" />
      <path d="M110 260 V198 A34 34 0 0 1 178 198 V260 Z" className="rp-ink" />
      <g className="mb-letter">
        <g transform="translate(110 206) rotate(-14)">
          <rect x="0" y="0" width="70" height="46" rx="3" className="rp-paper" />
          <path d="M0 2 L35 26 L70 2" className="rp-line" />
          <rect x="50" y="28" width="13" height="11" className="rp-ink" />
        </g>
      </g>
      {/* door, hinged at the bottom */}
      <g className="mb-door">
        <path d="M100 260 V196 A44 44 0 0 1 188 196 V260 Z" className="rp-paper" />
        <path d="M134 186 H154" className="rp-cord" />
      </g>

      {/* flag on the side */}
      <g className="mb-flag">
        <rect x="244" y="222" width="76" height="10" rx="3" className="rp-paper" />
        <rect x="244" y="222" width="30" height="40" rx="3" className="rp-paper" />
      </g>
      <circle cx="315" cy="227" r="6" className="rp-paper" />
      <path d={fan(318, 142, -140, -30, 5)} className="rp-ring mb-ding" />
    </svg>
  );
}
