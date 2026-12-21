"use client";
import { useEffect, useRef, useState } from "react";

/**
 * A muted promo loop for the Live apps cards. The poster shows first; the video loads only when the card
 * comes near, plays while at least 40% of it is on screen and pauses when it leaves.
 * A pause button sits on the video (anything that moves for more than five seconds needs one).
 * Reduced motion: no autoplay, the poster waits with a play button.
 */
export function LoopVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  const box = useRef<HTMLDivElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(false);
  const [playing, setPlaying] = useState(false);
  const userPaused = useRef(false);
  const reduce = useRef(false);
  const inView = useRef(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce.current) userPaused.current = true;
    const near = new IntersectionObserver((es) => {
      if (es.some((e) => e.isIntersecting)) { setLoad(true); near.disconnect(); }
    }, { rootMargin: "600px 0px" });
    const io = new IntersectionObserver((es) => {
      for (const e of es) {
        inView.current = e.intersectionRatio >= 0.4;
        const v = vid.current;
        if (!v) continue;
        if (inView.current && !userPaused.current) v.play().catch(() => {});
        else v.pause();
      }
    }, { threshold: [0, 0.4, 0.8] });
    near.observe(el);
    io.observe(el);
    return () => { near.disconnect(); io.disconnect(); };
  }, []);

  useEffect(() => {
    const v = vid.current;
    if (!load || !v) return;
    v.load();
    if (inView.current && !userPaused.current) v.play().catch(() => {});
  }, [load]);

  const toggle = () => {
    const v = vid.current;
    if (!v) return;
    if (v.paused) { userPaused.current = false; setLoad(true); v.play().catch(() => {}); }
    else { userPaused.current = true; v.pause(); }
  };

  return (
    <div className="la-media" ref={box}>
      <video
        ref={vid}
        muted
        loop
        playsInline
        preload="none"
        poster={poster}
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onClick={toggle}
      >
        {load && <source src={src} type="video/mp4" />}
      </video>
      <button type="button" className="la-play" onClick={toggle} aria-label={playing ? `Pause ${label}` : `Play ${label}`}>
        <svg viewBox="0 0 12 12" aria-hidden="true">
          {playing ? <path d="M3.5 2.5 V9.5 M8.5 2.5 V9.5" /> : <path d="M3.5 2 L10 6 L3.5 10 Z" />}
        </svg>
      </button>
    </div>
  );
}
