// Canonical origin for metadata and JSON-LD; override per environment.
// Company facts, contact details and menus come from the Sanity
// `siteSettings` and `navigation` singletons (see lib/shell.ts).
export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.policandre.ro',
  /** Off until launch: search engines are told to skip every page. Set only on the live site's production host. */
  indexable: process.env.NEXT_PUBLIC_SITE_INDEXABLE === '1',
  /**
   * Off for the Romanian-only launch (user's decision, 2026-12-06): no RO / EN switch,
   * and English pages are left out of the sitemap and hreflang. Set to 1 when the
   * English content is ready.
   */
  english: process.env.NEXT_PUBLIC_SITE_ENGLISH === '1',
  /**
   * Google Analytics 4 measurement ID (G-…). Unset: no consent message and no
   * analytics. Set: the cookie message appears and GA loads only after Accept,
   * never on localhost (components/site/cookie-consent.tsx).
   */
  analyticsId: process.env.NEXT_PUBLIC_GA_ID?.trim() || null,
} as const;

/** The privacy policy (app/[lang]/confidentialitate), linked from the footer, the offer form and the cookie message. */
export const privacyPath = '/confidentialitate';
