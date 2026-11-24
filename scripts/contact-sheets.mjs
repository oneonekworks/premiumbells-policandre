// Usage: node scripts/contact-sheets.mjs <folder of work folders> <output dir> [samples per work = 24]
// Contact sheet per work folder: up to N evenly sampled images, numbered, 6 per row.
import {createRequire} from 'node:module';
import fs from 'node:fs'; import path from 'node:path';
const require = createRequire(import.meta.url);
const sharp = require('sharp');
const [root, out, maxStr] = process.argv.slice(2); const N = Number(maxStr || 24);
if (!root || !out) { console.error('Usage: node scripts/contact-sheets.mjs <folder of work folders> <output dir> [samples per work]'); process.exit(1); }
fs.mkdirSync(out, {recursive: true});
const walk = (d) => fs.readdirSync(d, {withFileTypes: true}).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
for (const dir of fs.readdirSync(root, {withFileTypes: true}).filter((e) => e.isDirectory())) {
  let files = walk(path.join(root, dir.name)).filter((f) => /\.(jpe?g|png)$/i.test(f)).sort();
  const web = files.filter((f) => /\/web\b/i.test(f) || / web\b/i.test(f));
  if (web.length) files = web; else files = files.filter((f) => !/\/(print|tipar)/i.test(f));
  if (!files.length) continue;
  const pick = files.length <= N ? files : Array.from({length: N}, (_, i) => files[Math.floor(i * files.length / N)]);
  const T = 220, cols = 6, rows = Math.ceil(pick.length / cols);
  const tiles = await Promise.all(pick.map(async (f, i) => {
    const img = await sharp(f, {failOn: 'none'}).rotate().resize(T, T, {fit: 'cover'}).jpeg().toBuffer();
    const label = Buffer.from(`<svg width="${T}" height="22"><rect width="${T}" height="22" fill="black" opacity=".6"/><text x="4" y="16" font-size="13" fill="white" font-family="sans-serif">${i + 1} ${path.basename(f).slice(0, 24)}</text></svg>`);
    return {input: await sharp(img).composite([{input: label, top: T - 22, left: 0}]).toBuffer(), top: Math.floor(i / cols) * T, left: (i % cols) * T};
  }));
  const name = dir.name.trim().replace(/[^\w.-]+/g, '_');
  await sharp({create: {width: cols * T, height: rows * T, channels: 3, background: '#fff'}}).composite(tiles).jpeg({quality: 70}).toFile(path.join(out, `${name}.jpg`));
  console.log(name, files.length, 'sampled', pick.length);
}
