// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwind from '@tailwindcss/vite'; // Use only one Tailwind import

// https://astro.build/config
export default defineConfig({
  site: 'https://dsoliman.com',
  integrations: [
    mdx(),
    sitemap(),
  ],
  vite: {
    plugins: [tailwind()],
  },
});