// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import vue from '@astrojs/vue';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://www.claricle.org',
  redirects: {
    '/blog/welcome-to-claricle': '/blog/2026-10-13-rendering-diagrams-with-sirena/',
    '/blog/rendering-diagrams-with-sirena': '/blog/2026-10-13-rendering-diagrams-with-sirena/',
    '/blog/2026-08-06-welcome-to-claricle': '/blog/2026-10-13-rendering-diagrams-with-sirena/',
    '/blog/year-in-review': '/blog/2027-01-01-year-in-review/',
  },
  integrations: [vue(), sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
  markdown: {
    shikiConfig: {
      theme: 'github-light',
      wrap: true,
    },
  },
});
