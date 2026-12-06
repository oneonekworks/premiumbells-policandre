'use client';

import {useEffect, useRef, useState} from 'react';

/**
 * A hero figure (12 · 72 · 5). The page renders the final number; during the
 * home intro (globals.css) it counts up from 0 when its row fades in, over
 * --duration-counter, easing out. The final number keeps the width (hidden
 * under the counting one, drawn by CSS), so counting never moves the label and
 * the text, for readers and search, stays the final number.
 * No intro (a later load, reduced motion, hydration after the row is already
 * in): the number just stands.
 */
export function CountUp({value, locale}: {value: number; locale: string}) {
  const [shown, setShown] = useState(value);
  const box = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const row = box.current?.closest('.intro-figure');
    if (!row || document.documentElement.hasAttribute('data-intro-seen') || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // Start with the row's own entrance: the time left of its CSS animation delay.
    const entrance = row.getAnimations().find((animation) => animation instanceof CSSAnimation && animation.animationName === 'intro-rise');
    const timing = entrance?.effect?.getComputedTiming();
    const elapsed = Number(entrance?.currentTime ?? Infinity);
    const wait = Number(timing?.delay ?? 0) - elapsed;
    if (!entrance || wait < 100) return;
    // The token may come back minified ("1.2s").
    const token = getComputedStyle(document.documentElement).getPropertyValue('--duration-counter').trim();
    const duration = (parseFloat(token) * (token.endsWith('ms') ? 1 : 1000)) || 1200;
    let frame = 0;
    const begin = performance.now() + wait;
    const tick = (now: number) => {
      const progress = Math.min(1, Math.max(0, (now - begin) / duration));
      setShown(Math.round(value * (1 - (1 - progress) ** 3)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    setShown(0);
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      setShown(value);
    };
  }, [value]);

  const format = new Intl.NumberFormat(locale);
  const counting = shown !== value;
  // The counting number is drawn by CSS (attr), so the text stays the one final number.
  return (
    <span ref={box} className="relative inline-block">
      <span className={counting ? 'opacity-0' : undefined}>{format.format(value)}</span>
      {counting ? <span aria-hidden="true" data-n={format.format(shown)} className="absolute inset-0 text-right after:content-[attr(data-n)]" /> : null}
    </span>
  );
}
