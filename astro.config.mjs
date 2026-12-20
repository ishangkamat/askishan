// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://askishan.com',
  integrations: [sitemap()],
  // Fiction & Poetry was renamed Creative.
  redirects: { '/fiction-poetry': '/creative/' },
  markdown: {
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
  },
});
