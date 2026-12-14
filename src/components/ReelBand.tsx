"use client";
import { useEffect, useRef, useState } from "react";

/**
 * The reel band between the hero and Work. Plays once, muted, when it's on screen (pauses off screen), then rests
 * on the end card with "Replay with sound" (Scott, Dec 14: play once, then stop; a looping glitch cut nags).
 * "Play with sound" restarts it from the top with sound. Either way it stops at the end; nothing loops.
 * Click on the video = play / pause (replay at the end), with a centre button that shows when paused and on hover,
 * since the bottom bar can sit below the fold on short screens (Scott, Dec 14: click was unclear, no controls on hover).
 * Files load only when the band comes near (poster first, then video), so the hero's load stays as it was.
 * Reduced motion: no autoplay, the poster waits with the centre play button showing.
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
  const [done, setDone] = useState(false); // played through, resting on the end card
  const over = useRef(false);
  const [playing, setPlaying] = useState(false);
  const userPaused = useRef(false); // someone paused it: scrolling back in doesn't restart it
  const [heard, setHeard] = useState(false); // sound has been on once: unmuting later doesn't restart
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
          if (seen.current) { if (!over.current && !userPaused.current && (!reduce.current || !v.muted)) v.play().catch(() => {}); }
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
      v.muted = false;
      v.play().catch(() => {});
      setSound(true);
    } else if (seen.current && !reduce.current && !userPaused.current) v.play().catch(() => {});
  }, [go]);

  const withSound = () => {
    const v = vid.current;
    if (!v) return;
    userPaused.current = false;
    setHeard(true);
    if (!go) { wantSound.current = true; setGo(true); setHeld(false); return; } // tapped before the video was fetched
    v.dataset.reel = "highlight";
    v.muted = false;
    v.currentTime = 0;
    over.current = false;
    setDone(false);
    if (!v.paused) v.pause(); // so "play" fires and counts
    v.play().catch(() => {});
    setSound(true);
    setHeld(false);
  };

  const mute = () => {
    const v = vid.current;
    if (!v) return;
    v.muted = true;
    setSound(false);
  };

  // sound button: mute, unmute in place once they've heard it, otherwise restart from the top with sound
  const toggle = () => {
    const v = vid.current;
    if (sound) return mute();
    if (v && heard && !done && !held) { v.muted = false; setSound(true); return; }
    withSound();
  };

  // click on the video / centre button: play or pause; at the end (or before the first play under reduced motion), replay with sound
  const playPause = () => {
    const v = vid.current;
    if (!v) return;
    if (done || held || !v.currentSrc) return withSound();
    if (v.paused) { userPaused.current = false; v.play().catch(() => {}); }
    else { userPaused.current = true; v.pause(); }
  };

  const full = () => {
    const v = vid.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    if (!v) return;
    if (!sound) withSound();
    if (v.requestFullscreen) v.requestFullscreen().catch(() => v.webkitEnterFullscreen?.());
    else v.webkitEnterFullscreen?.();
  };

  // one play-through, then rest on the end card until someone asks for more
  const ended = () => {
    const v = vid.current;
    if (!v) return;
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    v.muted = true;
    over.current = true;
    setSound(false);
    setHeld(false);
    setDone(true);
  };

  return (
    <section className={`reel${sound ? " sound" : ""}${held ? " held" : ""}${done ? " done" : ""}${playing ? " playing" : ""}`} id="reel" ref={band} aria-label="Reel">
      <div className="reel-frame">
        <video
          ref={vid}
          className="reel-v"
          muted
          playsInline
          preload="none"
          poster={near ? "/reel/poster-1600.webp" : undefined}
          onClick={playPause}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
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

        <button type="button" className="reel-mid" onClick={playPause} aria-label={done ? "Replay with sound" : playing ? "Pause" : "Play"}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            {done ? (
              <path className="line" d="M5 12.5 A7 7 0 1 0 7.2 7.2 M6.5 3.5 V7.5 H10.5" />
            ) : playing ? (
              <path d="M8 6 H10.5 V18 H8 Z M13.5 6 H16 V18 H13.5 Z" />
            ) : (
              <path d="M9.5 5.5 L19 12 L9.5 18.5 Z" />
            )}
          </svg>
        </button>

        <div className="reel-ctrl">
          <button type="button" className="reel-btn" onClick={toggle} aria-pressed={sound}>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              {done ? (
                <path d="M3 8.5 A5 5 0 1 0 4.6 4.8 M3.5 2.5 V5.5 H6.5" />
              ) : (
                <>
                  <path d="M2.5 6.5 H5 L8.5 3.5 V12.5 L5 9.5 H2.5 Z" />
                  {sound ? <path d="M11 5.5 C12.5 6.8 12.5 9.2 11 10.5" /> : <path d="M11 6 L14 9 M14 6 L11 9" />}
                </>
              )}
            </svg>
            <span className="reel-lbl">{sound ? "Mute" : done ? "Replay with sound" : heard && !held ? "Sound on" : "Play with sound"}</span>
          </button>
          <button type="button" className="reel-btn reel-full" onClick={full} aria-label="Watch full screen">
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M2.5 6 V2.5 H6 M10 2.5 H13.5 V6 M13.5 10 V13.5 H10 M6 13.5 H2.5 V10" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
