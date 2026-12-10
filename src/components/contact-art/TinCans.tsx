"use client";
import { useEffect, useRef } from "react";
import { hatch } from "./hatch";

/** One can, axis along +x: open end at x=0, closed bottom at x=110 (the string ties on there). */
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

// string ends: the near can's bottom and the far can's bottom
const N = { x: 208, y: 256 };
const F = { x: 300, y: 126 };
const REST = { x: 276, y: 232 }; // control point of the sag
// unit normal to the chord, for the pluck
const len = Math.hypot(F.x - N.x, F.y - N.y);
const NX = -(F.y - N.y) / len, NY = (F.x - N.x) / len;
const stringD = (w: number) => `M${N.x} ${N.y} Q${(REST.x + NX * w).toFixed(2)} ${(REST.y + NY * w).toFixed(2)} ${F.x} ${F.y}`;

// buzz marks fanning out of the near can's mouth, one path each so they can draw on in turn
const MOUTH = { x: 98, y: 312 };
const buzz = Array.from({ length: 6 }, (_, i) => {
  const a = ((110 + i * 20) * Math.PI) / 180;
  const r0 = 30, r1 = i % 2 ? 48 : 60;
  return `M${(MOUTH.x + r0 * Math.cos(a)).toFixed(1)} ${(MOUTH.y + r0 * Math.sin(a)).toFixed(1)} L${(MOUTH.x + r1 * Math.cos(a)).toFixed(1)} ${(MOUTH.y + r1 * Math.sin(a)).toFixed(1)}`;
});

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/**
 * Tin-can telephone. On first view the string draws on and the cans pop in; then, every few
 * seconds while it's on screen, the far can jolts, the string twangs (a damped spring), a "hi"
 * rides down the string and the near can buzzes. The near can turns toward a hovering cursor.
 */
export function TinCans({ className }: { className?: string }) {
  const svg = useRef<SVGSVGElement>(null);
  const str = useRef<SVGPathElement>(null);
  const guide = useRef<SVGPathElement>(null);
  const hi = useRef<SVGTextPathElement>(null);
  const hiText = useRef<SVGTextElement>(null);
  const near = useRef<SVGGElement>(null);

  useEffect(() => {
    const el = svg.current!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { el.classList.add("is-still"); return; }
    const host = el.closest(".contact-art") as HTMLElement | null;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    // springs: string sag offset (w) and near-can turn (th)
    let w = 0, wv = 0, th = 0, thv = 0, thTarget = 0;
    let raf = 0, last = 0, visible = false, started = false, cycleAt = 0, hiStart = -1, drawStart = -1;
    const timers: number[] = [];
    const later = (fn: () => void, ms: number) => timers.push(window.setTimeout(fn, ms));

    const pluck = (v: number) => { wv += v; };
    const cycle = () => {
      el.classList.remove("is-pluck", "is-buzz");
      void el.getBoundingClientRect();
      el.classList.add("is-pluck");
      pluck(-260);
      hiStart = performance.now();
      later(() => { el.classList.add("is-buzz"); thv += 90; }, 1250);
    };

    const frame = (now: number) => {
      raf = 0;
      const dt = Math.min(0.033, (now - (last || now)) / 1000);
      last = now;
      // string: stiff, lightly damped so it rings a few times
      wv += (-420 * w - 7 * wv) * dt; w += wv * dt;
      // near can: softer spring toward the cursor angle
      thv += (-120 * (th - thTarget) - 14 * thv) * dt; th += thv * dt;
      // draw the string on, near can to far can
      if (drawStart >= 0) {
        const t = Math.min(1, Math.max(0, (now - drawStart) / 700));
        str.current!.style.strokeDashoffset = String(1 - ease(t));
        if (t >= 1) drawStart = -1;
      }
      const d = stringD(w);
      str.current!.setAttribute("d", d);
      guide.current!.setAttribute("d", d);
      near.current!.setAttribute("transform", `rotate(${th.toFixed(2)} ${N.x} ${N.y})`);
      // the "hi" rides from the far can down to the near can
      if (hiStart >= 0) {
        const t = Math.min(1, (now - hiStart) / 1200);
        hi.current!.setAttribute("startOffset", `${(90 - 82 * ease(t)).toFixed(2)}%`);
        hiText.current!.style.opacity = String(t < 0.12 ? t / 0.12 : t > 0.88 ? (1 - t) / 0.12 : 1);
        if (t >= 1) hiStart = -1;
      }
      if (visible && now >= cycleAt) { cycleAt = now + 6000; if (started) cycle(); }
      const settled = Math.abs(w) + Math.abs(wv) + Math.abs(th - thTarget) + Math.abs(thv) < 0.02 && hiStart < 0 && drawStart < 0;
      if (visible || !settled) raf = requestAnimationFrame(frame);
    };
    const kick = () => { if (!raf) { last = 0; raf = requestAnimationFrame(frame); } };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting && e.intersectionRatio > 0.55;
      if (visible && !started) {
        started = true;
        el.classList.add("is-in");
        drawStart = performance.now() + 150;
        cycleAt = performance.now() + 900; // first call once the string is drawn
      }
      if (visible) kick();
    }, { threshold: [0, 0.55, 0.8] });
    io.observe(el);

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const px = ((e.clientX - r.left) / r.width) * 420, py = ((e.clientY - r.top) / r.height) * 420;
      // the open end points down-left (about 152deg); swing it toward the cursor, within ±14deg
      const a = (Math.atan2(py - N.y, px - N.x) * 180) / Math.PI;
      let delta = a - 180 + 28;
      delta = ((delta + 540) % 360) - 180;
      thTarget = Math.max(-14, Math.min(14, delta * 0.35));
      kick();
    };
    const onEnter = () => { pluck(160); kick(); };
    const onLeave = () => { thTarget = 0; kick(); };
    if (host && finePointer) {
      host.addEventListener("pointermove", onMove);
      host.addEventListener("pointerenter", onEnter);
      host.addEventListener("pointerleave", onLeave);
    }
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      if (host) {
        host.removeEventListener("pointermove", onMove);
        host.removeEventListener("pointerenter", onEnter);
        host.removeEventListener("pointerleave", onLeave);
      }
    };
  }, []);

  return (
    <svg ref={svg} className={`${className ?? ""} tc`} viewBox="0 0 420 420" role="img" aria-label="A tin-can telephone, a hi travelling down the string">
      <path d={hatch} className="rp-hatch ca-hatch" />
      <path ref={str} d={stringD(0)} className="rp-cord tc-string" pathLength={1} />
      <path ref={guide} id="tc-guide" d={stringD(0)} fill="none" stroke="none" />
      <text ref={hiText} className="tc-hi" dy="-9" aria-hidden="true">
        <textPath ref={hi} href="#tc-guide" startOffset="50%" textAnchor="middle">hi</textPath>
      </text>
      <g className="tc-far"><g className="tc-far-in"><g transform="translate(356 90) rotate(152) scale(.6)"><Can /></g></g></g>
      <g ref={near}><g className="tc-near"><g transform="translate(110 300) rotate(-28)"><Can /></g></g></g>
      <g className="tc-buzz">{buzz.map((d, i) => <path key={i} d={d} pathLength={1} style={{ ["--i" as string]: i }} />)}</g>
    </svg>
  );
}
