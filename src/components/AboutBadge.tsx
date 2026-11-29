"use client";
import { useEffect, useRef, useState, type ComponentType } from "react";
import type { LanyardProps } from "@/components/reactbits/Lanyard";

/**
 * About intro card: Scott's ID badge on a strap (React Bits Lanyard, Nov 29 experiment).
 *
 * The server renders a flat badge picture, which is all phones, reduced motion and browsers
 * without WebGL ever get. Elsewhere three.js (the Lanyard's only dependency) is fetched only
 * when the About section comes within ~1.5 screens of the viewport, so it never touches the
 * first load. Drag the badge to swing it, tap it to flip it over.
 */

const FRONT = "/about/badge-front.webp";
const BACK = "/about/badge-back.webp";
const STRAP = "/about/badge-strap.webp";

/** Flat badge for phones, reduced motion, no WebGL, and the moment before three.js arrives. */
const STATIC = "/about/badge-front-320.webp";

const canWebGL = () => {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
};

const preload = (src: string) =>
  new Promise<void>((done) => {
    const im = new Image();
    im.onload = im.onerror = () => done();
    im.src = src;
  });

export function AboutBadge({ onEnlarge, alt }: { onEnlarge: () => void; alt: string }) {
  const stage = useRef<HTMLDivElement>(null);
  const [Live, setLive] = useState<ComponentType<LanyardProps> | null>(null);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const phone = window.matchMedia("(max-width: 680px)").matches;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (phone || still || !canWebGL()) return;

    let gone = false;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        Promise.all([import("@/components/reactbits/Lanyard"), preload(FRONT), preload(BACK), preload(STRAP)]).then(
          ([m]) => { if (!gone) setLive(() => m.default); },
          () => {} // offline or blocked: the flat badge stays
        );
      },
      { rootMargin: "150% 0px" }
    );
    io.observe(el);
    return () => { gone = true; io.disconnect(); };
  }, []);

  return (
    <div ref={stage} className={`badge-stage${Live ? " is-live" : ""}`}>
      <button type="button" className="badge-flat" onClick={onEnlarge} aria-label={`Enlarge: ${alt}`} tabIndex={Live ? -1 : 0}>
        <span className="badge-strap" aria-hidden="true" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={STATIC} alt="" width={320} height={450} loading="lazy" decoding="async" />
      </button>
      {Live && (
        <div className="badge-live" role="img" aria-label="Scott's humanbuiltAI ID badge hanging on a strap. Drag it to swing it, tap it to flip it.">
          <Live
            frontImage={FRONT}
            backImage={BACK}
            strapImage={STRAP}
            strapColor="#1A1A1A"
            cardColor="#F4F3EF"
            finish="glossy"
            metal="silver"
            cornerRadius={0.3}
            anchor="right"
            size={0.66}
            strapLength={0.3}
            strapWidth={0.7}
            breeze={0.35}
          />
        </div>
      )}
    </div>
  );
}
