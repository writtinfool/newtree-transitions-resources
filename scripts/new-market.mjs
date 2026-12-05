// Cookie-cutter for a new market.
//
//   npm run new-market -- tahoe "Lake Tahoe" "Northern California"
//
// Copies src/content/markets/_template.md to src/content/markets/<slug>.md and
// adds the market to src/config/markets.json with "live": false, so it is not
// built or listed yet. Fill in every [PLACEHOLDER] in the new file, then set
// "live": true in markets.json to publish it.
import fs from 'node:fs';
import path from 'node:path';

const [slug, name, region = ''] = process.argv.slice(2);
if (!slug || !name || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
  console.error('Usage: npm run new-market -- <slug> "<Market Name>" ["<Region>"]');
  console.error('  slug: lowercase letters, numbers and dashes, e.g. tahoe or santa-clara');
  process.exit(1);
}

const listFile = 'src/config/markets.json';
const markets = JSON.parse(fs.readFileSync(listFile, 'utf8'));
if (markets.some((m) => m.slug === slug)) {
  console.error(`A market with the slug "${slug}" already exists in ${listFile}.`);
  process.exit(1);
}
const target = path.join('src/content/markets', `${slug}.md`);
if (fs.existsSync(target)) {
  console.error(`${target} already exists. Remove it or choose another slug.`);
  process.exit(1);
}
const reserved = fs.readdirSync('src/content/pages').map((f) => f.replace(/\.md$/, ''));
if (reserved.includes(slug)) {
  console.error(`"${slug}" is already used by a page in src/content/pages.`);
  process.exit(1);
}

fs.copyFileSync(path.join('src/content/markets', '_template.md'), target);
markets.push({ slug, name, region: region || '[REGION]', live: false });
fs.writeFileSync(listFile, JSON.stringify(markets, null, 2).replace(/\{\n\s+/g, '{ ').replace(/,\n\s+(?="(?:name|region|live)")/g, ', ').replace(/\n\s+\}/g, ' }') + '\n');

console.log(`Created ${target} and added "${name}" to ${listFile} (not live yet).`);
console.log('Next: fill in every [PLACEHOLDER] in the new file, then set "live": true in markets.json.');
