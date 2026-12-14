"use client";
import { useEffect, useRef, useState } from "react";

/**
 * The reel band between the hero and Work. Plays muted on a loop while it's on screen and pauses off screen.
 * "Play with sound" restarts it from the top with sound, once through, then it drops back to the muted loop.
 * Files load only when the band comes near (poster first, then video), so the hero's load stays as it was.
 * Reduced motion: no autoplay, the poster waits and the button reads "Play reel".
 * Analytics: data-reel is set only when someone asks for sound, so reel_play counts real watches, not autoplay.
 * Encodes in public/reel/ (made from Scott-Galetto-Glitcher.mp4, 30fps): VP9/Opus webm + H.264/AAC mp4, 1080 and 720.
 */
export function ReelBand() {
  const band = useRef<HTMLElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false); // poster
  const [go, setGo] = useState(false); // video sources
  const [sound, setSound] = useState(false);
  const [held, setHeld] = useState(false); // reduced motion and not started yet
  const seen = useRef(false);
  const wantSound = useRef(false);
  const reduce = useRef(false);

  // load when the band is within a screen or so; play only while a good part of it shows
  useEffect(() => {
    const el = band.current;
    if (!el) return;
    // the video waits for the page's own load and an idle moment, so it never competes with the hero
    let asked = false;
    const fetchVideo = () => {
      if (asked) return;
      asked = true;
      const idle = () => ("requestIdleCallback" in window ? requestIdleCallback(() => setGo(true), { timeout: 1500 }) : setTimeout(() => setGo(true), 200));
      if (document.readyState === "complete") idle();
      else window.addEventListener("load", idle, { once: true });
    };
    reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setHeld(reduce.current);
    // poster: within a screen or so
    const nearIo = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { setNear(true); nearIo.disconnect(); } }, { rootMargin: "800px 0px" });
    // video: plays only while a good part of the band shows (ratio needs a plain root, so a second observer)
    const io = new IntersectionObserver(
      (es) => {
        for (const e of es) {
          seen.current = e.intersectionRatio >= 0.35;
          if (seen.current) fetchVideo();
          const v = vid.current;
          if (!v || !v.currentSrc) continue;
          // reduced motion: only resumes once someone has pressed play (sound on)
          if (seen.current) { if (!reduce.current || !v.muted) v.play().catch(() => {}); }
          else v.pause();
        }
      },
      { threshold: [0, 0.35, 0.6] },
    );
    nearIo.observe(el);
    io.observe(el);
    return () => { nearIo.disconnect(); io.disconnect(); };
  }, []);

  // sources arrive with `go`; kick the element so it picks one, then start if it's still in view
  useEffect(() => {
    const v = vid.current;
    if (!go || !v) return;
    v.load();
    if (wantSound.current) {
      wantSound.current = false;
      v.dataset.reel = "highlight";
      v.loop = false;
      v.muted = false;
      v.play().catch(() => {});
      setSound(true);
    } else if (seen.current && !reduce.current) v.play().catch(() => {});
  }, [go]);

  const withSound = () => {
    const v = vid.current;
    if (!v) return;
    if (!go) { wantSound.current = true; setGo(true); setHeld(false); return; } // tapped before the video was fetched
    v.dataset.reel = "highlight";
    v.loop = false;
    v.muted = false;
    v.currentTime = 0;
    if (!v.paused) v.pause(); // so "play" fires and counts
    v.play().catch(() => {});
    setSound(true);
    setHeld(false);
  };

  const mute = () => {
    const v = vid.current;
    if (!v) return;
    v.muted = true;
    v.loop = true;
    if (v.paused && !reduce.current) v.play().catch(() => {});
    setSound(false);
  };

  const toggle = () => (sound ? mute() : withSound());

  const full = () => {
    const v = vid.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    if (!v) return;
    if (!sound) withSound();
    if (v.requestFullscreen) v.requestFullscreen().catch(() => v.webkitEnterFullscreen?.());
    else v.webkitEnterFullscreen?.();
  };

  // after the sound play-through, back to the quiet loop
  const ended = () => {
    const v = vid.current;
    if (!v) return;
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    v.muted = true;
    v.loop = true;
    v.currentTime = 0;
    setSound(false);
    if (reduce.current) setHeld(true);
    else if (seen.current) v.play().catch(() => {});
  };

  return (
    <section className={`reel${sound ? " sound" : ""}${held ? " held" : ""}`} id="reel" ref={band} aria-labelledby="reel-h">
      <div className="in reel-in">
      <div className="reel-copy">
        <h2 id="reel-h" className="reel-h">The short version.</h2>
        <p className="reel-lede">34 seconds of the work. It’s better with the sound on.</p>
      </div>
      <div className="reel-frame">
        <video
          ref={vid}
          className="reel-v"
          muted
          loop
          playsInline
          preload="none"
          poster={near ? "/reel/poster-1600.webp" : undefined}
          onClick={toggle}
          onEnded={ended}
          aria-label="34-second reel of Scott’s work: Chipotle, Verizon IndyCar, Aon, CreditNinja, Sauza and more"
        >
          {go && (
            <>
              <source src="/reel/reel-1080.webm" type="video/webm" media="(min-width: 900px)" />
              <source src="/reel/reel-1080.mp4" type="video/mp4" media="(min-width: 900px)" />
              <source src="/reel/reel-720.webm" type="video/webm" />
              <source src="/reel/reel-720.mp4" type="video/mp4" />
            </>
          )}
        </video>

        <div className="reel-ctrl">
          <button type="button" className="reel-btn" onClick={toggle} aria-pressed={sound}>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              {held ? (
                <path className="fill" d="M4.5 2.5 L13 8 L4.5 13.5 Z" />
              ) : (
                <>
                  <path d="M2.5 6.5 H5 L8.5 3.5 V12.5 L5 9.5 H2.5 Z" />
                  {sound ? <path d="M11 5.5 C12.5 6.8 12.5 9.2 11 10.5" /> : <path d="M11 6 L14 9 M14 6 L11 9" />}
                </>
              )}
            </svg>
            <span className="reel-lbl">{sound ? "Mute" : held ? "Play reel" : "Play with sound"}</span>
          </button>
          <button type="button" className="reel-btn reel-full" onClick={full} aria-label="Watch full screen">
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M2.5 6 V2.5 H6 M10 2.5 H13.5 V6 M13.5 10 V13.5 H10 M6 13.5 H2.5 V10" />
            </svg>
          </button>
        </div>
      </div>
      </div>
    </section>
  );
}
