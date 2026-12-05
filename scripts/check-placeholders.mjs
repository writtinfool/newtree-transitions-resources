// Blocks the production build while any [PLACEHOLDER] text remains in a page
// that would be published, so unfinished details can't go live by accident.
// Checked: src/content/pages, src/content/shared, the market pages of LIVE
// markets (src/config/markets.json), and src/config/site.ts. Markets that are
// not live yet (and the _template) are skipped.
// Placeholders are square brackets around ALL-CAPS text, e.g. [MARKET AREAS],
// optionally followed by a colon and a hint, e.g. [MARKET AREAS: towns served],
// plus [Mailing address] and anything marked CONFIRM or TBD.
// For a local preview with placeholders, run `npm run build:preview`.
import fs from 'node:fs';
import path from 'node:path';

const config = fs.readFileSync('src/config/site.ts', 'utf8');
if (/export const previewMode\s*=\s*true/.test(config)) {
  console.log('Preview mode is ON (src/config/site.ts): placeholders allowed, pages marked noindex.');
  process.exit(0);
}

const markets = JSON.parse(fs.readFileSync('src/config/markets.json', 'utf8'));
const notLive = markets.filter((m) => !m.live).map((m) => m.slug);
if (notLive.length) console.log(`Skipping markets that are not live: ${notLive.join(', ')}`);

const md = (dir) => fs.readdirSync(dir).filter((f) => f.endsWith('.md')).map((f) => path.join(dir, f));
const files = [
  ...md('src/content/pages'),
  ...md('src/content/shared'),
  ...markets.filter((m) => m.live).map((m) => path.join('src/content/markets', `${m.slug}.md`)),
  'src/config/site.ts',
  'src/config/markets.json',
];
const re = /\[(?:[A-Z][A-Z0-9 _-]{2,}(?::[^\]\n]*)?|Mailing address|[^\]\n]*\b(?:CONFIRM|TBD|[Aa]ttorney to)\b[^\]\n]*)\]/g;
const hits = [];
for (const f of files) {
  if (!fs.existsSync(f)) { hits.push(`${f}  (file is missing)`); continue; }
  let text = fs.readFileSync(f, 'utf8').replace(/^﻿?\s*<!--[\s\S]*?-->/, (m) => m.replace(/[^\n]/g, ''));
  // In markets.json, only live markets count.
  if (f.endsWith('markets.json')) text = markets.filter((m) => m.live).map((m) => JSON.stringify(m)).join('\n');
  text.split('\n').forEach((line, i) => { for (const m of line.matchAll(re)) hits.push(`${f}:${i + 1}  ${m[0]}`); });
}
if (hits.length) {
  console.error(`\nBuild stopped: ${hits.length} placeholder(s) still need real values:\n  ` + hits.join('\n  ') + '\n');
  process.exit(1);
}
console.log('Placeholder check passed.');
