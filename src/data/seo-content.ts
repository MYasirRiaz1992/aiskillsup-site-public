// Published-content registry for sitemap, RSS and llms.txt endpoints.
//
// Only routes that actually exist and are meant to be indexable at launch
// belong in STATIC_SITEMAP_ENTRIES. Hub, legal and author pages are added
// here when those pages are built; planned routes are never listed early.
// The /search/ utility page is deliberately never listed. Draft content
// cannot enter through loadPublishedContent, and every builder in seo.ts
// filters drafts again.

import {
  COLLECTION_NAMES,
  loadPublishedContent,
  type CollectionName,
  type ContentItem,
} from './auto-fetch';
import { chunkEntries, type SitemapEntry } from './seo';
import { categorySection } from './category-routes';
import { categorySlug } from './detail-routes';

export const STATIC_SITEMAP_ENTRIES: SitemapEntry[] = [
  { path: '/' },
  // Menu hub pages. Staging still sends noindex everywhere.
  { path: '/free-tools/' },
  { path: '/ai-tools/' },
  { path: '/courses/' },
  { path: '/prompts/' },
  { path: '/guides/' },
  { path: '/news/' },
  { path: '/roadmaps/' },
  { path: '/learn/' },
  { path: '/compare/' },
  { path: '/use-cases/' },
  { path: '/glossary/' },
  { path: '/cheat-sheets/' },
  { path: '/projects/' },
  { path: '/career-hub/' },
  { path: '/resources/' },
  { path: '/blog/' },
  { path: '/compare/all/' },
  { path: '/news/archive/' },
  { path: '/about/' },
  { path: '/start-here/' },
  { path: '/author/muhammad-yasir-riaz/' },
  // Legal pages (menu + legal footer fix).
  { path: '/privacy-policy/' },
  { path: '/terms-of-use/' },
  { path: '/disclaimer/' },
  { path: '/cookie-policy/' },
  // Trust and Legal pages (HUB-027 to HUB-038).
  { path: '/contact/' },
  // Submit an AI Tool page.
  { path: '/submit-ai-tool/' },
  { path: '/dmca/' },
  { path: '/editorial-policy/' },
  { path: '/how-we-review-ai-tools/' },
  { path: '/corrections-policy/' },
  { path: '/advertising-disclosure/' },
];

export interface SitemapSection {
  section: string;
  /** One entry list per sitemap file, chunked under the 50,000 URL limit. */
  chunks: SitemapEntry[][];
  /** Generated file paths, for example /sitemap-tools-1.xml. */
  paths: string[];
}

export function sitemapSections(items: ContentItem[]): SitemapSection[] {
  // Scheduled indexing (blog brief B4): an article whose indexFrom
  // date is still in the future stays out of the sitemap. The full
  // release plan logic lands with B4; this keeps the promise now.
  const now = Date.now();
  const published = items.filter((item) => {
    if (item.status !== 'published') return false;
    const indexFrom = item.data.indexFrom;
    if (indexFrom) {
      const time = new Date(indexFrom as string).getTime();
      if (Number.isFinite(time) && time > now) return false;
    }
    return true;
  });
  const sections: { section: string; entries: SitemapEntry[] }[] = [
    { section: 'pages', entries: STATIC_SITEMAP_ENTRIES },
    ...COLLECTION_NAMES.map((collection: CollectionName) => {
      const collectionItems = published.filter(
        (item) => item.collection === collection,
      );
      const entries: SitemapEntry[] = collectionItems
        .sort((left, right) => left.href.localeCompare(right.href))
        .map((item) => ({
          path: item.href,
          lastModified: item.dateModified,
        }));
      const section = categorySection(collection);
      if (section) {
        // Category pages exist only for published categories.
        const categories = new Set(
          collectionItems.map((item) => categorySlug(item.category)),
        );
        for (const category of [...categories].sort()) {
          if (category) {
            entries.push({
              path: `/${section.section}/category/${category}/`,
            });
          }
        }
      }
      return { section: collection, entries };
    }),
  ];
  return sections.map(({ section, entries }) => {
    const chunks = chunkEntries(entries);
    return {
      section,
      chunks,
      paths: chunks.map((_, index) => `/sitemap-${section}-${index + 1}.xml`),
    };
  });
}

export async function loadSitemapSections(): Promise<SitemapSection[]> {
  return sitemapSections(await loadPublishedContent());
}

