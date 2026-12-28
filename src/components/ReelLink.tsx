"use client";
import { useEffect, useRef } from "react";
import { openReel } from "@/lib/reel";

/**
 * The way into the reel, under the hero intro (Scott, Dec 28: no big autoplaying video, but people should know it's there).
 * The small picture plays a silent 7-second teaser once, then rests; hover plays it again. Click opens ReelPlayer.
 * Reduced motion: just the still.
 */
export function ReelLink() {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const play = () => { v.play().catch(() => {}); };
    // the clip only covers the still once it has a frame to show, and uncovers it again at the end
    const show = () => { if (v.currentTime > 0 && !v.ended) v.classList.add("on"); };
    const rest = () => v.classList.remove("on");
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { play(); io.disconnect(); } }, { threshold: 0.6 });
    // after the page's own load, so it never competes with the hero
    const watch = () => io.observe(v);
    if (document.readyState === "complete") watch();
    else window.addEventListener("load", watch, { once: true });
    const btn = v.closest("button");
    btn?.addEventListener("pointerenter", play);
    v.addEventListener("timeupdate", show);
    v.addEventListener("ended", rest);
    return () => { io.disconnect(); window.removeEventListener("load", watch); btn?.removeEventListener("pointerenter", play); v.removeEventListener("timeupdate", show); v.removeEventListener("ended", rest); };
  }, []);
  return (
    <button type="button" className="reel-link" onClick={openReel}>
      <span className="reel-link-pic">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/reel/teaser.webp" width={480} height={270} alt="" />
        <video ref={ref} src="/reel/teaser.mp4" muted playsInline preload="none" aria-hidden="true" tabIndex={-1} />
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3 L13 8 L5 13 Z" /></svg>
      </span>
      <span className="reel-link-txt"><b>Watch the reel</b><span>34 seconds, with sound</span></span>
    </button>
  );
}
