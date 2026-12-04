// Canonical origin for metadata and JSON-LD; override per environment.
// Company facts, contact details and menus come from the Sanity
// `siteSettings` and `navigation` singletons (see lib/shell.ts).
export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.policandre.ro',
  /** Off until launch: search engines are told to skip every page. Set only on the live site's production host. */
  indexable: process.env.NEXT_PUBLIC_SITE_INDEXABLE === '1',
} as const;
