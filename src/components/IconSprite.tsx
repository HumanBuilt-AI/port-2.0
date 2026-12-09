/** Shared stroke settings for the 20px nav icons: 1px, square ends, sharp corners. */
const PX = { fill: "none", stroke: "currentColor", strokeWidth: 1, strokeLinecap: "square", strokeLinejoin: "miter" } as const;

/** Line icons used across the page, referenced with <use href="#i-…">. */
export function IconSprite() {
  return (
    <>
      {/* Icon set: original, single-weight line drawings about Scott's own work. */}
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs>
          {/* Nav icons (work, approach, about, contact): drawn 1:1 on a 20px grid with a 1px line on the pixel grid,
              so nothing lands between pixels. Each repeats and fades behind itself ("echo"). */}
          <symbol id="i-work" viewBox="0 0 20 20"><g {...PX}>
            <path d="M7.5 3.5 H16.5 V12.5" strokeOpacity=".25" />
            <path d="M5.5 5.5 H14.5 V14.5" strokeOpacity=".55" />
            <rect x="3.5" y="7.5" width="9" height="9" />
          </g></symbol>
          <symbol id="i-approach" viewBox="0 0 20 20"><g {...PX}>
            <path d="M3.5 5.5 L7.5 10 L3.5 14.5" strokeOpacity=".25" />
            <path d="M8.5 5.5 L12.5 10 L8.5 14.5" strokeOpacity=".55" />
            <path d="M13.5 5.5 L17.5 10 L13.5 14.5" />
          </g></symbol>
          <symbol id="i-about" viewBox="0 0 20 20"><g {...PX}>
            <path d="M4.5 7 A5.5 5.5 0 0 1 15.5 7" strokeOpacity=".35" strokeLinecap="butt" />
            <circle cx="10" cy="7" r="3" />
            <path d="M3.5 17 C3.5 13.5 6.5 11.5 10 11.5 C13.5 11.5 16.5 13.5 16.5 17" strokeLinecap="butt" />
          </g></symbol>
          <symbol id="i-contact" viewBox="0 0 20 20"><g {...PX}>
            <path d="M1.5 8.5 H3.5" strokeOpacity=".3" />
            <path d="M2.5 11.5 H3.5" strokeOpacity=".6" />
            <rect x="6.5" y="5.5" width="11" height="9" />
            <path d="M6.5 5.5 L12 10.5 L17.5 5.5" />
          </g></symbol>
          {/* specs: a card measured with dimension lines */}
          <symbol id="i-specs" viewBox="0 0 56 72"><g className="ln">
            <rect x="6" y="16" width="34" height="48" rx="2" />
            <path d="M6 8 H40 M6 5 V11 M40 5 V11" />
            <path d="M48 16 V64 M45 16 H51 M45 64 H51" />
            <circle cx="23" cy="32" r="8" />
            <path d="M12 48 H34 M12 54 H26" />
          </g></symbol>
          {/* studio: a wireframe cube with a lit core */}
          <symbol id="i-studio" viewBox="0 0 56 72"><g className="ln">
            <path d="M28 12 L50 25 V51 L28 64 L6 51 V25 Z" />
            <path d="M6 25 L28 38 L50 25 M28 38 V64" />
            <path d="M17 18.5 L39 31.5 M39 18.5 L17 31.5" style={{ opacity: ".45" }} />
            <circle cx="28" cy="38" r="2.6" />
          </g></symbol>
          {/* mark: the prompt, ›_ drawn as outlined solids */}
          <symbol id="i-mark" viewBox="0 0 92 72"><g className="ln">
            <path d="M4 6 L44 32 V40 L4 66 V52 L32 36 L4 20 Z" />
            <rect x="50" y="54" width="38" height="12" rx="1" />
          </g></symbol>
          <symbol id="i-arrow" viewBox="0 0 16 16"><g className="ln"><path d="M3 8 H13 M9 4 L13 8 L9 12" /></g></symbol>
          <symbol id="i-down" viewBox="0 0 12 22"><g className="ln"><path d="M6 2 V20 M2 16 L6 20 L10 16" /></g></symbol>
          <symbol id="i-reg" viewBox="0 0 18 18"><g className="ln"><path d="M9 0 V18 M0 9 H18" /><circle cx="9" cy="9" r="4.5" /></g></symbol>
        </defs>
      </svg>
    </>
  );
}
