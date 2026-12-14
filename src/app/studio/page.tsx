import type { Metadata } from "next";
import Link from "next/link";
import { BrandMark } from "@/components/BrandMark";
import { NavScroll } from "@/components/NavScroll";
import { ArrowCircle } from "@/components/ArrowCircle";
import { Spark } from "@/components/Spark";
import { RobotInit } from "@/components/RobotInit";
import { BrandUnfold } from "@/components/studio/BrandUnfold";
import { StudioVideo } from "@/components/studio/StudioVideo";
import { IconSets } from "@/components/studio/IconSets";
import { LabThumb } from "@/components/studio/LabCard";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import { apps, brands, lab, studioIntro, video } from "@/content/studio";
import { iconSets } from "@/content/studio-icons";

/**
 * The Studio: side projects, brand identities, code experiments, a video and icon sets.
 * Brought over from the old site's /studio (Dec 14) and redrawn in this site's system.
 */
export const metadata: Metadata = {
  title: "Studio: everything else I make · Scott Galetto",
  description: "Brand identities and live code experiments by Scott Galetto: apps, logo systems, three.js miniatures, WebGL, GSAP and icon sets.",
};

const shownApps = apps.filter((a) => !a.hidden);
const pad = (n: number) => String(n).padStart(2, "0");
const sections = [
  { id: "lab", label: "Lab", n: lab.length },
  { id: "branding", label: "Branding", n: brands.length },
  { id: "apps", label: "Apps", n: shownApps.length },
  { id: "video", label: "Video", n: 1 },
  { id: "icons", label: "Icons", n: iconSets.length },
];

function Head({ id, title, count, note }: { id: string; title: string; count: string; note?: string }) {
  return (
    <header className="st-head">
      <div>
        <h2 id={`${id}-h`}>{title}</h2>
        {note && <p className="st-note">{note}</p>}
      </div>
      <span className="st-count">{count}</span>
    </header>
  );
}

export default function StudioPage() {
  return (
    <>
      <header className="index cs-top" id="index">
        <NavScroll />
        <div className="in">
          <BrandMark className="wordmark" href="/" label="humanbuiltAI, Scott Galetto, back home" />
          <Spark>
            <Link className="cs-back" href="/#work">
              <ArrowCircle dir="w" />
              <span>Selected work</span>
            </Link>
          </Spark>
        </div>
      </header>

      <main className="cs st" id="top">
        <div className="in">
          <section className="cs-hero on-dark st-hero" aria-labelledby="st-h">
            <div className="cs-hero-top">
              <span className="pill on-dark">Studio</span>
            </div>
            <div className="st-hero-mid">
              <div>
                <h1 id="st-h">{studioIntro.title}</h1>
                <p className="lede">{studioIntro.lede}</p>
              </div>
              <nav className="st-toc" aria-label="On this page">
                <ol>
                  {sections.map((s) => (
                    <li key={s.id}>
                      <a href={`#${s.id}`}>
                        <span>{s.label}</span>
                        <span className="st-toc-n">{pad(s.n)}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </div>
          </section>

          <section className="st-sec" id="lab" aria-labelledby="lab-h">
            <Head
              id="lab"
              title="Lab"
              count={`${pad(lab.length)} live experiments`}
              note="Small things, built to see what’s possible. Every piece is live: open one, change the code and watch it update. Some rely on hover, so touch may behave differently."
            />
            <ul className="st-lab">
              {lab.map((p) => (
                <li key={p.slug} id={`lab-${p.slug}`}>
                  <a className="st-lab-card" href={`/lab/play?p=${p.slug}`}>
                    <LabThumb src={`/studio/lab/${p.slug}.webp`} alt={p.alt} />
                    <span className="st-meta">
                      <span>{p.tags}</span>
                    </span>
                    <h3>{p.name}</h3>
                    <p>{p.desc}</p>
                    <span className="case-foot">
                      <span className="case-tags">Open in the playground</span>
                      <ArrowCircle />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <section className="st-sec" id="branding" aria-labelledby="branding-h">
            <Head id="branding" title="Branding" count={`${pad(brands.length)} identities`} note="Each one starts as just the logo. Click it and the rest of the system unfolds from behind the mark." />
            <BrandUnfold brands={brands} />
          </section>

          <section className="st-sec" id="apps" aria-labelledby="apps-h">
            <Head id="apps" title="Apps" count={`${pad(shownApps.length)} ${shownApps.length === 1 ? "app" : "apps"}`} />
            <div className={`st-apps${shownApps.length === 1 ? " one" : ""}`}>
              {shownApps.map((a) => (
                <article className="st-app" key={a.id} id={`app-${a.id}`}>
                  {/* Same hover as the Work cards: SpotlightCard light in the card's colour, a small lift, title underline, arrow fills. */}
                  <a className="st-app-link" href={a.links[0].href} target="_blank" rel="noopener" aria-label={`${a.links[0].label}: ${a.name}`}>
                    <SpotlightCard as="span" className="case-art st-app-art" spotlightColor={a.spot}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={a.img} alt={a.alt} loading="lazy" decoding="async" />
                    </SpotlightCard>
                  </a>
                  <div className="st-app-text">
                    <span className="st-meta">
                      <span>{a.tags}</span>
                      {a.beta && <span className="st-beta">Beta</span>}
                    </span>
                    <h3>{a.name}</h3>
                    <p>{a.desc}</p>
                    <span className="st-links">
                      {a.links.map((l) => (
                        <Spark key={l.href}>
                          <a href={l.href} target="_blank" rel="noopener">
                            <span>{l.label}</span>
                            <ArrowCircle small />
                          </a>
                        </Spark>
                      ))}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="st-sec" id="video" aria-labelledby="video-h">
            <Head id="video" title="Video" count="01 video" note={video.note} />
            <div className="st-video">
              <StudioVideo src={video.src} poster={video.poster} label={video.label} />
              <div className="st-video-text">
                <span className="st-meta">
                  <span>{video.tags}</span>
                </span>
                <h3>{video.name}</h3>
                <p>{video.desc}</p>
              </div>
            </div>
          </section>

          <section className="st-sec" id="icons" aria-labelledby="icons-h">
            <Head id="icons" title="Icons" count={`${pad(iconSets.length)} sets`} note="Three sets, all drawn on a 64-unit grid. Change the ground, the line colour and the weight to see how they hold up." />
            <IconSets sets={iconSets} />
          </section>

          <Link className="cs-next" href="/#contact">
            <span className="fine">Seen something you like?</span>
            <span className="cs-next-t">Let’s talk.</span>
            <ArrowCircle />
          </Link>
        </div>
      </main>
      <RobotInit />
    </>
  );
}
