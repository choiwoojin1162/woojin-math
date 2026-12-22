import { defineConfig } from 'astro/config';

const base = process.env.ASTRO_BASE || '/';

export default defineConfig({
  site: 'https://choiwoojin1162.github.io',
  base,
  output: 'static',
  build: {
    assets: 'assets',
  },
});
