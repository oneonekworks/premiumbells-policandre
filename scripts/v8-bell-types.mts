/**
 * v8: set the bell type ("Cu jug" / "Fără balans") on bell works, from a look at
 * every work's photos (2026-12-06). A yoke or headstock on an axle = cu-jug; bells
 * hung rigid with only the clapper pulled = fara-balans; both when a work has both.
 * Works not listed here stay as they are (unclear photos stay untagged and keep
 * showing under both filters).
 *
 * Dry run by default; `--write` patches the published document and, where one
 * exists, its draft (so an open Studio edit does not bring the old value back).
 *
 *   npx tsx --env-file=.env.local scripts/v8-bell-types.mts [--write]
 */
import { createWriteClient } from "./lib/import-run";

const J = ["cu-jug"];
const F = ["fara-balans"];
const B = ["cu-jug", "fara-balans"];

const types: Record<string, string[]> = {
  // untagged until now
  "legacy-automatizari-fratautii-vechi-1": J, // 700 kg bell on a steel headstock with a swing drive
  "legacy-automatizari-fratautii-vechi-2": F, // six fixed bells, electronic clappers
  "legacy-clopote-2021-soimaresti-neamt": J, // wooden headstock on bearings
  "legacy-clopote-clopote-calugareni-neamt-2021": J, // wooden headstock, axle in bearings
  "legacy-clopote-clopote-saveni-botosani": F, // fixed set in a wooden frame
  "legacy-clopote-gramesti-suceava": J, // single bell on a yoke, rope
  "legacy-clopote-hurdugi": J, // bell lifted in on a yoke
  "legacy-clopote-magazin-iasi": J, // shop display on wooden yokes
  "legacy-clopote-resita": F, // fixed bells hung in the church
  "new2026-smeu": J, // headstocks with swing motors
  // tagged, but the work has both kinds
  "legacy-clopote-clopote-satul-doina": B, // big bell on a wooden yoke + fixed set
  "legacy-clopote-galati-sf-stelian": B, // big bell in a swinging frame + fixed set
  "legacy-clopote-persani-fagaras": B, // big bell on a steel headstock + fixed small bells
};

const write = process.argv.includes("--write");
const client = createWriteClient();
const ids = Object.keys(types);
const docs: { _id: string; bellTypes?: string[]; t?: string }[] = await client.fetch(
  `*[_id in $ids || _id in $drafts]{_id, bellTypes, "t": title.ro}`,
  { ids, drafts: ids.map((id) => `drafts.${id}`) },
);

const tx = client.transaction();
let n = 0;
for (const doc of docs) {
  const want = types[doc._id.replace(/^drafts\./, "")];
  const same = JSON.stringify(doc.bellTypes ?? []) === JSON.stringify(want);
  console.log(`${same ? "  same" : "change"}  ${doc._id.padEnd(48)} ${JSON.stringify(doc.bellTypes ?? null).padEnd(28)} -> ${JSON.stringify(want)}  ${doc.t ?? ""}`);
  if (!same) { tx.patch(doc._id, (p) => p.set({ bellTypes: want })); n++; }
}
const missing = ids.filter((id) => !docs.some((d) => d._id === id));
if (missing.length) throw new Error(`Not found: ${missing.join(", ")}`);

if (!write) console.log(`\nDry run: ${n} patch(es). Run with --write to apply.`);
else if (n) { await tx.commit(); console.log(`\nApplied ${n} patch(es).`); }
