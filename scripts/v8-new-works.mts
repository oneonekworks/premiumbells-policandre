// New works 2026, step 4 (docs/new-works-2026-plan.md): the 11 clear works as new projects, from
// the picks the user approved (scripts/new-works-2026-picks.mjs, docs/v8-new-works-picks.md).
// One project per work, fixed ID `new2026-<id>`, publishedLanguages ['ro']: provisional title,
// slug, category, location, year, bell types where clear, a provisional Romanian summary,
// cover = the first pick, gallery = all picks (cover first, as the legacy projects do), with alt.
// Photos: EXIF rotation baked in, ≤ 3200 px on the long side, metadata stripped, JPEG q90,
// cached under .migration/uploads/new-works-2026/ (the dry run prepares them, uploads nothing).
// Export the dataset first (from ../studio-premiumbells):
//   npx sanity dataset export production .migration/backups/<name>.tar.gz --no-assets
// Then, each step only after the user's OK:
//   npx tsx --env-file=.env.local scripts/v8-new-works.mts            dry run (default)
//   npx tsx --env-file=.env.local scripts/v8-new-works.mts --write    upload photos, create the drafts
//   npx tsx --env-file=.env.local scripts/v8-new-works.mts --publish  publish the drafts
// Optional work ids after the flags limit the run (e.g. `--write smeu viile`).
import { createReadStream, existsSync, mkdirSync, statSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { createWriteClient } from "./lib/import-run";
import { ROOT, WORKS } from "./new-works-2026-picks.mjs";

type Photo = { file: string; alt: string };
type Work = {
  id: string; title: string; category: string; county?: string; locality?: string; country: string;
  year: number; bellTypes?: string[]; description: string; photos: Photo[];
};

const write = process.argv.includes("--write");
const publish = process.argv.includes("--publish");
if (write && publish) throw new Error("Use --write or --publish, not both.");
const only = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const works = (WORKS as Work[]).filter((w) => !only.length || only.includes(w.id));
if (only.length && works.length !== only.length) throw new Error(`Unknown work id in: ${only.join(", ")}`);

const client = createWriteClient();
const CACHE = ".migration/uploads/new-works-2026";
const MAX = 3200;
const docId = (w: Work) => `new2026-${w.id}`;
const ls = (ro: string) => ({ _type: "localeString", ro });
const lt = (ro: string) => ({ _type: "localeText", ro });
const slugify = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()
  .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const slugOf = (w: Work) => slugify(w.title);

// ---------- Checks (read-only) ----------

for (const w of works) {
  if (w.photos.length > 21) throw new Error(`${w.id}: ${w.photos.length} photos (max 21)`);
  const missing = w.photos.filter((p) => !existsSync(path.join(ROOT, p.file)));
  if (missing.length) throw new Error(`${w.id}: missing files:\n${missing.map((p) => p.file).join("\n")}`);
  const dupes = w.photos.filter((p, i) => w.photos.findIndex((q) => q.file === p.file) !== i);
  if (dupes.length) throw new Error(`${w.id}: picked twice: ${dupes.map((p) => p.file).join(", ")}`);
}

const state = await client.fetch<{
  categories: { _id: string; title: string }[];
  slugs: { _id: string; slug: string }[];
  existing: { _id: string; _rev: string }[];
}>(`{
  "categories": *[_type == "workCategory" && !(_id in path("drafts.**"))]{_id, "title": title.ro},
  "slugs": *[_type == "project"]{_id, "slug": slug.current},
  "existing": *[_id in $ids]{_id, _rev}
}`, { ids: works.flatMap((w) => [docId(w), `drafts.${docId(w)}`]) });

const categoryId = (w: Work) => {
  const found = state.categories.filter((c) => c.title === w.category);
  if (found.length !== 1) throw new Error(`${w.id}: category "${w.category}" matches ${found.length} categories`);
  return found[0]._id;
};
for (const w of works) {
  categoryId(w);
  const clash = state.slugs.find((s) => s.slug === slugOf(w) && s._id.replace(/^drafts\./, "") !== docId(w));
  if (clash) throw new Error(`${w.id}: slug "${slugOf(w)}" is already used by ${clash._id}`);
  if (works.some((o) => o !== w && slugOf(o) === slugOf(w))) throw new Error(`${w.id}: slug "${slugOf(w)}" twice`);
}
const exists = (id: string) => state.existing.find((d) => d._id === id);

// ---------- Publish ----------

if (publish) {
  const tx = client.transaction();
  for (const w of works) {
    const id = docId(w);
    if (exists(id)) throw new Error(`${id} is already published: nothing to do for it.`);
    if (!exists(`drafts.${id}`)) throw new Error(`drafts.${id} not found: run --write first.`);
  }
  const drafts = await client.fetch<Record<string, unknown>[]>(`*[_id in $ids]`, { ids: works.map((w) => `drafts.${docId(w)}`) });
  for (const draft of drafts) {
    const { _id, _rev, _createdAt, _updatedAt, ...content } = draft as { _id: string; _rev: string; _createdAt: string; _updatedAt: string };
    tx.create({ ...content, _id: _id.replace(/^drafts\./, ""), _type: "project" });
    tx.delete(_id);
  }
  const res = await tx.commit();
  console.log(`Published ${drafts.length}: ${drafts.map((d) => (d._id as string).replace(/^drafts\./, "")).join(", ")} (${res.transactionId})`);
  process.exit(0);
}

for (const w of works) {
  if (exists(docId(w))) throw new Error(`${docId(w)} is already published: this script does not overwrite it.`);
  if (exists(`drafts.${docId(w)}`)) throw new Error(`drafts.${docId(w)} exists: discard it in the Studio first.`);
}

// ---------- Prepare the photos (local only) ----------

/** Rotated, ≤ 3200 px, metadata stripped (sharp keeps none unless asked), JPEG q90. */
async function prepare(w: Work, p: Photo, index: number) {
  const dir = path.join(CACHE, w.id);
  mkdirSync(dir, { recursive: true });
  const name = `${String(index + 1).padStart(2, "0")}-${path.basename(p.file).replace(/\.\w+$/, "").replace(/[^\w-]+/g, "-")}.jpg`;
  const out = path.join(dir, name);
  if (!existsSync(out)) {
    await sharp(path.join(ROOT, p.file), { failOn: "none" }).rotate()
      .resize(MAX, MAX, { fit: "inside", withoutEnlargement: true })
      .flatten({ background: "#ffffff" })
      .jpeg({ quality: 90, mozjpeg: true }).toFile(out);
  }
  const meta = await sharp(out).metadata();
  return { out, w: meta.width!, h: meta.height!, bytes: statSync(out).size, exif: Boolean(meta.exif || meta.xmp || meta.iptc) };
}

const prepared = new Map<string, Awaited<ReturnType<typeof prepare>>[]>();
let total = 0;
for (const w of works) {
  const files = [];
  for (const [i, p] of w.photos.entries()) files.push(await prepare(w, p, i));
  if (files.some((f) => f.exif)) throw new Error(`${w.id}: metadata left in a prepared photo`);
  prepared.set(w.id, files);
  const bytes = files.reduce((s, f) => s + f.bytes, 0);
  total += bytes;
  const cover = files[0];
  const place = [w.locality, w.county, w.country].filter(Boolean).join(", ");
  console.log(`${docId(w)} · "${w.title}" · /${slugOf(w)} · ${w.category} · ${place} · ${w.year}` +
    `${w.bellTypes ? ` · ${w.bellTypes.join(", ")}` : ""}\n  ${w.photos.length} photos, ${(bytes / 1e6).toFixed(1)} MB; ` +
    `cover ${path.basename(w.photos[0].file)} ${cover.w}×${cover.h}${cover.w > cover.h ? "" : " (portrait)"}\n  „${w.description}”`);
}
console.log(`\n${works.length} works, ${works.reduce((s, w) => s + w.photos.length, 0)} photos, ${(total / 1e6).toFixed(0)} MB prepared in ${CACHE}/.`);

if (!write) {
  console.log("Dry run: nothing uploaded or written. --write uploads the photos and creates the drafts.");
  process.exit(0);
}

// ---------- Write the drafts ----------

const ref = (id: string) => ({ _type: "reference", _ref: id });
const tx = client.transaction();
for (const w of works) {
  const gallery = [];
  for (const [i, f] of prepared.get(w.id)!.entries()) {
    const asset = await client.assets.upload("image", createReadStream(f.out), { filename: path.basename(w.photos[i].file) });
    gallery.push({ _key: `${w.id.slice(0, 8)}${String(i + 1).padStart(2, "0")}`, _type: "imageWithMetadata", asset: ref(asset._id), alt: ls(w.photos[i].alt) });
    process.stdout.write(".");
  }
  const { _key, ...cover } = gallery[0];
  tx.create({
    _id: `drafts.${docId(w)}`, _type: "project",
    publishedLanguages: ["ro"],
    title: ls(w.title),
    slug: { _type: "slug", current: slugOf(w) },
    category: ref(categoryId(w)),
    location: { ...(w.locality ? { locality: w.locality } : {}), ...(w.county ? { county: w.county } : {}), country: w.country },
    ...(w.bellTypes ? { bellTypes: w.bellTypes } : {}),
    year: w.year,
    summary: lt(w.description),
    coverImage: cover,
    gallery,
    featured: false,
  });
  console.log(` ${w.id}`);
}
const res = await tx.commit();
console.log(`Drafts created (${res.transactionId}). Check them in the Studio, then --publish after the OK.`);
