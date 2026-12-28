"use client";
import { useEffect, useRef, useState } from "react";
import { REEL_OPEN } from "@/lib/reel";

/**
 * The reel, full window, in the player from the old home band: click = play / pause, centre button, sound and
 * full-screen buttons. Opens with sound because someone asked for it, plays once, rests on the end card.
 * Nothing downloads until it's opened. Esc or the close button shuts it and puts focus back on what opened it.
 */
export function ReelPlayer() {
  const dlg = useRef<HTMLDialogElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [done, setDone] = useState(false);

  const start = () => {
    const v = vid.current;
    if (!v) return;
    v.muted = false;
    v.currentTime = 0;
    setDone(false);
    v.play().catch(() => {});
  };

  useEffect(() => {
    const open = () => {
      const d = dlg.current;
      if (!d || d.open) return;
      d.showModal();
      start();
    };
    window.addEventListener(REEL_OPEN, open);
    return () => window.removeEventListener(REEL_OPEN, open);
  }, []);

  const playPause = () => {
    const v = vid.current;
    if (!v) return;
    if (done) start();
    else if (v.paused) v.play().catch(() => {});
    else v.pause();
  };
  const sound = () => {
    const v = vid.current;
    if (!v) return;
    if (done) start();
    else v.muted = !v.muted;
  };
  const full = () => {
    const v = vid.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    if (!v) return;
    if (v.requestFullscreen) v.requestFullscreen().catch(() => v.webkitEnterFullscreen?.());
    else v.webkitEnterFullscreen?.();
  };
  const ended = () => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    setDone(true);
  };

  return (
    <dialog ref={dlg} className="reel-player" data-track-from="hero" aria-label="Scott’s reel" onClose={() => vid.current?.pause()}>
      <div className={`reel${done ? " done" : ""}${playing ? " playing" : ""}`}>
        <div className="reel-frame">
          <video
            ref={vid}
            className="reel-v"
            playsInline
            preload="none"
            data-reel="highlight"
            onClick={playPause}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
            onEnded={ended}
            aria-label="42-second reel of Scott’s work including Driftline, Aon, Verizon IndyCar, Chipotle, CreditNinja, Slopless and Sauza"
          >
            <source src="/reel/reel-1080.mp4" type="video/mp4" />
            <source src="/reel/reel-1080.webm" type="video/webm" />
          </video>
          <button type="button" className="reel-mid" onClick={playPause} aria-label={done ? "Replay" : playing ? "Pause" : "Play"}>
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
          <button type="button" className="reel-btn reel-full reel-x" onClick={() => dlg.current?.close()} aria-label="Close the reel">
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 3.5 L12.5 12.5 M12.5 3.5 L3.5 12.5" /></svg>
          </button>
          <div className="reel-ctrl">
            <button type="button" className="reel-btn" onClick={sound}>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                {done ? (
                  <path d="M3 8.5 A5 5 0 1 0 4.6 4.8 M3.5 2.5 V5.5 H6.5" />
                ) : (
                  <>
                    <path d="M2.5 6.5 H5 L8.5 3.5 V12.5 L5 9.5 H2.5 Z" />
                    {muted ? <path d="M11 6 L14 9 M14 6 L11 9" /> : <path d="M11 5.5 C12.5 6.8 12.5 9.2 11 10.5" />}
                  </>
                )}
              </svg>
              <span className="reel-lbl">{done ? "Replay" : muted ? "Sound on" : "Mute"}</span>
            </button>
            <button type="button" className="reel-btn reel-full" onClick={full} aria-label="Full screen">
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 6 V2.5 H6 M10 2.5 H13.5 V6 M13.5 10 V13.5 H10 M6 13.5 H2.5 V10" /></svg>
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
