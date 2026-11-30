import { defineConfig } from 'astro/config';
import fs from 'node:fs';
const {origin}=JSON.parse(fs.readFileSync(new URL('./continuity/site.json',import.meta.url),'utf8'));
export default defineConfig({
  site: origin,
  srcDir: './continuity/src',
  publicDir: './continuity/public',
  outDir: './dist-continuity',
  cacheDir: './.astro-continuity',
  output: 'static',
  trailingSlash: 'always',
});
