// Guides RSS feed, published guides only.
import type { APIRoute } from 'astro';
import { loadPublishedCollection } from '../../data/auto-fetch';
import { rssXml } from '../../data/seo';
import { SITE_NAME } from '../../data/site';

export const GET: APIRoute = async ({ site }) => {
  const items = await loadPublishedCollection('guides');
  return new Response(
    rssXml({
      title: `${SITE_NAME} Guides`,
      description: 'Guides from AISkillsUp Academy.',
      path: '/guides/rss.xml',
      items,
      origin: site?.origin,
    }),
    { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } },
  );
};
