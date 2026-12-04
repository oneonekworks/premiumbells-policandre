'use client';

import {useLinkStatus} from 'next/link';
import {useRouter} from 'next/navigation';
import {useEffect, useLayoutEffect, useRef, type RefObject} from 'react';
import {createPortal} from 'react-dom';
import {CloseV6Icon} from '@/components/site/icons';
import {sanityImageUrl, type SanityImageValue} from '@/sanity/image';

let opening: {since: number; photo: string; position: string} | null = null;

/**
 * The panel that replaces an opening frame continues its entrance and keeps
 * the card's photo behind the large one until that has loaded (globals.css).
 */
export function continueOpening(panel: HTMLElement) {
  if (!opening) return;
  panel.style.setProperty('--pp-delay', `${Math.round(opening.since - performance.now())}ms`);
  if (opening.photo) panel.style.setProperty('--pp-photo', `url("${opening.photo}")`);
  if (opening.position) panel.style.setProperty('--pp-position', opening.position);
  panel.classList.add('from-opening');
  opening = null;
}

/**
 * Put inside a link that opens the Project panel: from the click until the
 * work arrives from the server, the panel's frame is already open with the
 * photo and name of the clicked card. ProjectPanelView then takes its place.
 * A card that shows its photo cropped passes it as `photo`: the frame then
 * loads it whole, framed like the panel's, so the picture never zooms.
 */
export function PanelOpening({photo}: {photo?: SanityImageValue | null}) {
  const {pending} = useLinkStatus();
  const marker = useRef<HTMLSpanElement>(null);
  return (
    <>
      <span ref={marker} hidden />
      {pending ? createPortal(<OpeningFrame marker={marker} whole={photo} />, document.body) : null}
    </>
  );
}

const line = 'block rounded-pill bg-band';

function OpeningFrame({marker, whole}: {marker: RefObject<HTMLSpanElement | null>; whole?: SanityImageValue | null}) {
  const router = useRouter();
  const frame = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const element = frame.current!;
    const card = marker.current?.closest('a');
    const shown = card?.querySelector('img');
    const photo = (whole ? sanityImageUrl(whole, 800) : shown?.currentSrc) ?? '';
    const position = whole?.hotspot
      ? `${(whole.hotspot.x ?? 0.5) * 100}% ${(whole.hotspot.y ?? 0.5) * 100}%` : whole ? '' : shown?.style.objectPosition ?? '';
    element.querySelector('[data-title]')!.textContent = card?.querySelector('b')?.textContent ?? '';
    element.querySelector('[data-bar]')!.classList.add([...card?.querySelector('i')?.classList ?? []].find((name) => name.startsWith('bar-')) ?? 'bar-gold');
    for (const image of element.querySelectorAll('img')) {
      if (!photo) continue;
      if (whole) image.dataset.whole = '';
      image.onload = () => { image.dataset.loaded = ''; };
      image.src = photo;
      image.style.objectPosition = position;
      image.hidden = false;
    }
    // The top layer: also above the Hartă view and other open layers.
    element.showPopover();
    opening = {since: performance.now(), photo, position};
  }, [marker, whole]);

  // Closing early stays on the current page: a new navigation replaces the pending one.
  const cancel = () => {
    opening = null;
    router.replace(`${location.pathname}${location.search}`, {scroll: false});
  };
  const onEscape = useRef(cancel);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') onEscape.current(); };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, []);

  return (
    <div ref={frame} popover="manual" aria-hidden="true"
      // React passes portal clicks on to the link this sits in.
      onClick={(event) => { event.stopPropagation(); if (event.target === event.currentTarget) cancel(); }}
      className="project-panel panel-opening fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden border-0 bg-[rgb(11_37_35/0.42)] p-0 text-ink backdrop-blur-[6px]">
      <div className="pp-sheet absolute inset-x-0 bottom-0 top-10 overflow-hidden rounded-t-[24px] bg-white shadow-e3 lg:bottom-4 lg:left-auto lg:right-4 lg:top-4 lg:grid lg:w-[min(920px,calc(100vw-32px))] lg:grid-cols-[540px_minmax(0,1fr)] lg:rounded-panel">
        <div className="hidden min-h-0 flex-col gap-3 bg-band p-4 lg:flex">
          <div className="relative min-h-0 flex-1 overflow-hidden rounded-[18px] bg-[rgb(17_26_25/0.06)]">
            {/* eslint-disable-next-line @next/next/no-img-element -- a plain image: the source is set above */}
            <img alt="" hidden className="absolute inset-0 size-full object-cover" />
          </div>
          <div className="pp-wait mt-9 grid grid-cols-4 gap-2">
            {Array.from({length: 8}, (_, index) => <span key={index} className="block aspect-square rounded-[10px] bg-[rgb(17_26_25/0.06)]" />)}
          </div>
        </div>
        <div className="flex min-h-0 flex-col lg:pl-8 lg:pr-7 lg:pt-7">
          <div className="flex items-center justify-between py-3 pl-5 pr-3 lg:p-0">
            <span className={`${line} pp-wait h-3.5 w-40`} />
            <button type="button" tabIndex={-1} onClick={cancel} className="grid size-11 flex-none place-items-center rounded-full bg-band">
              <CloseV6Icon className="size-[18px]" />
            </button>
          </div>
          <div className="px-3 lg:hidden">
            <div className="relative h-[274px] overflow-hidden rounded-[18px] bg-band">
              {/* eslint-disable-next-line @next/next/no-img-element -- as above */}
              <img alt="" hidden className="absolute inset-0 size-full object-cover" />
            </div>
          </div>
          <div className="px-5 pt-5 lg:p-0">
            <i data-bar className="block h-[3px] w-7 rounded-[2px] lg:mt-4" />
            <p data-title className="mt-3 font-display text-[2.125rem] font-semibold leading-[1.05] lg:mt-3.5 lg:text-[2.75rem]" />
            <div className="pp-wait mt-4 space-y-3">
              <span className={`${line} h-3.5 w-1/2`} />
              <span className={`${line} h-3.5 w-full`} />
              <span className={`${line} h-3.5 w-4/5`} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** In the panel's Anterior / Următor links: marks the panel as waiting for the next work (globals.css). */
export function PanelTurning() {
  const {pending} = useLinkStatus();
  return <span hidden data-turning={pending || undefined} />;
}
