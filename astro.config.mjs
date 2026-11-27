import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://natwar.com',
  // the printed short links (/amazon-y1 ...) all show /yaadein, so keep them out of the sitemap
  integrations: [sitemap({ filter: (page) => !/\/(amazon|pothi)-y\d\/?$/.test(page) })],
});
