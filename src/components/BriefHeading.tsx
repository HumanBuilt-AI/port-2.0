"use client";

import { useEffect, useState } from "react";
import DecryptedText from "@/components/reactbits/DecryptedText";

/** "Same prompt. Better brief." The second line sits scrambled until the first brand file switches on
    (story-motion.js fires `hb:brief` on #brand), then decrypts; scroll back above it and it scrambles again. */
export function BriefHeading() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const brand = document.getElementById("brand");
    if (!brand) return;
    const sync = () => setOn(brand.dataset.brief === "on");
    sync(); // the story engine may have run before this listener attached
    brand.addEventListener("hb:brief", sync);
    return () => brand.removeEventListener("hb:brief", sync);
  }, []);
  return (
    <h2 id="brand-h" className="h2">
      Same prompt.<br />
      <span className="soft brief-line">
        <DecryptedText
          text="Better brief."
          animateOn="controlled"
          revealed={on}
          sequential
          revealDirection="start"
          effect="fade"
          speed={55}
          characters="abcdefghijklmnopqrstuvwxyz#%&*+=/<>"
        />
      </span>
    </h2>
  );
}
