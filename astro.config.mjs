// Astro configuration for AISkillsUp Academy.
// Static output, trailing slash always (Blueprint sections 2 and 3).
// The site origin comes from src/data/site.ts, the single cutover point.
// Markdown and MDX body text resolves Blueprint section 8 ID links at
// build time through src/data/id-links.mjs; see CONTRIBUTING.md.
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import { satteri } from '@astrojs/markdown-satteri';
import { SITE_ORIGIN } from './src/data/site.ts';
import {
  idLinkMdastPlugin,
  idLinkMdxVitePlugin,
} from './src/data/id-links.mjs';

export default defineConfig({
  site: SITE_ORIGIN,
  output: 'static',
  trailingSlash: 'always',
  // compressHTML must stay true (HTML-aware), never the Astro 7 default
  // 'jsx' whitespace mode: JSX mode deletes whitespace that contains a
  // newline, so template text wrapped before an inline link renders
  // merged ("my name is\n<a>Yasir</a>" -> "isYasir"). HTML-aware
  // compression keeps that space. Do not remove this line.
  compressHTML: true,
  markdown: {
    processor: satteri({ mdastPlugins: [idLinkMdastPlugin()] }),
  },
  vite: {
    plugins: [idLinkMdxVitePlugin()],
  },
  integrations: [mdx()],
});

