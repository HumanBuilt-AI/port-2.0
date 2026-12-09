import { hatch } from "./hatch";

/** A paper plane looping in on a dotted trail, a note folded into its wing. */
export function PaperPlane({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 420 420" role="img" aria-label="A paper plane looping in on a dotted trail">
      <path d={hatch} className="rp-hatch ca-hatch" />
      <path className="pp-trail" d="M20 372 C90 380 150 352 156 306 C162 262 120 246 100 268 C80 290 104 326 146 316 C176 308 190 282 200 262" />
      <g className="pp-plane">
        {/* far wing, keel, near wing */}
        <path d="M334 132 L196 236 L214 306 Z" className="rp-ink" />
        <path d="M196 236 L176 268 L214 306 Z" className="rp-ink" />
        <path d="M334 132 L98 206 L196 236 Z" className="rp-paper" />
        <path d="M300 146 L150 214" className="pp-fold" />
        <path d="M300 156 L216 280" className="rp-stitch" />
      </g>
      <path d="M86 150 H128 M70 168 H110 M92 186 H120" className="rp-speed pp-speed" />
    </svg>
  );
}
