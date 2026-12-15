"use client";
import { useEffect, useRef, useState } from "react";
import StickerPeel from "@/components/reactbits/StickerPeel";

/**
 * A small easter egg: the gold robot as a die-cut sticker (React Bits StickerPeel, WebGL2) stuck near the
 * the lower-right corner of the Contact card, above the footer. Hover peels a corner, drag moves it around the card.
 * Placed once the card is measured; without WebGL2 the component draws nothing.
 */
const W = 92; // sticker width in px (image is 307 x 480, mirrored Dec 15 so he faces into the card; tilt mirrored too)

export function ContactSticker() {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const r = el.getBoundingClientRect();
        const foot = el.parentElement?.querySelector(".foot")?.getBoundingClientRect();
        // lower-right corner of the card, just above the footer line (Scott, Dec 14)
        const cx = r.right - (r.width < 700 ? 64 : 140);
        const cy = (foot ? foot.top : r.bottom - 80) - (r.width < 700 ? 80 : 100);
        setPos({ x: cx - (r.left + r.width / 2), y: cy - (r.top + r.height / 2) });
      },
      { rootMargin: "300px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="contact-sticker" ref={ref} aria-hidden="true">
      {pos && (
        <StickerPeel
          imageSrc="/brand/robot-sticker.png"
          width={W}
          rotate={12}
          peelDirection={315}
          peelBackHoverPct={22}
          peelBackActivePct={40}
          finish="gloss"
          shadowIntensity={0.45}
          initialPosition={pos}
        />
      )}
    </div>
  );
}
