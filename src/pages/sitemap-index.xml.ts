// Sitemap index, generated from published content only.
// Generating this file is not submitting it: staging robots.txt blocks
// crawling and nothing is sent to a search engine before launch cutover.
import type { APIRoute } from 'astro';
import { loadSitemapSections } from '../data/seo-content';
import { sitemapIndexXml } from '../data/seo';

export const GET: APIRoute = async ({ site }) => {
  const sections = await loadSitemapSections();
  const paths = sections.flatMap((section) => section.paths);
  return new Response(sitemapIndexXml(paths, site?.origin), {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
