"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { openReel } from "@/lib/reel";

/**
 * PREVIEW ONLY: four quieter ways into the reel, picked with ?reel=a|b|c|d or the switcher at the bottom.
 * a = nav, b = hero, c = corner tile, d = slim strip. Once Scott picks, keep that one and delete the rest.
 * Each opens ReelPlayer. The small picture plays a silent 7-second teaser once when seen, and again on hover.
 */
const OPTS = [["a", "Nav"], ["b", "Hero"], ["c", "Corner"], ["d", "Strip"]] as const;

function Teaser() {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const play = () => { v.play().catch(() => {}); };
    const rest = () => v.load(); // back to the poster
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { play(); io.disconnect(); } }, { threshold: 0.6 });
    io.observe(v);
    const btn = v.closest("button");
    btn?.addEventListener("pointerenter", play);
    v.addEventListener("ended", rest);
    return () => { io.disconnect(); btn?.removeEventListener("pointerenter", play); v.removeEventListener("ended", rest); };
  }, []);
  return <video ref={ref} className="re-v" src="/reel/teaser.mp4" poster="/reel/still-5.webp" muted playsInline preload="none" aria-hidden="true" tabIndex={-1} />;
}
const Play = () => <svg className="re-play" viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3 L13 8 L5 13 Z" /></svg>;

export const ReelNav = () => (
  <button type="button" className="re re-a" onClick={openReel} aria-label="Watch the reel, 34 seconds">
    <span className="re-pic"><Teaser /></span><b>reel</b>
  </button>
);

export const ReelHero = () => (
  <button type="button" className="re re-b" onClick={openReel}>
    <span className="re-pic"><Teaser /><Play /></span>
    <span className="re-txt"><b>Watch the reel</b><span>34 seconds, with sound</span></span>
  </button>
);

export function ReelCorner() {
  const [past, setPast] = useState(false);
  const [gone, setGone] = useState(false);
  useEffect(() => {
    const hero = document.getElementById("hero");
    if (!hero) return;
    const io = new IntersectionObserver(([e]) => setPast(!e.isIntersecting && e.boundingClientRect.top < 0));
    io.observe(hero);
    return () => io.disconnect();
  }, []);
  if (!past || gone) return null;
  return (
    <aside className="re-c" aria-label="Reel">
      <button type="button" className="re" onClick={() => { openReel(); setGone(true); }}>
        <span className="re-pic"><Teaser /></span>
        <span className="re-bar"><Play /><b>Watch the reel</b><span>0:34</span></span>
      </button>
      <button type="button" className="re-x" onClick={() => setGone(true)} aria-label="Hide the reel">
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 4.5 L11.5 11.5 M11.5 4.5 L4.5 11.5" /></svg>
      </button>
    </aside>
  );
}

export const ReelStrip = () => (
  <section className="re-d" id="reel" aria-label="Reel">
    <button type="button" className="re" onClick={openReel}>
      <span className="re-go"><Play /></span>
      <span className="re-txt"><b>Watch the reel</b><span>34 seconds, with sound</span></span>
      <span className="re-film" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {[2, 4, 5, 6, 7, 8].map((n) => <img key={n} src={`/reel/still-${n}.webp`} alt="" loading="lazy" />)}
      </span>
    </button>
  </section>
);

/* ---- preview switcher ---- */
const EV = "hb:reelopt";
const read = () => { const q = new URLSearchParams(location.search).get("reel"); return OPTS.some(([k]) => k === q) ? q! : "b"; };
export function ReelSwitch() {
  const opt = useSyncExternalStore((cb) => { window.addEventListener(EV, cb); return () => window.removeEventListener(EV, cb); }, read, () => "b");
  useEffect(() => { document.documentElement.dataset.reelopt = opt; }, [opt]);
  const pick = (k: string) => { history.replaceState(null, "", `?reel=${k}`); window.dispatchEvent(new Event(EV)); window.scrollTo({ top: 0 }); };
  return (
    <div className="re-switch" role="group" aria-label="Reel options">
      {OPTS.map(([k, t]) => <button type="button" key={k} aria-pressed={opt === k} onClick={() => pick(k)}>{k.toUpperCase()} {t}</button>)}
    </div>
  );
}
