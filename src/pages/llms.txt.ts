// llms.txt: main sections and published pages, generated at build time.
import type { APIRoute } from 'astro';
import { loadPublishedContent } from '../data/auto-fetch';
import { moreNav, primaryNav } from '../data/navigation';
import { llmsTxt } from '../data/seo';

export const GET: APIRoute = async ({ site }) => {
  const items = await loadPublishedContent();
  return new Response(
    llmsTxt({
      hubs: [...primaryNav, ...moreNav],
      items,
      origin: site?.origin,
    }),
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
};
