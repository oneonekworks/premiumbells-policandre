import type {Metadata} from 'next';
import type {ReactNode} from 'react';
import {ConsentButton} from '@/components/site/cookie-consent';
import {getDictionary} from '@/lib/i18n/dictionaries';
import {languageAlternates} from '@/lib/seo';
import {getShell} from '@/lib/shell';
import {privacyPath, site} from '@/lib/site';
import {routeLang} from '@/sanity/portfolio-routes';

// Politica de confidențialitate (Romanian only for now; English later, and the
// English URL shows this text marked lang="ro"). The operator's details come
// from the Sanity site settings, like the footer's legal bar.
//
// DRAFT (2026-12-06): the legal wording below was written for the user to
// review (ideally with a lawyer) before launch: legal bases, retention periods,
// the processors and the transfer wording. A note says so on every build that
// search engines are told to skip (site.indexable off), so it disappears at launch.

const updated = '6 decembrie 2026';

type Props = PageProps<'/[lang]/confidentialitate'>;

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const lang = routeLang((await params).lang);
  return {
    title: 'Politica de confidențialitate',
    description: 'Ce date personale primește Premium Bells prin site, de ce, cât le păstrăm și ce drepturi aveți.',
    alternates: languageAlternates(lang, {ro: privacyPath}),
  };
}

function Section({id, title, children}: {id: string; title: string; children: ReactNode}) {
  return (
    <section aria-labelledby={id} className="mt-12 first:mt-0 md:mt-14">
      <h2 id={id} className="font-display text-[1.875rem] font-medium leading-[1.1] tracking-[-0.01em] md:text-[2.25rem]">{title}</h2>
      <div className="mt-4 space-y-4 [&_a]:font-medium [&_a]:text-teal-700 [&_a]:underline [&_a]:underline-offset-[4px] [&_b]:font-semibold [&_b]:text-ink [&_li]:pl-1 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
        {children}
      </div>
    </section>
  );
}

export default async function PrivacyPage({params}: Props) {
  const lang = routeLang((await params).lang);
  const dictionary = getDictionary(lang);
  const {company, showroom} = await getShell(lang, dictionary);
  // The registered office (siteSettings.address); until it is filled in, the showroom.
  const seat = company.address ? `cu sediul în ${company.address}` : `cu showroomul în ${showroom.street}, ${showroom.postcode} ${showroom.town}`;
  const mail = <a href={`mailto:${company.email}`}>{company.email}</a>;

  return (
    <div className="m-hero mood-subtle">
      <article lang="ro" className="mx-auto max-w-(--container-text) px-5 pb-22 pt-14 md:px-0 lg:pb-section-page lg:pt-23">
        <p className="kicker mb-3 md:mb-4">Actualizat la {updated}</p>
        <h1 className="text-balance font-display text-[3rem] font-medium leading-[0.98] tracking-[-0.015em] md:text-[4rem]">Politica de confidențialitate</h1>
        <p className="mt-5 text-lead text-ink-soft max-md:text-[1.0625rem]">
          Pe scurt: primim datele dumneavoastră doar când ne cereți o ofertă sau ne contactați și le folosim ca să vă răspundem.
          Statistici de vizită colectăm doar dacă sunteți de acord.
        </p>
        {!site.indexable && (
          <p role="note" className="mt-6 rounded-[14px] bg-teal-tint px-4 py-3 text-caption text-ink">
            <b>Ciornă.</b> Textul juridic de mai jos este în lucru și trebuie verificat înainte de lansare. Nota dispare la lansare.
          </p>
        )}

        <div className="mt-12 text-body text-ink-soft md:mt-14">
          <Section id="operator" title="Cine răspunde de date">
            <p>Operatorul datelor este <b>{company.legalName}</b> ({company.name}), CUI {company.cui}{company.registration ? `, ${company.registration}` : ''}, {seat}.</p>
            <p>Pentru orice întrebare despre datele dumneavoastră ne scrieți la {mail} sau ne sunați la <a href={company.phone.href}>{company.phone.display}</a>.</p>
          </Section>

          <Section id="oferta" title="Cererea de ofertă">
            <p>Când trimiteți formularul „Cereți o ofertă”, primim:</p>
            <ul>
              <li>numele și numărul de telefon;</li>
              <li>adresa de e-mail și mesajul, dacă le completați;</li>
              <li>subiectul cererii și pagina de pe care ați trimis-o (de exemplu, policandrul la care v-ați uitat).</li>
            </ul>
            <p>
              Folosim aceste date <b>doar ca să vă răspundem la cerere</b>: vă sunăm sau vă scriem, discutăm proiectul și vă trimitem oferta.
              Nu le folosim pentru reclame și nu le vindem. Temeiul este cererea dumneavoastră, înainte de un eventual contract (art. 6 alin. (1) lit. b din GDPR).
            </p>
            <p>
              Formularul este primit prin <b>Netlify Forms</b> (Netlify, Inc.), firma care găzduiește site-ul, și ajunge la noi pe e-mail.
              Netlify poate prelucra datele și în afara Uniunii Europene, cu garanțiile prevăzute de GDPR (clauze contractuale standard sau cadrul UE–SUA privind protecția datelor).
            </p>
            <p>
              Păstrăm cererea cât timp discutăm proiectul și cel mult 12 luni după ultimul contact, dacă nu devine o comandă.
              Dacă devine o comandă, datele trec în documentele contractului și le păstrăm cât cere legea (de exemplu, legislația contabilă).
            </p>
          </Section>

          <Section id="contact" title="Telefon și e-mail">
            <p>Dacă ne sunați sau ne scrieți direct, folosim numărul și adresa dumneavoastră la fel: ca să vă răspundem și, dacă e cazul, ca să ducem la capăt lucrarea.</p>
          </Section>

          <Section id="cookie-uri" title="Cookie-uri și statistici">
            <p>
              Site-ul funcționează fără cookie-uri. Folosim <b>Google Analytics 4</b> (Google Ireland Ltd.) ca să vedem ce pagini sunt citite și de pe ce dispozitive,
              ca să îmbunătățim site-ul, <b>doar dacă apăsați „Accept”</b> în mesajul despre cookie-uri (art. 6 alin. (1) lit. a din GDPR și art. 4 alin. (5) din Legea nr. 506/2004).
            </p>
            <ul>
              <li>Până la „Accept” nu se încarcă nimic de la Google și nu se pune niciun cookie de analiză.</li>
              <li>După „Accept”, Google Analytics pune cookie-urile <b>_ga</b> și <b>_ga_…</b>, valabile cel mult 2 ani. Funcțiile de publicitate rămân oprite.</li>
              <li>Alegerea dumneavoastră (Accept sau Refuz) o ținem minte în acest browser (stocare locală, nu cookie), ca să nu vă întrebăm la fiecare pagină.</li>
            </ul>
            <p>Puteți schimba oricând alegerea; dacă retrageți acordul, ștergem cookie-urile de analiză din browser.</p>
            <p>
              <ConsentButton label="Schimbați alegerea privind cookie-urile"
                className="btn btn-quiet" />
            </p>
            <p>
              Fotografiile se încarcă de la Sanity (sistemul în care ținem conținutul), iar filmele YouTube se încarcă doar când apăsați „Redă”, în modul fără cookie-uri (youtube-nocookie.com).
              Linkurile către Google Maps și Waze vă duc pe site-urile lor, cu regulile lor.
            </p>
          </Section>

          <Section id="gazduire" title="Găzduirea site-ului">
            <p>
              Ca orice site, serverele Netlify înregistrează tehnic adresa IP și browserul vizitatorilor, pentru funcționare și securitate (interesul legitim, art. 6 alin. (1) lit. f din GDPR).
              Nu folosim aceste jurnale ca să vă identificăm.
            </p>
          </Section>

          <Section id="drepturi" title="Drepturile dumneavoastră">
            <p>Aveți dreptul să ne cereți:</p>
            <ul>
              <li>ce date avem despre dumneavoastră și o copie a lor;</li>
              <li>corectarea datelor greșite;</li>
              <li>ștergerea datelor sau restrângerea folosirii lor;</li>
              <li>datele într-un format pe care îl puteți duce în altă parte;</li>
              <li>să nu mai folosim datele (opoziție) și să vă retrageți oricând acordul, fără să afecteze ce s-a făcut înainte.</li>
            </ul>
            <p>Ne scrieți la {mail} și vă răspundem în cel mult o lună.</p>
            <p>
              Dacă credeți că nu v-am respectat drepturile, puteți face plângere la Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal
              (<a href="https://www.dataprotection.ro" rel="noopener">dataprotection.ro</a>).
            </p>
          </Section>

          <Section id="modificari" title="Modificări">
            <p>Dacă schimbăm această politică, publicăm aici noua variantă, cu data actualizării.</p>
          </Section>
        </div>

      </article>
    </div>
  );
}
