# New works 2026: import plan

**Status:** the 11 clear works are **published** (2026-11-29, user's OK at each
step); the 5 unclear folders still wait for the client. See “Done 2026-11-29”
below. Parked 2026-11-24, resumed 2026-11-29.

**Scope decided 2026-11-29 (user):** import the 11 clear works; **ignore** the
unclear folders *75 Prinderi reședința Patriarhiei*, *79 Skopje*, *82 Tei*,
*84 Tulghes Oinacu* and *drive-download-…* (RAW) until the client answers.
Use the provisional titles below (the client corrects names later); Smeu =
one work; bell types only where the photos make them clear. Brescia needs
Italy (IT) as a new country (Studio change + deploy with the user's OK);
Zavorda needs the Greece label decision below.

**Task (user, 2026-11-24):** add the new works in
`/Users/amanoila/Dev/premiumbells/2026+ assets/lucrari noi PB 2026/` to
Lucrările noastre. Use each work's `web` folder, never `Print`; when there is
no web folder, use the photos that are there. No descriptions yet: fill the
minimum (title, category, place, year, cover, gallery, a short provisional
description inferred from the title and photos); the client adds details
later. **At most 21 photos per work**: no duplicates or near-duplicates, only
the most striking and relevant ones.

## Inventory (scanned 2026-11-24)

Only *69 Viile Sibiului* has a real `web` folder. *71 Cluj* has four web sets
(“01 Montaj web”, “02 Final web”, “03 iPS Andrei web”, “Web Cluj”) besides
“Cluj Ciui Tipar” (print, skip). Years are from the photos' capture dates.
Titles are guesses from the folder names until the client gives the real
church names.

| Folder | Proposed title (provisional) | Category | Place | Year | Photos |
|---|---|---|---|---|---|
| 56 Smeu Iasi | Parohia Smeu, Iași | Clopote | Iași | 2023 | 101: old bells restored, new 310 kg bell (casting), electronic bell ringer |
| 69 Viile Sibiului | Parohia Viile Sibiului | Policandre | Sibiu | 2024 | 41 (web) |
| 71 Cluj Alexandru Ciui | Biserica de pe str. Alexandru Ciui, Cluj-Napoca | Policandre | Cluj | 2024 | 560 in the web sets: fitting, finished, visit of IPS Andrei |
| 72 Zavordas Grecia | Mănăstirea Zavorda, Grecia | Clopote (fără balans) | Grecia | 2024 | 94 |
| 74 Horos Ziua Crucii | Horos, Parohia Ziua Crucii, Iași | Policandre | Iași | 2024 | 49 (Ziua Crucii already has a Clopote and a Recondiționări work) |
| 75 Prinderi reședința Patriarhiei | ? | ? | București | 2024 | 14 phone photos (≈ 1536 px) |
| 76 Barcelona sept 2024 | Biserica Sfântul Gheorghe, Barcelona | Clopote + clopotar electronic | Spania | 2024 | 62, “PRINT QUALITY” folders only (make smaller copies) |
| 78 Brescia Chiari | Chiari, Brescia | Policandre | Italia | 2025 | 13: 5 photos + 8 video stills (PNG) |
| 79 Skopje, Macedonia | ? | ? | Macedonia de Nord | 2025 | 80 unique (the swisstransfer folder repeats them) |
| 80 Catedrala Manastur Cluj | Catedrala din Mănăștur, Cluj-Napoca | Policandre | Cluj | 2025 | 55 (one PNG collage, skip) |
| 82 Tei | Biserica Ghica-Tei, București | Recondiționări or Clopote? | București | 2025 | 43 |
| 83 Nechit Montaj | Parohia Nechit, Neamț | Policandre | Neamț | 2026 | 95 (two photographers) |
| 84 Tulghes Oinacu | ? | Clopote | Harghita / Giurgiu? | 2026 | 48, only 570 px wide |
| 86 Târgoviște | Târgoviște | Policandre | Dâmbovița | 2025 | 17 |
| Curtea de Argeș 2026 | Curtea de Argeș | Policandre (large crown chandelier) | Argeș | 2025 | 95 |
| drive-download-20261106T224825Z-1-001 | ? | ? | ? | ? | 35 Canon RAW (.cr3) |

Not in scope: `PB Video 2026` (videos go on YouTube, then their links on the works).

## Questions for the client

1. **Real names** of each church / parish (the titles above are guesses), and
   the year each work was finished if it differs from the photos.
2. **75 Prinderi reședința Patriarhiei** (gilded stair-carpet fixings): none of
   the four crafts fits. Policandre, or leave it off the site?
3. **79 Skopje**: what was delivered? The photos show a cathedral under
   construction, a steel frame and visits, no finished work. Wait until it is done?
4. **82 Tei**: Recondiționări or Clopote (bells cleaned and repaired in the tower)?
5. **84 Tulgheș Oinacu**: one parish or two? Larger originals (files are 570
   px; the wall needs ≈ 840)? Is the foundry logo “Latisheff Bells” on the
   bells fine to show?
6. **56 Smeu**: one work, or split (restoration of old bells / new bell /
   electronic bell ringer)?
7. **drive-download (RAW)**: which work? Please send JPEG exports.
8. **Bell types** for the Clopote works (cu jug / fără balans), where the photos
   don't make it clear.

## Code / Studio changes needed (with the user's OK)

- **New countries:** Italy (IT) and North Macedonia (MK) in the Studio country
  list (`../studio-premiumbells/schemaTypes/project.ts`, Studio deploy), the
  site's country names (`lib/i18n/dictionaries.ts`), map dots
  (`lib/europe-map.ts` `countries` coordinates, `lib/works.ts` `countries`
  for the Hartă island rows). The map drawing outlines only RO, MD, ES, BE, GR;
  new dots show without an outline (regenerate with
  `scripts/extract-europe-map.mjs` if outlines are wanted).
- **Greece label:** “Grecia · Muntele Athos” is wrong for Zavorda (mainland).
  Proposed: “Grecia” everywhere (homepage map story too).

## Plan once answered

1. **Shortlist (automatic, local):** per work, skip Print / Tipar, RAW and exact
   copies (hash + same name); group near-duplicates (bursts, the Skopje copy)
   by a perceptual hash and keep the sharpest of each group; ≈ 30–40
   candidates + a contact sheet each (`scripts/contact-sheets.mjs` makes
   sampled sheets today).
2. **Picks (≤ 21 per work, story order):** cover = the best wide view of the
   work in its church (the wall needs it; see design-plan V8.2 “Open”), the
   finished work, 3–5 details, a few fitting / workshop shots, at most 1–2
   group photos. Written with alt text to `docs/v8-new-works-picks.md` with a
   contact sheet per work for the user's approval.
3. **Import `scripts/v8-new-works.mts`** (pattern: `scripts/v8-usi-models.mts`):
   dataset export first, dry run by default; photos auto-rotated, ≤ 3200 px,
   metadata stripped (Studio rules); one **draft** per work with a fixed ID,
   `publishedLanguages: ['ro']`, title, slug, category, location, year, cover,
   gallery with alt, bell types where clear, a one- or two-sentence provisional
   description. Each write and the publish need the user's OK.
4. Check the wall and the Project panel at 1440 and 390; update
   `docs/migration-status.md` and `docs/handoff.md`; local commit, push only on OK.

## Done 2026-11-29

- **Shortlist** `scripts/new-works-shortlist.mjs` (exact + near-duplicates by
  dHash, sharpest kept; candidates and sheets in `.migration/new-works-2026/`).
- **Picks** (user's OK): `scripts/new-works-2026-picks.mjs`, written up with
  alt text in [v8-new-works-picks.md](v8-new-works-picks.md); sheets by
  `scripts/new-works-picks-sheets.mjs`. 201 photos, 12–21 per work.
- **Countries** (user's OK): Italy (IT) added (Studio list, dictionaries, map
  point, `lib/works.ts`, “Italia” label on the Hartă drawing; not on the
  homepage map story, which has one hand-placed card per country). GR reads
  **“Grecia”** everywhere; only the empty homepage card keeps “Muntele Athos”.
  Map points by locality for Chiari, Barcelona and Zavorda. Studio commit
  `6ef1aba`, deployed from a clean worktree of that commit (the Studio working
  tree holds another session's uncommitted price-validation removal, not deployed).
- **Import** `scripts/v8-new-works.mts`: dataset export
  `.migration/backups/2026-11-29-before-new-works-2026.tar.gz` (146 documents;
  this CLI leaves image-asset records out), drafts `drafts.new2026-<id>`, then
  published as `new2026-<id>`: smeu, viile, cluj, zavorda, horos, barcelona,
  brescia, manastur, nechit, targoviste, arges (60 → 71 projects).
- **Checked** on a production build at 1440 and 390: the walls lead with the new
  works, Project panels (Nechit, Brescia, Zavorda), Hartă rows and labels.

### Open

- Client: real names, the 8 questions above, the 5 unclear folders, Argeș year
  (folder says 2026, photos 2025), bell types for Smeu and Barcelona.
- CMS copy (needs the user's OK): the homepage countries figure (“5 țări …
  Grecia (Muntele Athos)”, now 6 with Italy) and the works lead (“Peste 60 de
  lucrări … la Muntele Athos”; now 71).
- Italy has no outline on the map drawing and no homepage map-story card.
