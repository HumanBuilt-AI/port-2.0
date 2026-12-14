"use client";
import { useState } from "react";
import type { IconSet } from "@/content/studio-icons";

/**
 * Scott's icon sets as live SVG: each set has its own panel with a light/dark ground, a line colour
 * (preset swatches or any colour) and a stroke weight. The icons read currentColor and --ic-sw.
 */
const SWATCHES = [
  { name: "Amber", hex: "#F2B33D" },
  { name: "Teal", hex: "#2ED3C6" },
  { name: "Pink", hex: "#E85C9A" },
  { name: "Orange", hex: "#E8603C" },
  { name: "Blue", hex: "#4DA6E8" },
];

function Set({ set, n }: { set: IconSet; n: number }) {
  const [dark, setDark] = useState(false);
  const [color, setColor] = useState<string | null>(null);
  const [sw, setSw] = useState(1.5);
  const bg = dark ? "#000000" : "#FFFFFF";
  const fg = dark ? "#FFFFFF" : set.lightLine ?? "#000000";
  const line = color ?? fg;
  const custom = color !== null && !SWATCHES.some((s) => s.hex === color);
  const id = `ic-${set.id}`;

  return (
    <div className="ic-set" id={id}>
      <div className="ic-head">
        <span className="st-meta">
          <span>
            {String(n).padStart(2, "0")} · {set.kind}
          </span>
        </span>
        <h3>{set.name}</h3>
        <p>{set.desc}</p>
      </div>
      <div className="ic-tools" role="group" aria-label={`${set.name} display controls`}>
        <div className="ic-seg" role="group" aria-label="Background">
          <button type="button" aria-pressed={!dark} onClick={() => setDark(false)}>
            Light
          </button>
          <button type="button" aria-pressed={dark} onClick={() => setDark(true)}>
            Dark
          </button>
        </div>
        <div className="ic-sw" role="group" aria-label="Line colour">
          <button type="button" className="ic-swatch ic-auto" aria-pressed={color === null} aria-label="Default line colour" title="Default" onClick={() => setColor(null)} />
          {SWATCHES.map((s) => (
            <button key={s.hex} type="button" className="ic-swatch" aria-pressed={color === s.hex} aria-label={`${s.name} line colour`} title={s.name} style={{ "--sw-c": s.hex } as React.CSSProperties} onClick={() => setColor(s.hex)} />
          ))}
          <label className="ic-swatch ic-custom" title="Any colour" data-on={custom}>
            <span className="sr-only">Custom line colour</span>
            <input type="color" value={line.toLowerCase()} onChange={(e) => setColor(e.target.value)} />
          </label>
        </div>
        <label className="ic-weight" htmlFor={`${id}-sw`}>
          Stroke <b>{sw.toFixed(2)}</b>
          <input id={`${id}-sw`} type="range" min={0.5} max={3} step={0.25} value={sw} onChange={(e) => setSw(parseFloat(e.target.value))} />
        </label>
        {(dark || color !== null || sw !== 1.5) && (
          <button
            type="button"
            className="ic-reset"
            onClick={() => {
              setDark(false);
              setColor(null);
              setSw(1.5);
            }}
          >
            Reset
          </button>
        )}
      </div>
      <div className={`ic-panel${dark ? " dark" : ""}`} style={{ "--ic-bg": bg, "--ic-fg": fg, "--ic-line": line, "--ic-sw": sw } as React.CSSProperties}>
        <ul className="ic-grid">
          {set.icons.map((ic) => (
            <li key={ic.name}>
              <svg className="ic-svg" viewBox="0 0 64 64" fill="none" stroke="currentColor" data-sw="" strokeMiterlimit={10} role="img" aria-label={ic.name} dangerouslySetInnerHTML={{ __html: ic.svg }} />
              <span>{ic.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function IconSets({ sets }: { sets: IconSet[] }) {
  return (
    <div className="ic-sets">
      {sets.map((s, i) => (
        <Set key={s.id} set={s} n={i + 1} />
      ))}
    </div>
  );
}
