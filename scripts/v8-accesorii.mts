// Accesorii (user, 2026-12-04): the new work category and its first work, the stair-carpet
// fixings at the Patriarchal Residence in Bucharest (folder 75 of `lucrari noi PB 2026`).
// Export the dataset first, as in v8-new-works.mts. Then, each step only after the user's OK:
//   npx tsx --env-file=.env.local scripts/v8-accesorii.mts            dry run (default)
//   npx tsx --env-file=.env.local scripts/v8-accesorii.mts --write    upload photos, create the two drafts
//   npx tsx --env-file=.env.local scripts/v8-accesorii.mts --publish  publish both
import { createReadStream, mkdirSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { createWriteClient } from "./lib/import-run";
import { ROOT } from "./new-works-2026-picks.mjs";

const write = process.argv.includes("--write");
const publish = process.argv.includes("--publish");
if (write && publish) throw new Error("Use --write or --publish, not both.");

const CATEGORY = "category-accesorii";
const WORK = "new2026-prinderi-patriarhie";
const SLUG = "resedinta-patriarhala-bucuresti";
const folder = readdirSync(ROOT).find((name) => name.startsWith("75."));
if (!folder) throw new Error("Folder 75 not found");

// Cover first. Left out: IMG_6682 (tape measure) and IMG_6622 (the gate's hinge).
const photos: [file: string, alt: string][] = [
  ["f5c3812d-8d84-4991-850f-dc718857dc7c.JPG", "Scara Reședinței Patriarhale, cu covorul roșu fixat de bare și prinderi aurii"],
  ["IMG_0818.JPG", "Prindere aurie pentru covorul scării, cu împletituri și capăt în formă de con"],
  ["f15a4c74-11d5-4316-828d-cf9c339341e7.JPG", "Intrarea Reședinței Patriarhale, cu covorul prins pe trepte"],
  ["2925fe30-aa76-47bd-809a-9cf2107ca2e7.JPG", "Reședința Patriarhală din București, fațada cu scara de onoare"],
  ["595d9c5b-7534-4c19-b4ae-44e2eb1f5130.JPG", "Scara de onoare cu covorul roșu, văzută din lateral"],
  ["IMG_4108.JPG", "Două prinderi, văzute din față și din profil"],
  ["IMG_4094.JPG", "Prinderea în palmă, cu împletitura în relief"],
  ["IMG_4095.JPG", "Prinderea în palmă, văzută din spate"],
  ["IMG_4092.JPG", "Prinderea în palmă, înainte de montaj"],
  ["IMG_4093.JPG", "Prinderea în palmă, văzută din lateral"],
  ["IMG_6618.JPG", "Prinderea montată pe treapta de granit"],
  ["IMG_6384.JPG", "Treptele cu prinderile montate, înainte de așezarea covorului"],
];

const client = createWriteClient();
const ls = (ro: string) => ({ _type: "localeString", ro });
const ids = [CATEGORY, WORK];
const existing = await client.fetch<string[]>(`*[_id in $ids]._id`, { ids: ids.flatMap((id) => [id, `drafts.${id}`]) }, { perspective: "raw" });
const clash = await client.fetch<string[]>(
  `*[(_type == "project" && slug.current == $slug || _type == "workCategory" && slug.ro.current == "accesorii") && !(_id in $ids)]._id`,
  { slug: SLUG, ids: ids.flatMap((id) => [id, `drafts.${id}`]) }, { perspective: "raw" });
if (clash.length) throw new Error(`Address already used by ${clash.join(", ")}`);
if (ids.some((id) => existing.includes(id))) throw new Error(`Already published: ${existing.join(", ")}`);

if (publish) {
  const drafts = await client.fetch<Record<string, unknown>[]>(`*[_id in $ids]`, { ids: ids.map((id) => `drafts.${id}`) }, { perspective: "raw" });
  if (drafts.length !== 2) throw new Error("Both drafts are needed: run --write first.");
  const tx = client.transaction();
  for (const draft of drafts) {
    const content = Object.fromEntries(Object.entries(draft).filter(([key]) => !["_rev", "_createdAt", "_updatedAt", "_system"].includes(key)));
    const id = (draft._id as string).replace(/^drafts\./, "");
    tx.create({ ...content, _id: id, _type: draft._type as string, ...(id === WORK ? { category: { _type: "reference", _ref: CATEGORY } } : {}) });
    tx.delete(draft._id as string);
  }
  const res = await tx.commit();
  console.log(`Published ${ids.join(", ")} (${res.transactionId})`);
  process.exit(0);
}
if (existing.length) throw new Error(`Drafts exist: ${existing.join(", ")}. Discard them in the Studio first.`);

// Rotated, ≤ 3200 px, metadata stripped, JPEG q90 (local files only).
const cache = ".migration/uploads/new-works-2026/prinderi";
mkdirSync(cache, { recursive: true });
const files: string[] = [];
for (const [index, [file, alt]] of photos.entries()) {
  const out = path.join(cache, `${String(index + 1).padStart(2, "0")}-${path.parse(file).name}.jpg`);
  const info = await sharp(path.join(ROOT, folder, file)).rotate()
    .resize(3200, 3200, { fit: "inside", withoutEnlargement: true }).jpeg({ quality: 90, mozjpeg: true }).toFile(out);
  files.push(out);
  console.log(`${index === 0 ? "cover" : "     "} ${path.basename(out)} ${info.width}×${info.height} ${(statSync(out).size / 1e6).toFixed(1)} MB · ${alt}`);
}
console.log(`\ncategory ${CATEGORY} "Accesorii" /lucrarile-noastre/accesorii\nwork ${WORK} /lucrarile-noastre/accesorii/${SLUG}`);
if (!write) {
  console.log("Dry run: nothing uploaded or written.");
  process.exit(0);
}

const gallery: Record<string, unknown>[] = [];
for (const [index, file] of files.entries()) {
  const asset = await client.assets.upload("image", createReadStream(file), { filename: photos[index][0] });
  gallery.push({
    _key: `prinderi${String(index + 1).padStart(2, "0")}`, _type: "imageWithMetadata",
    asset: { _type: "reference", _ref: asset._id }, alt: ls(photos[index][1]),
  });
}
const image = (index: number) => Object.fromEntries(Object.entries(gallery[index]).filter(([key]) => key !== "_key"));
const res = await client.transaction()
  .create({
    _id: `drafts.${CATEGORY}`, _type: "workCategory", publishedLanguages: ["ro"],
    title: ls("Accesorii"), slug: { _type: "localeSlug", ro: { _type: "slug", current: "accesorii" } },
    craft: "accesorii", offerLine: ls("Doriți accesorii asemănătoare?"),
    coverImage: image(1), displayOrder: 60, enabled: true,
  })
  .create({
    _id: `drafts.${WORK}`, _type: "project", publishedLanguages: ["ro"],
    title: ls("Reședința Patriarhală, București"), slug: { _type: "slug", current: SLUG },
    // Weak until the category is published in the same step.
    category: { _type: "reference", _ref: CATEGORY, _weak: true, _strengthenOnPublish: { type: "workCategory" } },
    location: { locality: "București", county: "București", country: "RO" }, year: 2024,
    summary: { _type: "localeText", ro: "Prinderi ornamentale aurii pentru covorul scării de onoare, cu împletituri în relief și capete în formă de con." },
    coverImage: image(0), gallery, featured: false,
  })
  .commit();
console.log(`Drafts created (${res.transactionId}).`);
