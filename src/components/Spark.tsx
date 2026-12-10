import type { ReactNode } from "react";
import ClickSpark from "./reactbits/ClickSpark";

/**
 * A small click spark (React Bits ClickSpark) for the site's special one-off actions only:
 * open a prototype, watch a video, back to all work. Not for nav links, cards or ordinary links.
 * Colour: --spark on a parent (e.g. the case's Role colour on the dark hero), else the link's text colour.
 * A plain click on a same-tab link (All work) waits 180ms so the spark is seen before the page changes;
 * new-tab links (prototypes, videos) open at once.
 * Off under reduced motion (no spark, no wait).
 */
export function Spark({ children }: { children: ReactNode }) {
  return (
    <ClickSpark
      as="span"
      sparkColor="var(--spark, currentColor)"
      sparkSize={9}
      sparkRadius={20}
      sparkCount={8}
      sparkWidth={1.5}
      duration={420}
      hold={180}
    >
      {children}
    </ClickSpark>
  );
}
