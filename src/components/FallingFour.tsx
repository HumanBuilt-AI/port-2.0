"use client";

import { useEffect, useRef } from "react";
import { createFigure, mat } from "@/lib/robot";

/**
 * The 404 page's scene. The digits are Funnel Display ExtraBold outlined to paths (font units, baseline at y = 0).
 * The last 4 pivots on the bottom-right corner of its stem and the gold robot (WebGL, src/lib/robot.js) braces it.
 * One number drives everything: `tilt`, the 4's lean in degrees. The robot's pose is solved from it each frame, so his
 * hands stay on the 4's edge and his back toe stays planted. Every so often, or when you hover or tap, he heaves it
 * almost upright and it settles back on him. Reduced motion: he just holds it. No WebGL: the 4 stands, no robot.
 */
const FOUR = "M408 0V-170H8V-290L421 -810H586V-310H682V-170H586V0ZM208 -310H414V-564H410Z";
const ZERO = "M345 12Q191.2 12 111.6 -94.5Q32 -201 32 -405Q32 -609 111.6 -715.5Q191.2 -822 345 -822Q498.8 -822 578.4 -715.5Q658 -609 658 -405Q658 -201 578.4 -94.5Q498.8 12 345 12ZM345.2 -142Q411 -142 442.5 -205Q474 -268 474 -404.6Q474 -542 442.5 -605Q411 -668 345.2 -668Q280 -668 248 -606Q216 -544 216 -405Q216 -266 248 -204Q280 -142 345.2 -142Z";

const RAD = Math.PI / 180;
const REST = 13; // the 4's lean while he holds it, degrees
const PIVOT = 586; // right edge of the 4's stem, font units

// the robot's canvas, in the same font units as the digits
const UNIT = 178; // font units per robot unit (he is about 3.2 units tall)
const HALF = 1.85; // canvas half-width in robot units
const SIDE = 2 * HALF * UNIT;
const TOE = 925; // where his back toe is planted
const LEFT = 470; // canvas left edge
export const SCENE_W = 1040;

// robot measurements, in robot units
const YAW = -78 * RAD; // turned to face the 4, chest still a little toward us
const LIGHT = 0.8; // swing the studio lights round so his side catches them
const TORSO = 1.11; // hip to shoulder
const REACH = 0.93; // shoulder to the 4's edge; his claws reach a little past it
const BEND = 0.115; // the fixed elbow bend, as an angle at the shoulder
const GRIP = 400; // how far up the 4's stem he pushes, font units
const STRIDE = [-0.4, 0.15]; // front leg, back leg, relative to his body's lean

type Pt = [number, number];
/** A point on a leg (f forward, u up from the hip) once the leg is swung to angle a. */
const swing = (f: number, u: number, a: number): Pt => [f * Math.cos(a) + u * Math.sin(a), u * Math.cos(a) - f * Math.sin(a)];

/** Hip position (forward of the planted toe, up from the floor) for a given lean. */
function hipFor(lean: number, legs: number[]): Pt {
  const corners = legs.flatMap((a) => [swing(-0.245, -0.94, lean + a), swing(0.445, -0.94, lean + a)]);
  const toe = swing(0.445, -0.94, lean + legs[1]);
  return [-toe[0], -Math.min(...corners.map((c) => c[1]))];
}

/** Lean and arm angle that put his claws on the 4's edge at this tilt. */
function solve(tilt: number) {
  const t = tilt * RAD;
  const x = PIVOT + GRIP * Math.sin(t);
  const y = GRIP * Math.cos(t);
  // the same point seen from his toe, in robot units along his own side view
  const target: Pt = [(TOE - x) / UNIT / Math.sin(-YAW), y / UNIT];
  const shoulder = (lean: number): Pt => {
    const hip = hipFor(lean, STRIDE);
    return [hip[0] + TORSO * Math.sin(lean), hip[1] + TORSO * Math.cos(lean)];
  };
  let lo = -0.1;
  let hi = 1.2;
  for (let i = 0; i < 24; i++) {
    const mid = (lo + hi) / 2;
    const s = shoulder(mid);
    if (Math.hypot(target[0] - s[0], target[1] - s[1]) > REACH) lo = mid;
    else hi = mid;
  }
  const s = shoulder(lo);
  const up = Math.atan2(target[1] - s[1], target[0] - s[0]) + lo; // arm direction in his body's own frame
  return { lean: lo, arm: -(Math.PI / 2 + up) + BEND, hip: hipFor(lo, STRIDE) };
}

export function FallingFour() {
  const root = useRef<HTMLDivElement>(null);
  const four = useRef<SVGPathElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = root.current!;
    const cv = canvas.current!;
    const robot = createFigure(cv);
    if (!robot) return;
    const { compose, tr, rx, ry, rz } = mat;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");

    let tilt = reduced.matches ? REST : 2;
    let speed = 0;
    let heave = -1; // seconds into the current push, -1 when he's only holding
    let raf = 0;
    let last = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const draw = () => {
      four.current?.setAttribute("transform", `rotate(${tilt.toFixed(3)} ${PIVOT} 0)`);
      const { lean, arm, hip } = solve(tilt);
      const toe = (TOE - LEFT) / UNIT - HALF;
      robot.begin(tr(0, 0, -7), HALF, LIGHT);
      // the 4's edge as a wall through his middle: his near hand laps the front, the far one goes behind
      robot.wall(compose(tr((PIVOT - LEFT) / UNIT - HALF, -HALF, 0), rz(-tilt * RAD)));
      const base = compose(
        tr(toe - hip[0] * Math.sin(-YAW), hip[1] - HALF, 0),
        ry(YAW),
        rx(lean),
        tr(0, 0.59, 0),
      );
      robot.figure(base, { arms: [arm, arm], legs: STRIDE, splay: 0.04 });
    };

    const frame = (now: number) => {
      raf = 0;
      const dt = Math.min((now - (last || now)) / 1000, 0.033);
      last = now;
      if (reduced.matches) {
        tilt = REST;
        speed = 0;
        heave = -1;
      } else if (heave >= 0) {
        // the push: slow at first, shaking as he runs out of strength near the top
        heave += dt;
        const strain = Math.sin(heave * 38) * 0.22 * Math.min(1, heave * 1.5);
        const goal = 4 + strain;
        speed = (goal - tilt) * 3.4;
        tilt += speed * dt;
        if (heave > 1.7) heave = -1;
      } else {
        // gravity against his arms: a heavy, slightly bouncy spring
        speed += ((REST - tilt) * 62 - speed * 6.2) * dt;
        tilt += speed * dt;
      }
      draw();
      const moving = heave >= 0 || Math.abs(speed) > 0.02 || Math.abs(REST - tilt) > 0.02;
      if (moving && !reduced.matches && !document.hidden) raf = requestAnimationFrame(frame);
      else {
        last = 0;
        rest();
      }
    };
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const push = () => {
      if (reduced.matches || document.hidden || heave >= 0) return;
      clearTimeout(timer);
      heave = 0;
      wake();
    };
    const rest = () => {
      clearTimeout(timer);
      if (!reduced.matches && !document.hidden) timer = setTimeout(push, 5000);
    };

    const enter = (e: PointerEvent) => {
      if (e.pointerType !== "touch") push();
    };
    el.addEventListener("pointerenter", enter);
    el.addEventListener("click", push);
    reduced.addEventListener("change", wake);
    document.addEventListener("visibilitychange", wake);
    const ro = new ResizeObserver(wake);
    ro.observe(cv);
    wake();
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      ro.disconnect();
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("click", push);
      reduced.removeEventListener("change", wake);
      document.removeEventListener("visibilitychange", wake);
    };
  }, []);

  return (
    <div className="nf-scene" aria-hidden="true">
      <svg className="nf-40" viewBox="0 -822 1380 822" fill="currentColor">
        <path d={FOUR} />
        <path d={ZERO} transform="translate(690 0)" />
      </svg>
      <div className="nf-4" ref={root}>
        <svg viewBox={`0 -822 ${SCENE_W} 822`} fill="currentColor">
          <path ref={four} d={FOUR} />
        </svg>
        <canvas
          ref={canvas}
          width={2}
          height={2}
          style={{ left: `${(LEFT / SCENE_W) * 100}%`, width: `${(SIDE / SCENE_W) * 100}%` }}
        />
      </div>
    </div>
  );
}
