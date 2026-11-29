'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
// port-2.0: GSAP drives the count (already on the page) instead of motion/react's spring.
import { gsap } from 'gsap';

interface CountUpProps {
  to: number;
  from?: number;
  direction?: 'up' | 'down';
  delay?: number;
  duration?: number;
  className?: string;
  startWhen?: boolean;
  separator?: string;
  onStart?: () => void;
  onEnd?: () => void;
  /** port-2.0: draw each value as markup (the seven-segment readout) instead of plain text. */
  render?: (value: number) => string;
  /** port-2.0: called with each whole number shown, so a caller can keep other marks (the bars) in step. */
  onValue?: (value: number) => void;
}

export default function CountUp({
  to,
  from = 0,
  direction = 'up',
  delay = 0,
  duration = 2,
  className = '',
  startWhen = true,
  separator = '',
  onStart,
  onEnd,
  render,
  onValue
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const start = direction === 'down' ? to : from;
  const value = useRef({ v: start });
  const shown = useRef<number | null>(null);
  const [isInView, setIsInView] = useState(false);
  const started = useRef(false);

  const getDecimalPlaces = (num: number): number => {
    const str = num.toString();
    if (str.includes('.')) {
      const decimals = str.split('.')[1];
      if (parseInt(decimals) !== 0) return decimals.length;
    }
    return 0;
  };
  const maxDecimals = Math.max(getDecimalPlaces(from), getDecimalPlaces(to));

  const formatValue = useCallback(
    (latest: number) => {
      const hasDecimals = maxDecimals > 0;
      const options: Intl.NumberFormatOptions = {
        useGrouping: !!separator,
        minimumFractionDigits: hasDecimals ? maxDecimals : 0,
        maximumFractionDigits: hasDecimals ? maxDecimals : 0
      };
      const formattedNumber = Intl.NumberFormat('en-US', options).format(latest);
      return separator ? formattedNumber.replace(/,/g, separator) : formattedNumber;
    },
    [maxDecimals, separator]
  );

  // port-2.0: one draw per whole number (the readout is markup, so skip frames that would not change it).
  const draw = useCallback(
    (latest: number) => {
      const el = ref.current;
      if (!el) return;
      const n = maxDecimals > 0 ? latest : Math.round(latest);
      if (shown.current === n) return;
      shown.current = n;
      if (render) el.innerHTML = render(n);
      else el.textContent = formatValue(n);
      onValue?.(n);
    },
    [formatValue, maxDecimals, render, onValue]
  );

  // port-2.0: the server render already shows the start value, so the layout can be measured before the script runs.
  const [initial] = useState(() => (render ? render(start) : formatValue(start)));

  useEffect(() => {
    draw(value.current.v);
  }, [draw]);

  // port-2.0: IntersectionObserver (once) instead of motion's useInView.
  useEffect(() => {
    const el = ref.current;
    if (!el || isInView) return;
    if (!('IntersectionObserver' in window)) { setIsInView(true); return; }
    const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { setIsInView(true); io.disconnect(); } });
    io.observe(el);
    return () => io.disconnect();
  }, [isInView]);

  useEffect(() => {
    if (!isInView || !startWhen) return;
    const target = direction === 'down' ? from : to;
    // port-2.0: no counting under reduced motion, just the number.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.killTweensOf(value.current);
      value.current.v = target;
      draw(target);
      return;
    }
    const first = !started.current;
    started.current = true;
    if (first && typeof onStart === 'function') onStart();
    // port-2.0: `to` can change while it counts (the flow step moves on); carry on from the number on screen.
    // Longer jumps take a little longer, so each number still gets a beat.
    const span = Math.abs(target - value.current.v);
    const tween = gsap.to(value.current, {
      v: target,
      duration: Math.min(duration, duration * 0.35 + span * duration * 0.12),
      delay: first ? delay : 0,
      ease: 'power3.out',
      overwrite: true,
      onUpdate: () => draw(value.current.v),
      onComplete: () => { draw(target); if (typeof onEnd === 'function') onEnd(); }
    });
    return () => { tween.kill(); };
  }, [isInView, startWhen, direction, from, to, delay, duration, onStart, onEnd, draw]);

  return <span className={className} ref={ref} dangerouslySetInnerHTML={{ __html: initial }} />;
}
