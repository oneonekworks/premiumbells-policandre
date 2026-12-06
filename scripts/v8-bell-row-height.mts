/**
 * v8: the 160 kg row of the "Fără balans" size table had a height of 660 cm
 * (the copy deck, docs/design/clarity-v6/copy/clopote-fara-balans.md, has
 * 66 cm). One bell ten times too tall drew a spike in Set 3 and, since the set
 * miniatures share one scale, shrank every other miniature (2026-12-06).
 *
 * Finds size-table rows whose height is more than twice the diameter (a real
 * bell is about as tall as it is wide), and sets the 160 kg one to 66 cm.
 * Dry run by default; `--write` patches the published document and its draft.
 *
 *   npx tsx --env-file=.env.local scripts/v8-bell-row-height.mts [--write]
 */
import { createWriteClient } from "./lib/import-run";

const fixes: Record<number, number> = { 160: 66 }; // weightKg -> heightCm

const write = process.argv.includes("--write");
const client = createWriteClient();
type Row = { _key: string; weightKg?: number; diameterCm?: number; heightCm?: number };
const docs: { _id: string; t?: string; sections?: { _key: string; _type: string; rows?: Row[] }[] }[] = await client.fetch(
  `*[_type == "service" && count(sections[_type == "sectionBellSizes"]) > 0]{_id, "t": title.ro, sections[_type == "sectionBellSizes"]{_key, _type, rows}}`,
);

const tx = client.transaction();
let n = 0;
for (const doc of docs) {
  for (const section of doc.sections ?? []) {
    for (const row of section.rows ?? []) {
      if (!row.heightCm || !row.diameterCm || row.heightCm <= row.diameterCm * 2) continue;
      const want = row.weightKg ? fixes[row.weightKg] : undefined;
      console.log(`${want ? "change" : "  odd "}  ${doc._id.padEnd(40)} ${row.weightKg} kg  Ø ${row.diameterCm} cm  h ${row.heightCm} cm${want ? ` -> ${want} cm` : " (no fix listed)"}  ${doc.t ?? ""}`);
      if (!want) continue;
      tx.patch(doc._id, (p) => p.set({ [`sections[_key=="${section._key}"].rows[_key=="${row._key}"].heightCm`]: want }));
      n++;
    }
  }
}

if (!write) console.log(`\nDry run: ${n} patch(es). Run with --write to apply.`);
else if (n) { await tx.commit(); console.log(`\nApplied ${n} patch(es).`); }
