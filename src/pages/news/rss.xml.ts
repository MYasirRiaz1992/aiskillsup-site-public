// News RSS feed, published news only.
import type { APIRoute } from 'astro';
import { loadPublishedCollection } from '../../data/auto-fetch';
import { rssXml } from '../../data/seo';
import { SITE_NAME } from '../../data/site';

export const GET: APIRoute = async ({ site }) => {
  const items = await loadPublishedCollection('news');
  return new Response(
    rssXml({
      title: `${SITE_NAME} News`,
      description: 'Latest AI news from AISkillsUp Academy.',
      path: '/news/rss.xml',
      items,
      origin: site?.origin,
    }),
    { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } },
  );
};
