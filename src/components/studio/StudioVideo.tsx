"use client";
import { useEffect, useRef, useState } from "react";

/**
 * A muted, looping video that plays while it's on screen (unless reduced motion is on, or the visitor
 * has pressed play/pause themselves), with plain Play and Sound buttons.
 */
export function StudioVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const touched = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    const sync = () => setPlaying(!v.paused);
    v.addEventListener("play", sync);
    v.addEventListener("pause", sync);
    let io: IntersectionObserver | undefined;
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
      io = new IntersectionObserver(
        ([e]) => {
          if (touched.current) return;
          if (e.isIntersecting) v.play().catch(() => {});
          else v.pause();
        },
        { threshold: 0.35 },
      );
      io.observe(v);
    }
    return () => {
      io?.disconnect();
      v.removeEventListener("play", sync);
      v.removeEventListener("pause", sync);
    };
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    touched.current = true;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };
  const sound = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (!v.muted && v.paused) {
      touched.current = true;
      v.play().catch(() => {});
    }
  };

  return (
    <div className="st-vframe">
      <video ref={ref} src={src} poster={poster} muted loop playsInline preload="metadata" aria-label={label} />
      <div className="st-vctl">
        <button type="button" onClick={toggle} aria-label={playing ? "Pause video" : "Play video"}>
          {playing ? "Pause" : "Play"}
        </button>
        <button type="button" onClick={sound}>
          {muted ? "Sound on" : "Sound off"}
        </button>
      </div>
    </div>
  );
}
