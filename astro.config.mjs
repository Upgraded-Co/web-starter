import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // Update this to the production domain before shipping. Sitemap and
  // canonical URLs use this value.
  site: 'https://www.example.com',
  integrations: [
    tailwind({ applyBaseStyles: false }),
    sitemap({
      // Exclude dev-only routes from the public sitemap
      filter: (page) => !page.includes('/playground') && !page.includes('/admin'),
    }),
  ],
  build: {
    format: 'directory',
  },
});
