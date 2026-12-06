/**
 * v8: the Clopotar electronic card on the home page gets its own photo (user's
 * request, 2026-12-06): the clapper motors under the fixed bells. The service
 * page keeps its cover. Dry run by default; `--write` uploads and sets it.
 *
 *   npx tsx --env-file=.env.local scripts/v8-clopotar-home-card.mts [--write]
 */
import { createReadStream } from "node:fs";
import { createWriteClient } from "./lib/import-run";

const id = "legacy-service-clopotar-electronic";
const file = ".migration/assets/clopotar-electronic-home-card.jpg";
const alt = {
  _type: "localeString",
  ro: "Motoarele clopotarului electronic trag limbile clopotelor fixe, în clopotniță",
  en: "The electronic ringer's motors pull the clappers of the fixed bells in the belfry",
};

const client = createWriteClient();
const doc = await client.fetch(`*[_id == $id][0]{_id, "draft": defined(*[_id == "drafts." + $id][0]), homeCardImage}`, { id });
if (!doc) throw new Error(`${id} not found`);
console.log(`${id}: homeCardImage ${doc.homeCardImage ? "set" : "empty"}, draft ${doc.draft ? "yes" : "no"}`);
if (!process.argv.includes("--write")) { console.log(`Dry run: would upload ${file} and set homeCardImage.`); process.exit(0); }

const asset = await client.assets.upload("image", createReadStream(file), { filename: "clopotar-electronic-home-card.jpg" });
const value = { _type: "imageWithMetadata", alt, asset: { _type: "reference", _ref: asset._id } };
const tx = client.transaction().patch(id, (p) => p.set({ homeCardImage: value }));
if (doc.draft) tx.patch(`drafts.${id}`, (p) => p.set({ homeCardImage: value }));
await tx.commit();
console.log(`Set homeCardImage to ${asset._id}.`);
