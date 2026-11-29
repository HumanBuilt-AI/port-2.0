'use client';

import { useEffect, useRef, useMemo, type ReactNode, type RefObject, type ElementType } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import './ScrollReveal.css';

gsap.registerPlugin(ScrollTrigger);

interface ScrollRevealProps {
  children: ReactNode;
  scrollContainerRef?: RefObject<HTMLElement>;
  enableBlur?: boolean;
  baseOpacity?: number;
  baseRotation?: number;
  blurStrength?: number;
  containerClassName?: string;
  textClassName?: string;
  rotationEnd?: string;
  wordAnimationEnd?: string;
  /** port-2.0: the outer element (upstream is always an h2). */
  as?: ElementType;
  /**
   * port-2.0: a parent timeline scrubs the reveal (see scrollRevealInto) instead of this component's own
   * ScrollTriggers. The storyboard moves sideways inside a pinned stage, so the vertical triggers never line up.
   */
  driven?: boolean;
}

const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  scrollContainerRef,
  enableBlur = true,
  baseOpacity = 0.1,
  baseRotation = 3,
  blurStrength = 4,
  containerClassName = '',
  textClassName = '',
  rotationEnd = 'bottom bottom',
  wordAnimationEnd = 'bottom bottom',
  as: Tag = 'h2',
  driven = false
}) => {
  const containerRef = useRef<HTMLElement>(null);

  const splitText = useMemo(() => {
    const text = typeof children === 'string' ? children : '';
    return text.split(/(\s+)/).map((word, index) => {
      if (word.match(/^\s+$/)) return word;
      return (
        <span className="word" key={index}>
          {word}
        </span>
      );
    });
  }, [children]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || driven) return;

    const scroller = scrollContainerRef && scrollContainerRef.current ? scrollContainerRef.current : window;
    // port-2.0: no reveal under reduced motion; the words stay as written.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const tweens: gsap.core.Tween[] = [];
    tweens.push(gsap.fromTo(
      el,
      { transformOrigin: '0% 50%', rotate: baseRotation },
      {
        ease: 'none',
        rotate: 0,
        scrollTrigger: {
          trigger: el,
          scroller,
          start: 'top bottom',
          end: rotationEnd,
          scrub: true
        }
      }
    ));

    const wordElements = el.querySelectorAll<HTMLElement>('.word');

    tweens.push(gsap.fromTo(
      wordElements,
      { opacity: baseOpacity, willChange: 'opacity' },
      {
        ease: 'none',
        opacity: 1,
        stagger: 0.05,
        scrollTrigger: {
          trigger: el,
          scroller,
          start: 'top bottom-=20%',
          end: wordAnimationEnd,
          scrub: true
        }
      }
    ));

    if (enableBlur) {
      tweens.push(gsap.fromTo(
        wordElements,
        { filter: `blur(${blurStrength}px)` },
        {
          ease: 'none',
          filter: 'blur(0px)',
          stagger: 0.05,
          scrollTrigger: {
            trigger: el,
            scroller,
            start: 'top bottom-=20%',
            end: wordAnimationEnd,
            scrub: true
          }
        }
      ));
    }

    // port-2.0: kill only this component's triggers (upstream killed every ScrollTrigger on the page).
    return () => {
      tweens.forEach(t => { t.scrollTrigger?.kill(); t.kill(); });
    };
  }, [scrollContainerRef, enableBlur, baseRotation, baseOpacity, rotationEnd, wordAnimationEnd, blurStrength, driven]);

  return (
    <Tag
      ref={containerRef}
      className={`scroll-reveal ${containerClassName}`}
      data-sr-opacity={baseOpacity}
      data-sr-rotation={baseRotation}
      data-sr-blur={enableBlur ? blurStrength : 0}
    >
      <p className={`scroll-reveal-text ${textClassName}`}>{splitText}</p>
    </Tag>
  );
};

/**
 * port-2.0: adds the same reveal (tilt settles, words fade up and unblur one after another) to a parent
 * timeline at `at`, spread over `span` seconds of it, so the parent's scrub drives it. Used by the storyboard.
 */
export function scrollRevealInto(tl: gsap.core.Timeline, el: HTMLElement, at: number, span: number) {
  const words = el.querySelectorAll<HTMLElement>('.word');
  if (!words.length) return;
  const opacity = +(el.dataset.srOpacity ?? 0.1), rotation = +(el.dataset.srRotation ?? 3), blur = +(el.dataset.srBlur ?? 4);
  const each = span * 0.45, stagger = words.length > 1 ? (span - each) / (words.length - 1) : 0;
  // a tilt here makes GSAP read the caption's computed transform on every build (a forced layout per step);
  // pass baseRotation={0} and tilt something GSAP already animates instead
  if (rotation) tl.fromTo(el, { transformOrigin: '0% 50%', rotate: rotation }, { rotate: 0, ease: 'power2.out', duration: span }, at);
  tl.fromTo(words, { opacity, filter: blur ? `blur(${blur}px)` : 'none' }, { opacity: 1, filter: blur ? 'blur(0px)' : 'none', ease: 'none', duration: each, stagger }, at);
}

export default ScrollReveal;
