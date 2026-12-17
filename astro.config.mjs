// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import { siteConfig } from './src/config/site.config.ts';

// https://astro.build/config
export default defineConfig({
  site: siteConfig.siteUrl,
  integrations: [mdx()],
});
