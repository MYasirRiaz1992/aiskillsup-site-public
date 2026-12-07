// Staging robots.txt: block all crawling until launch cutover.
// The sitemap is generated but deliberately not listed or submitted yet.
// At cutover, follow CONTRIBUTING.md: allow crawling and list the sitemap index.
import type { APIRoute } from 'astro';
import { INDEXING_ENABLED } from '../data/site';
import { absoluteUrl } from '../data/seo';

export const GET: APIRoute = ({ site }) => {
  const origin = site?.origin;
  const body = INDEXING_ENABLED
    ? `User-agent: *\nAllow: /\n\nSitemap: ${absoluteUrl('/sitemap-index.xml', origin)}\n`
    : 'User-agent: *\nDisallow: /\n';
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
