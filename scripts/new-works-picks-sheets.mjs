// New works 2026, step 2: one contact sheet per work for the user's OK. The cover comes first,
// cropped 4:5 as the Works wall shows it; then every pick in gallery order, numbered.
//   node scripts/new-works-picks-sheets.mjs [workId ...]
import {createRequire} from 'node:module';
import fs from 'node:fs'; import path from 'node:path';
import {ROOT, WORKS} from './new-works-2026-picks.mjs';
const require = createRequire(import.meta.url);
const sharp = require('sharp');
const OUT = '.migration/new-works-2026/picks';
fs.mkdirSync(OUT, {recursive: true});
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const ids = process.argv.slice(2);
for (const w of WORKS.filter((x) => !ids.length || ids.includes(x.id))) {
  const T = 260, cols = 6, CW = 2 * T, CH = Math.round(CW * 5 / 4), H = 46;
  const rows = Math.ceil(w.photos.length / cols);
  const cover = await sharp(path.join(ROOT, w.photos[0].file), {failOn: 'none'}).rotate().resize(CW, CH, {fit: 'cover'}).jpeg().toBuffer();
  const tiles = await Promise.all(w.photos.map(async (ph, i) => {
    const img = await sharp(path.join(ROOT, ph.file), {failOn: 'none'}).rotate().resize(T, T - 34, {fit: 'contain', background: '#222'}).extend({bottom: 34, background: '#111'}).jpeg().toBuffer();
    const label = Buffer.from(`<svg width="${T}" height="34"><text x="4" y="14" font-size="13" fill="#ff0" font-family="sans-serif">${i + 1}${i ? '' : ' · copertă'} <tspan fill="#aaa" font-size="11">${esc(path.basename(ph.file).slice(0, 30))}</tspan></text><text x="4" y="29" font-size="11" fill="#fff" font-family="sans-serif">${esc(ph.alt.slice(0, 44))}</text></svg>`);
    return {input: await sharp(img).composite([{input: label, top: T - 34, left: 0}]).toBuffer(), top: H + Math.floor(i / cols) * T, left: CW + 20 + (i % cols) * T};
  }));
  const width = CW + 20 + cols * T, height = H + Math.max(CH, rows * T);
  const head = Buffer.from(`<svg width="${width}" height="${H}"><text x="8" y="30" font-size="22" fill="#000" font-family="sans-serif">${esc(w.title)} · ${w.category} · ${w.year} · ${w.photos.length} fotografii (copertă 4:5, ca pe perete)</text></svg>`);
  await sharp({create: {width, height, channels: 3, background: '#fff'}})
    .composite([{input: head, top: 0, left: 0}, {input: cover, top: H, left: 0}, ...tiles]).jpeg({quality: 78}).toFile(path.join(OUT, `${w.id}.jpg`));
  console.log(w.id, w.photos.length);
}
