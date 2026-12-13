# Migration Status

**Overall status:** Portfolio (71 works: 11 new 2026 works added 2026-11-29), services and catalogue, homepage, blog and global content managed in Sanity and live on the hosted preview; no price figures outside the Policandre catalogue (price wording allowed since v6.3, no automatic blocker)
**Current phase:** Phase 7 done 2026-11-05; design v6 "Clarity" locked 2026-11-17 (v6.2 release candidate); v6 phase V0 (gap list, schema reconciliation) done and approved 2026-11-17; V1–V7 done 2026-11-18; v6.3 pass (phase V8): V8.0 (no price blocker) and V8.1 (Uși: five copper models, doors at scale; content written 2026-11-21) done 2026-11-21, V8.2 (Works wall + fixed shelf) done 2026-11-23, local commits; Studio price-validation removal deployed 2026-12-03 (`3355aca`). **Next: Phase 8** — see [design-plan](design-plan.md) and [handoff](handoff.md)
**Last updated:** 2026-12-03

## Accepted decisions

- Frontend: Next.js 16.4 App Router, React 19, strict TypeScript.
- Styling: Tailwind CSS 4 with a compact bespoke design language refining the
  existing real photography, teal accents, and premium ecclesiastical identity.
- CMS: existing Sanity project `1fzbw4s1`, dataset `production`, authorized for
  the local prototype; phone publishing accepted by the user on 2026-10-30.
- Editors: one administrator initially, optionally two; simple mobile editing.
- Languages: Romanian primary plus reviewed English at launch; a third language
  (Greek or another) only after demand data and a native reviewer exist.
- Translation storage: one document with `{ro, en}` locale fields for structured
  content; separate documents per language for blog posts; explicit
  `publishedLanguages` readiness gate.
- Language URLs: Romanian unprefixed; English under `/en/` with translated
  section names and category/service slugs; shared project slugs.
- Markets: Romania/Moldova, with English for wider European visitors.
- Budget: approximately USD 20/month total; hosting choice remains unresolved.
- SEO: foundational from URL/content planning onward, without ranking guarantees.
- Images: Sanity originals plus Image CDN transformations.
- Legacy media: GCS retained as a read-only migration source/archive.
- UX: Preserve grids, slide-overs, fullscreen galleries, lazy loading, and low
  navigation depth.
- Project overlays: canonical routes plus App Router parallel/intercepted routes.
- Products: informational catalogue; price figures only in the Policandre catalogue, price wording allowed elsewhere (v6.3, 2026-11-21; no automatic blocker).
- Migration: incremental vertical slice before bulk import.
- Initial slice: Clopote.

## Completed

- [x] Inspected both repository structures.
- [x] Confirmed the new app is Next.js 16.3.3, React 19.2.8, TypeScript, and
  Tailwind CSS 4.
- [x] Confirmed the new app is otherwise still a create-next-app baseline.
- [x] Read the repository-specific Next.js agent instruction.
- [x] Audited primary legacy routes and data sources.
- [x] Counted 64 portfolio projects, 1,860 gallery entries, and 36 portfolio
  videos.
- [x] Identified duplicate slugs and legacy link inconsistencies.
- [x] Recorded multiple media origins and the ineffective GCS query-parameter
  image loader.
- [x] Recorded public-price removal as a migration requirement.
- [x] Created architecture, inventory, content model, plan, and status documents.
- [x] Established placeholder ownership for `sanity/`, `studio/`, and `scripts/`.
- [x] Validated local documentation links and passed ESLint.
- [x] Passed the Next.js production build using its supported Webpack path.
- [x] Initialised the new Git repository on `main`.
- [x] Implemented and tested the deterministic legacy media inventory command.
- [x] Captured the pre-Sanity baseline: 2,534 unique assets, 2,299 remote assets,
  64 projects, 1,860 gallery entries, and 36 portfolio videos.
- [x] Validated remote references: 2,222 available and 77 returning HTTP 404 on
  2026-09-07 (46 Cloudinary, 28 GCS, and 3 retired Tailwind UI placeholders).
- [x] Recorded all 77 unavailable remote references in the explicit,
  version-controlled exclusion registry by user decision on 2026-09-20.
- [x] Added per-asset `include`/`exclude` migration dispositions while retaining
  the factual remote-check result. New unavailable URLs remain blocking unless
  they are explicitly added to the registry.
- [x] Regenerated the remote inventory on 2026-09-20: 77 remote assets remain
  unavailable, all 77 are explicitly excluded, and included unavailable remote
  assets are 0. The remaining 3 errors are the missing local cover and the two
  duplicate-slug conflicts.

## Next actions

Updated 2026-10-25. Detailed order, owners, and a kickoff prompt for new
sessions are in [the session handoff](handoff.md). In short:

1. Phone acceptance — closed 2026-10-30 (accepted by the user).
2. Small Studio fix for entering technical details one fact per row.
3. Importer for the three representative Clopote projects — done and
   published 2026-10-30; large-gallery performance measured.
4. Tag-based caching and a signed publish webhook — done 2026-10-31; the
   Sanity webhook is created with hosting.
5. Hosting decision, a separate preview project, and Git remotes — done
   2026-11-02 (Netlify Free preview, publish webhook live).
6. Search/filter in category grids — done 2026-11-02 (search, year, county).
7. Search Console baseline (no Analytics history exists; property verified
   2026-11-02, data processing); URL map accepted 2026-11-02
   ([url-map.md](url-map.md)); analytics tool for the rebuilt site.
8. Phase 5 import of Policandre, Uși, Automatizări and Recondiționări —
   imported and published 2026-11-02; large galleries measured; Phase 5
   closed 2026-11-03.
9. Phase 6 — services and catalogue: plan accepted 2026-11-03
   ([phase6-services-plan.md](phase6-services-plan.md)); steps 2 (price-text
   detector), 3 (Studio schema, deployed 2026-11-03), 4 (website data
   layer), 5 (routes and components, checked with test documents) and 6
   (importer, dry runs clean) done 2026-11-03; step 7 (media review, asset
   dry runs) done 2026-11-04 with no price images found (bronze cover fixed);
   step 8 (export, assets, drafts) done 2026-11-04: 17 service and 52
   catalogue drafts, 0 price errors, counts match; step 9 publishing done
   2026-11-04 (17 services, 52 catalogue items; a Phase 5 project price
   found and removed); webhook filter/projection updated by the user and
   step 10 (close-out) done 2026-11-04; pushed by the user and the hosted
   price crawl passed; the proxy redirect fix pushed and checked on the
   hosted preview 2026-11-04. Phase 6 done.
10. Phase 7 — homepage, blog and global content: plan accepted 2026-11-04
    with the recommended defaults ([phase7-plan.md](phase7-plan.md));
    step 1 (decisions recorded) done; step 2 (Studio schema) deployed and
    checked on the phone by the user 2026-11-04; step 3 (website data layer)
    done 2026-11-04; webhook filter updated by the user 2026-11-04; step 4
    (shell from Sanity) done 2026-11-04: `siteSettings` and `navigation`
    published with the user's approval; step 5 (homepage) and step 6 (blog)
    done 2026-11-05 with test documents; step 7 (importer, dry runs clean)
    done 2026-11-05; step 8 (media dry run) done 2026-11-05; step 9 started: export
    and test documents deleted, assets uploaded and 7 drafts written and 5 rewritten after the importer fix
    2026-11-05 (step 9 done); step 10 (published, reviewed at four widths,
    pushed and checked on the hosted preview) and step 11 (close-out) done
    2026-11-05. Phase 7 done; open for the user: price-free catalogue PDFs,
    the two YouTube uploads, English copy.

## Remaining prototype acceptance inputs

- The existing `1fzbw4s1/production` connection was authorized; administrator
  access and anonymous published reads were verified without changing visibility.
- Initial administrator account (one editor is sufficient); actual phone/browser
  for the acceptance test. Do not send passwords or tokens in chat.
- The intended Git remote, when repository publication is wanted.

These items do not block completing the rest of Phase 0.

## Risks and mitigations

| Risk | Current mitigation |
| --- | --- |
| GCS billing or access interruption | Keep production stable; create manifest and backup; migrate delivery to Sanity |
| Missing or malformed legacy URLs | Validate every asset and emit a blocking report |
| Duplicate slugs | Require approved canonical slugs; never resolve silently |
| Very large galleries | Prove lazy loading/performance with 89, 176, and 201-image cases (all measured by 2026-11-02) |
| Raw HTML in legacy content | Convert to Portable Text and allow-listed marks |
| Legacy prices leak publicly | Omit price fields and add source/render verification checks |
| Duplicate imports | Deterministic IDs, checksums, dry-run, checkpoints, and idempotent mutations |
| Regression in modal UX | Intercepted routes plus Back/Forward/direct-load browser tests |
| Framework API drift | Use the installed Next.js 16 documentation before implementation |

## Repository observations

- The 2026-10-10 review found an existing modification to legacy
  `data/catalog.json`; it was not written by this migration task and remains
  untouched. The legacy repository is read-only for this work.
- `rbells_policandre` is a Git repository; the prototype is committed on branch
  `prototype/mobile-publishing`, pushed to the private
  `oneonekworks/premiumbells-policandre` (2026-11-02).
- Sanity frontend dependencies, typed queries, and temporary noindex prototype
  routes are now installed. Schema ownership is in `../studio-premiumbells`.
- `../studio-premiumbells` is a separate Git repository on `main` with an
  initial commit, pushed to the private `oneonekworks/studio-prembells`
  (2026-11-02).
- As of 2026-10-24 the default Turbopack production build passes; the earlier
  `--webpack` workaround is no longer required.

## Change log

### 2026-12-13 (Netlify badge hidden, trial)

- Netlify injects a "Powered by Netlify" badge on the production site of free-plan
  accounts only (`/.netlify/scripts/hud?variant=public`, `data-account-tier="free"`;
  branch previews have none). It cannot be hidden from Netlify's settings on the
  free plan. User's decision: hide it with CSS for a few days as a trial
  (`#nl-badge-frame { display: none !important; }` at the end of `app/globals.css`),
  knowing it goes against Netlify's free-plan terms. The script stays. If Netlify
  objects: delete that rule or upgrade the Netlify plan.

### 2026-12-13 (Cookie card, form messages, outlined header phone)

- Cookie note v2 (`components/site/cookie-consent.tsx`): a small white card
  ("Acceptați cookie-uri de analiză?" + "Ne arată ce pagini vă sunt utile. Fără
  reclame. Detalii"), Refuz and Accept side by side at equal size, a soft rise-in.
  Still bottom-left on desktop: Netlify's free-plan badge (injected by Netlify,
  cannot be hidden on the free plan) holds the bottom-right. It now appears ~0.6 s
  after the first gesture ends (pointerup / keyup / scroll), never on pointerdown,
  so it cannot slide under a click in progress (the map filter test caught it).
- Offer form: Romanian messages under the fields instead of the browser's English
  bubbles (name missing, phone missing or under 9 digits, email malformed), focus
  on the first one, cleared as soon as the field is fixed; placeholders "Prenume
  și nume" and "07xx xxx xxx". Optional fields keep "(opțional)"; required ones
  stay unmarked.
- Header phone: outlined teal pill with a phone icon (the Works page style) on
  every page, the round phone button too, so filled teal stays for "Cereți o
  ofertă".
- Not changed: the Netlify Forms notification email (plain text, Netlify's own
  unsubscribe line) cannot be styled in Netlify; a custom email needs a function
  and a mail service (separate session).

### 2026-12-12 (Bell tables without the placeholder note; footer credit from the CMS)

- `/servicii/clopote` and `/servicii/clopote/fara-balans`: the size table's group
  rows no longer show "[Potrivit pentru: de la client]". A group note appears only
  when the bell page has one in Sanity (`sizes.groupNotes`).
- Footer credit: the line is the site settings text as written (now "Realizat cu ♥
  pentru Premium Bells"); the name and its link show only when "Nume" (and
  "Adresă web") are filled in. Only with no text at all does it fall back to
  "Realizat cu ♥ de 11k.io". The Studio's field description still says empty
  fields keep "de 11k.io"; correct it on the next Studio change.

### 2026-12-12 (GA4 on the preview; offer requests counted as leads)

- GA4 property created by the user ("Generate leads" + "Understand traffic"); the
  measurement ID is in Netlify as `NEXT_PUBLIC_GA_ID` (not marked secret: it is
  public and ships in the page). The site uses gtag directly, so the Google Tag
  Manager container (`GTM-…`) Google also offers is not needed.
- A sent offer request fires the GA4 `generate_lead` event (`form_name: oferta`,
  `components/site/offer-dialog.tsx`), only for visitors who accepted cookies.
  To do in GA: Admin → Events → mark `generate_lead` as a **Key event** once it
  has appeared (after the first test request).

### 2026-12-06 (Uși: sharper hero insets)

- User's photos: the two small cards over the Uși hero photo now show the
  tympanum (Mântuitorul pe Mahramă between two angels, cropped in Sanity to the
  arch) and Sfântul Antonie de la Pecerska in relief on a door leaf, in place
  of the older shots (the second showed people at the door). Titles and lines
  unchanged. Written to Sanity with `scripts/v9-usi-insets.mts` (files in
  `.migration/uploads/usi-insets/`; a third photo, Sfântul Teodosie, is kept
  there as an alternative for the second card).

### 2026-12-06 (Home map: Italy instead of Belgium)

- User's note: the map story named Belgium, where there is no work yet, and
  showed a placeholder card there. Italy (Chiari, Brescia) has one.
- `mapCountries` is now RO, MD, ES, IT, GR: the list over the Atlantic and the
  phone chips show Italia (1, links to `?tara=it`), and the card above Chiari
  is the real work (it opens its panel). The card sits where Belgium's did
  (slot 54% / 10%), with a short leader down to the dot.
- The three drawings in `public/maps` outline Italy (Natural Earth 1:50m, ISO
  380, same projection) instead of Belgium. `scripts/extract-europe-map.mjs`
  notes that re-running it would bring Belgium back.
- On the home map the ITALIA label sits in the Ligurian Sea (690, 432), since
  the Argeș and Târgoviște cards cover the middle of Italy. The Works map keeps
  its label on land and no longer labels Belgium.
- The lead under the title ("…Spania, Belgia și la Muntele Athos.") is Sanity
  content: `scripts/v9-home-map-italy.mts` changes Belgia to Italia (dry run
  checked; `--write` waits for the user's go-ahead).
- Checked on a production build at 1440 and 375; browser suite as before.

### 2026-12-06 (Hero figures: a tidy counter instead of the rolling strip)

- User's note: the digit roll looked distorted, with digits passing far above
  and below the number. Cause: Cormorant's old-style digits are small (1, 2)
  but some rise (6, 8) or drop (3, 4, 5, 7, 9), so a rolling strip needs a
  window about three times a digit's height; tightening it and adding soft
  edges still showed two cut halves mid-roll.
- Now each figure counts up on its own line (00, 01 … 72), fast then slowing,
  the last count at about 1.4s; each digit that changes rises 0.22em as it
  fades in. One Web Animation per digit on `::before`, animating `content`
  (keyframes built in `components/site/motion-script.tsx`, `ticks()`);
  `roll-number.tsx` renders `data-d` only. Browsers that cannot animate
  `content` show the final digit with the same soft rise. Text, layout,
  no-script and reduced-motion behaviour are unchanged.

### 2026-12-06 (Offer dialog: the photo as candlelight)

- User's note: the chandelier behind the "Cereți o ofertă" title looked
  unclear, a bit eerie. Sharp at 14% its fine detail read as a grey ghost.
  Now the same photo is blurred (12px), warmed (saturate, sepia) and
  multiplied into the ivory at 50%, so only its candle lights remain as a warm
  glow behind the title; it still dissolves before the fields. The zoom sits
  inside a clipped frame (no sideways scroll). The "Despre" chip is white on
  the warm ground instead of the cool band grey. Also tried: a small sharp
  round photo (read like a contact person) and no photo (clean but cooler).

### 2026-12-06 (Hero figures roll like a mechanical counter, on scroll)

- User's request: the figures under the home hero (12 · 72 · 5) counted up
  during the intro, but on desktop they sit below the fold, so nobody saw it.
- They now animate when half of the row is in the window (once): each digit
  rolls up its strip from 0 like a mechanical counter, the last digit of a
  two-digit number going round once more (72: the 2 spins 12 steps), 1.4s
  `--ease-light`; the three figures follow 150ms apart and rise in.
  `components/home/roll-number.tsx` (server) draws each digit's strip with CSS
  (`.roll-digit::before`, `content: attr(data-seq)`), so the text stays "72"
  for readers and search and the final layout is the old one; the roll is a
  Web Animation on `::before` started by `components/site/motion-script.tsx`
  (`[data-roll]`). Without scripts or with reduced motion: the numbers just
  stand. Replaces `count-up.tsx` and the intro's figure fade.

### 2026-12-06 (Bell table hover preview, Blog title, warmer offer dialog, a bell height typo)

- User's requests after trying the motion preview:
  - Fără balans: the set miniatures were squashed and Set 3 showed a spike.
    Cause: content, not code. The 160 kg row of the size table had a height of
    660 cm (the copy deck has 66), and the miniatures share one scale.
    `scripts/v8-bell-row-height.mts` lists rows taller than twice their
    diameter and sets that one to 66 cm (dry run by default; `--write` only
    with the owner's OK).
  - Bell size guide (`components/services/bell-guide.tsx`): with a mouse,
    pointing at a table row or a set previews it in the left panel; a click
    keeps it, and leaving the table or the set list goes back to the kept one.
    Touch is unchanged (tap to choose). Previews are not announced to screen
    readers; a click is.
  - Blog: the featured post's title no longer underlines on hover (the post
    cards lost it earlier today).
  - "Cereți o ofertă" (`components/site/offer-dialog.tsx`, `.offer-dialog`
    in globals.css): an ivory sheet with the hero's gold and teal glows and
    the Policandre cover faded to 14% behind the title only (the fields stay
    on white). It fades and rises 16px in (phones: slides up 48px as a sheet)
    while the page dims and blurs slightly; it closes quicker. Reduced motion:
    fade only.

### 2026-12-06 (Motion: quiet entrances, the home intro, the map story)

- User's request: the site moved only on hover and sections just appeared.
  After a demo of five options the user chose 1–4 (the card-to-page view
  transition is left for a second step; React's `ViewTransition` ships in this
  Next, so it is feasible).
- Quiet entrance everywhere (`components/site/motion-script.tsx`, an inline
  script first in `<body>`): kickers, section titles, the lead under a title,
  break-out cards and `[data-reveal]` rise 14px (10px on phones) and fade in
  once as they enter the window, 700ms `--ease-light`; things that enter
  together follow 60ms apart (at most six). Card photos, work tiles and the
  service hero photo (`[data-settle]`) settle from 1.04 to 1, scale only.
  The hidden start is a paused Web Animation, so nothing is hidden without the
  script, React sees no changed attribute, hover lifts keep working, and
  printing finishes everything. Dialogs (project panel, lightbox, menus) keep
  their own motion. Not CSS `animation-timeline: view()`: it follows the scroll
  position, so content would hide again when scrolled back.
- Home intro (globals.css "Home intro", once per tab session): kicker, the
  material words 100ms apart with one gold gleam across them (a light layer
  over the text gradient), the teal line, the photo slices rising into their
  slanted frames left to right, labels, then the figures rise and count up
  (`components/home/count-up.tsx`; the final number keeps the width, and the
  text stays the final number for readers and search). Pure CSS, so it ends on
  the elements' own styles even without scripts. The first slice rotation waits
  until 3.2s while the intro plays.
- Home map story: the wide map fills in country by country (Romania's pins
  70ms apart, then Moldova, Greece, Spain, Belgium), each dotted leader fading
  in after its pin, once a third of the map is in view; on phones the pin rail
  cards enter as they are swiped in.
- Reduced motion: fades only, no intro, no settle, no count-up.
- Note: the hero photos now fade in about 0.6s after load, which moves the
  measured largest paint of the home page later by about that much.

### 2026-12-06 (Post cards: no underline on hover)

- User's request: the "Din jurnal" cards on the homepage underlined the title on
  hover. Removed in the shared card (`components/blog/byline-card.tsx`), so the
  Blog list and "Citiți și" match: hover now only lifts the photo and fills the
  tray white. Checked on a production build.

### 2026-12-06 (home hero: photos lead again)

- User's feedback: after the scale-down the photo strip (1280×~480) looked small
  next to the 88 px headline. Desktop now: strip 1408 wide again, height
  `clamp(420px, 100svh − 23.5rem, 640px)` (619 at 1728×995 with ~20 px under it,
  640 on taller screens, 424 at 1440×800); the italic second line 0.64em → 0.5em
  (56 → 44); gaps a little tighter. The 88 headline is unchanged. The three figures
  sit just below the first screen again. Phones unchanged; suite unchanged.
- Considered and not done: fading the photo top under the headline (gold words on
  gold photos lose contrast, the strip is interactive and rotates). An ambient glow
  behind the headline, tinted by the open slice, stays an option.

### 2026-12-06 (Privacy page, cookie note, Google Analytics 4 behind consent)

- New page `/confidentialitate` (`app/[lang]/confidentialitate/page.tsx`), Romanian
  only (the English URL shows the Romanian text, `lang="ro"`): operator from the
  site settings (legal name, CUI, Reg. Com., `address`, else the showroom), the
  offer form (name, phone, optional email and message, via Netlify Forms, used only
  to answer), phone and email contact, GA4 cookies only after Accept, hosting logs,
  the visitor's rights and ANSPDCP. **The legal wording is a draft** for the user
  (ideally a lawyer) to review: legal bases, 12-month retention, the Netlify
  transfer wording. A "Ciornă" note shows on every non-indexable build and goes
  away at launch (`NEXT_PUBLIC_SITE_INDEXABLE=1`). A button on the page reopens
  the cookie note to change the choice.
- Linked from the footer legal bar ("Confidențialitate", phones under the legal
  line) and from the offer form's consent line ("Detalii", new tab so the form
  keeps its text).
- Cookie note (`components/site/cookie-consent.tsx`): one glass line, "Acceptați
  cookie-uri de analiză? Detalii · Refuz · Accept", shown on the first scroll,
  tap or key; bottom-left on desktop, on phones it rises above the bottom bar
  (`data-bottom-bar` on `bottom-bar.tsx`), hidden while a dialog is open. The
  choice is kept in localStorage (`pb-consent`). Consent Mode v2 defaults are all
  denied; Accept grants `analytics_storage` only (ad signals stay denied) and only
  then loads gtag.js. Decline (or a later change to Refuz) denies again and clears
  the `_ga` cookies. Never loads on localhost / 127.0.0.1.
- GA4 measurement ID: `NEXT_PUBLIC_GA_ID` (in `.env.example`). Unset = no note and
  no analytics. Set it in Netlify's environment for the context that should
  track, then rebuild. Not yet tested against a real GA4 property.
- Verified on a production build (test ID, port 3102): desktop and phone, Accept
  writes the choice and the consent updates with no Google request on localhost.
  Browser suite: 74 passed, 4 skipped, 2 known failures (`shell.spec.ts:96`).

### 2026-12-06 ("Cereți o ofertă" opens a short request)

- User's request: the offer buttons only jumped to the footer. Now every link to
  `#oferta` opens one site-wide request window (`components/site/offer-dialog.tsx`,
  native `<dialog>`, mounted in `app/[lang]/layout.tsx`): centred on desktop, a
  bottom sheet on phones; Escape, the ×, or a click outside closes it. Without
  JavaScript the links still land on the footer offer column.
- Pre-filled subject: the link's `data-offer-subject`, joined to the page's
  `data-offer-context` (service hero title), e.g. "Uși · Maica Domnului a Semnului,
  3,0 m", "Clopote cu jug · 420 kg", "Policandre · Curtea de Argeș" (Project panel,
  which closes first). Removable by the visitor.
- Fields: name and phone (required), email and message (optional), the subject and
  the page URL (hidden), honeypot `bot-field`. The call number stays on top.
  Footer offer column: new "Trimiteți o cerere" button.
- Netlify Forms (Next.js runtime v5): `public/__forms.html` declares form `oferta`
  for detection; the dialog POSTs url-encoded to `/__forms.html`. Keep the field
  names in both files in step.
- **To do in the Netlify UI** (not code): Forms → enable form detection, then
  redeploy; Forms → `oferta` → submission notifications → email: the developer's
  address while testing, clopote.dl@gmail.com at launch. Submissions can only be
  tested on a deploy (local POSTs to the static file don't reach Netlify).
- Open: a privacy policy page; the consent line now only says the data is used to
  answer the request. One browser test added (opens with subject, posts, thanks).

### 2026-12-06 (Uși: a door click brings its details into view)

- User asked about switching the model on hover; decided against it (the model
  block is below the screen, the pointer crosses other doors, the block changes
  height). Instead, on desktop a click scrolls smoothly to the model block when less
  than 160 px of it shows (the door names stay visible above it); no scroll when it
  is already in view, none on phones, instant with reduced motion. Hovering a door
  now also underlines its height. `?model=` is still replaced on each choice.

### 2026-12-06 (Servicii menu opens on hover)

- User's request. With a mouse only (touch and keyboard unchanged): opens after the
  pointer rests 150 ms on "Servicii" (passing over it does nothing), closes 300 ms
  after leaving the button and the panel (a diagonal move into the panel keeps it).
  A click still toggles; a click on a hover-opened menu pins it open until a click
  outside, Escape or a navigation. Checked in Chrome: pass-over, rest, diagonal,
  leave, pin, click outside, Enter / Escape, click toggle, navigation.

### 2026-12-06 (roomier Servicii mega menu)

- User's feedback: the desktop mega menu felt crowded. Cause: ~165 px of text per
  row, so full service titles wrapped to 2–3 lines and the hints were cut ("…").
- Desktop menu rows now use the service's short name (`shortName`, as the home
  cards; the phone menu keeps the full title), hints wrap to 2 lines instead of
  truncating, rows 8 apart, columns 24–28 apart. From 1440 wide the panel is 1328
  (64 wider than the header pill on each side); below that the "Toate lucrările"
  card is 200 instead of 248. Height at 1728: ~530 → 445. Browser suite unchanged.

### 2026-12-06 (fix: Works filter lines 56 px wide)

- Bug from 02cb9ee: the new spacing token `--spacing-block` made Tailwind generate
  `.inline-block { inline-size: 3.5rem }`, so every `inline-block` element (the bars
  before the Works filter names among them) became 56 px wide. Renamed the token to
  `--spacing-stack` (`lg:mt-stack`, `lg:gap-stack`); bars are 16 px again.
  Lesson: a `--spacing-*` name must not match a utility word (block, inline, full…).

### 2026-12-06 (less space under the service page tops)

- Service heroes on desktop: bottom padding 96 → 56 (`lg:pb-14`), so the next
  section's title shows on the first screen at 1728×995. The two "tight" heroes
  (Clopotar electronic, La comandă) keep 80: their photo and inset cards hang lower.
  Nothing clips (24–56 px left under the lowest inset card). Uși doors already sit
  40 under the title (`--spacing-head`); no further change there. Phones unchanged.

### 2026-12-06 (original title sizes back, tighter spacing kept)

- User's decision: the smaller titles lost the magazine feel; the real cause of the
  scrolling was empty space, not type. All display sizes are back to the design:
  hero 88, section 64, statement 46, figure 64, service H1 104 (`--text-title`),
  La comandă 132, Recondiționare 88, Automatizări 92, Jurnal 116, article 72, home
  slice titles 76, Despre noi key words 44. The `keep-scale` exception is gone
  (no longer needed).
- Kept from the scale-down: section padding (88 / 96), title → content 40, block →
  block 56, hero photos tied to the window (now `100svh − 32rem`, 1280 wide) so the
  88 headline, photos and figures still fit at 1728×995 (figures end at 981), and
  the article cover tied to the window.
- Phones unchanged; browser suite unchanged.

### 2026-12-06 (desktop spacing inside sections, page-by-page audit)

- Audit at 1728×995 of every page type: section padding was already even (88);
  the gaps inside sections were not (title → content 56–72, block → block 72–96).
- New spacing tokens, desktop only: `--spacing-head` 40 (section title and its lead
  → content) and `--spacing-stack` 56 (between blocks inside a section), used as
  `lg:mt-head` / `lg:mt-stack` / `lg:gap-stack` in service blocks, the model
  catalogue, bell guide, Clopotar flow, Automatizări, Iconostase, Uși, Recondiționare
  stages (88 → 56 apart), the article's "Citiți și" and the 404.
- Article: the cover photo height follows the window
  (`clamp(360px, 100svh − 27rem, 600px)`), so title and photo fit one screen.
- Tried 5 model columns on Policandre (page 7983 → 7053); the user chose to keep 4.
- Phones unchanged; browser suite unchanged (72 passed, 4 skipped, 2 known failures).

### 2026-12-06 (desktop scale-down, second step: one section per screen)

- User's feedback: the first step was too mild on their screen (about 995 px of
  page height at 1728 wide). Goal agreed: short sections fit one screen and you
  scroll between them; long ones (Serviciile noastre, the Clopote size table) may scroll.
- Tokens, desktop caps: hero 72 → 64, `--text-title` 84 → 76, section 52 → 48,
  `--spacing-section` 120 → 96, `--spacing-section-page` 104 → 88.
- Home hero: photo strip 1280 → 1152 wide, height `clamp(380px, 100svh − 29rem,
  520px)`, so headline, photos and the three figures fit at 995 tall (976) and
  scale down on shorter screens. Services: grid 1056 → 960, lead on one line, tighter
  card text. Map story: outer padding 56, now 968 tall at 1728 (map and cards still
  kept at their size). Fits one 995 screen: hero, map, Despre noi, Director,
  Ascultați, Din jurnal. Phones unchanged (same page heights); browser suite unchanged.

### 2026-12-06 (desktop scale-down, section by section)

- User's request: on a 16" MacBook at 100% the site felt zoomed in; at 80% most
  sections looked right, but Cataloage and the home map looked better at 100%.
  Audited every page type at 1728×1117 (and 1512, 1440, 1920, phone 375) at 100%
  and 80%; the user approved the per-section plan from before/after pictures.
- Tokens (`app/globals.css`, desktop caps only, phones untouched): hero 88 → 72,
  page 132 → 104, new `--text-title` 84 (service, Jurnal and 404 H1, were 104–116),
  section 64 → 52, statement 46 → 38, figure 64 → 52; `--spacing-section` 160 → 120
  and `--spacing-section-page` 136 → 104, now used as `lg:py-section(-page)`.
- Home: hero photo strip 1408 → 1280 wide, height follows the window
  (`clamp(440px, 100svh − 25rem, 560px)`, was up to 640) so headline, photos and
  figures fit one screen at 1117 tall; slice titles 76 → 60. Services grid capped at
  1056 with smaller gaps; Despre noi, Ascultați and Din jurnal get less padding;
  journal cards at page width (1248).
- Kept close-up on purpose: Cataloage (unchanged sizes) and the map story
  (`keep-scale` utility keeps its 64 title; only its outer spacing tightened).
  Works wall unchanged (edge to edge, same size at 80%), header unchanged.
- Service pages: H1 104 → 84 (La comandă 132 → 104, Recondiționare 88 → 72,
  Automatizări 92 → 74), less space under the hero and between sections.
  Blog list H1 116 → 84, article H1 72 → 60, 404 H1 104 → 84.
- Page heights at 1728: home 8267 → 7553, Clopote 6305 → 5981, Jurnal 2306 → 2147.
  Browser suite unchanged (72 passed, 4 skipped, 2 known Google Maps failures).

### 2026-12-06 (Romanian-only launch)

- User's decision: English stays hidden until its content is ready.
  `NEXT_PUBLIC_SITE_ENGLISH` (off unless set to 1) hides the RO / EN switch in the
  header, the phone menu and the footer, and leaves English out of the sitemap and
  the hreflang alternates. `/en` pages still render if typed in, but nothing links
  to them. To turn English on: set the variable to 1 and rebuild.

### 2026-12-06 (bell types checked against the photos)

- User's request: the Cu jug / Fără balans filters mixed both kinds. Every bell
  work's photos were reviewed; `scripts/v8-bell-types.mts` set 13 works (10 untagged,
  3 with both kinds now ticked both). Now 22 cu jug, 21 fără balans; 4 stay untagged
  (photos do not show the hanging): Ziua Crucii, Roșu Chiajna, Catedrala Giurgiu,
  Schitul Putna. Export before the write:
  `.migration/backups/production-2026-12-06-before-bell-types.tar.gz`.

### 2026-12-04 (Uși, and the Accesorii category)

- The Works filter "Iconostase și uși" reads "Uși" until there is an iconostasis
  work (user's request; the craft value stays `iconostase-usi`).
- New craft `accesorii` on the site and in the Studio schema (not deployed). Its
  filter button shows once its category is published.
- First work: the stair-carpet fixings at the Patriarchal Residence, Bucharest
  (folder 75; 12 of its 14 photos). `scripts/v8-accesorii.mts` created the category
  and the work as drafts; both were published on 2026-12-06 (user's OK). Export before the write:
  `.migration/backups/production-2026-12-04-before-accesorii.tar.gz` (no image records).

### 2026-12-04 (Works filter bar leads, quiet menu)

- User's request: on Lucrările noastre the menu looked more important than the
  filters. From 1200 px the categories, search and Galerie / Hartă are one white
  bar (64 px, `shadow-e2`, 17 px semibold names) at 96 px from the top; phones and
  tablets get larger category chips. Clopote and its bell types share a soft grey tray. The wall starts where it did.
- The menu has a quiet variant there only (`works:` in `globals.css`, on when the
  page has `#lucrari-filtre`): no pill on desktop, a lighter shadow below 1200 px,
  an outlined phone button. Every other page keeps the normal menu.

### 2026-12-04 (Project panel opens on the click, v6.3d)

- User's request: no sign of a click for the second the server needs. Every link
  that opens a work contains `PanelOpening` (`components/works/panel-opening.tsx`):
  the panel's frame opens at once with the clicked card's photo and name, and the
  real panel takes its place when it arrives. ×, Escape or a click outside cancels.
  Anterior / Următor fade the shown work while the next one loads. A new link to a
  work needs `<PanelOpening />` inside it.
- Tried in between and dropped the same day: blurring the clicked photo until the
  panel arrived (looked cheap on soft or low-resolution covers).
- Why the first version of the frame flickered: the card shows the work's cover,
  but the panel only led with the cover when the cover was not also in the
  gallery; otherwise it led with the gallery's first photo, so the photo changed
  when the work arrived. Fix (`project-panel.tsx`): the cover always comes first
  and appears only once; the gallery follows without it.
- Polish: the frame's photo placeholders are a soft tint on the band (were white
  boxes), the pulse is slower (1.8 s) and off with reduced motion; the panel's
  sharper lead photo fades in (200 ms) over the card's photo (`.from-opening`,
  `SanityImage` gained an optional `onLoad`).
- Cards with a cropped photo (services, home, map, blog) pass it to the frame as
  `<PanelOpening photo={…} />`, which loads it whole, so the picture does not zoom
  when the details arrive. The home map's cards no longer scroll the page to the top.
- Checked on the production build, desktop and phone, on a slowed connection: same
  photo before and after, cancelling, Anterior / Următor, reduced motion. Browser
  tests: 72 passed, 4 skipped, the 2 known footer failures.

### 2026-12-04 (sitemap, robots, sharing metadata)

- `app/sitemap.ts` (92 published pages; leaves out `noIndex` documents) and
  `app/robots.ts`. Category pages and `/blog` have a sharing image; a work
  without a text gets a description from its facts; the English placeholders
  (`/en`, `/en/our-work`) are always noindex.
- Launch switch: `NEXT_PUBLIC_SITE_INDEXABLE=1`, read at build, only on the
  production host of www.policandre.ro. Unset (today, previews, branch deploys)
  the whole site stays noindex and `robots.txt` does not name the sitemap.
- Checked on the production build with the switch on (every sitemap URL: 200,
  self-canonical, description, sharing image) and off (noindex); browser tests
  unchanged (72 passed, 4 skipped, the 2 known failures).
- Open, content: the Policandre works category has "noIndex" on in the Studio, so
  `/lucrarile-noastre/policandre` would stay out of Google after launch; the
  works categories share one description until they have their own.

### 2026-12-04 (Next.js 16.4.6)

- Next.js and `eslint-config-next` 16.4.3 → 16.4.6 (user's decision): clears the
  seven moderate advisories (fixed in 16.4.5). Production build, lint and unit
  tests pass; browser tests 72 passed, 4 skipped, 2 failed, the same as before
  the update (`shell.spec.ts:98` expects a google.com/maps link, the footer now
  has a maps.app.goo.gl one). `npm run typecheck` still reports two older errors
  in `scripts/v8-usi-models.mts`.

### 2026-12-03 (prices allowed, Cataloage on)

- No rule constrains prices any more (user): the no-prices rule was about the
  legacy catalogues' outdated prices. Studio `3355aca` removes the V8.0 price
  validation and the catalogue's page-by-page gate (now „Afișat pe site”,
  default on); the site lists every catalogue not switched off. Home
  `catalogues.enabled` set to true (export
  `.migration/backups/2026-12-03-before-catalogues-on.tar.gz`); both PDFs show.
  Rule rewritten in content-model.md (*Prices*), rules.md, design-plan.md,
  migration-plan.md, rebuild-brief.md. Studio deployed 2026-12-03.

### 2026-11-29 (new works 2026, published)

- 11 clear works from `lucrari noi PB 2026` published as `new2026-<id>`
  (201 photos, ≤ 21 each, Romanian alt, provisional titles and summaries);
  Italy (IT) added and GR relabelled “Grecia” (Studio `6ef1aba` deployed).
  Export before the write: `.migration/backups/2026-11-29-before-new-works-2026.tar.gz`.
  Details and what is open: [new-works-2026-plan.md](new-works-2026-plan.md).

### 2026-11-24 (new works 2026, parked)

- Scanned the 16 folders in `2026+ assets/lucrari noi PB 2026`; plan,
  inventory and client questions in [new-works-2026-plan.md](new-works-2026-plan.md).
  Parked until the client answers. No Sanity write. Added
  `scripts/contact-sheets.mjs` (sampled contact sheet per work folder).

### 2026-11-23 (v6.3, V8.2 Works)

- Local commits (not pushed): `6d26c00` design export (CHANGES-v6.3 §3–5,
  boards), `e5c0c8a` Works wall (§4), `8cc24e0` fixed top shelf (§5). No
  Sanity write. Notes in [design-plan](design-plan.md) under V8.2.
- Covers: read-only query of the published set; contact sheet in
  `.migration/works-grid-covers.html` for the user's review (no hotspots set;
  16 low-resolution covers).
- Later the same day: no “Toate” on Works (client), Works opens on
  Policandre (CHANGES-v6.3 §6, design-plan V8.2b).
- `next build` again stopped once with the security notice; a retry passes;
  the upgrade was not run.

### 2026-11-17 (design v6, phase V1)

- Local commits on `prototype/mobile-publishing` (not pushed): `638886c` tokens,
  breakpoints, fonts · `2ee51cd` primitives + `/v6` preview · `4641ccc` header,
  mega menu, mobile menu, bottom bar · `81a8fb6` footer v6.2 · `a072d3d`
  Lightbox v6.2 · `2685335` story hero + quiet offer · `0912aed` specs and a
  header click fix. No Sanity change.
- Checks on a production build: lint, typecheck, 43 unit tests; browser 58
  passed, 22 skipped (they need the test documents, as before). Each piece was
  compared with its board at 1440 and 390 in the browser pane.
- `/v6` shows the shared pieces in isolation; it is only built with
  `DESIGN_PREVIEW=1` and is a 404 otherwise (checked).
- Placeholders until V2: footer showroom (board address, `[fotografie]`) and
  response time (`[X] zile lucrătoare`); mega-menu names wrap until `shortName`.
- `next build` sometimes stops once with a Next.js "known security
  vulnerability" notice suggesting `next upgrade --agent=security`; a retry
  passes. The upgrade was not run (user's decision).

### 2026-11-17 (design v6 locked)

- Design v6 "Clarity" locked as v6.2 release candidate on the canvas
  (https://claude.ai/artifact/43jzYBJXgk8j9jK9uRcZKF, page "v6 · Clarity").
- Handoff package written to `docs/design/clarity-v6/` (rules, routes,
  foundations, tokens v6.2, components, pages, content model, open
  questions, copy per page, asset list, 43 board sources, footer, map tool).
- `docs/design-plan.md` rewritten as the v6 plan (phases V0–V7; Patina plan
  kept below as history); `docs/design-schema-proposal-v6.md` drafted (needs
  reconciliation with the Studio and approval); `docs/url-map.md` gained a v6
  section; banners on `design-handoff/`, `design-schema-proposal.md`,
  `design-foundations.md`, `content-model.md`, `architecture.md`, phase 6/7
  plans; price rule in `rebuild-brief.md` updated (prices only in the
  Policandre catalogue).
- No code, schema or content changed. Not committed (the commit is the
  user's).

### 2026-11-05 (Phase 7 step 11, close-out)

- `lib/site.ts` keeps only the canonical `url`. The header, footer, logo
  text, home metadata and the service contact box ("Cereți o ofertă")
  read company facts from `siteSettings` through `getShell` (now cached per
  request). Before, the service contact box and the logo read the
  constants, so a phone or e-mail change in the Studio would not have
  reached them. A missing `siteSettings` or empty required field now stops
  the render with a message naming the field (the Studio cannot delete or
  unpublish the singleton).
- The `home.*` dictionary strings and `HomePlaceholder` stay: they are the
  `/en` home page until English copy exists (decision 12, which the plan's
  close-out line did not account for). Comments say when to remove them.
- Docs: URL map (home and blog rows built and published; blog redirects),
  content model, design foundations, handoff (Phase 7 done, Phase 8 next),
  migration plan (Phase 7 checklist; catalogue PDFs and the YouTube play
  buttons wait for the user), this file's header.
- Lint, typecheck, 43 unit and 34 migration tests, build; browser suite on
  the production build: 54 passed, 22 skipped, 0 failed; the service
  contact box shows the phone and e-mail from Sanity.
- With the user's go-ahead: export
  `production-2026-11-05-before-legacy-unset.tar.gz` (144 documents), then
  the unused `legacy` field unset on the published `siteSettings` and
  `navigation`. Studio validation: 0 errors; 3 warnings left, all
  "split the specification" hints on Phase 5/6 records. A signed
  revalidation of `sanity:global` was sent to the hosted preview (200).

### 2026-11-05 (Phase 7 step 10, export)

- Review route: the site has no draft mode (published perspective, no
  token), and the hosted preview (`0c3b6ea`) does not query `homePage`,
  `blogPost`, `person`, `testimonial` or `audioFeature`. So the drafts are
  published first and reviewed on the local production build; nothing
  changes on the hosted preview until a push.
- With the user's go-ahead: export
  `.migration/backups/production-2026-11-05-before-phase7-publish.tar.gz`
  (144 documents, no assets, the 7 drafts included).
- With the user's go-ahead: published as the Studio does (references with
  `_strengthenOnPublish` made strong, drafts removed), in two transactions:
  author, testimonial and audio first, then `homePage` and the 3 posts. No
  drafts left in the dataset.
- `sanity documents validate`: 0 errors; 7 warnings, all known (the
  `legacy` field on `siteSettings` and `navigation`, left for close-out,
  and three "split the specification" hints from Phase 5/6).
  `verify-migration`: global 3/3, home 1/1, blog 3/3 published and ok.
  `verify-no-prices`: 0 errors (the 5 known "pret" filenames).
- Local production build (port 3101): lint, typecheck, 43 unit tests and
  build pass; signed revalidation sent for `blogPost`, `homePage`,
  `person`, `testimonial` and `audioFeature`. The home and blog specs
  asserted the deleted test documents' wording; they now check the
  published content by shape (section order with „Dăngăt pascal”, posts
  newest first, metadata present, the about poster without a play button
  until the video is on YouTube). Full browser suite: 54 passed, 22
  skipped (the service and article-block tests that need test documents,
  the mobile menu on desktop), 0 failed; the price crawl passed on `/blog`,
  each article and every service page, desktop and mobile.
- Screenshots of `/`, `/blog` and the 3 articles at 390, 768, 1280 and
  1440 px shown to the user with the review items (all 200, no horizontal
  scroll). Noticed: the Putna cover and the first body photo are two
  near-identical shots of the same bells (different assets); left as is.
- The user reviewed the screenshots ("all looks fine"), confirmed the review
  items as they are, and pushed `5d2fea7`; Netlify deployed it. Hosted
  preview, light check at the user's request (no browser suite): `/`,
  `/blog`, the 3 articles and `/en` 200 with no price in the HTML, `/en/blog`
  404, `/blog2` and `/blog/raport-18-ianuarie-23` 308 to their targets. The
  user's Lighthouse run on `/`: performance 97, accessibility 100, best
  practices 100, SEO 66 (the preview is `noindex, nofollow` on purpose and
  has no `robots.txt`; that belongs to the SEO baseline). Step 10 done; next:
  step 11 (close-out).

### 2026-11-05 (Phase 7 step 9, drafts)

- With the user's go-ahead: `migrate-content --collection global`, `home`,
  `blog` with `--write`: 7 drafts created (author, testimonial, audio,
  homePage, 3 posts). `verify-migration` 7/7 match (blog block counts and
  image order); `verify-no-prices` 0 errors.
- `sanity documents validate` found, in the new drafts:
  1. `legacy` on person, testimonial, audioFeature and homePage, which have
     no such field (warning). Cause: the write step added `legacy` to every
     document. Fixed: only documents that carry provenance get it, and the
     testimonial and audio no longer set it. (siteSettings and navigation,
     published in step 4, have the same warning; left for close-out.)
  2. „Referenced document must be published” on homePage and the 3 posts:
     they point at the author, testimonial and audio drafts. Clears when
     those are published first in step 10.
  3. The Putna video had no title (warning). The seed now gives it one,
     from the YouTube title; other videos default to „<title> – video”.
- After the fix the dry run plans 5 updates (author, testimonial, audio,
  homePage, Putna) and 2 unchanged posts.
- With the user's go-ahead the 5 drafts were rewritten (2 posts unchanged).
  Studio validation now reports only item 2 on homePage and the 3 posts;
  the author, testimonial and audio are clean. `verify-migration` 7/7,
  `verify-no-prices` 0 errors.

### 2026-11-05 (Phase 7 step 9, assets)

- With the user's go-ahead: `migrate:assets --collection global|home|blog
  --write`. Uploaded 9 files with no failure: `pascal.mp3`, the portrait,
  the audio artwork, the hero, the about poster and the 3 Clopotar photos
  (the local Clopotar cover has the same bytes as photo 1, so it is one
  asset). The Putna and Drobeta photos and the Drobeta cover were reused. A
  second dry run finds every file in the checkpoint and 0 left to upload;
  the content dry runs plan 7 documents to create with no missing media.
  `verify-no-prices`: 0 errors.

### 2026-11-05 (Phase 7 step 9, first action)

- With the user's go-ahead: export
  `.migration/backups/production-2026-11-05-before-phase7.tar.gz` (144
  documents, no assets), then `home:test-docs --delete`: the test
  `homePage`, the 3 `test-phase7-post-*` posts and the test person,
  testimonial and audio, with their drafts. None remain. The `home` dry run
  now reports `homePage` as **create**.

### 2026-11-05 (Phase 7 step 8)

- Asset dry runs (`migrate:assets --collection global|home|blog`), nothing
  uploaded. 9 files to upload, 10.5 MB in all: `pascal.mp3` (8.9 MB, as it
  is), the portrait (84 KB, shared by author and testimonial), the audio
  artwork (82 KB), the hero `policandre_1.jpg` (3000×1326, 1.2 MB), the about
  poster (52 KB) and the 3 Clopotar photos (49–98 KB; the local cover has
  the same bytes as photo 1, so Sanity stores it once). Already in Sanity:
  the 6 Putna and 15 Drobeta photos (checkpoint) and the Drobeta cover.
  No image needs resizing; no new filename contains a pricing word.
- Not imported: both MP4s (decision 2, wait for YouTube), the unused
  `de-intampinare.mp3`, catalogue PDFs and covers (decision 3, section off).
- Contact sheet of the new photos shown to the user. From it, the seed's
  about poster alt is now „Clopote proaspăt turnate în turnătorie” (it shows
  a foundry, not a bell tower) and the 3 Clopotar photos have descriptions
  written from the photos (to check in step 10).
- Checks: 34 migration tests pass; content dry runs 0 errors;
  `verify-no-prices` 0 errors (the 5 known "pret" filenames stay warnings).

### 2026-11-05 (Phase 7 step 7)

- Importer for Phase 7 (dry run only; nothing written): `migrate-content`
  and `migrate-assets` take `--collection global` (person, testimonial,
  audio), `home` (`homePage`) and `blog` (3 posts). Texts for the first two
  come from the reviewed seed `scripts/config/legacy-home.json`; article
  bodies are converted from `pages/blog/*.js` by `scripts/lib/legacy-article.ts`
  (JSX read with the TypeScript parser, `{post.x}` and blog.json HTML
  resolved, any unknown element blocks the article). `siteSettings` and
  `navigation` are not imported (published by hand in step 4).
- Corrections in the seed, each listed in the report: the Raport price
  sentence („Lucrarea a inclus și proiectul…”), typos (Severinului,
  solicitați, „a fost refăcut”, „clopotelor”), the missing „ in the Putna
  psalm quote, the Putna signature moved to `source`, titles in sentence
  case, excerpts without the trailing „...”, Raport photo descriptions from
  the file names (to check in step 10). Clopotar: the MP4 and its „Video”
  heading wait for YouTube; its 3 photos get descriptions in Studio.
- "preț" and "negociabil" now block a Phase 7 record (they would reach a
  public page); references to the importer's own drafts are weak with
  `_strengthenOnPublish`; other references must be published.
  `verify-migration` covers the new collections (blog: block counts per
  kind and image order); `verify-no-prices` checks the 8 Phase 7 types
  (0 errors; the 5 known Phase 5 "pret" filenames stay warnings). PDF text
  checking is left until a price-free catalogue PDF exists (decision 3).
- Dry runs: 0 errors. global 3 to create; blog 3 to create; home
  `published-exists` while the test `homePage` is published (deleted before
  step 9). Media: Putna's 6 photos are already in Sanity; about 11 files are
  new (step 8). Block counts match the live legacy pages exactly (Putna 13
  paragraphs, 2 headings, 1 quote, 3 list items, 6 photos, 1 YouTube;
  Raport 9, 5, 0, 2, 15, 0; Clopotar 10, 3, 1, 0, 3 and 1 MP4, of which the
  MP4 and its heading wait). Side-by-side views shown to the user.
- Article page: the excerpt is no longer repeated under the title (all three
  posts start with it); the first paragraph is styled as the lead.
- Checks: 34 migration tests (4 new), 43 unit, lint, typecheck; browser
  suite on the production build 60 passed, 16 skipped.

### 2026-11-05 (Phase 7 step 6)

- Blog built from Sanity. `/blog` lists the posts in the page language,
  newest first: the newest as a wide featured card, the rest as cards (two
  columns when there are only two). `/blog/<slug>` has a breadcrumb, kind,
  date, reading time, title, summary, a byline (author photo, name, role)
  and the text source, the cover, then renderers for every `articleBody`
  block: H2/H3, quote, lists, bold/italic, external links, internal links
  to projects, services and posts (plain text when the target is not
  public), figures with captions, galleries with the lightbox, video behind
  the poster facade (or the YouTube thumbnail without a poster) and native
  audio. Then "Lucrări legate", "Servicii legate" and "Alte articole" (the
  2 newest others). Metadata from `seo`, then `excerpt`; og image the cover;
  hreflang only through `translationOf`; `BlogPosting` JSON-LD.
- "Din blog" on project pages (full page and slide-over) and service pages.
  The post card is shared with the home teaser (`components/blog/`).
- A language with no posts has no blog: `/en/blog` and `/en/blog/<slug>`
  are 404s, header and footer drop the Blog link in that language, and the
  language switcher on `/blog` points to `/en`.
- Redirects (308): `/blog/raport-18-ianuarie-23` →
  `/blog/raport-18-ianuarie-2023`, `/blog2` → `/blog` (rows in
  `tests/redirects.test.ts`).
- With the user's approval: export
  `production-2026-11-05-before-blog-test-docs.tar.gz` (144 documents), then
  `npm run home:test-docs -- --write`. Test post 1 now holds every body
  block, a source, 2 related projects and 1 related service; post 2 links to
  the first project. Existing assets reused, nothing uploaded. Still to be
  removed with `--delete` before step 9.
- Checks on the local production build (port 3102): `blog.spec.ts` 14
  passed (desktop and mobile: listing order, every article block, gallery
  lightbox, video facade, audio, related items, "Din blog", metadata and
  JSON-LD, English 404s and menus, both redirects, no prices, no horizontal
  scroll); whole suite 60 passed, 16 skipped (service test documents
  absent). Lint, typecheck, 43 unit and 30 migration tests pass.
  Screenshots of the listing and an article at 390 and 1440 px shown to the
  user.

### 2026-11-05 (Phase 7 step 5)

- Homepage built from Sanity (`app/[lang]/page.tsx`,
  `components/home/`): hero over a full photo with a gradient for legible
  text, services (the chosen ones or every active top-level service; two
  columns on phones), catalogue downloads (only `enabled` and reviewed
  PDFs, so hidden for now), testimonial, audio (native
  `<audio controls preload="none">`, duration, optional transcript), blog
  teaser (the chosen or 3 newest posts, with kind, date and reading time)
  and about (`#despre-noi`, a poster that loads the privacy-enhanced YouTube
  player or the owned `<video>` only after play, then focuses it; poster
  only without a video). A section that is off or empty is not rendered.
  All buttons go through `linkHref`. Metadata: `homePage.seo`, then
  `siteSettings.defaultSeo`, then the hero; `Organization` JSON-LD from the
  settings (constants as fallback). Until the home page is published in a
  language (English now), that language keeps the placeholder.
- Query changes: `HOME_QUERY` also filters on `_type` (TypeGen now gives one
  shape) and returns `publishedLanguages` (hreflang); blog cards return the
  text length for the reading time. `youtubeId` moved to `lib/video.ts` so
  server code can use it. `SanityImage` has a `cover` mode (fills a box of
  any shape, centred on the hotspot).
- With the user's approval: export
  `production-2026-11-05-before-home-test-docs.tar.gz` (137 documents), then
  `npm run home:test-docs -- --write` published `homePage` (test copy,
  Romanian, catalogues off) and `test-phase7-person`, `-testimonial`,
  `-audio`, `-post-1..3`. Existing photos, `set1.mp3` and a project YouTube
  link are reused; nothing uploaded. Then one approved cycle: `--hide
  audio` (the audio section disappeared, the others stayed), then audio on
  again. Delete them with `--delete` before step 9 (the importer must find
  no published `homePage`).
- Checks on the local production build (port 3101): `home.spec.ts` 12
  passed (desktop and mobile: every section in order, no prices, no
  horizontal scroll, metadata and JSON-LD, audio play/pause from the
  keyboard, video facade by Tab and Enter, `#despre-noi` anchor, English
  placeholder); whole suite 46 passed, 16 skipped (service test documents
  absent). Lint, typecheck, 43 unit and 30 migration tests pass.
  Screenshots at 390, 768, 1280 and 1440 px shown to the user.

### 2026-11-04 (Phase 7 step 4, part 2)

- With the user's approval: export
  `production-2026-11-04-before-phase7-global.tar.gz` (135 documents), then
  published `siteSettings` (company facts, phone, email, Facebook,
  Instagram, footer text, default SEO with the legacy share image
  `policandre-1.jpg`, uploaded from the GCS archive and checked: no prices)
  and `navigation` (header Servicii · Lucrările noastre · Blog with
  submenus; footer Soluții: Policandre, Clopote, Iconostase, Uși; Companie:
  Despre noi, Blog; Romanian only). The default SEO title was shortened to
  fit 70 characters ("Policandre, clopote și iconostase, produse în lumea
  ortodoxă").
- Checked in the browser on desktop and mobile: dropdown (one line per
  service after widening it; Escape closes and returns focus), footer
  columns, mobile submenu. The legal footer heading is now "Date firmă" so
  it no longer repeats "Companie".
- Browser tests on the local production build (port 3101): new dropdown
  and footer tests pass; the whole suite 34 passed, 16 skipped (service
  test documents absent), 0 failed. The dev server times out on some shell
  tests while compiling; they pass on the production build.
- Noticed, not changed: the published `portfolioPage` (edited 2026-10-25)
  titles `/lucrarile-noastre` "Policandre" with the intro "Policandre si
  candelabre lucrari".

### 2026-11-04 (Phase 7 step 4, part 1)

- The user updated the "Revalidare site" webhook filter with the Phase 7
  types.
- Header, footer and mobile menu now come from `lib/shell.ts`, which reads
  `siteSettings` and `navigation` and falls back to `lib/site.ts` and the
  dictionary labels when they are not published (or the menu is not
  published in the page language). Links are built by `lib/site-links.ts`
  (unit-tested; links to hidden or unpublished targets are dropped).
  Services and Lucrările noastre get a dropdown (separate toggle button,
  Escape, click outside and navigation close it) listing the active
  services and categories; the mobile menu lists them under their section.
  Footer columns come from the menu document; legal details, address and
  social links (now with YouTube) from the settings. Checked in the browser
  with the fallback: unchanged header and footer, no console errors.

### 2026-11-04 (Phase 7 step 3)

- The user checked the new Studio lists on the phone ("looks good").
- Website data layer: queries `SITE_QUERY`, `HOME_QUERY`,
  `CATALOG_DOWNLOADS_QUERY` (only `reviewed` files), `BLOG_POSTS_QUERY`,
  `BLOG_POST_QUERY` (body projected block by block, internal-link targets,
  translations both ways, `pt::text` length for reading time, public related
  projects and services) and `POSTS_REFERENCING_QUERY` ("Din blog");
  TypeGen; loaders `sanity/site.ts`, `home.ts`, `blog.ts`; cache tags
  `sanity:global`, `sanity:homePage`, `sanity:home-media`, `sanity:blog`
  and their webhook mapping. 42 unit tests (new: tags per type, blog
  language and translations); the query guard covers the new queries.
- The webhook filter text for the user is in `docs/architecture.md`
  ("Publish webhook"); the projection needs no change.

### 2026-11-04 (Phase 7 step 2)

- Studio `e07a95f`: singletons `siteSettings`, `navigation`, `homePage`
  (fixed IDs, no create/delete/duplicate/unpublish, top of the desk);
  `siteLink` (page, document, external, phone or email); `catalogDownload`
  (PDF only, publishes only with "Verificat pagină cu pagină"),
  `testimonial`, `audioFeature`, `person`; `blogPost` (one per language,
  language fixed at creation through the "Articole în română/engleză"
  lists, slug unique per language, `translationOf` for English) with
  `articleBody` (H2/H3, quote, lists, external and internal links, photo,
  gallery, video, audio). Every new type has the document price check; the
  wiring test now covers every document type since Phase 6. The hero has
  no on/off switch (a home page without it is broken); the catalogue
  section starts hidden.
- Studio typecheck, lint, build, 20 unit tests and `sanity schema validate`
  (0 errors, 0 warnings) pass. The detector does not flag the Putna "costul
  clopotelor" sentence at all; the reworded Raport sentence is clean.
- Deployed to <https://premiumbells.sanity.studio> with the user's approval
  (`npx sanity deploy -y`, schema manifest updated). Next: the user checks
  the new lists on the phone (create, validate, publish and unpublish a test
  article; singletons cannot be deleted).

### 2026-11-04 (Phase 7 plan)

- Researched the legacy homepage, header, footer, catalogue section, blog
  data and the three hard-coded articles; wrote `docs/phase7-plan.md`. The
  user accepted all twelve recommended defaults: automatic header dropdowns
  and a footer without "Prețuri"; the about and clopotar videos on YouTube
  behind a poster; the catalogue section hidden until price-free PDFs exist;
  the legacy section order; the Raport price sentence reworded; Romanian
  only in this phase.
- Recorded in the content model (Phase 7 types), the URL map (blog rows,
  `#despre-noi` anchor) and the migration plan.

### 2026-11-04 (hosted preview)

- The user pushed `27fba2a` (after a GitHub Git Operations incident made SSH
  fail); Netlify deployed it. Hosted preview: services, shell and portfolio
  specs 21 passed, 15 skipped (test documents absent), 2 failed. The price
  crawl passed (overview, every service page, the `#Policandru-7` dialog);
  the Făget project page shows "Lucrarea a inclus" and no price.
- Failed on Netlify only: all five legacy redirects were 404. On Netlify the
  proxy runs first at the edge and rewrites `/servicii/…` to `/ro/servicii/…`,
  so the `next.config.ts` redirects never see the public path (`next start`
  applies them before the proxy, which is why the local build passed).
  `proxy.ts` now applies the same `lib/redirects.ts` table before the
  language rewrite; checked by calling the proxy directly (five 308s, normal
  pages still rewritten), unit tests, typecheck, lint and build. Pushed by
  the user (`0c3b6ea`); hosted preview: all five redirects 308 to their
  targets, services, shell and portfolio specs 23 passed, 15 skipped.

### 2026-11-04 (step 10)

- Phase 6 close-out. The user updated the publish webhook filter and
  projection for `service` and `catalogItem` and approved a push; the push
  from the session failed (no SSH key in the agent, `gh` not logged in), so
  the user pushes.
- Production build (port 3100): `/servicii`, `/en/services` and the 14
  active service URLs 200; the three hidden ones 404; the four legacy
  service redirects 308 to their targets.
- `url-map.md`: service rows marked built and published, hidden services
  and the `#Policandru-N` anchors updated. `migration-plan.md`: Phase 6
  checklist ticked; open is the price crawl on the hosted preview.

### 2026-11-04 (step 9)

- Phase 6 step 9 (publish), at the user's request after they reviewed the
  drafts in the Studio. Export `production-2026-11-04-before-phase6-publish.tar.gz`
  (135 documents). Published with the import token as the Studio does (weak
  `parent` references made strong, drafts removed), hubs Clopote and
  Iconostase first: 17 services and 52 catalogue items published, no drafts
  left. Studio validation: 135 documents, 0 errors. `verify-migration`
  17/17 and 52/52. The 22 analog, sfeșnice and aplice items are published but
  only shown by the hidden `analog-sfesnice-chivot` service.
- The browser price crawl (moved out of the test-documents group so it runs
  on published services) found "1573 €" on `/servicii/policandre`. Source:
  the Phase 5 project `legacy-policandre-manastirea-faget-3` (related works),
  whose summary kept the legacy price line and "În preț sunt incluse:";
  public since the Phase 5 publish on 2026-11-02. With the user's approval,
  after an export (`production-2026-11-04-before-project-price-fix.tar.gz`):
  the amount removed and the heading changed to "Lucrarea a inclus:"; on
  `legacy-usi-usi-cupru-drobeta-turnu-severin` "In preț este inclus" became
  "Lucrarea a inclus". Both texts are now `summary` overrides in
  `legacy-overrides.json`, so a re-import keeps them.
- `verify-no-prices` now also checks projects and work categories: 0 errors
  over 17 services, 52 items, 60 projects, 5 categories and 2,288 assets
  (the five Phase 5 "pret" filenames remain warnings).
- Local production build (port 3100), after a signed revalidation of both
  projects: services, shell and portfolio specs 23 passed, 15 skipped (test
  documents absent); both project pages have no price wording.
- Data for the user: two catalogue titles repeat as on the old site
  (policandre 02 and 08 "Policandru 2 nivele, nr. 2"; aplice 08 and 09
  "Aplică cu 2 lumânări").

### 2026-11-04 (step 8)

- Phase 6 step 8 (write), with the user's go-ahead. Export
  `production-2026-11-04-before-phase6.tar.gz` (66 documents, no assets).
  `migrate:assets --write`: services 368 (367 uploaded, 1 already in Sanity
  as the second copy of an identical pair), catalogue 55 uploaded, 0 failed;
  280.6 MB → 170.6 MB and 18.4 MB → 17.5 MB. `migrate:content --write`:
  17 `service` and 52 `catalogItem` drafts; nothing published.
- The first content write failed for the six variant pages: a strong
  `parent` reference to a draft-only hub is refused. The importer now writes
  it as the Studio does (`_weak` with `_strengthenOnPublish`); the rerun
  created the six and left the other eleven unchanged.
- New `scripts/verify-no-prices.ts` (plan section 5.5; read-only, live
  dataset with drafts, or `--export <tar.gz>`): 0 errors over 17 services,
  52 items and 2,288 assets. Five warnings, all on Phase 5 photos of
  `legacy-clopote-2016-ialoveni` whose original filenames contain "pret"
  (`clopote_bisericesti_la_comanda_pret_ortodoxe-*.jpg`); import timestamps
  (`legacy.migratedAt`) are skipped.
- `verify-migration`: services 17/17 and catalogue 52/52 match (media
  compared by field name, since Sanity returns keys in its own order).
- Studio `sanity documents validate`: six errors "Referenced document must
  be published" on the variant pages, which clear once the Clopote and
  Iconostase hubs are published first; one warning on catalogue horos #24
  (a specification value that looks like several details in one row).

### 2026-11-04 (step 7)

- Phase 6 step 7 (media review), with the user's go-ahead. Asset dry runs
  (nothing uploaded): services 368 media (362 photos, 6 MP3), 0 failed, 0
  already in Sanity, 279.6 MB → 170.7 MB (kept 61, unchanged 174, compressed
  20, resized 113); catalogue 55 photos (52 items plus three for #29), 0
  failed, 0 existing, 18.4 MB → 17.5 MB. Five identical-bytes pairs, all on
  services (they upload once): two `clopote_suvenire` "… 2.JPG" copies,
  `cupole-aurite-din-compozit/b0.webp` = `cupola-compozit-aurita-0.webp`,
  and the GCS/local copies of `clopotar-electronic-8.jpg` and
  `policandre-la-comanda/5.jpg`. The three gallery pairs show the same photo
  twice.
- Contact sheets of all 417 photos, numbered and grouped by service or
  catalogue family, reviewed one by one (the three automation set covers at
  full size): no prices, price lists, currency or TVA in any image. No new
  exclusions; `automatizari-set.jpg` remains the only price exclusion.
- Bronze iconostasis cover fixed at the user's request: the legacy cover was
  the wooden Pahomov iconostasis (`iconostas-lemn-pahomov.jpg`); the seed now
  uses the unused legacy `/services/iconostase/cover/iconostas-bronz-1.jpg`
  (the same bronze iconostasis as the gallery). Rerun dry runs: services 17
  create, none blocked; assets 368, 0 failed, 280.8 MB → 170.8 MB.
- Flagged for the user, kept as they are at the user's choice: third-party
  watermarks or frames on Saransk (3), Pahomov (3) and one gilded dome photo;
  "Policandre la comandă" CAD sheets photographed off a screen with a phone
  camera stamp (4); low-resolution catalogue photos (sfeșnice 2, 3, 5; chivot
  400×395) and small service covers (Policandre 673×410, Clopote 653×435,
  Cupole 905×487); the duplicate gallery photos above and #29's main photo
  repeated as gallery 1.

### 2026-11-03

- Phase 6 step 6 (importer), with the user's go-ahead: `--collection
  services|catalog` in `migrate-content`/`migrate-assets`, the reviewed seed
  `scripts/config/legacy-services.json` (17 services: 11 top-level, 6
  variants; maintenance services Ascuns), `lib/legacy-catalog.ts`,
  `lib/legacy-services.ts`, `lib/legacy-documents.ts`, `lib/legacy-source.ts`,
  `verify-migration.ts`, catalogue overrides (009/010 merged with anchors
  Policandru-10 and -11, component skipped, horos prose as detail rows, the
  massive chandelier's horos details, three extra photos for #29), and
  `automatizari-set.jpg` in the exclusion registry ("conține prețuri").
  Dry runs against the live dataset (no writes): services 17 create, catalogue
  52 create, none blocked; about 365 service media (6 MP3) and 52 catalogue
  photos to upload. Review list in the report: catalogue spelling fixes,
  002 levels, 011 and 015 codes, the 0010/115511 numbers, 017 without a number,
  spaces removed from codes, legacy clopotar texts used as they are.
  Mapping choices for the user: iconostasis examples are galleries with
  captions (marble, bronze) or models (wood: Saransk and Pahomov; altars:
  ten models, a/b/c photos merged); single analog/sfeșnice codes become a
  "Cod de referință" detail row (the variant needs a finish); the Clopote hub
  cover is `/img/clopote-thumb.jpg`; the clopotar and automation intros and
  the door descriptions are drafts. Anchor note: the plan text says the
  merged 009/010 answers to `Policandru-9`/`-10`, but by the position rule
  they are `-10`/`-11`, which is what was used. Tests kept to the essentials
  at the user's request: the "price keys do not matter" property for both
  collections, a clean mapping of the real sources, and the price block
  (30 migration tests).
- Phase 6 step 5 checked with test content at the user's request: dataset
  exported (`production-2026-11-03-before-phase6-test-docs.tar.gz`), the five
  `test-phase6-*` documents written and published with
  `npm run services:test-docs -- --write`, then deleted with `--delete` (0
  services, 0 catalogue items, 0 test documents left). On a production build
  (port 3100) all 45 browser runs passed (1 skipped as before), desktop and
  mobile, including the overview tree, hub and variant, 404s and the
  wrong-language 308, `#Policandru-7`, keyboard/Back/focus, model lightbox,
  YouTube and the price crawl. Screenshots looked right; fixed "1 nivele" →
  "1 nivel" on catalogue cards (plural forms; test added). Note: Next's data
  cache in `.next/cache/fetch-cache` survives rebuilds, so an empty result
  cached before the documents existed stayed until a signed
  `revalidate:test --type service` (which cleared it, as the webhook will) or
  deleting that folder before the build.
- Phase 6 step 5: `/servicii` overview (active top-level services in order,
  variants as links), `/servicii/[service]` and `/servicii/[service]/[variant]`
  (`components/services/`: hero, body, variant cards, the eight sections,
  related works from the category, a default "Cereți o ofertă" contact box
  when the page has none). Models and catalogue items open a slide-over
  dialog (`DialogGrid`) that writes the card id to the hash: `#Policandru-7`
  opens that item, Back and Escape close it, focus returns to the card. Bell
  table scrolls inside its box on phones; audio uses `<audio preload="none">`;
  videos reuse the click-to-load YouTube embed. Metadata from `seo`, then
  `summary`; hreflang only for published languages. 308 redirects in
  `next.config.ts` (`lib/redirects.ts`, unit test). New
  `npm run services:test-docs` (dry run by default) for five test documents.
  Checked on a production build (port 3100): lint, typecheck, build, 39 unit
  and 26 migration tests; browser 29 passed, 17 skipped — 6 new service tests
  pass on desktop and mobile (overview in both languages, 404s, redirects);
  the 16 content tests (overview tree, hub and variant, hidden/wrong-parent
  404, wrong-language 308, `#Policandru-7` dialog, keyboard and Back, model
  gallery and lightbox, YouTube, price crawl of HTML and visible text) skip
  until the test documents are written with the user's go-ahead.
- Phase 6 step 4: `SERVICES_QUERY`, `SERVICE_QUERY` (top-level or under a
  parent slug, either language) and `CATALOG_QUERY` with explicit projections;
  TypeGen; loaders in `sanity/services.ts`; `resolveService` in
  `sanity/service-routes.ts` (wrong-language slug → 308, wrong parent,
  hidden, unpublished or top-level variant → 404); pure helpers in
  `lib/services.ts`. Tags `sanity:service` and `sanity:catalog:<family>`;
  webhook mapping for `service` and `catalogItem` (no family → everything);
  `revalidate:test --type service|catalogItem --family`. 36 unit tests,
  including a guard that no query mentions price/preț/cost or spreads `...`.
  The live webhook still needs the user's filter and projection change
  (text in [architecture.md](architecture.md), "Publish webhook").
- Phase 6 step 3: Studio `service` (one type with an optional parent, two
  levels), eight section objects, `catalogItem` (six families, finish and
  reference code only), desk lists "Servicii" and "Catalog" (a list per family
  whose new items get the family), language filter on both types, and a
  document-level price check (errors block publishing, words warn). Studio
  typecheck, lint, build, `sanity schema validate` (0 errors, 0 warnings) and
  19 unit tests pass, including "no field named or titled as a price" and
  "validator wired on both types". Schema extracted and website types
  regenerated. Deployed with `npx sanity deploy -y` at the user's request
  (2026-11-03; the hosted Studio auto-updates to Sanity 6.22, the local
  packages are 6.20). Phone check by the user still open. Details in
  [content-model.md](content-model.md).
- Phase 6 step 2: price-text detector in the Studio (`lib/priceText.ts`) and a
  copy for the importer (`scripts/lib/price-text.ts`). Errors (block
  publishing): `€`, euro/EUR, uppercase RON, TVA, an amount next to a currency,
  "costă <număr>". Warnings: preț/prețuri, negociabil, la estimare, a bare
  "lei", and a dotted thousands number without a unit ("13.112"). 33 shared
  fixtures in `studio-premiumbells/lib/priceText.fixtures.json` (door 1 and 4,
  pristol, bell line, no hits on "160 kg", "1,6 m", "nr. 18", "1.100 kg",
  reference codes, dates); `scripts/price-text.test.ts` runs them on both
  copies and checks the rule lists are identical. ESLint now ignores the
  git-ignored `test-results/` scratch folder.
- Phase 6 plan accepted by the user with the recommended defaults:
  [phase6-services-plan.md](phase6-services-plan.md) (legacy services and
  catalogue research, schema, routes, import mapping, price safeguards,
  11 decisions, 10 steps). Notable findings: the Automatizări service page is
  only a price-list image (excluded); `/servicii/iconostase/lemn` is a copy of
  the pristol page (now a 308); the legacy page never rendered the
  `#Policandru-N` IDs (N = position 1–29 in the catalogue list).
- Phase 5 closed by the user ("everything is fine as is"); the Studio review
  is accepted and `verify-migration.ts` is deferred. Phase 6 (services and
  catalogue) starts in a new session with a plan first.

### 2026-11-02

- Published the 21 Phase 5 works with the import token at the user's request,
  after a fresh export (`production-2026-11-02-before-phase5-publish.tar.gz`):
  60 published projects — Policandre 11, Recondiționări 7, Clopote 39 (Lucrare
  de test is no longer published), Uși 1, Automatizări 2; no drafts left.
  Checked on a local production build: overview lists the five categories in
  the new order with counts; every grid, the county lists, `?judet=maramures`
  (3), `?cauta=spania` (Lleida), `?an=2023` (Lăpuș, Dej III) and project pages
  work; the old `drobeta-turnul-severin` slug is 404 (never public). The local
  server kept the old category list until a signed revalidation (served stale
  once, then fresh), as the Netlify preview does on publish webhooks.
- Measured the two largest galleries the same way as the 89-photo one
  (headless Chrome, cache disabled; phone 390×844, DPR 3, ~1.6 Mbps, 4× CPU):

  | | Rohia desktop | Rohia phone | Uși desktop | Uși phone |
  | --- | ---: | ---: | ---: | ---: |
  | Photos | 201 | 201 | 176 | 176 |
  | LCP | 0.38 s | 0.80 s | 0.34 s | 0.80 s |
  | CLS | 0 | 0 | 0 | 0 |
  | Initial load | 91 req, 1.33 MB (images 852 KB) | 66 req, 1.04 MB (images 560 KB) | 97 req, 954 KB (images 479 KB) | 60 req, 594 KB (images 127 KB) |
  | After scrolling | 1.33 MB | 1.51 MB | 954 KB | 1.36 MB |
  | After "Arată mai multe fotografii" | 2.01 MB | 1.89 MB | 1.38 MB | 1.81 MB |
  | Largest image | 52 KB | 119 KB | 29 KB | 61 KB |
  | HTML transferred | 74 KB | 74 KB | 65 KB | 65 KB |

  No horizontal overflow. The 89-, 176- and 201-photo cases are now all
  measured, which closes the large-gallery risk.
- Phase 5 written on the user's go-ahead: 875 photos uploaded, 29 reused by
  fingerprint, 0 failed (≈399 MB prepared). Categories created (published,
  cover from their newest work): Recondiționări (`category-reconditionari`,
  slug `reconditionari-policandre`, order 20), Uși (`category-usi`, 40),
  Automatizări (`category-automatizari`, 50); Policandre moved to 10. 21
  drafts created (`legacy-policandre-*`, `legacy-usi-*`,
  `legacy-automatizari-*`, `legacy-reconditionari-policandre-*`); the
  hand-made Drobeta document was deleted by its replacement; a second run
  reported all 21 unchanged. Studio validation: no errors; one new warning,
  Uși "226,5" cm (decimal comma, same false positive as Călugăreni). Not
  published yet.
- Phase 5 import prepared (plan approved by the user; nothing written to
  Sanity content yet). Dataset exported to
  `.migration/backups/production-2026-11-02-before-phase5.tar.gz`. Importer:
  pages repeated within a collection are keyed by occurrence (`page#n`, ID
  suffix `-n`), so the three `manastirea-faget` works get
  `legacy-policandre-manastirea-faget-1`–`-3`; new `title` and `skip`
  overrides; content dry runs work before a category exists. Spain (`ES`)
  added to the Studio country list (deployed) and the website. Overrides for
  all 21 records (locations from titles, clean titles, Lăpuș split by fact,
  Uși dimensions, Sihăstria Rascăi skipped in Automatizări). The user decided
  the legacy "Policandru cu coroană regală, Catedrala Drobeta" replaces the
  hand-made "Drobeta, Turnul Severin" (nothing references it; 28 of its
  photos are reused by fingerprint). Dry runs: 21 drafts, no errors or
  conflicts; 904 photos, 876 to upload (≈400 MB prepared), 28 already in
  Sanity, 0 failed. Migration tests 23, unit tests 28.
- The user verified the Search Console Domain property for policandre.ro
  (data processing). Drafted [the legacy URL map](url-map.md) from the live
  site, its three sitemaps and the legacy page files: every live path is kept
  (the rebuild reuses them); 6 redirects (two sitemap typos, a wrong blog
  link, a never-built iconostasis page, `/blog2`, `/_lucrarile-noastre`);
  `/api/hello` and three never-built services stay 404; `#Policandru-N`
  anchors to be kept by the catalogue. Old projects never had URLs, so the
  duplicate `manastirea-faget` only needs three new slugs (proposed), and the
  missing `/img/works-cover/4.jpg` belongs to three photo-less Orologii and
  Sonorizări records (not imported). The user accepted all proposals
  (including `lemn-bronz` → `/servicii/iconostase` and a new
  `/servicii/clopote` hub). Redirects are implemented at cutover, when their
  targets exist.

- SEO baseline (step 7) revised: the user confirmed policandre.ro never had
  analytics configured, so there is no Analytics baseline. Plan: the user
  verifies a Search Console Domain property by DNS (historical search data
  expected after verification); the URL map is drafted from the legacy routes
  meanwhile; the rebuilt site gets analytics at cutover (cookieless tool
  recommended, GA4 with consent only if Google Ads are planned).

- Search and filters on the category grids (handoff step 6): a search field
  (title and place, ignoring diacritics: "iasi" finds Iași, "rosu" finds Roșu),
  a year filter and a county filter (Republic of Moldova as one option), all in
  the query string next to `?pagina=` (`cauta`, `an`, `judet`), so filtered
  views can be shared and Back/Forward works. The grid now reads every card of
  the category once (same cache tag) and the page filters it on the server;
  reasons in `docs/architecture.md` ("Category search and filters"). 24 cards
  per page kept (the brief's 12 was out of date). Labels in Romanian and
  English; Clopote is not published in English yet, so the English labels
  were not seen in a browser.
- Checked on a local production build (port 3100, scratch Playwright config
  in the ignored `test-results/` extending `playwright.config.ts` with
  `baseURL` `http://127.0.0.1:3100` and `npm run start -- --port 3100`):
  lint, typecheck, build, 27 unit tests (6 new: diacritic folding, search,
  options, filters, query parsing, URLs), 21 migration tests, 23 browser tests
  passed, 1 skipped (8 new: search, filters with no-results and clear,
  pagination with filters, slide-over from filtered results with
  Back/Forward; desktop and mobile). The first run showed that typing from an
  unfiltered grid replaced its history entry, so Back left the site; starting
  a search now pushes one entry.
- Data seen while planning, for the user: Zosin has no county (locality
  Botoșani), so it is missing from the county filter; "Lucrare de test" is
  still published in Clopote (no year).

- Pushed both repositories to private GitHub remotes after checking they were
  empty and scanning the history for secrets: website
  `oneonekworks/premiumbells-policandre` (`main`, `prototype/mobile-publishing`),
  Studio `oneonekworks/studio-prembells` (`main`).
- Hosted the preview on Netlify Free (`premiumbells-preview.netlify.app`). The
  first build failed: `next build` type-checked `scripts/`, which imports the
  Studio's image rules from the sibling repository. `scripts/` is now excluded
  from `tsconfig.json` and checked through `tsconfig.scripts.json`; a clean
  clone without the Studio builds.
- The team-login visitor protection also blocked `/api/revalidate`, so the
  project visibility is public (pages stay noindex). The secret first returned
  "not configured" until it had the Functions scope and the project was
  redeployed.
- Checked on the hosted site: pages, English routes, 308 from `/ro/…`, 404s,
  noindex and canonical metadata; 15 browser tests passed (1 skipped).
  `npm run revalidate:test` was accepted (200) and an unsigned request got 401;
  after a `workCategory` request Netlify re-rendered the overview from Next and
  then served it from its durable cache again. Responses start in ~0.5 s from
  here, including static files, so it is network latency, not rendering.
- The user created the Sanity webhook `Revalidare site`. End-to-end check:
  with Parohia Versești, Neamț cached at 12:34:45 UTC, the user published a
  summary edit at 12:35:54; at 12:36:46 the hosted project page and the
  Clopote grid both showed the new text, ahead of the hourly backup refresh.

### 2026-10-31

- Data delivery (Phase 2): replaced `cache: 'no-store'` with tag-cached reads
  through `sanityFetch()` (`sanity/fetch.ts`; per type, category grid and
  project slug, plus a catch-all `sanity` tag; hourly backup refresh, decided
  by the user). Added the signed webhook route `POST /api/revalidate`
  (`next-sanity/webhook` signature check, `revalidateTag(tag, {expire: 0})`)
  and `npm run revalidate:test`, which signs a test request with the local
  secret. `SANITY_REVALIDATE_SECRET` was generated into `.env.local` only.
  `/lucrarile-noastre` is now prerendered (ISR) instead of dynamic.
- Verified on a production build (port 3100, cache debug logs): a second visit
  read every query from cache; a signed `project` request cleared only that
  project and its category grid, and the next visit refetched only the project;
  a `workCategory` request refetched the category list and lookup and
  regenerated the prerendered overview while the grid stayed cached; unsigned
  requests got 401. Unit tests 21 (7 new for tags and signatures); browser
  tests 15 passed against the production build.
- Not live: the Sanity webhook needs a public URL, so it is created with
  hosting (settings in `docs/architecture.md`). Draft Mode is designed, not
  built.

- The user confirmed the guessed localities: Moi (Târgu Jiu), Coarnele Caprei
  (Iași), Crainiceni (Botoșani), Comănești, Suharău (Botoșani); noted in the
  overrides.
- "Localitate" is now optional in the Studio (country stays required, default
  RO); the website already omits a missing locality from the place line and
  generated alt text.

### 2026-10-30

- Imported the rest of `worksClopote` (36 works) as drafts after a full dry
  run and the user's approval of a written proposal (locations from titles and
  descriptions, slug decisions, one-fact-per-row weights). Dataset exported
  first to `.migration/backups/production-2026-10-30-before-clopote-bulk.tar.gz`.
  829 photos: 821 uploaded, 8 matched by fingerprint (407.6 MB → 366.5 MB
  prepared; 178 shrunk above 3200px); 0 failed. 791 gallery photos across the
  36 drafts (two byte-identical repeats dropped, Velea and Sat Doina). A second
  run reported all 36 unchanged.
- Decisions recorded in `scripts/config/legacy-overrides.json`:
  `clopote-sihastria-rascai` is the same work as the Automatizări record and is
  imported once, under Clopote, as `sihastria-rascai` (skip the Automatizări
  copy later; redirect both old URLs); `cascioarele-giugiu` →
  `cascioarele-giurgiu`; repeated legacy `_nr`/`historyNr` kept as provenance
  only (IDs come from the legacy page); no Clopote record is in maintenance;
  two or three bells → one "Greutate" row each, sets of four or more →
  "Număr de clopote" plus a "Greutate" range, `-` → no row. The Magazin Iași
  MP4 on GCS is skipped (YouTube only).
- Importer: legacy description HTML becomes plain-text summary lines; `-`
  specification values are dropped. Migration tests 21.
- Studio validation: errors only for the three drafts without a locality
  (Zosin, Sihăstria Rascai, Biserica din lemn); 7 empty-description warnings;
  Călugăreni's "67,6 kg" triggers the several-facts warning (decimal comma,
  a false positive).
- The user filled the three localities (Râșca; Chișinău; Botoșani) and
  published those three. "Descrierea lucrării" is now optional in the Studio
  (it blocked publishing works without a description); Studio deployed, which
  also shipped the pending "Ordine în categorie" help text. After a fresh
  export (`production-2026-10-30-before-clopote-publish.tar.gz`) and a clean
  validation run, the other 33 drafts were published with the import token at
  the user's request: 41 published projects, 40 in Clopote. Category and
  project pages checked on the dev server.

- Closed the phone acceptance record (Phase 1) on the user's acceptance.
  Per-check details were not recorded; rows with evidence from the work
  (Drobeta phone upload, optional alt text, technical details, the 89-photo
  measurement) are noted. The 200-image editor check moves to Phase 5.

- Decided to migrate all legacy media into Sanity (option C) rather than keep
  legacy photos on GCS: the 2,202 included GCS images total ~1.2 GB (median
  382 KB), far below Sanity Free's asset allowance, and the image CDN serves
  smaller responsive versions than GCS's single-size files. GCS stays the
  read-only archive; the user also keeps a local copy of the assets.
- Exported the dataset documents to
  `.migration/backups/production-2026-10-30-before-clopote-import.tar.gz`.
- Built the importer (`scripts/migrate-assets.ts`, `scripts/migrate-content.ts`,
  `scripts/lib/legacy-portfolio.ts`, `scripts/lib/optimize-image.ts`, overrides
  in `scripts/config/legacy-overrides.json`); see the scripts README. Added
  `sharp` and `@sanity/client` as dev dependencies. 13 new migration tests
  (19 total); typecheck and lint pass.
- Imported Schitul Duca (11 photos), Parohia Ziua Crucii, Iași (18 photos,
  2 videos, Greutate 310 kg) and Parohia Roșu Chiajna, Sfințire (89 photos,
  1 video, Greutate 460 kg and 620 kg split into two rows) as drafts
  `drafts.legacy-clopote-*`. 121 photo references → 118 unique assets
  (40.6 MB; legacy covers are identical to one gallery photo each); 101 photos
  were above 3200px and shrunk (44.1 MB → 39.1 MB prepared). The hand-made
  Schitul Duca document was deleted by user decision (its 3 photos remain as
  assets). A second run uploaded nothing and left all drafts unchanged. Studio
  validation: no errors; Schitul Duca and Roșu Chiajna warn that the
  description is empty (the legacy records had none).
- Published the three drafts with the import token at the user's request (the
  Studio publish had not reached the dataset).
- Measured the 89-photo project (`/lucrarile-noastre/clopote/rosu-chiajna-sfintire`)
  on a local production build with headless Chrome, cache disabled:

  | | Desktop 1440×900 | Phone 390×844 (DPR 3, ~1.6 Mbps, 4× CPU) |
  | --- | --- | --- |
  | LCP | 0.60 s (blur placeholder) | 0.88 s (YouTube poster) |
  | CLS | 0 | 0 |
  | Initial load | 88 requests, 789 KB (images 349 KB) | 67 requests, 916 KB (images 482 KB) |
  | After scrolling the page | 791 KB | 1.25 MB |
  | After "Arată mai multe fotografii" (48 shown) | 1.15 MB | 2.04 MB |
  | Largest image | 20 KB (384w thumbnails) | 53 KB (640w thumbnails) |
  | Lightbox photo | 1920w, 109 KB | 1200w, 53 KB |

  24 thumbnails per page, lazy loading, no original-size downloads, and
  64px lazy lightbox thumbnails. Times are against a local server, so they
  exclude real network latency for the HTML. The 89-photo page's HTML is
  ~244 KB uncompressed (~42 KB transferred), mostly per-photo blur
  placeholders. Phase 3's large-gallery exit criterion is met for 89 photos;
  the 176- and 201-photo galleries remain to be checked in Phase 5.
- Generated alt text no longer repeats a place the title already names
  (diacritic-insensitive word match in `lib/alt.ts`): "Parohia Ziua Crucii,
  Iași – fotografia 1 din 18", "Schitul Duca, Brașov – …". Unit tests 13.
- Category grids now order works by "Ordine în categorie" (lower first), then
  "Lucrare reprezentativă", then year, newest first (works without a year count
  as newest), then creation date (decided by the user). Fixed `featured desc`,
  which put works with an unset flag above featured ones; it now uses
  `coalesce(featured, false)`. Unit tests 14. The Studio help text for
  "Ordine în categorie" is updated and committed but not deployed yet.

### 2026-10-24

- Committed the prototype on `prototype/mobile-publishing` and initialised the
  Studio repository with its first commit.
- Upgraded Next.js and `eslint-config-next` from 16.3.3 to 16.4.3, clearing the
  critical Next.js advisories; applied non-breaking audit fixes only. Remaining
  frontend findings: 11 moderate and 3 high, all transitive via `next-sanity`.
- Lint, typecheck, Turbopack production build, 5 query tests, 6 migration tests,
  and 4 browser checks pass.
- Decided translation storage, readiness gating, and language URL conventions;
  recorded them in the content model, architecture, and brief. English stays
  the second language; a third language waits for demand data. Implementation
  follows during schema expansion.
- Implemented [design foundations and the site shell](design-foundations.md):
  tokens, Cormorant Garamond/Inter, header, mobile menu dialog, footer, and an
  RO | EN switcher. All routes moved under `app/[lang]` with `proxy.ts`
  (Romanian unprefixed, `/en` with translated sections, `/ro` and Romanian
  sections under `/en` redirected). Placeholder home, services, works, and blog
  pages; 404 inside the shell. `npm run dev` now uses Webpack because of a
  Turbopack dev reload loop on the prototype route. Lint, typecheck, build, and
  11 browser checks pass (1 mobile-only check skipped on desktop). Visual review
  by the user is pending.
- Shell approved by the user.
- Expanded the Studio portfolio schemas with locale objects, the
  `publishedLanguages` gate, SEO, video, specifications, legacy provenance,
  category ordering/visibility, and the language filter plugin. Frontend
  queries take `$lang`, read locale fields with `select()` (typed by TypeGen),
  hide unpublished languages, and fall back to Romanian only for alt text.
- Exported the dataset documents to `.migration/backups/`, then migrated the
  four prototype documents (2 projects, Clopote, page copy) to `{ro}` locale
  values and country codes with the idempotent `localize-prototype-fields`
  migration. Validation: 3 documents valid; Clopote warns until a category
  cover image is chosen.
- Studio typecheck, lint, and build pass. Frontend lint, typecheck, build,
  7 query tests, 6 migration tests, and 11 browser checks pass.
- Built the Clopote slice (works for every category): `/lucrarile-noastre`
  overview, category layout with sidebar, paginated project grid, intercepted
  slide-over and full project page sharing one details component, 24-at-a-time
  gallery, fullscreen lightbox, click-to-load YouTube, rich text,
  specifications, canonical/hreflang/Open Graph metadata, wrong-language slug
  redirects, and a section error boundary. Removed the `/prototip` routes.
- Worked around two Next 16.4 + proxy interception issues (mapped `Next-Url`
  header; stripped repeated `(.)` markers) and a nested-dialog event leak.
- Lint, typecheck, build, 11 unit tests, 6 migration tests, and 15 browser
  checks on the production build pass (1 mobile-only check skipped on desktop).
  Search/filter, the three representative imported projects, and large-gallery
  performance measurement remain open for Phase 3.
- Added in-browser photo optimisation to the Studio: a multi-photo gallery
  button and a single-image asset source shrink photos to 2560px (JPEG ~85%),
  strip metadata, and upload; plain full-size uploads are disabled. In Chrome,
  legacy 14.9 MB / 14.6 MB photos became 594 KB / 733 KB in ~0.3 s; PNG
  transparency is kept; undecodable formats pass through flagged. Studio
  typecheck, lint, and build pass. The Studio UI itself and phone/HEIC
  behaviour still need verification by a signed-in editor.
- Deployed the Studio to <https://premiumbells.sanity.studio> (app ID recorded
  in `sanity.cli.ts`, schema deployed, auto-updates on) and aligned local
  `sanity`/`@sanity/vision` with the hosted runtime (6.20.0). Signing in
  requires a member of project `1fzbw4s1`. Phone acceptance can now proceed.

### 2026-10-25

- Reworked technical details entry in the Studio (deployed; seed migration run for Policandre and Clopote): each row
  is one fact with clearer descriptions, a preview that reads "Greutate: 1000
  kg", and a soft warning when a value looks like several facts. New optional
  `workCategory.suggestedSpecifications` (label RO/EN + default unit) drives
  tap-to-fill chips above the rows (`components/SpecificationsInput.tsx`); a
  generic list shows until a category is chosen. Seed migration
  `seed-suggested-specifications` (Policandre, Clopote; `setIfMissing`) was
  dry-run only; dataset exported to
  `.migration/backups/production-2026-10-25-before-suggestions.tar.gz`. The
  Drobeta row was split by the editor. Studio unit tests 12.
- Project details layout: description and videos in a left column, the technical
  details card in a 20rem right column from a 48rem container width (container
  query, so the slide-over and full page both work); one column on phones in
  the order description, details, video. The summary now renders with the body
  instead of in the header.
- Refined the upload optimiser: photos within 2560px are kept, with metadata
  stripped losslessly (JPEG APP1/XMP/MPF/comments and trailing data; WebP
  EXIF/XMP chunks); orientation-flagged photos are re-saved once; shrunk JPEGs
  step quality down (0.85 → 0.65) rather than grow. Files are identified by
  content, not extension. Verified in Chrome: the user's two WebP photos
  (407 KB, 257 KB) are byte-identical after upload preparation; a small JPEG
  with injected EXIF/GPS comes back byte-identical to its metadata-free source;
  a real orientation-6 legacy photo is re-saved upright (1.1 MB → 600 KB); large
  photos shrink 14.2 MB → 580 KB. 5 Node unit tests cover the byte-level
  stripping. Studio redeployed. Of 166 legacy JPEGs, 101 carry EXIF, 1 has an
  orientation flag, and 1 is a PNG with a `.jpg` name.
- Raised the upload limit to 3200px (JPEG 85% ≈ 0.65–1 MB for typical photos,
  ~2 MB for dense gilded detail) and added a 1.5 MB cap: heavier photos within
  3200px are re-compressed at the same size only when that saves ≥20%
  (transparent PNGs excepted). Verified in Chrome: the user's WebP photos stay
  byte-identical; a 1280px/4.5 MB JPEG → 833 KB; 6000px marble photo → 844 KB;
  heavily compressed 399 KB source → 365 KB at 3200px; orientation-6 photo
  re-saved upright; opaque 14.9 MB photo-like PNG → 583 KB JPEG; transparent
  PNG kept. Studio redeployed.
- Made photo descriptions (alt text) optional after phone testing showed that
  requiring one per gallery photo blocked publishing. The website now uses the
  editor's text, then the caption, then a generated description from the
  project name and locality with the photo position (RO/EN). Decorative
  thumbnails (sidebar, lightbox strip) use empty alt. Studio redeployed; unit
  (12) and browser (15) tests pass.
- Added duplicate protection to gallery uploads: a SHA-1 fingerprint of each
  picked file is stored as the asset's `source.id`; photos already in the
  gallery or repeated within one selection are skipped before upload, and an
  upload resolving to an asset already in the gallery is not added again.
  Photos uploaded earlier have no fingerprint and are matched by identical
  bytes only. 3 new Studio unit tests (8 total); Studio redeployed. The upload
  UI still needs verification by a signed-in editor.

### 2026-10-10

- Connected the authorized sibling Studio and frontend to `1fzbw4s1/production`.
- Added minimal Romanian project/category/page-copy schemas, image metadata,
  singleton navigation, and TypeGen for three frontend queries.
- Added published-only prototype routes with paginated responsive galleries,
  query fixtures, browser checks, and a phone acceptance runbook.
- Verified lint/type checks and production builds in both apps; 5 Sanity query
  tests, 6 migration tests, and 4 desktop/mobile browser checks pass. Actual-phone
  and populated live publish/unpublish checks remain pending.
- Recorded dependency-audit findings, including the existing Next.js 16.3.3
  critical advisory, as unresolved release work in the prototype runbook.
- Preserved prior uncommitted changes and left `rbells-tw` untouched. No content
  imports, publications, deployment, or commits were performed.

- Reviewed the repository against the handoff; migration tests passed 6/6.
  This was not a fresh remote-availability audit or full application build.
- Consolidated the user's CMS, mobile publishing, budget, bespoke design,
  Romanian/English launch, future Greek, and search-market requirements.
- Registered catalogue links as reference sources; full PDFs remain unread
  because Drive access failed. Supplied screenshots were reviewed.
- Aligned architecture, model, plan, and inventory documentation; no application
  code, legacy files, accounts, or production systems changed. No commit made.

### 2026-09-20

- Classified exactly the 77 known unavailable remote assets as intentionally
  excluded from migration without changing their HTTP 404 availability facts.
- Added manifest disposition counts so included unavailable remote assets remain
  visible as blocking errors.

### 2026-09-07

- Added the legacy media manifest generator, remote availability validation,
  stable asset identity, local checksums, provenance, and focused tests.
- Recorded 77 remotely unavailable references and one missing local cover for
  resolution during migration triage.

### 2026-09-05

- Created the migration foundation and initial audit documentation.
- Selected the initial `Clopote` vertical slice and representative records.
