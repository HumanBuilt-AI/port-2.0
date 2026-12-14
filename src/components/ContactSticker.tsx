"use client";
import { useEffect, useRef, useState } from "react";
import StickerPeel from "@/components/reactbits/StickerPeel";

/**
 * A small easter egg: the gold robot as a die-cut sticker (React Bits StickerPeel, WebGL2) stuck near the
 * the copy on the Contact card. Hover peels a corner, drag moves it around the card.
 * Placed once the card is measured; without WebGL2 the component draws nothing.
 */
const W = 92; // sticker width in px (image is 307 x 480)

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
        const copy = el.parentElement?.querySelector(".contact-lede")?.getBoundingClientRect();
        const art = el.parentElement?.querySelector(".contact-art")?.getBoundingClientRect();
        const clock = el.parentElement?.querySelector(".contact-clock")?.getBoundingClientRect();
        if (!copy || !clock) return;
        // desktop: in the open space between the copy and the art, level with the icons and clock;
        // phones (art stacked below): at the right edge of the clock row
        const side = art && art.left > copy.right + 120;
        const cx = side ? (copy.right + art.left) / 2 - 20 : r.right - 70;
        const cy = clock.top - 10;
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
          rotate={-12}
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
