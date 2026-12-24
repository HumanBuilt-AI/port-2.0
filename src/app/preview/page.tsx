import type { Metadata } from "next";
import { Suspense } from "react";
import { BrandMark } from "@/components/BrandMark";
import { RobotInit } from "@/components/RobotInit";
import { isUnlocked, readPreview } from "@/lib/preview";
import { Showcase } from "./Showcase";
import { UnlockForm } from "./UnlockForm";
import "./preview.css";

/**
 * Private client preview: a few screens of one app in device mockups, behind a password. Nothing links here.
 * What it features lives encrypted in src/preview-pack; swap it with scripts/preview.mjs (see README).
 */
export const metadata: Metadata = {
  title: "Private preview · Scott Galetto",
  description: "A private page from Scott Galetto.",
  robots: { index: false, follow: false },
};

async function Preview() {
  if (!(await isUnlocked())) {
    return (
      <section className="pv-lock">
        <h1>This page is private.</h1>
        <p>Enter the password Scott sent you.</p>
        <UnlockForm />
      </section>
    );
  }
  const { title, intro, screens } = await readPreview();
  return (
    <>
      <header className="pv-head">
        <h1>{title}</h1>
        <p className="lede">{intro}</p>
      </header>
      <Showcase
        label={title}
        slides={screens.map((s, i) => ({
          title: s.title,
          note: s.note,
          alt: s.alt,
          background: s.background,
          color: "#1A1A1A",
          image: `/preview/img/mockup-${i}?v=${s.v}`,
          full: `/preview/img/screen-${i}?v=${s.v}`,
        }))}
      />
    </>
  );
}

export default function PreviewPage() {
  return (
    <>
      <header className="index cs-top pv-nav" id="index">
        <div className="in">
          <BrandMark className="wordmark" href="/" label="humanbuiltAI, Scott Galetto, home" />
        </div>
      </header>
      <main className="pv-main">
        <Suspense fallback={null}>
          <Preview />
        </Suspense>
      </main>
      <RobotInit />
    </>
  );
}
