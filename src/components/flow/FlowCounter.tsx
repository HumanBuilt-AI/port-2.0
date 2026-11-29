"use client";

import { useCallback, useRef, useSyncExternalStore } from "react";
import CountUp from "@/components/reactbits/CountUp";
import { seg7 } from "@/lib/seg7";

const STEPS = 6;
const readout = (n: number) => seg7(`${n}/${STEPS}`);
const subscribe = (cb: () => void) => { window.addEventListener("flowstep", cb); return () => window.removeEventListener("flowstep", cb); };
const current = () => (window as Window & { __flowStep?: number }).__flowStep || 1;
const serverStep = () => 1;

/**
 * The Approach step counter: a seven-segment "n/6" and six bars. The story engine says which step is in view
 * (a "flowstep" event); React Bits CountUp counts there, so a quick scroll rolls through each number and the
 * bars fill one by one with it.
 */
export function FlowCounter() {
  const step = useSyncExternalStore(subscribe, current, serverStep);
  const bars = useRef<HTMLSpanElement>(null);

  const fill = useCallback((n: number) => {
    const b = bars.current?.children;
    if (b) for (let i = 0; i < b.length; i++) b[i].classList.toggle("on", i < n);
  }, []);

  return (
    <span className="seg7" aria-hidden="true">
      <CountUp from={0} to={step} duration={0.9} render={readout} onValue={fill} />
      <span className="bars" ref={bars}>
        {Array.from({ length: STEPS }, (_, i) => <i key={i} />)}
      </span>
    </span>
  );
}
