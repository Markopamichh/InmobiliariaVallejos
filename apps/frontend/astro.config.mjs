import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'http://localhost:4321', // Cambiar en producción
  integrations: [
    tailwind(),
    sitemap(),
  ],
  output: 'static',
  server: {
    port: 4321,
    host: true
  },
  build: {
    inlineStylesheets: 'auto',
  },
});
