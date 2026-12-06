'use client';

import Link from 'next/link';
import {useCallback, useEffect, useRef, useState, type CSSProperties} from 'react';
import {SanityImage} from '@/components/sanity-image';
import type {Metal} from '@/lib/shell';
import type {SanityImageValue} from '@/sanity/image';

export type TriptychSlice = {
  key: string;
  /** The service's short name: slice label and open title. */
  title: string;
  /** The word as it reads in the headline ("clopote"). */
  word: string;
  metal: Metal;
  href: string;
  line: string | null;
  cta: string;
  image: SanityImageValue | null;
};

const ROTATE_MS = 6000;
const FIRST_STEP_MS = 1200;
/** The first step when the home intro plays (globals.css): after the slices and labels are in. */
const FIRST_STEP_INTRO_MS = 3200;
/** The intro is over: later mounts in this tab (client navigation back home) skip it. */
const INTRO_MS = 3500;

/**
 * The v6 hero (boards V6HomeDesktop, V6HomeMobileA): the headline in material
 * words, each linked to its service, with the teal italic line; then one panel
 * of three photo slices (slanted columns on desktop, stacked bands on 8° seams
 * on phones). A slice opens (2 : 1 : 1) on hover or focus of the slice or its
 * word; on load Clopote is open, then the slices rotate every 6 s. The first
 * hover or focus stops the rotation for good; the pause pill restarts it
 * (WCAG 2.2.2). Rotation pauses off screen and in a hidden tab. Reduced
 * motion: equal slices, no rotation, no pill. Slices only move and clip
 * (`.tri-*` in globals.css), so the rotation causes no layout shift.
 */
export function Triptych({slices, joiner, highlight, labels}: {
  slices: TriptychSlice[];
  /** Separators between the words: ", " and " și ". */
  joiner: [string, string];
  /** Teal italic line inside the headline. */
  highlight: string | null;
  labels: {pause: string; play: string};
}) {
  const [open, setOpen] = useState<number | null>(slices.length > 1 ? 1 : 0);
  const [playing, setPlaying] = useState(true);
  const [still, setStill] = useState(false);
  const [visible, setVisible] = useState(true);
  const panel = useRef<HTMLDivElement>(null);
  const started = useRef(false);
  const firstStep = useRef(FIRST_STEP_MS);

  // The home intro plays once per tab session (motion-script.tsx reads the flag on reloads).
  useEffect(() => {
    const root = document.documentElement;
    if (root.hasAttribute('data-intro-seen')) return;
    firstStep.current = FIRST_STEP_INTRO_MS;
    try {
      sessionStorage.setItem('pb-intro', '1');
    } catch {}
    const timer = setTimeout(() => root.setAttribute('data-intro-seen', ''), INTRO_MS);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => {
      setStill(query.matches);
      if (query.matches) setOpen(null);
    };
    apply();
    query.addEventListener('change', apply);
    return () => query.removeEventListener('change', apply);
  }, []);

  useEffect(() => {
    const element = panel.current;
    if (!element) return;
    let inView = true;
    const update = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      update();
    });
    observer.observe(element);
    document.addEventListener('visibilitychange', update);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', update);
    };
  }, []);

  const running = playing && visible && !still && slices.length > 1;
  useEffect(() => {
    if (!running) return;
    const delay = started.current ? ROTATE_MS : firstStep.current;
    const timer = setTimeout(() => {
      const first = !started.current;
      started.current = true;
      setOpen((current) => (current === null || current === 1 && first ? 0 : (current + 1) % slices.length));
    }, delay);
    return () => clearTimeout(timer);
  }, [running, open, slices.length]);

  /** A visitor chose a slice: open it and stop the rotation for good. */
  const choose = useCallback((index: number) => {
    setOpen(index);
    setPlaying(false);
    started.current = true;
  }, []);

  const last = slices.length - 1;

  return (
    <>
      <h1 id="home-title" className="mt-4 font-display text-[2.875rem] leading-[1.02] tracking-[-0.015em] text-ink md:mt-5 md:text-hero md:leading-none lg:mt-4 lg:whitespace-nowrap">
        {slices.map((slice, index) => (
          <span key={slice.key}>
            {index ? <span data-j style={{'--i': index} as CSSProperties}>{joiner[index === 1 ? 0 : 1]}</span> : null}
            <Link href={slice.href} onMouseEnter={() => choose(index)} onFocus={() => choose(index)}
              data-on={open === index ? '' : undefined} className={`mw mw-${slice.metal}`} style={{'--i': index} as CSSProperties}>
              {slice.word}
            </Link>
          </span>
        ))}
        {highlight && (
          <span className="intro-line mt-3 block text-[1.75rem] italic leading-[1.15] text-teal-700 md:mt-3.5 md:text-[0.64em] md:leading-[1.1] lg:mt-2.5 lg:text-[0.5em]">{highlight}</span>
        )}
      </h1>

      <div className="mt-8 px-3 md:mt-12 md:px-4 lg:mt-8">
        <div ref={panel}
          className="relative mx-auto max-w-[88rem] overflow-hidden rounded-[1.5rem] bg-teal-950 text-left shadow-e3 lg:h-[clamp(420px,calc(100svh-23.5rem),640px)] lg:rounded-hero">
          <div className="tri-row" style={{'--n': slices.length} as CSSProperties}>
            {slices.map((slice, index) => {
              const isOpen = open === index;
              // Openness: 1 open and the rest 0, or equal shares (reduced motion), so the opens always sum to 1.
              const share = (value: number) => (open === null ? `calc(${value} / ${slices.length})` : String(value));
              const opened = open !== null && open < index ? 1 : 0;
              const vars = {
                '--i': index, '--o': share(open === null ? 1 : isOpen ? 1 : 0), '--p': share(open === null ? index : opened),
                '--t': index === 0 ? '0px' : '26px', '--b': index === last ? '0px' : '26px',
              } as CSSProperties;
              const label = index === 0 && last > 0 ? 'tri-first' : index === last && last > 0 ? 'tri-last' : '';
              const text = index === 0 ? 'lg:left-44' : index === last ? 'lg:right-24' : '';
              return (
                <Link key={slice.key} href={slice.href} onMouseEnter={() => choose(index)} onFocus={() => choose(index)}
                  style={vars} data-open={isOpen ? '' : undefined}
                  className="tri-slice group block text-white outline-offset-[-6px] focus-visible:outline-3">
                  <span className="tri-frame">
                    <span className="tri-photo">
                      <span className={`intro-photo absolute inset-0 transition-[filter] duration-(--duration-slice) ease-light ${isOpen ? '' : 'brightness-[.92]'}`}>
                        <SanityImage image={slice.image && {...slice.image, alt: slice.image.alt ?? ''}} cover priority={index === 1}
                          sizes="(min-width: 1024px) 60vw, 100vw" />
                      </span>
                      <span aria-hidden="true"
                        className={`absolute inset-x-0 bottom-0 h-[62%] bg-[linear-gradient(to_top,rgb(8_16_15/0.8),rgb(8_16_15/0))] transition-opacity duration-(--duration-fade) ease-light lg:h-[44%] lg:bg-[linear-gradient(to_top,rgb(8_16_15/0.78)_0%,rgb(8_16_15/0.45)_45%,rgb(8_16_15/0)_100%)] ${isOpen ? 'opacity-100' : 'opacity-0'}`} />
                    </span>

                    {/* Closed: the name on a glass label, centred in the visible part. */}
                    <span aria-hidden="true"
                      className={`tri-label intro-late glass-light absolute whitespace-nowrap rounded-pill px-4 py-2.5 text-[0.9375rem] font-semibold text-ink lg:skew-x-[10deg] lg:px-5 lg:py-3 lg:text-base ${label} ${isOpen ? 'opacity-0' : 'opacity-100'}`}>
                      {slice.title}
                    </span>

                    {/* Open: name, one line and the call to action. */}
                    <span
                      className={`intro-late absolute inset-x-5 bottom-11 transition-opacity ease-light lg:bottom-16 lg:left-24 lg:right-[110px] lg:skew-x-[10deg] ${text} ${
                        isOpen ? 'opacity-100 delay-120 duration-(--duration-fade)' : 'pointer-events-none opacity-0 duration-(--duration-out)'
                      }`}>
                      <span className="block font-display text-[3.25rem] font-semibold leading-none tracking-[-0.015em] lg:text-[4.75rem]">{slice.title}</span>
                      {slice.line && <span className="mt-2 block text-base leading-[1.6] lg:mt-3 lg:text-[1.1875rem]">{slice.line}</span>}
                      <span className="glass-light mt-3.5 inline-flex h-11 items-center rounded-pill px-4 text-[0.9375rem] font-semibold text-ink lg:mt-5 lg:px-4.5">
                        {slice.cta} →
                      </span>
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>

          {!still && slices.length > 1 && (
            <div className="intro-late glass-light absolute right-3.5 top-3.5 z-[3] flex h-11 items-center gap-2 rounded-pill pl-3 pr-1.5 lg:right-6 lg:top-6 lg:gap-2.5 lg:pl-3.5">
              <span aria-hidden="true" className="flex gap-[3px] lg:gap-1">
                {slices.map((slice, index) => (
                  <span key={slice.key} className="relative h-[3px] w-3.5 overflow-hidden rounded-sm bg-ink/25 lg:w-[18px]">
                    {open === index && (
                      <span key={`${index}-${playing}`}
                        className={`absolute inset-0 origin-left bg-teal-700 ${running ? 'animate-[triptych-progress_6s_linear_forwards]' : ''}`} />
                    )}
                  </span>
                ))}
              </span>
              <button type="button" aria-label={playing ? labels.pause : labels.play}
                onClick={() => {
                  started.current = true;
                  setPlaying(!playing);
                }}
                className="relative grid size-8 place-items-center rounded-pill bg-white text-ink after:absolute after:-inset-1.5">
                {playing ? (
                  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M3.5 2v8M8.5 2v8" stroke="currentColor" strokeWidth="1.8" /></svg>
                ) : (
                  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" className="ml-0.5"><path d="M3 1.5v9l7.5-4.5z" fill="currentColor" /></svg>
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
