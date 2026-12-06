/**
 * v9: the homepage map story names Italy instead of Belgium (2026-12-06). There
 * is a work in Italy (Chiari, Brescia) and none in Belgium yet, so the works
 * lead under "Din lucrările noastre" now reads "…până în Spania, Italia și la
 * Muntele Athos." The map itself (outline, card, list) is in the code.
 * Dry run by default; `--write` patches the published document and its draft.
 *
 *   npx tsx --env-file=.env.local scripts/v9-home-map-italy.mts [--write]
 */
import { createWriteClient } from "./lib/import-run";

const write = process.argv.includes("--write");
const client = createWriteClient();
const docs: { _id: string; lead?: string }[] = await client.fetch(`*[_id in ["homePage", "drafts.homePage"]]{_id, "lead": works.lead.ro}`);

const tx = client.transaction();
let n = 0;
for (const doc of docs) {
  if (!doc.lead?.includes("Belgia")) continue;
  const lead = doc.lead.replace("Belgia", "Italia");
  console.log(`${doc._id}\n  ${doc.lead}\n→ ${lead}`);
  tx.patch(doc._id, (p) => p.set({ "works.lead.ro": lead }));
  n++;
}
if (!write) console.log(`\nDry run: ${n} patch(es). Run with --write to apply.`);
else if (n) { await tx.commit(); console.log(`\nApplied ${n} patch(es).`); }
