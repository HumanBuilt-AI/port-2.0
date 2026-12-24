import type { Metadata } from "next";
import Link from "next/link";
import { BrandMark } from "@/components/BrandMark";
import { FallingFour } from "@/components/FallingFour";
import { RobotInit } from "@/components/RobotInit";
import "./not-found.css";

export const metadata: Metadata = {
  title: "Page not found · Scott Galetto",
  robots: { index: false, follow: false },
};

/** Any address that doesn't exist: a very big 404 whose last 4 is tipping over, and the gold robot holding it up. */
export default function NotFound() {
  return (
    <div className="nf">
      <header className="index cs-top" id="index">
        <div className="in">
          <BrandMark className="wordmark" href="/" label="humanbuiltAI, Scott Galetto, home" />
        </div>
      </header>
      <main className="nf-card">
        <div className="nf-copy">
          <h1>There’s no page here.</h1>
          <p>The link is old or the address has a typo. He’s got the 4. You go on ahead.</p>
          <div className="nf-links">
            <Link className="btn nf-home" href="/">Go home</Link>
            <Link className="btn" href="/#work">See the work</Link>
          </div>
        </div>
        <FallingFour />
      </main>
      <RobotInit />
    </div>
  );
}
