"use client";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import type { Brand } from "@/content/studio";

/**
 * Branding: each identity starts as its logo on a white stage. Click (or Enter) and the rest of the
 * system unfolds out from behind the mark, the card grows to the full row, and Escape folds it back.
 * Ported from the old Studio's brand unfold (piece geometry in globals.css, .bu-<slug>-<n>).
 * Uses a view transition for the grow when the browser has one; reduced motion skips the flight.
 */
export function BrandUnfold({ brands }: { brands: Brand[] }) {
  const [open, setOpen] = useState<string | null>(null);
  const refs = useRef<Record<string, HTMLElement | null>>({});

  const toggle = (slug: string) => {
    const next = open === slug ? null : slug;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const done = () => {
      if (next) refs.current[next]?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    };
    const doc = document as Document & { startViewTransition?: (cb: () => void) => { finished: Promise<void> } };
    if (doc.startViewTransition && !reduce) {
      doc.startViewTransition(() => flushSync(() => setOpen(next))).finished.then(done);
    } else {
      setOpen(next);
      requestAnimationFrame(done);
    }
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const slug = open;
      toggle(slug);
      refs.current[slug]?.querySelector<HTMLButtonElement>(".bu-stage")?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  });

  return (
    <div className="bu-grid">
      {brands.map((b, i) => {
        const isOpen = open === b.slug;
        return (
          <article
            key={b.slug}
            id={`brand-${b.slug}`}
            ref={(el) => {
              refs.current[b.slug] = el;
            }}
            className={`bu-brand${isOpen ? " is-open" : ""}`}
            style={{ viewTransitionName: `bu-${b.slug}` } as React.CSSProperties}
          >
            <button type="button" className="bu-stage" aria-expanded={isOpen} aria-label={`${b.name}: ${isOpen ? "fold the identity away" : "show the full identity"}`} onClick={() => toggle(b.slug)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="bu-logo" src={`/studio/brand/logo-${b.slug}.png`} alt={b.logoAlt} style={{ width: `${b.logoW}%` }} decoding="async" />
              <span className="bu-plus" aria-hidden="true" />
              {b.pieces.map((p) => (
                <figure key={p.cls} className={`bu-piece bu-${p.cls}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img loading="lazy" decoding="async" src={`/studio/brand/${p.src}`} alt={isOpen ? p.alt : ""} />
                </figure>
              ))}
            </button>
            <div className="bu-text">
              <span className="st-meta">
                <span>
                  <i style={{ background: b.dot }} />
                  {String(i + 1).padStart(2, "0")} · {b.kind}
                </span>
              </span>
              <h3>{b.name}</h3>
              <p>{b.desc}</p>
            </div>
          </article>
        );
      })}
    </div>
  );
}
