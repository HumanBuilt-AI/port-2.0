"use client";

import { useEffect } from "react";

/**
 * Draws the coloured bar above "Result" (.cs-short) left to right once the short
 * version scrolls into view. Without JS, or with reduced motion, the bar is simply there.
 */
export function ResultLine() {
  useEffect(() => {
    const el = document.querySelector<HTMLElement>(".cs-short");
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.classList.add("js-draw");
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        el.classList.add("drawn");
        io.disconnect();
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return null;
}
