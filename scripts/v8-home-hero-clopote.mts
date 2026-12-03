// Homepage hero: new photo for the Clopote slice (user's request and photo, 2026-12-03): a bell
// with the Mother of God and Child in relief and gilded ornament bands. Hotspot on the icon.
// 2026-12-03, second pass (user: too zoomed in): the slice photo box is ≈ 2.3:1 on desktop (the
// photo overscans the slice by 40% each side), so a 3:2 photo showed only the middle half of its
// height. The upload is widened to 1840 × 800 by mirroring 320 px of its own edges each side
// (sharp extend, mirror); the added edges fall in the overscan and are not seen.
// Export the dataset first; dry run by default:
//   npx tsx --env-file=.env.local scripts/v8-home-hero-clopote.mts [--write]
import { createReadStream, existsSync } from "node:fs";
import sharp from "sharp";
import { createWriteClient } from "./lib/import-run";

const write = process.argv.includes("--write");
const client = createWriteClient();
const ID = "homePage";
const SOURCE = ".migration/uploads/home-hero/clopot-maica-domnului.jpg";
const FILE = ".migration/uploads/home-hero/clopot-maica-domnului-wide.jpg";
const ALT = "Clopot cu icoana Maicii Domnului cu Pruncul în relief și brâie ornamentale aurite";
if (!existsSync(SOURCE)) throw new Error(`Missing ${SOURCE}`);
if (!existsSync(FILE)) await sharp(SOURCE).extend({ left: 320, right: 320, extendWith: "mirror" }).jpeg({ quality: 92, mozjpeg: true }).toFile(FILE);

const doc = await client.fetch(`*[_id == $id][0]{_rev, "draft": defined(*[_id == "drafts." + $id][0]), "old": hero.slices[_key == "clopote"][0].image.asset._ref}`, { id: ID });
if (!doc?.old) throw new Error("No Clopote slice on the home page");
if (doc.draft) throw new Error(`drafts.${ID} exists: publish or discard it in the Studio first.`);
console.log(`hero.slices[clopote].image: ${doc.old} → ${FILE}\nalt: „${ALT}”`);
if (!write) { console.log("Dry run: nothing written."); process.exit(0); }

const asset = await client.assets.upload("image", createReadStream(FILE), { filename: "clopot-maica-domnului-wide.jpg" });
const res = await client.patch(ID).ifRevisionId(doc._rev)
  .set({ 'hero.slices[_key=="clopote"].image': {
    _type: "imageWithMetadata", asset: { _type: "reference", _ref: asset._id },
    hotspot: { _type: "sanity.imageHotspot", x: 0.48, y: 0.5, width: 0.5, height: 0.9 },
    alt: { _type: "localeString", ro: ALT },
  } })
  .commit();
console.log(`Written: ${res._rev} (${asset._id})`);
