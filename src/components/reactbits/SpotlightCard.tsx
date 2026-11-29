'use client';

import { useRef, type CSSProperties, type ElementType, type PointerEvent, type ReactNode } from 'react';
import './SpotlightCard.css';

interface SpotlightCardProps {
  children?: ReactNode;
  className?: string;
  spotlightColor?: string;
  /** port-2.0: render as any element (a span inside the case card link). */
  as?: ElementType;
}

const SpotlightCard = ({
  children,
  className = '',
  spotlightColor = 'rgba(255, 255, 255, 0.25)',
  as: Tag = 'div'
}: SpotlightCardProps) => {
  const divRef = useRef<HTMLElement>(null);
  // port-2.0: one style write per frame, mouse/pen only (touch never lights it).
  const frame = useRef(0);

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType === 'touch' || !divRef.current) return;
    const { clientX, clientY } = e;
    if (frame.current) return;
    frame.current = requestAnimationFrame(() => {
      frame.current = 0;
      const el = divRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--mouse-x', `${clientX - rect.left}px`);
      el.style.setProperty('--mouse-y', `${clientY - rect.top}px`);
    });
  };

  return (
    <Tag
      ref={divRef}
      onPointerMove={handlePointerMove}
      className={`card-spotlight ${className}`}
      // port-2.0: colour set up front (not on first move) so the fade-in already has it.
      style={{ '--spotlight-color': spotlightColor } as CSSProperties}
    >
      {children}
    </Tag>
  );
};

export default SpotlightCard;
