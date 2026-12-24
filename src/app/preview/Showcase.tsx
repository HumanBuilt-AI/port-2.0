"use client";

import { useState } from "react";
import LiquidDrag, { type LiquidDragItem } from "@/components/reactbits/LiquidDrag";

export type Slide = LiquidDragItem & { note?: string; full: string };

/** The mockups on React Bits' Liquid Drag, with the current one's note and full-size link underneath. */
export function Showcase({ slides, label }: { slides: Slide[]; label: string }) {
  const [index, setIndex] = useState(0);
  const now = slides[index];
  return (
    <>
      <div className="pv-stage">
        <LiquidDrag
          items={slides}
          onIndexChange={setIndex}
          titleSize={0.42}
          fontFamily="var(--display)"
          fontWeight={500}
          ariaLabel={label}
        />
      </div>
      <div className="pv-under">
        <p>
          <span className="pv-count">
            {index + 1} of {slides.length}
          </span>
          {now.note}
        </p>
        <a href={now.full} target="_blank" rel="noopener" aria-label={`Open ${now.title} full size`}>
          Open full size
        </a>
      </div>
    </>
  );
}
