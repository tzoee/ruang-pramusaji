import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://ruang-pramusaji.netlify.app',
  output: 'static',
  build: {
    assets: 'assets'
  }
});
