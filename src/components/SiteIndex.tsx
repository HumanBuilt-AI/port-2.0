import { BrandMark } from "@/components/BrandMark";
import { RESUME_PDF } from "@/content/contact";
import { NavScroll } from "@/components/NavScroll";
import { studies } from "@/content/cases";
import { ReelNav } from "@/components/ReelEntry";
import { ReelPlayer } from "@/components/ReelPlayer";
/**
 * The menu: a floating bar, inset from the screen edges, that sticks to the top as you scroll
 * (clear at the very top, a frosted pill once the page moves; NavScroll sets the state).
 * Gold robot + wordmark (home) on the left, sections on the right. Each section's sub-links
 * drop down on hover or keyboard focus. On phones the sections show as icons only.
 */
const LI = "https://www.linkedin.com/in/scottgaletto";
// Studio (Dec 14): its own page, /studio, with apps, branding, lab experiments and icon sets.
// Work sub-links come straight from cases.ts (hidden studies drop out), so the menu stays in sync.
// Label = the client part of the name ("Aon / Horizon" -> "aon"). Vibes campaigns is a collection
// page, not a study in cases.ts, so it's added by hand at the end (matches the Work grid).
const workSubs: [string, string][] = [
  ...studies.map((s) => [s.name.split(" / ")[0].toLowerCase(), `/work/${s.slug}`] as [string, string]),
  ["vibes campaigns", "/work/vibes-campaigns"],
  ["live apps", "#apps"],
];
const sections: { icon: string; label: string; href: string; subs: [string, string][] }[] = [
  { icon: "work", label: "work", href: "#work", subs: workSubs },
  { icon: "studio", label: "studio", href: "/studio", subs: [["lab", "/studio#lab"], ["branding", "/studio#branding"], ["apps", "/studio#apps"], ["icons", "/studio#icons"]] },
  // Specs hidden for now: { icon: "specs", label: "specs", href: "/work/specs", subs: [["case study", "/work/specs"], ["try it", "https://specs.humanbuiltai.work"]] },
  { icon: "approach", label: "approach", href: "#flow", subs: [["the flow", "#flow"], ["the brief", "#brand"]] },
  { icon: "about", label: "about", href: "#about", subs: [["who i am", "#about"], ["toolkit", "#toolkit"]] },
  { icon: "contact", label: "contact", href: "#contact", subs: [["email", "#contact"], ["linkedin", LI], ...(RESUME_PDF ? [["résumé", RESUME_PDF] as [string, string]] : [])] },
];

export function SiteIndex() {
  return (
    <header className="index" id="index">
      <NavScroll />
      <div className="in">
        <BrandMark className="wordmark" href="#top" label="humanbuiltAI, Scott Galetto, back to the top" />
        <ReelNav />
        <nav className="idx-row" aria-label="Sections">
          {sections.map((s) => (
            <div className="idx" key={s.label}>
              <svg className="ico" aria-hidden="true"><use href={`#i-${s.icon}`} /></svg>
              <a className="idx-l" href={s.href}><b>{s.label}</b></a>
              <ul>
                {s.subs.map(([t, h], i) => (
                  <li key={t} style={{ "--i": i } as React.CSSProperties}>
                    <a href={h} {...(h.startsWith("http") || h.endsWith(".pdf") ? { target: "_blank", rel: "noopener" } : {})}>{t}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <ReelPlayer />
    </header>
  );
}
