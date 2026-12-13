'use client';

import {useEffect, useRef, useState, type FormEvent} from 'react';
import type {Dictionary} from '@/lib/i18n/dictionaries';
import {SanityImage} from '@/components/sanity-image';
import type {SanityImageValue} from '@/sanity/image';
import {PhoneV6Icon} from './icons';

/** The Netlify form name; public/__forms.html declares the same name and fields. */
export const offerFormName = 'oferta';
/** Netlify only accepts form posts to a static file (Next.js runtime v5). */
const formEndpoint = '/__forms.html';

/** Open the offer request from code (the Project panel closes itself first). */
export function openOffer(subject?: string | null) {
  window.dispatchEvent(new CustomEvent('offer:open', {detail: {subject: subject ?? null}}));
}

type Status = 'idle' | 'sending' | 'sent' | 'error';
type Field = 'name' | 'phone' | 'email';
type Errors = Partial<Record<Field, string>>;

/** Romanian messages under the fields instead of the browser's (English) bubbles. */
function check(form: HTMLFormElement, copy: Dictionary['offerForm']): Errors {
  const value = (name: Field) => (form.elements.namedItem(name) as HTMLInputElement | null)?.value.trim() ?? '';
  const errors: Errors = {};
  if (!value('name')) errors.name = copy.nameMissing;
  const digits = value('phone').replace(/\D/g, '');
  if (!digits) errors.phone = copy.phoneMissing;
  else if (digits.length < 9) errors.phone = copy.phoneInvalid;
  const email = value('email');
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = copy.emailInvalid;
  return errors;
}

/**
 * "Cereți o ofertă" as a short request (native <dialog>: top layer, focus kept
 * inside, Escape closes). Every link to #oferta opens it, so pages keep plain
 * links and, without JavaScript, still land on the footer's offer column.
 * The subject comes from the link (`data-offer-subject`), else from the page
 * (`data-offer-context`, e.g. the service title). Phones get a bottom sheet.
 * The sheet is warm, not a white form: an ivory ground with a gold glow and a
 * the Policandre photo blurred into candlelight behind the title only (the
 * fields stay on white). It
 * rises and fades in, slides up on phones (`.offer-dialog` in globals.css).
 * Submissions go to Netlify Forms; email notifications are set in the Netlify UI.
 */
export function OfferDialog({copy, phone, note, privacyHref, photo}: {
  copy: Dictionary['offerForm'];
  phone: {href: string; display: string};
  note: string;
  /** The privacy policy, linked from the consent line. */
  privacyHref: string;
  /** Faded behind the title (the Policandre cover); none: the warm ground alone. */
  photo?: SanityImageValue | null;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [subject, setSubject] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<Errors>({});

  useEffect(() => {
    const open = (next: string | null) => {
      setSubject(next);
      setErrors({});
      setStatus((current) => (current === 'sent' ? 'idle' : current));
      if (!dialog.current?.open) dialog.current?.showModal();
    };
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest?.('a[href]');
      if (!(link instanceof HTMLAnchorElement) || link.hash !== '#oferta' || link.pathname !== location.pathname || 'offerManual' in link.dataset) return;
      event.preventDefault();
      const page = (link.closest('[data-offer-context]') ?? document.querySelector('[data-offer-context]'))?.getAttribute('data-offer-context');
      const own = link.dataset.offerSubject;
      // "Uși · Maica Domnului a Semnului, 3,0 m": the page, then what the link is about.
      open(own && page && !own.includes(page) ? `${page} · ${own}` : own ?? page ?? null);
    };
    const onOpen = (event: Event) => open((event as CustomEvent<{subject: string | null}>).detail?.subject ?? null);
    // Capture: runs before the links' own handlers (menus still close themselves).
    document.addEventListener('click', onClick, true);
    window.addEventListener('offer:open', onOpen);
    return () => {
      document.removeEventListener('click', onClick, true);
      window.removeEventListener('offer:open', onOpen);
    };
  }, []);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const found = check(form, copy);
    setErrors(found);
    const first = (['name', 'phone', 'email'] as const).find((name) => found[name]);
    if (first) {
      (form.elements.namedItem(first) as HTMLInputElement | null)?.focus();
      return;
    }
    const data = new FormData(form);
    data.set('page', location.href);
    setStatus('sending');
    try {
      const response = await fetch(formEndpoint, {
        method: 'POST',
        headers: {'Content-Type': 'application/x-www-form-urlencoded'},
        body: new URLSearchParams(data as unknown as Record<string, string>).toString(),
      });
      if (!response.ok) throw new Error(String(response.status));
      // GA4 lead (a Key event in Analytics). Sent only after the visitor accepted
      // analytics cookies; otherwise gtag only queues it (cookie-consent.tsx).
      window.gtag?.('event', 'generate_lead', {form_name: offerFormName});
      setStatus('sent');
      form.reset();
    } catch {
      setStatus('error');
    }
  };

  const field = 'mt-1.5 block w-full rounded-[14px] border border-hairline bg-white px-4 text-body font-normal text-ink placeholder:text-ink-soft/60 focus-visible:border-teal-700 focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-teal-700 aria-invalid:border-[#b4442a] aria-invalid:bg-[#fffaf8]';
  const invalid = (name: Field) => (errors[name] ? {'aria-invalid': true, 'aria-describedby': `oferta-${name}`} : {});
  const label = 'block text-[0.9375rem] font-semibold text-ink';

  return (
    <dialog ref={dialog} aria-labelledby="oferta-titlu" onClick={(event) => { if (event.target === dialog.current) dialog.current?.close(); }}
      className="offer-dialog m-auto max-h-[calc(100dvh-2rem)] w-[min(34rem,calc(100vw-2rem))] overflow-y-auto overscroll-contain rounded-panel p-0 text-ink shadow-e3 max-md:mb-0 max-md:max-h-[92dvh] max-md:w-full max-md:max-w-none max-md:rounded-b-none">
      {photo?.asset ? (
        <span aria-hidden="true" className="offer-photo pointer-events-none absolute inset-x-0 top-0 h-56 overflow-hidden md:h-60">
          <SanityImage image={{...photo, alt: ''}} cover sizes="544px" />
        </span>
      ) : null}
      <div className="relative px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-6 md:px-8 md:pb-8 md:pt-8">
        <button type="button" onClick={() => dialog.current?.close()} aria-label={copy.close}
          className="absolute right-3 top-3 grid size-11 place-items-center rounded-pill text-ink-soft hover:bg-teal-tint hover:text-ink md:right-4 md:top-4">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>

        {status === 'sent' ? (
          <div role="status" className="pr-10">
            <h2 id="oferta-titlu" className="font-display text-[2.25rem] font-medium leading-none md:text-[2.75rem]">{copy.sentTitle}</h2>
            <p className="mt-4 text-body text-ink-soft">{note}</p>
            <button type="button" autoFocus onClick={() => dialog.current?.close()} className="btn btn-primary mt-7 px-6">{copy.close}</button>
          </div>
        ) : (
          <>
            <h2 id="oferta-titlu" className="pr-10 font-display text-[2.25rem] font-medium leading-none md:text-[2.75rem]">{copy.title}</h2>
            <p className="mt-3 text-[0.9375rem] leading-[1.5] text-ink-soft">{note}</p>
            <p className="mt-3 flex flex-wrap items-center gap-x-2 text-[0.9375rem] text-ink-soft">
              {copy.preferCall}
              <a href={phone.href} className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-teal-700 underline underline-offset-[5px]">
                <PhoneV6Icon className="size-3.5" />{phone.display}
              </a>
            </p>

            <form name={offerFormName} onSubmit={submit} noValidate className="mt-4 grid gap-4"
              onInput={(event) => {
                const name = (event.target as HTMLInputElement).name as Field;
                if (errors[name] && !check(event.currentTarget, copy)[name]) setErrors((current) => ({...current, [name]: undefined}));
              }}>
              <input type="hidden" name="form-name" value={offerFormName} />
              <input type="hidden" name="subject" value={subject ?? ''} />
              {/* Honeypot (netlify-honeypot="bot-field" in public/__forms.html): people never see it. */}
              <p hidden><label>Nu completați: <input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p>

              {subject ? (
                <p className="flex items-center gap-2 rounded-[14px] border border-white bg-white/70 px-4 py-2.5 text-[0.9375rem] shadow-e1">
                  <span className="text-ink-soft">{copy.about}</span>
                  <b className="min-w-0 flex-1 font-semibold">{subject}</b>
                  <button type="button" onClick={() => setSubject(null)} aria-label={copy.removeAbout}
                    className="grid size-8 flex-none place-items-center rounded-pill text-ink-soft hover:bg-band hover:text-ink">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
                  </button>
                </p>
              ) : null}

              <label className={label}>{copy.name}
                <input name="name" required autoComplete="name" placeholder={copy.nameHint} {...invalid('name')} className={`${field} h-12`} />
                <FieldError id="oferta-name" text={errors.name} />
              </label>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className={label}>{copy.phone}
                  <input name="phone" type="tel" required autoComplete="tel" inputMode="tel" placeholder={copy.phoneHint} {...invalid('phone')} className={`${field} h-12`} />
                  <FieldError id="oferta-phone" text={errors.phone} />
                </label>
                <label className={label}>{copy.email} <span className="font-normal text-ink-soft">{copy.optional}</span>
                  <input name="email" type="email" autoComplete="email" {...invalid('email')} className={`${field} h-12`} />
                  <FieldError id="oferta-email" text={errors.email} />
                </label>
              </div>
              <label className={label}>{copy.message} <span className="font-normal text-ink-soft">{copy.optional}</span>
                <textarea name="message" rows={3} placeholder={copy.messageHint} className={`${field} resize-y py-3 leading-[1.5]`} />
              </label>

              {status === 'error' ? (
                <p role="alert" className="rounded-[14px] bg-[#fbeee9] px-4 py-3 text-[0.9375rem] text-[#7a2e1a]">
                  {copy.error} <a href={phone.href} className="font-semibold underline underline-offset-4">{phone.display}</a>
                </p>
              ) : null}

              <div className="mt-1 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-caption leading-[1.45] text-ink-soft sm:max-w-[16rem]">
                  {copy.consent}{' '}
                  <a href={privacyHref} target="_blank" className="font-semibold text-teal-700 underline underline-offset-[3px]">{copy.consentLink}</a>
                </p>
                <button type="submit" disabled={status === 'sending'} className="btn btn-primary px-6 disabled:opacity-60">
                  {status === 'sending' ? copy.sending : copy.send}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </dialog>
  );
}

/** The message under a field (red, as the send error), announced with the field. */
function FieldError({id, text}: {id: string; text?: string}) {
  return text ? <span id={id} className="mt-1.5 block text-caption font-normal leading-[1.4] text-[#7a2e1a]">{text}</span> : null;
}
