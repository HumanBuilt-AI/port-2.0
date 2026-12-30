import { liveApps } from "@/content/live-apps";
import { ArrowCircle } from "@/components/ArrowCircle";
import { SectionBadge } from "@/components/SectionBadge";
import { Spark } from "@/components/Spark";
import { LoopVideo } from "@/components/LoopVideo";

/**
 * 02 Live apps (Dec 21): Scott's shipped apps, Slopless, Specs, Driftline and Pasty Patrol (order: Scott, Dec 28). Was first from Dec 22; since Dec 30 it comes second, after Work (Scott's call).
 * One card per app: Scott's promo reel looping on the left (9:16), copy on the right,
 * "Open <app>" (new tab, click spark) and a "How it's built" panel (native details, no JS).
 * Copy and build notes live in src/content/live-apps.ts.
 */
export function LiveApps() {
  return (
    <section className="live" id="apps" aria-labelledby="live-h">
      <div className="in">
        <header className="live-head">
          <SectionBadge num="02" label="Live apps" />
          <h2 id="live-h" className="h2">Try these on your phone.</h2>
          <p className="live-lede">
            Four apps I designed, built and shipped on my own. All four are live.
          </p>
        </header>
        <ul className="live-grid">
          {liveApps.map((a) => (
            <li key={a.slug} className="la" style={{ "--spark": a.accent, "--la": a.accent } as React.CSSProperties}>
              <LoopVideo src={`/up/${a.slug}-540.mp4`} poster={`/up/${a.slug}-poster.webp`} label={`${a.name} promo video`} />
              <div className="la-copy">
                <span className="la-meta">
                  {a.logo.lockup ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img className={`la-logo la-logo-${a.slug}`} src={a.logo.src} width={a.logo.w} height={a.logo.h} alt={a.name} />
                  ) : (
                    <span className={`la-logo la-logo-${a.slug}`}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={a.logo.src} width={a.logo.w} height={a.logo.h} alt="" />
                      <span>{a.name}</span>
                    </span>
                  )}
                  <span>{a.kind}</span>
                </span>
                <h3>{a.title}</h3>
                <p>{a.blurb}</p>
                <span className="la-tags">{a.tags}</span>
                <div className="la-actions">
                  <Spark>
                    <a className="la-open" href={a.url} target="_blank" rel="noopener">
                      <span>Open {a.name}</span>
                      <ArrowCircle />
                    </a>
                  </Spark>
                  <span className="la-host">{a.host}</span>
                </div>
                <details className="la-built">
                  <summary>How it’s built</summary>
                  <ul>
                    {a.built.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                  <a className="la-repo" href={a.repo} target="_blank" rel="noopener">
                    Code on GitHub
                  </a>
                </details>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
