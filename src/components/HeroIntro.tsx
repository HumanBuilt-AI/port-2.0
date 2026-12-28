"use client";

import React, { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ReelHero } from "./ReelEntry";
import TextType from "./reactbits/TextType";
import CardSwap, { type CardSwapHandle } from "./reactbits/CardSwap";

/**
 * Home hero, from Scott's Figma frame, with two React Bits pieces (copied into ./reactbits, MIT):
 * - TextType types the "[word]" in "I'm Scott. A [word] human..." in its own colour, holds, deletes, types the next.
 * The H1 stays static SF Pro (VariableProximity and GlitchText were tried and removed, Nov 29).
 * - CardSwap is the deck of real project shots. The front card steps through its three frames (FRAME_MS each), then
 *   drops out and goes to the back. Visitors can drag/fling the front card away, click a card in the pile to bring
 *   it forward, or use the arrow keys. Each card keeps its black logo tag and caption with progress bars.
 * The kicker breaks after "human" so the sentence never re-wraps as the word changes length.
 * Reduced motion: first word, first frame, no autoplay.
 */

const WORDS: { w: string; c: string }[] = [
  { w: "product-minded", c: "#FF8970" },
  { w: "systems-minded", c: "#D4BEFC" },
  { w: "prototype-happy", c: "#F7C81E" },
  { w: "detail-obsessed", c: "#FDD5DD" },
  { w: "hands-on", c: "#FEE68C" },
  { w: "curious", c: "#D4BEFC" },
];
const TYPE_MS = 85, DELETE_MS = 45, HOLD_MS = 1800;
const H1 = "AI-fluent creative technologist.";

const PROJECTS = [
  { name: "Verizon / IndyCar", slug: "verizon-indycar", key: "indycar", logo: "Verizon", alts: ["Four Nokia phones showing the IndyCar app screens", "A hand holding a phone with the track map", "A finger tapping a stop on the track map"] },
  { name: "Chipotle / RAINCHECK", slug: "chipotle-raincheck", key: "raincheck", logo: "Chipotle", alts: ["A phone showing the 'Our doors are closed' screen", "The free burrito offer on a phone", "The free burrito pass being added to Apple Wallet"] },
  { name: "Aon / Horizon", slug: "aon-horizon", key: "aon", logo: "Aon", alts: ["The Horizon site climate risk tabs", "The climate risk map dashboard on a laptop", "A hand-drawn sketch of the dashboard"] },
  { name: "Sauza / Lasso", slug: "sauza-lasso", key: "sauza", logo: "Sauza", alts: ["A cowboy in a hat looking into the camera", "A rider at sunset behind four Sauza sparkling margarita bottles", "A tablet showing the Lasso Up With a Cowboy game"] },
  { name: "CreditNinja", slug: "creditninja", key: "creditninja", logo: "CreditNinja", alts: ["A man on the couch with his dog, checking his phone", "The CreditNinja app offering a $1,500 loan", "A 'Great news! You're approved.' notification"] },
  // Specs goes here once its strip and logo arrive: add public/hero/specs-{1,2,3}-{640,1200}.webp and public/hero/logos/specs.svg.
];
/** Time on each picture. The progress bars and push-in read it from --hi-frame. */
const FRAME_MS = 1800;
const N = PROJECTS.length;

const article = (w: string) => (/^[aeiou]/i.test(w) ? "An" : "A");

function useMedia(query: string, server: boolean) {
  return useSyncExternalStore(
    (cb) => { const m = window.matchMedia(query); m.addEventListener("change", cb); return () => m.removeEventListener("change", cb); },
    () => window.matchMedia(query).matches,
    () => server,
  );
}

export function HeroIntro() {
  const reduce = useMedia("(prefers-reduced-motion: reduce)", false);

  // word slot: TextType reports each finished word, so the article ("A"/"An") follows the next one
  const [wi, setWi] = useState(0);
  const word = WORDS[wi];
  const onWordDone = useCallback((_: string, i: number) => setWi((i + 1) % WORDS.length), []);

  // deck: which card is in front, which frame it shows, and which cards have loaded all three frames
  const swap = useRef<CardSwapHandle>(null);
  const deckRef = useRef<HTMLDivElement>(null);
  const [front, setFront] = useState(0);
  const [last, setLast] = useState(-1); // the card that just left the front keeps its last frame
  const [f, setF] = useState(0);
  const [loaded, setLoaded] = useState(0b11); // bitmask: cards 0 and 1 load frames 2-3 first
  const [held, setHeld] = useState(false); // pressing/dragging the deck
  const [inView, setInView] = useState(true);
  const [shown, setShown] = useState(true); // tab visible
  useEffect(() => {
    const v = () => setShown(document.visibilityState !== "hidden");
    document.addEventListener("visibilitychange", v);
    return () => document.removeEventListener("visibilitychange", v);
  }, []);

  const frontRef = useRef(0);
  const onChange = useCallback((i: number) => {
    setLast(frontRef.current);
    frontRef.current = i;
    setFront(i);
    setF(0);
    setLoaded((m) => m | (1 << i) | (1 << ((i + 1) % N)));
  }, []);

  useEffect(() => {
    const el = deckRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // frame clock: three frames on the front card, then the next card comes forward
  useEffect(() => {
    if (reduce || held || !inView || !shown) return;
    const t = window.setTimeout(() => {
      if (f >= 2) swap.current?.next();
      else setF(f + 1);
    }, FRAME_MS);
    return () => window.clearTimeout(t);
  }, [reduce, held, inView, shown, f, front]);

  const all = WORDS.map((x) => x.w);
  const label = `I’m Scott. A ${all.slice(0, -1).join(", ")} and ${all[all.length - 1]} human living and working in Chicago.`;
  const frame = reduce ? 0 : f;


  return (
    <section className="hi" id="hero" aria-labelledby="hi-h">
      <div className="hi-in">
        <div className="hi-copy">
          <p className="hi-kicker" aria-label={label}>
            <span aria-hidden="true">I’m Scott.<br className="hi-br-sm" /> {article(word.w)} </span>
            {reduce ? (
              <span className="hi-type" aria-hidden="true" style={{ color: word.c }}>{word.w}</span>
            ) : (
              <TextType
                as="span"
                className="hi-type"
                aria-hidden="true"
                text={all}
                textColors={WORDS.map((x) => x.c)}
                cursorColor={word.c}
                cursorStyle="bar"
                typeEffect="rise"
                typingSpeed={TYPE_MS}
                deletingSpeed={DELETE_MS}
                pauseDuration={HOLD_MS}
                initialFull
                onSentenceComplete={onWordDone}
              />
            )}
            <span aria-hidden="true"> human<br className="hi-br" /> living and working in Chicago.</span>
          </p>
          <h1 id="hi-h">{H1}</h1>
          <p className="hi-lede">Designer by trade, technologist by instinct. I find the idea worth building and prototype it into something real, with AI in the loop.</p>
          <ReelHero />
        </div>

        <div
          ref={deckRef}
          className={`hi-deck${held ? " held" : ""}`}
          style={{ "--hi-frame": `${FRAME_MS}ms` } as React.CSSProperties}
          onPointerDown={() => setHeld(true)}
          onPointerUp={() => setHeld(false)}
          onPointerCancel={() => setHeld(false)}
          onLostPointerCapture={() => setHeld(false)}
        >
          <CardSwap
            ref={swap}
            ariaLabel="Recent work. Drag the front card away, click one behind it, or use the arrow keys."
            width={640}
            height={440}
            cardDistance={40}
            verticalDistance={46}
            depth={70}
            skewAmount={4}
            visibleCards={4}
            autoplay={false}
            pauseOnHover={false}
            intro={false}
            bounce={0.3}
            parallax={0.25}
            hoverSpread={0.1}
            dim={0.6}
            cardRadius={16}
            onChange={onChange}
          >
            {PROJECTS.map((proj, i) => {
              const isFront = i === front;
              const all3 = !!(loaded & (1 << i));
              return (
                <a key={proj.key} href={`/work/${proj.slug}`} className="hi-card" draggable={false} tabIndex={isFront ? 0 : -1} aria-hidden={isFront ? undefined : true}>
                  {[0, 1, 2].map((k) => {
                    const on = isFront ? k === frame : i === last ? k === 2 : k === 0;
                    if (k > 0 && !all3) return null; // cards in the pile only load their first frame until they're next up
                    return (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img key={k} className={`hi-frame${on ? " on" : ""}`} src={`/hero/${proj.key}-${k + 1}-1200.webp`} srcSet={`/hero/${proj.key}-${k + 1}-640.webp 640w, /hero/${proj.key}-${k + 1}-1200.webp 1200w`} sizes="(max-width: 860px) 88vw, 42vw" alt={on && isFront ? proj.alts[k] : ""} loading={i === 0 && k === 0 ? "eager" : "lazy"} decoding="async" draggable={false} />
                    );
                  })}
                  <span className="hi-tag">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/hero/logos/${proj.key}.svg`} alt="" className={`hi-logo hi-logo-${proj.key}`} draggable={false} />
                  </span>
                  <span className="hi-cap">
                    <b>{proj.name}</b>
                    <span className="hi-bars" aria-hidden="true" key={isFront ? `${front}-${frame}` : "idle"}>
                      {[0, 1, 2].map((k) => <i key={k} className={isFront && k < frame ? "full" : isFront && k === frame && !reduce ? "run" : ""} />)}
                    </span>
                  </span>
                </a>
              );
            })}
          </CardSwap>
        </div>
      </div>
    </section>
  );
}
