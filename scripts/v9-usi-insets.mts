// Uși: sharper photos in the two hero insets (user's request and photos, 2026-12-06): the
// tympanum (Mântuitorul pe Mahramă, between two angels) and a saint in relief on a door leaf,
// in place of the older shots (the second one showed people at the door). Titles and lines unchanged.
// Dry run by default:
//   npx tsx --env-file=.env.local scripts/v9-usi-insets.mts [--write]
import { createReadStream, existsSync } from "node:fs";
import { createWriteClient } from "./lib/import-run";

const write = process.argv.includes("--write");
const client = createWriteClient();
const ID = "legacy-service-usi";
const DIR = ".migration/uploads/usi-insets";
const photos = [
  { file: "usi-timpan-mantuitorul.jpg", alt: "Timpanul ușii din cupru: Mântuitorul pe Mahramă, între doi îngeri, în relief" },
  { file: "usi-sf-antonie.jpg", alt: "Sfântul Antonie de la Pecerska, în relief pe canatul ușii din cupru" },
];
for (const { file } of photos) if (!existsSync(`${DIR}/${file}`)) throw new Error(`Missing ${DIR}/${file}`);

const doc = await client.fetch(`*[_id == $id][0]{_rev, heroInsets, "draft": defined(*[_id == "drafts." + $id][0])}`, { id: ID });
if (!doc) throw new Error(`${ID} not found`);
if (doc.draft) throw new Error(`drafts.${ID} exists: publish or discard it in the Studio first.`);
if (doc.heroInsets?.length !== 2) throw new Error(`Expected 2 heroInsets, found ${doc.heroInsets?.length}`);
doc.heroInsets.forEach((inset: { title?: { ro?: string }; image?: { asset?: { _ref?: string } } }, i: number) =>
  console.log(`${inset.title?.ro}: ${inset.image?.asset?._ref} → ${photos[i].file}`));
if (!write) { console.log("Dry run: nothing written."); process.exit(0); }

const insets = [];
for (const [i, inset] of doc.heroInsets.entries()) {
  const asset = await client.assets.upload("image", createReadStream(`${DIR}/${photos[i].file}`), { filename: photos[i].file });
  insets.push({ ...inset, image: { _type: "imageWithMetadata", asset: { _type: "reference", _ref: asset._id }, alt: { _type: "localeString", ro: photos[i].alt } } });
}
const res = await client.patch(ID).ifRevisionId(doc._rev).set({ heroInsets: insets }).commit();
console.log(`Written: ${res._rev}`);
