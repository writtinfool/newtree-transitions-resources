// @ts-check
import { defineConfig } from 'astro/config';

// Static output for Cloudflare (build: `npm run build`, output: `dist`).
// Keep `site` in sync with `url` in src/config/site.ts.
export default defineConfig({
  site: 'https://transitions.newtreecap.com',
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
