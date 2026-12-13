'use client';

import Link from 'next/link';
import {useEffect, useState} from 'react';
import type {Dictionary} from '@/lib/i18n/dictionaries';

/** The visitor's choice, kept in this browser (localStorage, not a cookie). */
const storageKey = 'pb-consent';
type Choice = 'granted' | 'denied';

/** Reopen the consent message from anywhere (the privacy page's "Schimbați alegerea"). */
export const consentEvent = 'consent:open';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function readChoice(): Choice | null {
  try {
    const value = localStorage.getItem(storageKey);
    return value === 'granted' || value === 'denied' ? value : null;
  } catch {
    return null;
  }
}

/** Google Consent Mode v2: everything denied until the visitor accepts. Queues only; loads nothing. */
function gtagStub() {
  if (window.gtag) return window.gtag;
  window.dataLayer = window.dataLayer ?? [];
  // gtag.js reads the `arguments` object, not an array.
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied',
  });
  return window.gtag;
}

const localHosts = /^(localhost|127\.0\.0\.1|\[::1\]|.+\.localhost)$/;

/** After "Accept": grant analytics storage only, then fetch gtag.js (never on localhost). */
function startAnalytics(id: string) {
  const gtag = gtagStub();
  gtag('consent', 'update', {analytics_storage: 'granted'});
  if (localHosts.test(location.hostname) || document.getElementById('ga4')) return;
  gtag('js', new Date());
  gtag('config', id);
  const script = document.createElement('script');
  script.id = 'ga4';
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.append(script);
}

/** After "Decline" (also when changing an earlier yes): deny again and drop the _ga cookies. */
function stopAnalytics() {
  window.gtag?.('consent', 'update', {analytics_storage: 'denied'});
  const domain = location.hostname.replace(/^www\./, '');
  for (const name of document.cookie.split(/;\s*/).map((pair) => pair.split('=')[0])) {
    if (!name.startsWith('_ga')) continue;
    for (const scope of ['', `; domain=${domain}`, `; domain=.${domain}`]) {
      document.cookie = `${name}=; max-age=0; path=/${scope}`;
    }
  }
}

/**
 * A small consent note for analytics cookies (not a modal). It appears on the
 * visitor's first interaction (scroll, tap, key; shortly after it), sits bottom-left on desktop
 * and above the bottom bar on phones, and remembers Accept / Decline in
 * localStorage. Nothing from Google loads before Accept. Rendered only when
 * NEXT_PUBLIC_GA_ID is set.
 */
export function CookieConsent({measurementId, copy, privacyHref}: {
  measurementId: string;
  copy: Dictionary['cookies'];
  privacyHref: string;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    gtagStub();
    const choice = readChoice();
    if (choice === 'granted') startAnalytics(measurementId);

    const reopen = () => setOpen(true);
    window.addEventListener(consentEvent, reopen);
    if (choice) return () => window.removeEventListener(consentEvent, reopen);

    // After the first gesture has finished (never on pointerdown): the card must
    // not slide under a click in progress and swallow it.
    const events = ['pointerup', 'keyup', 'scroll'] as const;
    let timer = 0;
    const first = () => {
      for (const name of events) removeEventListener(name, first);
      timer = window.setTimeout(() => setOpen(true), 600);
    };
    for (const name of events) addEventListener(name, first, {passive: true});
    return () => {
      window.removeEventListener(consentEvent, reopen);
      window.clearTimeout(timer);
      for (const name of events) removeEventListener(name, first);
    };
  }, [measurementId]);

  const choose = (choice: Choice) => {
    try {
      localStorage.setItem(storageKey, choice);
    } catch {
      // Private mode: the choice lasts for this page only.
    }
    if (choice === 'granted') startAnalytics(measurementId);
    else stopAnalytics();
    setOpen(false);
  };

  if (!open) return null;
  // A small card (v2, 2026-12-13): a question, one line on why, two equal buttons
  // (refusing is as easy as accepting). Bottom-left on desktop: Netlify's free-plan
  // badge holds the bottom-right corner. Phones: full width, above the bottom bar.
  return (
    <section
      aria-labelledby="cookie-titlu"
      className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 mx-auto max-w-md animate-[intro-rise_var(--duration-open)_var(--ease-light)_both] rounded-card border border-hairline bg-surface px-4 pb-3.5 pt-3.5 shadow-e3 transition-[bottom] duration-(--duration-fade) ease-light motion-reduce:animate-none max-lg:[body:has([data-bottom-bar][data-shown])_&]:bottom-[calc(max(0.75rem,env(safe-area-inset-bottom))+4.5rem)] lg:inset-x-auto lg:bottom-5 lg:left-5 lg:mx-0 lg:w-[23rem] lg:px-5 lg:pt-4 [html:has(dialog[open])_&]:hidden"
    >
      <p id="cookie-titlu" className="text-[0.9375rem] font-semibold leading-[1.35] text-ink">{copy.text}</p>
      <p className="mt-1 text-caption leading-[1.45] text-ink-soft">
        {copy.why}{' '}
        <Link href={privacyHref} className="font-semibold text-teal-700 underline underline-offset-[3px] hover:text-teal-900">{copy.more}</Link>
      </p>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <button type="button" onClick={() => choose('denied')}
          className="btn btn-quiet min-h-10 px-3 text-[0.875rem]">{copy.decline}</button>
        <button type="button" onClick={() => choose('granted')}
          className="btn btn-primary min-h-10 px-3 text-[0.875rem]">{copy.accept}</button>
      </div>
    </section>
  );
}

/** The privacy page's button: show the message again to change the choice. */
export function ConsentButton({label, className}: {label: string; className?: string}) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(consentEvent))}>{label}</button>
  );
}
