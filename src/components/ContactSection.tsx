"use client";
import { SectionBadge } from "@/components/SectionBadge";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { RingingPhone } from "./RingingPhone";
import { Typewriter } from "./Typewriter";
import { TinCans } from "./contact-art/TinCans";
import dynamic from "next/dynamic";

// the peelable robot sticker loads only on the client, after the page (WebGL2)
const ContactSticker = dynamic(() => import("./ContactSticker").then((m) => m.ContactSticker), { ssr: false });


/** Which illustration the contact section shows. Preview another with ?art=cans, ?art=phone or ?art=typewriter. */
type Art = "cans" | "phone" | "typewriter";
const CONTACT_ART: Art = "cans";
import { ArrowCircle } from "./ArrowCircle";
import { ContactIcons } from "./ContactIcons";
import { EMAIL } from "@/content/contact";

const noop = () => () => {};
const readArt = () => {
  const q = new URLSearchParams(window.location.search).get("art");
  return q === "cans" || q === "phone" || q === "typewriter" ? q : CONTACT_ART;
};

const LINKS: [string, string][] = [["approach", "#flow"], ["work", "#work"], ["about", "#about"]];

/** Contact: a tin-can telephone (or the ringing phone) on a coral splash that grows with scroll, plus the footer. */
export function ContactSection() {
  const ref = useRef<HTMLElement>(null);
  const [time, setTime] = useState("");
  const art: Art = useSyncExternalStore(noop, readArt, () => CONTACT_ART);

  // splash: --p goes 0 → 1 as the section scrolls into view
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const tick = () => {
      raf = 0;
      const art = el.querySelector(".contact-art") ?? el;
      const r = art.getBoundingClientRect(), vh = window.innerHeight;
      const p = reduce ? 1 : Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.7)));
      el.style.setProperty("--p", p.toFixed(3));
      el.classList.toggle("ringing", p > 0.8);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(tick); };
    tick();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, []);

  // local time in Chicago, ticking each minute
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-US", { timeZone: "America/Chicago", hour: "numeric", minute: "2-digit" });
    const set = () => setTime(fmt.format(new Date()));
    set();
    const id = setInterval(set, 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="contact" id="contact" aria-labelledby="contact-h" ref={ref}>
      <ContactSticker />
      <div className="in">
        <div className="row">
          <div className="contact-copy">
            <SectionBadge num="06" label="Contact" />
            <h2 id="contact-h">Say hi. <span className="soft">I’ll write back.</span></h2>
            <p className="lede contact-lede">Half-formed idea, messy brief, a product that should exist and doesn’t yet. Those are my favorite emails to open.</p>
            <ContactIcons />
            <p className="contact-clock"><i aria-hidden="true" /><span>It’s <b suppressHydrationWarning>{time || "—"}</b> in Chicago</span></p>
          </div>
          <a className="contact-art" href={`mailto:${EMAIL}`} aria-label="Email Scott">
            <span className="splash" aria-hidden="true"><i className="s1" /><i className="s2" /><i className="s3" /></span>
            {art === "cans" ? <TinCans className="rp-svg" /> : art === "typewriter" ? <Typewriter className="rp-svg" /> : <RingingPhone className="rp-svg" />}
          </a>
        </div>
        <footer className="foot">
          <nav aria-label="Footer">{LINKS.map(([t, h]) => <a key={t} href={h}>{t}</a>)}</nav>
          <span className="foot-c">© 2026 · Chicago</span>
          <a className="foot-top" href="#top">Back to top <ArrowCircle dir="n" /></a>
        </footer>
      </div>
    </section>
  );
}
