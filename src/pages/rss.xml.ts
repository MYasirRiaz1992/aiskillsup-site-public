// Site-wide RSS feed, published content only.
import type { APIRoute } from 'astro';
import { loadPublishedContent } from '../data/auto-fetch';
import { rssXml } from '../data/seo';
import { SITE_DESCRIPTION, SITE_NAME } from '../data/site';

export const GET: APIRoute = async ({ site }) => {
  const items = await loadPublishedContent();
  return new Response(
    rssXml({
      title: SITE_NAME,
      description: SITE_DESCRIPTION,
      path: '/rss.xml',
      items,
      origin: site?.origin,
    }),
    { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } },
  );
};
