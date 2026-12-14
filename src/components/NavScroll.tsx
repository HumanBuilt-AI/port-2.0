"use client";
import { useEffect } from "react";

/**
 * Drives the floating menu bar (.index). At the very top it sits on the page with no fill; once the page
 * moves it frosts over into a pill (.scrolled). Over a dark card it flips to the light-on-dark version
 * (.on-night). .drop-night says a dark card sits where the dropdowns open, so they switch to smoked glass. The coral flood at the end of Approach is handled in story-motion.js (.on-coral).
 */
const NIGHT = ".hi, .reel, .hero, .brand, .cs-hero, .cs-block.on-dark .cs-card, .cs-embed, .cs-next";

export function NavScroll() {
  useEffect(() => {
    const nav = document.getElementById("index");
    if (!nav) return;
    const pill = nav.querySelector(".in") as HTMLElement | null;
    let raf = 0;
    const frame = () => {
      raf = 0;
      nav.classList.toggle("scrolled", window.scrollY > 4);
      const r = (pill ?? nav).getBoundingClientRect();
      const y = r.top + r.height / 2;
      const dy = r.bottom + 120; // roughly the middle of an open dropdown
      let night = false, dropNight = false;
      document.querySelectorAll(NIGHT).forEach((el) => {
        const b = el.getBoundingClientRect();
        if (b.left >= r.right || b.right <= r.left) return;
        if (b.top <= y && b.bottom > y) night = true;
        if (b.top <= dy && b.bottom > dy) dropNight = true;
      });
      nav.classList.toggle("on-night", night);
      nav.classList.toggle("drop-night", dropNight);
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(frame); };
    frame();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => { window.removeEventListener("scroll", queue); window.removeEventListener("resize", queue); if (raf) cancelAnimationFrame(raf); };
  }, []);
  return null;
}
