// Homepage hero: new photo for the Clopote slice (user's request and photo, 2026-12-03): a bell
// with the Mother of God and Child in relief and gilded ornament bands. Hotspot on the icon.
// Export the dataset first; dry run by default:
//   npx tsx --env-file=.env.local scripts/v8-home-hero-clopote.mts [--write]
import { createReadStream, existsSync } from "node:fs";
import { createWriteClient } from "./lib/import-run";

const write = process.argv.includes("--write");
const client = createWriteClient();
const ID = "homePage";
const FILE = ".migration/uploads/home-hero/clopot-maica-domnului.jpg";
const ALT = "Clopot cu icoana Maicii Domnului cu Pruncul în relief și brâie ornamentale aurite";
if (!existsSync(FILE)) throw new Error(`Missing ${FILE}`);

const doc = await client.fetch(`*[_id == $id][0]{_rev, "draft": defined(*[_id == "drafts." + $id][0]), "old": hero.slices[_key == "clopote"][0].image.asset._ref}`, { id: ID });
if (!doc?.old) throw new Error("No Clopote slice on the home page");
if (doc.draft) throw new Error(`drafts.${ID} exists: publish or discard it in the Studio first.`);
console.log(`hero.slices[clopote].image: ${doc.old} → ${FILE}\nalt: „${ALT}”`);
if (!write) { console.log("Dry run: nothing written."); process.exit(0); }

const asset = await client.assets.upload("image", createReadStream(FILE), { filename: "clopot-maica-domnului.jpg" });
const res = await client.patch(ID).ifRevisionId(doc._rev)
  .set({ 'hero.slices[_key=="clopote"].image': {
    _type: "imageWithMetadata", asset: { _type: "reference", _ref: asset._id },
    hotspot: { _type: "sanity.imageHotspot", x: 0.43, y: 0.52, width: 0.5, height: 0.6 },
    alt: { _type: "localeString", ro: ALT },
  } })
  .commit();
console.log(`Written: ${res._rev} (${asset._id})`);
