// Clopotar electronic: new hero photo (user's request and photo, 2026-12-02): the GM870 controller
// held up in the bell tower. Replaces coverImage on the published service; insets unchanged.
// Export the dataset first; dry run by default:
//   npx tsx --env-file=.env.local scripts/v8-clopotar-cover.mts [--write]
import { createReadStream, existsSync } from "node:fs";
import { createWriteClient } from "./lib/import-run";

const write = process.argv.includes("--write");
const client = createWriteClient();
const ID = "legacy-service-clopotar-electronic";
const FILE = ".migration/uploads/clopotar-cover/clopotar-electronic-controler.jpg";
const ALT = "Controlerul clopotarului electronic, ținut în mână în clopotniță, sub clopote";
if (!existsSync(FILE)) throw new Error(`Missing ${FILE}`);

const doc = await client.fetch(`*[_id == $id][0]{_rev, "draft": defined(*[_id == "drafts." + $id][0]), "old": coverImage.asset._ref}`, { id: ID });
if (!doc) throw new Error(`${ID} not found`);
if (doc.draft) throw new Error(`drafts.${ID} exists: publish or discard it in the Studio first.`);
console.log(`coverImage: ${doc.old} → ${FILE}\nalt: „${ALT}”`);
if (!write) { console.log("Dry run: nothing written."); process.exit(0); }

const asset = await client.assets.upload("image", createReadStream(FILE), { filename: "clopotar-electronic-controler.jpg" });
const res = await client.patch(ID).ifRevisionId(doc._rev)
  .set({ coverImage: { _type: "imageWithMetadata", asset: { _type: "reference", _ref: asset._id }, alt: { _type: "localeString", ro: ALT } } })
  .commit();
console.log(`Written: ${res._rev} (${asset._id})`);
