// Clopotar electronic: the six films of the legacy page (data/services.js in ../rbells-tw) as a
// sectionVideos on the published service (user's request, 2026-12-02). The page shows a film only
// when it has a poster, so each gets a frame from the film (AVFoundation, see the frames folder).
// Films are uploaded as they are (640–848 px, 0:23–4:13). Titles are provisional, Romanian only
// (the service publishes RO only).
// Downloads: .migration/uploads/clopotar-videos/<n>.mp4 and frames <n>-<percent>.jpg.
// Export the dataset first; dry run by default:
//   npx tsx --env-file=.env.local scripts/v8-clopotar-videos.mts [--write]
import { createReadStream, existsSync, statSync } from "node:fs";
import path from "node:path";
import { createWriteClient } from "./lib/import-run";

const write = process.argv.includes("--write");
const client = createWriteClient();
const ID = "legacy-service-clopotar-electronic";
const DIR = ".migration/uploads/clopotar-videos";
const ls = (ro: string) => ({ _type: "localeString", ro });

const films = [
  { n: 1, frame: 0, duration: "1:45", title: "Clopotnița, cu clopotele trase de clopotar" },
  { n: 2, frame: 0, duration: "1:04", title: "Un rând de clopote fixe, trase de clopotar" },
  { n: 3, frame: 15, duration: "0:23", title: "Clopotele mari, sub acoperișul de lemn al clopotniței" },
  { n: 4, frame: 0, duration: "1:01", title: "Controlerul, la pornirea unei melodii" },
  { n: 5, frame: 0, duration: "4:13", title: "Clopotele, pornite din telecomandă" },
  { n: 6, frame: 0, duration: "1:10", title: "Același rând de clopote, o altă melodie" },
];
const file = (f: (typeof films)[number]) => path.join(DIR, `${f.n}.mp4`);
const poster = (f: (typeof films)[number]) => path.join(DIR, `${f.n}-${f.frame}.jpg`);

const missing = films.flatMap((f) => [file(f), poster(f)]).filter((p) => !existsSync(p));
if (missing.length) throw new Error(`Missing files:\n${missing.join("\n")}`);

const doc = await client.fetch(`*[_id == $id][0]{_rev, "draft": defined(*[_id == "drafts." + $id][0]), "types": sections[]._type}`, { id: ID });
if (!doc) throw new Error(`${ID} not found`);
if (doc.draft) throw new Error(`drafts.${ID} exists: publish or discard it in the Studio first.`);
if (doc.types.includes("sectionVideos")) throw new Error("The service already has a video section.");

for (const f of films) console.log(`${f.n}. ${f.duration} · ${(statSync(file(f)).size / 1e6).toFixed(1)} MB · poster ${path.basename(poster(f))} · „${f.title}”`);
console.log(`Adds a "Video" section after: ${doc.types.join(", ")}`);
if (!write) {
  console.log("Dry run: nothing uploaded or written. Add --write to upload and add the section.");
  process.exit(0);
}

const ref = (id: string) => ({ _type: "reference", _ref: id });
const videos = [];
for (const f of films) {
  const video = await client.assets.upload("file", createReadStream(file(f)), { filename: `clopotar-electronic-${f.n}.mp4`, contentType: "video/mp4" });
  const image = await client.assets.upload("image", createReadStream(poster(f)), { filename: `clopotar-electronic-${f.n}-poster.jpg` });
  videos.push({
    _key: `film${f.n}`, _type: "video", provider: "file",
    file: { _type: "file", asset: ref(video._id) },
    title: ls(f.title), duration: f.duration,
    poster: { _type: "imageWithMetadata", asset: ref(image._id), alt: ls(f.title) },
  });
  console.log(`uploaded ${f.n}`);
}
const res = await client.patch(ID).ifRevisionId(doc._rev)
  .append("sections", [{ _key: "videos2", _type: "sectionVideos", heading: ls("Vedeți cum sună"), videos }])
  .commit();
console.log(`Written: ${res._rev}`);
