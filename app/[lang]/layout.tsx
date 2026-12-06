import type {Metadata} from 'next';
import {Cormorant_Garamond, Inter} from 'next/font/google';
import {notFound} from 'next/navigation';
import {CookieConsent} from '@/components/site/cookie-consent';
import {SiteFooter} from '@/components/site/footer';
import {SiteHeader} from '@/components/site/header';
import {MotionScript} from '@/components/site/motion-script';
import {OfferDialog} from '@/components/site/offer-dialog';
import {getDictionary} from '@/lib/i18n/dictionaries';
import {isLang, languages, localizedHref} from '@/lib/i18n/routing';
import {getShell} from '@/lib/shell';
import {privacyPath, site} from '@/lib/site';
import '../globals.css';

// Both fonts include latin-ext for Romanian ș/ț. v6 Clarity: Inter 400/500/600,
// Cormorant Garamond 500–600 (display, titles, card names) + italic 500 (the teal
// sublines).
const inter = Inter({subsets: ['latin', 'latin-ext'], weight: ['400', '500', '600'], variable: '--font-inter'});
const cormorant = Cormorant_Garamond({
  subsets: ['latin', 'latin-ext'],
  weight: ['500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {default: 'Premium Bells', template: '%s | Premium Bells'},
  description: 'Policandre, clopote și iconostase pentru biserici ortodoxe.',
  // Noindex until launch (NEXT_PUBLIC_SITE_INDEXABLE).
  ...(site.indexable ? {} : {robots: {index: false, follow: false}}),
};

export function generateStaticParams() {
  return languages.map((lang) => ({lang}));
}

export default async function RootLayout({children, modal, params}: LayoutProps<'/[lang]'>) {
  const {lang} = await params;
  if (!isLang(lang)) notFound();
  const dictionary = getDictionary(lang);
  const shell = await getShell(lang, dictionary);

  return (
    // suppressHydrationWarning: the motion script may mark <html data-intro-seen> before hydration.
    <html lang={lang} className={`${inter.variable} ${cormorant.variable} antialiased`} suppressHydrationWarning>
      <body className="flex min-h-dvh flex-col">
        <MotionScript />
        <a
          href="#continut"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-pill focus:bg-surface focus:shadow-e2 focus:px-4 focus:py-2"
        >
          {dictionary.skipToContent}
        </a>
        <SiteHeader lang={lang} dictionary={dictionary} shell={shell} />
        <main id="continut" className="flex-1 pt-18 lg:pt-21">{children}</main>
        <SiteFooter lang={lang} dictionary={dictionary} shell={shell} />
        {/* Every "Cereți o ofertă" (a link to #oferta) opens this short request. */}
        <OfferDialog copy={dictionary.offerForm} phone={shell.company.phone} privacyHref={localizedHref(lang, privacyPath)}
          photo={shell.serviceGroups[0]?.items[0]?.image}
          note={shell.responseTime ? dictionary.footer.offerNote.replace('[X] zile lucrătoare', shell.responseTime).replace('[X] working days', shell.responseTime) : dictionary.footer.offerNote} />
        {/* The Project panel, opened over any page (app/[lang]/@modal). */}
        {modal}
        {/* Analytics cookies: asked on the first interaction, only when a GA4 ID is set. */}
        {site.analyticsId && <CookieConsent measurementId={site.analyticsId} copy={dictionary.cookies} privacyHref={localizedHref(lang, privacyPath)} />}
      </body>
    </html>
  );
}
