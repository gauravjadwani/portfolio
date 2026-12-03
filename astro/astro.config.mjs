import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// TODO: replace with your real domain once you have one (used for RSS + sitemap).
export default defineConfig({
  site: 'https://gauravjadwani.dev',
  integrations: [sitemap()],
});
