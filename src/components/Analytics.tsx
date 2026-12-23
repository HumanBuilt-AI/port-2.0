"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { TRACK_DOMAINS, UMAMI_SRC, UMAMI_WEBSITE_ID } from "@/content/analytics";
import { setDebug, track } from "@/lib/track";

/*
 * Loads Umami after the page is idle (lazyOnload, so it never competes with the hero) and sends the custom
 * events Scott cares about. Everything is delegated from document, so no section component needs to know.
 *
 *   case_open      a link to /work/<slug>            { slug, from }  from = section the click came from
 *   resume_open    the résumé PDF                    { from }
 *   portfolio_download  the portfolio PDF            { from }
 *   email_click    any mailto: link                  { from }
 *   outbound       LinkedIn, Threads, other sites    { to, from }
 *   section_view   a home section reaches mid-screen { section }     once per page view
 *   approach_done  the last Approach step is reached
 *   scroll_depth   25 / 50 / 75 / 100 % of a page     { page, depth } once each per page view
 *   reel_play      a <video data-reel="name"> starts  { reel, from }
 *   reel_half      ... passes halfway                 { reel }
 *   reel_done      ... plays to the end               { reel }
 */

const HOME_SECTIONS = ["hero", "reel", "work", "flow", "brand", "toolkit", "about", "contact"];
const SECTION_NAME: Record<string, string> = { flow: "approach", brand: "brief" };

function fromOf(el: Element): string {
  const host = el.closest("section[id], nav[id], footer, [data-track-from]");
  if (!host) return location.pathname;
  const tagged = host.getAttribute("data-track-from");
  if (tagged) return tagged;
  if (host.tagName === "FOOTER") return "footer";
  const id = host.id;
  if (id === "index") return "menu";
  if (id === "bar") return "top-bar";
  return SECTION_NAME[id] ?? id;
}

function onClick(e: MouseEvent) {
  // the click spark (Spark.tsx) holds a link click and replays it with link.click(); count only the real one
  if (!e.isTrusted) return;
  if (e.type === "auxclick" && e.button !== 1) return;
  const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
  if (!a) return;
  const raw = a.getAttribute("href") ?? "";
  const from = fromOf(a);
  if (raw.startsWith("mailto:")) return track("email_click", { from });
  let url: URL;
  try {
    url = new URL(a.href, location.href);
  } catch {
    return;
  }
  if (url.pathname.toLowerCase().endsWith(".pdf") && url.pathname.includes("resume")) return track("resume_open", { from });
  if (url.pathname.toLowerCase().endsWith(".pdf") && url.pathname.includes("portfolio")) return track("portfolio_download", { from });
  if (url.origin === location.origin) {
    const m = url.pathname.match(/^\/work\/([^/]+)\/?$/);
    if (m && url.pathname !== location.pathname) track("case_open", { slug: m[1], from });
    return;
  }
  if (url.protocol.startsWith("http")) track("outbound", { to: url.hostname.replace(/^www\./, ""), from });
}

// <video data-reel="..."> plays: capture phase, since media events don't bubble
function onMedia(e: Event) {
  const v = e.target as HTMLVideoElement;
  if (!(v instanceof HTMLVideoElement) || !v.dataset.reel) return;
  const reel = v.dataset.reel;
  const seen = (v as unknown as { __hb?: Set<string> }).__hb ?? new Set<string>();
  (v as unknown as { __hb?: Set<string> }).__hb = seen;
  const once = (k: string, fn: () => void) => { if (!seen.has(k)) { seen.add(k); fn(); } };
  if (e.type === "play") once("play", () => track("reel_play", { reel, from: fromOf(v) }));
  else if (e.type === "timeupdate" && v.duration && v.currentTime / v.duration >= 0.5) once("half", () => track("reel_half", { reel }));
  else if (e.type === "ended") once("done", () => track("reel_done", { reel }));
}

// ?notrack / ?track: Umami's own switch for leaving one browser out of the counts
function ownVisits() {
  try {
    const q = new URLSearchParams(location.search);
    if (q.has("notrack")) localStorage.setItem("umami.disabled", "1");
    if (q.has("track")) localStorage.removeItem("umami.disabled");
  } catch {}
}

export function Analytics() {
  const path = usePathname();

  useEffect(() => {
    setDebug();
    ownVisits();
    document.addEventListener("click", onClick, true);
    document.addEventListener("auxclick", onClick, true);
    for (const t of ["play", "timeupdate", "ended"]) document.addEventListener(t, onMedia, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("auxclick", onClick, true);
      for (const t of ["play", "timeupdate", "ended"]) document.removeEventListener(t, onMedia, true);
    };
  }, []);

  // per page view: scroll depth everywhere, section views + Approach finish on the home page
  useEffect(() => {
    const page = path;
    const marks = [25, 50, 75, 100];
    const hit = new Set<number>();
    let raf = 0;
    const measure = () => {
      raf = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - innerHeight;
      if (max <= 0) return;
      const pct = (scrollY / max) * 100;
      for (const m of marks) if (pct >= m - 2 && !hit.has(m)) { hit.add(m); track("scroll_depth", { page, depth: m }); }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(measure); };
    addEventListener("scroll", onScroll, { passive: true });

    const cleanups: (() => void)[] = [() => removeEventListener("scroll", onScroll), () => cancelAnimationFrame(raf)];

    if (page === "/") {
      const seen = new Set<string>();
      const io = new IntersectionObserver(
        (entries) => {
          for (const en of entries) {
            const id = en.target.id;
            if (seen.has(id) || !en.isIntersecting) continue;
            // counts once the section fills half the screen, or half of itself is in view (short sections)
            const h = en.intersectionRect.height;
            if (h >= innerHeight * 0.5 || h >= en.boundingClientRect.height * 0.5) {
              seen.add(id);
              track("section_view", { section: SECTION_NAME[id] ?? id });
            }
          }
        },
        { threshold: Array.from({ length: 11 }, (_, i) => i / 10) },
      );
      for (const id of HOME_SECTIONS) { const el = document.getElementById(id); if (el) io.observe(el); }
      let done = false;
      const onStep = (e: Event) => {
        const steps = document.querySelectorAll("#flow .fp").length || 6;
        if (!done && (e as CustomEvent<number>).detail >= steps - 1) { done = true; track("approach_done"); }
      };
      addEventListener("flowstep", onStep);
      cleanups.push(() => io.disconnect(), () => removeEventListener("flowstep", onStep));
    }
    return () => cleanups.forEach((f) => f());
  }, [path]);

  if (!UMAMI_WEBSITE_ID) return null;
  return <Script src={UMAMI_SRC} strategy="lazyOnload" data-website-id={UMAMI_WEBSITE_ID} data-domains={TRACK_DOMAINS} />;
}
