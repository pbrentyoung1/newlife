import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://www.newlifespring.org',
  srcDir: './continuity/src',
  publicDir: './continuity/public',
  outDir: './dist-continuity',
  cacheDir: './.astro-continuity',
  output: 'static',
  trailingSlash: 'always',
});
