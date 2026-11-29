// New works 2026, step 1 (docs/new-works-2026-plan.md): shortlist per work, nothing uploaded.
// Per work: web folders only where they exist (never Print / Tipar print sets), exact copies dropped
// (content hash), near-duplicates grouped (difference hash, tighter for shots taken seconds apart),
// the sharpest of each group kept. Writes .migration/new-works-2026/<id>/candidates.json and
// numbered contact sheets (48 per page) of the candidates.
//   node scripts/new-works-shortlist.mjs [workId ...]
import {createRequire} from 'node:module';
import crypto from 'node:crypto';
import fs from 'node:fs'; import path from 'node:path';
const require = createRequire(import.meta.url);
const sharp = require('sharp');

export const ROOT = '/Users/amanoila/Dev/premiumbells/2026+ assets/lucrari noi PB 2026';
export const WORKS = {
  smeu: ['56 Smeu Iasi '], // "2 310 kg Tipar" is the casting mould, not a print set
  viile: ['69 Viile Sibiului /web'],
  cluj: ['71 Cluj Alexandru Ciui/01 Montaj web ', '71 Cluj Alexandru Ciui/02 Final web', '71 Cluj Alexandru Ciui/03 iPS Andrei web', '71 Cluj Alexandru Ciui/Web Cluj '],
  zavorda: ['72. Zavordas Grecia Montaj '],
  horos: ['74. Horos Ziua Crucii'],
  barcelona: ['76. Barcelona sept 2024'],
  brescia: ['78. Brescia Chiari '],
  manastur: ['80. Catedrala Manastur Cluj'],
  nechit: ['83 Nechit Montaj'],
  targoviste: ['86. Târgoviște '],
  arges: ['Curtea de Argeș 2026'],
};
const OUT = '.migration/new-works-2026';

const walk = (d) => fs.readdirSync(d, {withFileTypes: true}).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
const hamming = (a, b) => { let n = 0; for (let i = 0; i < a.length; i++) n += a[i] !== b[i]; return n; };

async function analyse(file) {
  const buf = fs.readFileSync(file);
  const md5 = crypto.createHash('md5').update(buf).digest('hex');
  const meta = await sharp(buf, {failOn: 'none'}).metadata();
  const m = meta.exif ? meta.exif.toString('latin1').match(/(\d{4}):(\d\d):(\d\d) (\d\d):(\d\d):(\d\d)/g) : null;
  const date = m ? m[m.length - 1] : null; // DateTimeOriginal usually comes after DateTime
  const t = date ? Date.parse(date.replace(/^(\d{4}):(\d\d):(\d\d)/, '$1-$2-$3T')) : null;
  const base = sharp(buf, {failOn: 'none'}).rotate();
  const g = await base.clone().greyscale().resize(9, 8, {fit: 'fill'}).raw().toBuffer();
  const dhash = []; for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) dhash.push(g[y * 9 + x] > g[y * 9 + x + 1] ? 1 : 0);
  // Sharpness: variance of the Laplacian on a 1000 px grey copy.
  const lap = await base.clone().greyscale().resize(1000, 1000, {fit: 'inside'})
    .convolve({width: 3, height: 3, kernel: [0, 1, 0, 1, -4, 1, 0, 1, 0], offset: 128}).raw().toBuffer();
  let s = 0, s2 = 0; for (const v of lap) { s += v; s2 += v * v; }
  const sharp_ = s2 / lap.length - (s / lap.length) ** 2;
  const swap = (meta.orientation ?? 1) >= 5;
  return {file, md5, w: swap ? meta.height : meta.width, h: swap ? meta.width : meta.height, date, t, dhash: dhash.join(''), sharpness: Math.round(sharp_)};
}

async function sheet(items, file) {
  const T = 200, cols = 8, rows = Math.ceil(items.length / cols);
  const tiles = await Promise.all(items.map(async (it, i) => {
    const img = await sharp(it.file, {failOn: 'none'}).rotate().resize(T, T, {fit: 'contain', background: '#222'}).jpeg().toBuffer();
    const label = Buffer.from(`<svg width="${T}" height="20"><rect width="${T}" height="20" fill="black" opacity=".7"/><text x="4" y="15" font-size="13" fill="#ff0" font-family="sans-serif">${it.n}</text><text x="40" y="15" font-size="11" fill="white" font-family="sans-serif">${path.basename(it.file).slice(0, 26)}</text></svg>`);
    return {input: await sharp(img).composite([{input: label, top: 0, left: 0}]).toBuffer(), top: Math.floor(i / cols) * T, left: (i % cols) * T};
  }));
  await sharp({create: {width: cols * T, height: rows * T, channels: 3, background: '#fff'}}).composite(tiles).jpeg({quality: 72}).toFile(file);
}

if (process.argv[1] === new URL(import.meta.url).pathname) {
  const ids = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(WORKS);
  for (const id of ids) {
    const files = WORKS[id].flatMap((d) => walk(path.join(ROOT, d)))
      .filter((f) => /\.(jpe?g|png)$/i.test(f) && !/\/(print|tipar)\//i.test(f.replace('/2 310 kg Tipar ', '')) && !/collage|colaj/i.test(f)).sort();
    const all = [];
    for (const f of files) all.push(await analyse(f));
    // Exact copies.
    const seen = new Set(); const uniq = all.filter((a) => !seen.has(a.md5) && seen.add(a.md5));
    // Near-duplicates: greedy groups in capture order.
    uniq.sort((a, b) => (a.t ?? 0) - (b.t ?? 0) || a.file.localeCompare(b.file));
    const groups = [];
    for (const a of uniq) {
      const g = groups.find((gr) => gr.some((b) => {
        const d = hamming(a.dhash, b.dhash);
        return d <= 6 || (d <= 14 && a.t && b.t && Math.abs(a.t - b.t) <= 20_000);
      }));
      g ? g.push(a) : groups.push([a]);
    }
    const kept = groups.map((g) => ({...g.slice().sort((a, b) => b.sharpness - a.sharpness)[0], dupes: g.length - 1}));
    kept.forEach((k, i) => { k.n = i + 1; });
    const dir = path.join(OUT, id); fs.rmSync(dir, {recursive: true, force: true}); fs.mkdirSync(dir, {recursive: true});
    fs.writeFileSync(path.join(dir, 'candidates.json'), JSON.stringify(kept.map(({dhash, md5, ...k}) => ({...k, file: path.relative(ROOT, k.file)})), null, 1));
    for (let p = 0; p * 48 < kept.length; p++) await sheet(kept.slice(p * 48, p * 48 + 48), path.join(dir, `sheet-${p + 1}.jpg`));
    console.log(`${id}: ${files.length} files, ${uniq.length} unique, ${kept.length} after near-duplicates`);
  }
}
