// Per-section sitemaps, for example /sitemap-tools-1.xml.
// Published content only, chunked under 50,000 URLs per file, with
// lastmod from dateModified. Drafts and utility routes are excluded.
import type { APIRoute, GetStaticPaths } from 'astro';
import { loadSitemapSections, type SitemapSection } from '../data/seo-content';
import { sitemapXml, type SitemapEntry } from '../data/seo';

export const getStaticPaths: GetStaticPaths = async () => {
  const sections: SitemapSection[] = await loadSitemapSections();
  return sections.flatMap((section) =>
    section.chunks.map((entries, index) => ({
      params: { section: section.section, page: String(index + 1) },
      props: { entries },
    })),
  );
};

export const GET: APIRoute = ({ props, site }) => {
  const entries = (props as { entries: SitemapEntry[] }).entries;
  return new Response(sitemapXml(entries, site?.origin), {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
