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
 * visitor's first interaction (scroll, tap, key), sits bottom-left on desktop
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

    const events = ['pointerdown', 'keydown', 'scroll', 'touchstart'] as const;
    const first = () => {
      setOpen(true);
      for (const name of events) removeEventListener(name, first);
    };
    for (const name of events) addEventListener(name, first, {passive: true});
    return () => {
      window.removeEventListener(consentEvent, reopen);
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
  return (
    <section
      aria-label={copy.label}
      className="glass-light fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 mx-auto flex max-w-md items-center gap-2 rounded-card py-2 pl-4 pr-2 shadow-e2 transition-[bottom] duration-(--duration-fade) ease-light max-lg:[body:has([data-bottom-bar][data-shown])_&]:bottom-[calc(max(0.75rem,env(safe-area-inset-bottom))+4.5rem)] lg:inset-x-auto lg:bottom-4 lg:left-4 lg:mx-0 lg:max-w-none [html:has(dialog[open])_&]:hidden"
    >
      <p className="min-w-0 flex-1 text-[0.8125rem] leading-[1.4] text-ink-soft md:text-caption md:leading-[1.4]">
        {copy.text}{' '}
        <Link href={privacyHref} className="font-semibold text-teal-700 underline underline-offset-[3px] hover:text-teal-900">{copy.more}</Link>
      </p>
      <button type="button" onClick={() => choose('denied')}
        className="btn min-h-10 flex-none px-3.5 text-[0.875rem] text-ink-soft hover:bg-teal-tint hover:text-ink">{copy.decline}</button>
      <button type="button" onClick={() => choose('granted')}
        className="btn btn-primary min-h-10 flex-none px-4 text-[0.875rem]">{copy.accept}</button>
    </section>
  );
}

/** The privacy page's button: show the message again to change the choice. */
export function ConsentButton({label, className}: {label: string; className?: string}) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(consentEvent))}>{label}</button>
  );
}
