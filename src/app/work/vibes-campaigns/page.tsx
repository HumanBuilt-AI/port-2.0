import type { Metadata } from "next";
import Link from "next/link";
import { BrandMark } from "@/components/BrandMark";
import { NavScroll } from "@/components/NavScroll";
import { ArrowCircle } from "@/components/ArrowCircle";
import { Spark } from "@/components/Spark";
import { SectionBadge } from "@/components/SectionBadge";
import { RobotInit } from "@/components/RobotInit";
import { CaseHeroArt } from "@/components/CaseHeroArt";
import { vibesCampaigns, vibesIntro, type VibesCampaign } from "@/content/vibes";

/**
 * Seven short Vibes campaigns on one page, in the case study page's styling.
 * Static route, so it wins over /work/[slug].
 */
export const metadata: Metadata = {
  title: "Vibes: Seven campaigns, one small screen · Scott Galetto",
  description: vibesIntro.lede,
};

const DIR = "/work/vibes-campaigns";

function Body({ c }: { c: VibesCampaign }) {
  if (!c.bodyLink) return <p>{c.body}</p>;
  const [a, b] = c.body.split(c.bodyLink.text);
  return (
    <p>
      {a}
      <Link href={c.bodyLink.href}>{c.bodyLink.text}</Link>
      {b}
    </p>
  );
}

function Campaign({ c, i }: { c: VibesCampaign; i: number }) {
  const n = String(i + 1).padStart(2, "0");
  return (
    <section className="cs-block vc-block" id={c.id} aria-labelledby={`${c.id}-h`}>
      <div className="cs-card">
        <header className="cs-bh">
          <span className="pill">
            {n} · {c.client} / {c.name}
          </span>
          <h2 id={`${c.id}-h`}>
            {c.title} <span className="soft">{c.soft}</span>
          </h2>
        </header>
        <div className="cs-body">
          <Body c={c} />
        </div>
        {c.stats && (
          <ul className="cs-stats">
            {c.stats.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        )}
        <p className="fine cs-note vc-cred">
          Creative direction: {c.cd} · Copy: Erika Geller
          {c.extra && (
            <>
              {" · "}
              <Spark>
                <a href={c.extra.href} target="_blank" rel="noopener">
                  {c.extra.label} ↗
                </a>
              </Spark>
            </>
          )}
          {" · "}
          <a href={c.source} target="_blank" rel="noopener">
            Screens from Erika’s portfolio ↗
          </a>
        </p>
      </div>
      <div className={`cs-media ${c.shape === "phones" ? "phones" : "pair"}`}>
        {c.screens.map((alt, k) => (
          <figure className="cs-fig" key={alt}>
            <div className="cs-tile">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${DIR}/${c.id}-${k + 1}.webp`} alt={`${c.client} ${c.name}: ${alt}`} loading="lazy" decoding="async" />
            </div>
          </figure>
        ))}
      </div>
    </section>
  );
}

export default function VibesCampaignsPage() {
  return (
    <>
      <header className="index cs-top" id="index">
        <NavScroll />
        <div className="in">
          <BrandMark className="wordmark" href="/" label="humanbuiltAI, Scott Galetto, back home" />
          <Spark>
            <Link className="cs-back" href="/#work">
              <ArrowCircle dir="w" />
              <span>All work</span>
            </Link>
          </Spark>
        </div>
      </header>

      <main className="cs even-phones vc" id="top" style={{ "--phone-ar": "750 / 1334" } as React.CSSProperties}>
        <div className="in">
          <section className="cs-hero on-dark" aria-labelledby="cs-h">
            <div className="cs-hero-top">
              <SectionBadge num="07" kind="More work" label="Vibes campaigns" onDark />
              <span className="fine">SMS · Mobile web · Games</span>
            </div>
            <div className="cs-hero-mid">
              <div>
                <p className="cs-client">Vibes</p>
                <h1 id="cs-h">
                  {vibesIntro.title} <span className="soft">{vibesIntro.soft}</span>
                </h1>
              </div>
              <div className="cs-hero-side has-art">
                <CaseHeroArt slug="vibes-campaigns" />
              </div>
            </div>
            <div className="cs-hero-foot">
              <p className="lede">{vibesIntro.lede}</p>
            </div>
          </section>

          <dl className="cs-meta" style={{ "--role": "#D4BEFC" } as React.CSSProperties}>
            {vibesIntro.meta.map(([k, v]) => (
              <div key={k}>
                <dt className="fine">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>

          <nav className="vc-jump" aria-label="The seven campaigns">
            {vibesCampaigns.map((c, i) => (
              <a key={c.id} href={`#${c.id}`} className="pill">
                {String(i + 1).padStart(2, "0")} · {c.client} {c.name}
              </a>
            ))}
          </nav>

          {vibesCampaigns.map((c, i) => (
            <Campaign key={c.id} c={c} i={i} />
          ))}

          <Link className="cs-next" href="/work/chipotle-raincheck">
            <span className="fine">From the same team at Vibes</span>
            <span className="cs-next-t">
              Chipotle / RAINCHECK
              <span className="soft"> A closed door, turned into a free burrito.</span>
            </span>
            <ArrowCircle />
          </Link>
        </div>
      </main>
      <RobotInit />
    </>
  );
}
