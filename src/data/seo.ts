// Pure SEO helpers: canonical URLs, sitemap/RSS/llms output and JSON-LD.
//
// Everything here is build-time and data-driven. Builders only use values
// supplied by frontmatter or page props; they never invent ratings,
// reviews, prices, profiles or organization facts.

import { SITE_DESCRIPTION, SITE_NAME, SITE_ORIGIN } from './site';
import type { ContentItem } from './auto-fetch-core';
import { COLLECTION_LABELS } from './auto-fetch-core';

export type JsonLdObject = Record<string, unknown>;

export interface BreadcrumbEntry {
  label: string;
  href?: string;
}

export interface FaqEntry {
  q: string;
  a: string;
}

export type SeoPageType =
  | 'website'
  | 'collection'
  | 'article'
  | 'news'
  | 'tool'
  | 'ai-tool'
  | 'course'
  | 'lesson'
  | 'glossary'
  | 'profile'
  | 'about'
  | 'contact'
  | 'webpage';

export interface SeoInput {
  /** Path-only canonical override, for example /guides/example/. */
  canonicalPath?: string;
  pageType?: SeoPageType;
  /** Extra JSON-LD objects supplied by the page. */
  jsonLd?: JsonLdObject[];
  /** Only pass FAQ entries that are visibly rendered on the page. */
  faq?: FaqEntry[];
  /** Items visibly listed on a hub/category/list page, first 20 used. */
  listItems?: ContentItem[];
  datePublished?: Date | string;
  dateModified?: Date | string;
  authorSlug?: string;
  /** Robots meta override, for example scheduled indexing (blog B4). */
  robots?: string;
}

export function absoluteUrl(pathOrUrl: string, origin = SITE_ORIGIN): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const path = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return new URL(path, `${origin.replace(/\/+$/, '')}/`).toString();
}

/** Canonical path with the Blueprint trailing-slash rule for HTML pages. */
export function canonicalPath(pathname: string): string {
  let path = pathname.startsWith('/') ? pathname : `/${pathname}`;
  path = path.replace(/\/{2,}/g, '/');
  if (path !== '/' && !path.endsWith('/') && !/\.[a-z0-9]+$/i.test(path)) {
    path = `${path}/`;
  }
  return path;
}

export function canonicalUrl(pathname: string, origin = SITE_ORIGIN): string {
  return absoluteUrl(canonicalPath(pathname), origin);
}

/** Title tag: page title first, short brand suffix, no duplicate brand. */
export function titleWithBrand(title: string): string {
  const clean = title.trim();
  if (!clean) return SITE_NAME;
  if (clean === SITE_NAME || clean.endsWith(`| ${SITE_NAME}`)) return clean;
  return `${clean} | ${SITE_NAME}`;
}

export function metaDescription(description?: string): string {
  const clean = description?.trim();
  return clean || SITE_DESCRIPTION;
}

function isoDate(value?: Date | string): string | undefined {
  if (!value) return undefined;
  const date = value instanceof Date ? value : new Date(value);
  return Number.isFinite(date.getTime()) ? date.toISOString() : undefined;
}

function dateOnly(value?: Date | string): string | undefined {
  return isoDate(value)?.slice(0, 10);
}

const KNOWN_AUTHORS: Record<string, { name: string; path: string }> = {
  'muhammad-yasir-riaz': {
    name: 'Muhammad Yasir Riaz',
    path: '/author/muhammad-yasir-riaz/',
  },
};

export function authorJsonLd(
  authorSlug?: string,
  origin = SITE_ORIGIN,
): JsonLdObject | undefined {
  if (!authorSlug) return undefined;
  const known = KNOWN_AUTHORS[authorSlug];
  if (!known) return undefined;
  return {
    '@type': 'Person',
    name: known.name,
    url: absoluteUrl(known.path, origin),
  };
}

export function organizationJsonLd(origin = SITE_ORIGIN): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    url: absoluteUrl('/', origin),
  };
}

export function webSiteJsonLd(
  origin = SITE_ORIGIN,
  options: { searchEnabled?: boolean } = {},
): JsonLdObject {
  const site: JsonLdObject = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: absoluteUrl('/', origin),
    inLanguage: 'en',
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: absoluteUrl('/', origin),
    },
  };
  // SearchAction points at the real  search page and its q parameter.
  if (options.searchEnabled) {
    site.potentialAction = {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${absoluteUrl('/search/', origin)}?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    };
  }
  return site;
}

export function breadcrumbJsonLd(
  breadcrumbs: BreadcrumbEntry[],
  currentPath: string,
  origin = SITE_ORIGIN,
): JsonLdObject | undefined {
  if (breadcrumbs.length === 0) return undefined;
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      item: absoluteUrl(
        canonicalPath(item.href ?? currentPath),
        origin,
      ),
    })),
  };
}

export function itemListJsonLd(
  items: ContentItem[],
  origin = SITE_ORIGIN,
): JsonLdObject | undefined {
  const listed = items.filter((item) => item.status === 'published').slice(0, 20);
  if (listed.length === 0) return undefined;
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    numberOfItems: listed.length,
    itemListElement: listed.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.title,
      url: absoluteUrl(item.href, origin),
    })),
  };
}

export function collectionPageJsonLd(input: {
  title: string;
  description?: string;
  path: string;
  items?: ContentItem[];
  origin?: string;
}): JsonLdObject {
  const origin = input.origin ?? SITE_ORIGIN;
  const page: JsonLdObject = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: input.title,
    description: metaDescription(input.description),
    url: canonicalUrl(input.path, origin),
    inLanguage: 'en',
    isPartOf: { '@type': 'WebSite', name: SITE_NAME, url: absoluteUrl('/', origin) },
  };
  const list = input.items ? itemListJsonLd(input.items, origin) : undefined;
  if (list) page.mainEntity = list;
  return page;
}

export function faqJsonLd(faq?: FaqEntry[]): JsonLdObject | undefined {
  const entries = (faq ?? []).filter((entry) => entry.q.trim() && entry.a.trim());
  if (entries.length === 0) return undefined;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: entries.map((entry) => ({
      '@type': 'Question',
      name: entry.q,
      acceptedAnswer: { '@type': 'Answer', text: entry.a },
    })),
  };
}

function stringData(item: ContentItem, key: string): string | undefined {
  const value = item.data[key];
  return typeof value === 'string' && value.trim() ? value.trim() : undefined;
}

function baseContentJsonLd(
  type: string,
  item: ContentItem,
  origin: string,
): JsonLdObject {
  const object: JsonLdObject = {
    '@context': 'https://schema.org',
    '@type': type,
    name: item.title,
    headline: item.title,
    description: item.description,
    url: absoluteUrl(item.href, origin),
    inLanguage: 'en',
    datePublished: isoDate(item.datePublished),
    dateModified: isoDate(item.dateModified),
  };
  const author = authorJsonLd(stringData(item, 'author'), origin);
  if (author) object.author = author;
  return object;
}

/**
 * JSON-LD for one published content item, by collection.
 * Returns undefined for drafts so schema can never leak unpublished work.
 */
export function contentJsonLd(
  item: ContentItem,
  origin = SITE_ORIGIN,
  options: { courseTitle?: string } = {},
): JsonLdObject | undefined {
  if (item.status !== 'published') return undefined;

  switch (item.collection) {
    case 'tools': {
      const tool = baseContentJsonLd('WebApplication', item, origin);
      delete tool.headline;
      tool.applicationCategory = item.category;
      tool.operatingSystem = 'Any';
      tool.isAccessibleForFree = true;
      return tool;
    }
    case 'ai-tools': {
      const kind = stringData(item, 'kind');
      if (kind === 'list' || kind === 'comparison') {
        return baseContentJsonLd('Article', item, origin);
      }
      const app = baseContentJsonLd('SoftwareApplication', item, origin);
      delete app.headline;
      app.applicationCategory = item.category;
      const vendor = stringData(item, 'vendor');
      if (vendor) app.author = { '@type': 'Organization', name: vendor };
      const officialUrl = stringData(item, 'officialUrl');
      if (officialUrl) app.sameAs = officialUrl;
      const pricing = item.data.pricing as
        | { free?: unknown; from?: unknown; currency?: unknown }
        | undefined;
      if (pricing?.free === true) {
        app.isAccessibleForFree = true;
        app.offers = { '@type': 'Offer', price: '0' };
      } else if (
        pricing &&
        (typeof pricing.from === 'string' || typeof pricing.from === 'number') &&
        typeof pricing.currency === 'string' &&
        pricing.currency.trim()
      ) {
        app.offers = {
          '@type': 'Offer',
          price: String(pricing.from),
          priceCurrency: pricing.currency.trim(),
        };
      }
      return app;
    }
    case 'courses': {
      const course = baseContentJsonLd('Course', item, origin);
      delete course.headline;
      course.provider = {
        '@type': 'Organization',
        name: SITE_NAME,
        url: absoluteUrl('/', origin),
      };
      return course;
    }
    case 'lessons': {
      const lesson = baseContentJsonLd('TechArticle', item, origin);
      const course = stringData(item, 'course');
      if (course) {
        lesson.isPartOf = {
          '@type': 'Course',
          ...(options.courseTitle ? { name: options.courseTitle } : {}),
          url: absoluteUrl(`/courses/${course}/`, origin),
        };
      }
      return lesson;
    }
    case 'news': {
      const article = baseContentJsonLd('NewsArticle', item, origin);
      const sourceUrl = stringData(item, 'sourceUrl');
      if (sourceUrl) {
        article.isBasedOn = sourceUrl;
        article.citation = sourceUrl;
      }
      const sourceName = stringData(item, 'sourceName');
      if (sourceName) article.sourceOrganization = { '@type': 'Organization', name: sourceName };
      return article;
    }
    case 'glossary': {
      return {
        '@context': 'https://schema.org',
        '@type': 'DefinedTerm',
        name: stringData(item, 'term') ?? item.title,
        description: stringData(item, 'shortDefinition') ?? item.description,
        url: absoluteUrl(item.href, origin),
        inDefinedTermSet: {
          '@type': 'DefinedTermSet',
          name: 'Glossary',
          url: absoluteUrl('/glossary/', origin),
        },
      };
    }
    case 'guides':
    case 'learn':
    case 'compare':
    case 'resources':
    case 'career-hub':
    case 'use-cases':
    case 'projects':
    case 'cheat-sheets':
    case 'prompts':
    case 'roadmaps':
    case 'blog':
      return baseContentJsonLd('Article', item, origin);
    default:
      return baseContentJsonLd('WebPage', item, origin);
  }
}

export function webPageJsonLd(input: {
  title: string;
  description?: string;
  path: string;
  pageType?: SeoPageType;
  origin?: string;
}): JsonLdObject {
  const origin = input.origin ?? SITE_ORIGIN;
  const type =
    input.pageType === 'about'
      ? 'AboutPage'
      : input.pageType === 'contact'
        ? 'ContactPage'
        : input.pageType === 'profile'
          ? 'ProfilePage'
          : 'WebPage';
  const page: JsonLdObject = {
    '@context': 'https://schema.org',
    '@type': type,
    name: input.title,
    description: metaDescription(input.description),
    url: canonicalUrl(input.path, origin),
    inLanguage: 'en',
    isPartOf: { '@type': 'WebSite', name: SITE_NAME, url: absoluteUrl('/', origin) },
  };
  if (type === 'ProfilePage') {
    const person = authorJsonLd('muhammad-yasir-riaz', origin);
    if (person) page.mainEntity = person;
  }
  return page;
}

// ---------------------------------------------------------------------------
// Sitemap, RSS and llms.txt generation
// ---------------------------------------------------------------------------

export interface SitemapEntry {
  path: string;
  lastModified?: Date | string;
}

export const SITEMAP_CHUNK_SIZE = 50_000;

export function chunkEntries<T>(entries: T[], size = SITEMAP_CHUNK_SIZE): T[][] {
  if (entries.length === 0) return [[]];
  const chunks: T[][] = [];
  for (let index = 0; index < entries.length; index += size) {
    chunks.push(entries.slice(index, index + size));
  }
  return chunks;
}

export function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function sitemapXml(entries: SitemapEntry[], origin = SITE_ORIGIN): string {
  const urls = entries
    .map((entry) => {
      const lastmod = dateOnly(entry.lastModified);
      return [
        '  <url>',
        `    <loc>${escapeXml(canonicalUrl(entry.path, origin))}</loc>`,
        ...(lastmod ? [`    <lastmod>${lastmod}</lastmod>`] : []),
        '  </url>',
      ].join('\n');
    })
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}${urls ? '\n' : ''}</urlset>\n`;
}

export function sitemapIndexXml(
  sitemapPaths: string[],
  origin = SITE_ORIGIN,
): string {
  const entries = sitemapPaths
    .map(
      (path) =>
        `  <sitemap>\n    <loc>${escapeXml(absoluteUrl(path, origin))}</loc>\n  </sitemap>`,
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}${entries ? '\n' : ''}</sitemapindex>\n`;
}

export function rssXml(input: {
  title: string;
  description: string;
  path: string;
  items: ContentItem[];
  origin?: string;
  limit?: number;
}): string {
  const origin = input.origin ?? SITE_ORIGIN;
  const items = input.items
    .filter((item) => item.status === 'published')
    .sort(
      (left, right) =>
        new Date(right.datePublished).getTime() -
        new Date(left.datePublished).getTime(),
    )
    .slice(0, input.limit ?? 50);
  const itemXml = items
    .map((item) => {
      const link = absoluteUrl(item.href, origin);
      const published = new Date(item.datePublished);
      return [
        '    <item>',
        `      <title>${escapeXml(item.title)}</title>`,
        `      <link>${escapeXml(link)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(link)}</guid>`,
        `      <description>${escapeXml(item.description)}</description>`,
        `      <category>${escapeXml(COLLECTION_LABELS[item.collection])}</category>`,
        ...(Number.isFinite(published.getTime())
          ? [`      <pubDate>${published.toUTCString()}</pubDate>`]
          : []),
        '    </item>',
      ].join('\n');
    })
    .join('\n');
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    `    <title>${escapeXml(input.title)}</title>`,
    `    <link>${escapeXml(absoluteUrl('/', origin))}</link>`,
    `    <description>${escapeXml(input.description)}</description>`,
    '    <language>en</language>',
    `    <atom:link href="${escapeXml(absoluteUrl(input.path, origin))}" rel="self" type="application/rss+xml" />`,
    itemXml,
    '  </channel>',
    '</rss>',
    '',
  ]
    .filter((line) => line !== '')
    .join('\n');
}

export function llmsTxt(input: {
  hubs: { label: string; href: string }[];
  items: ContentItem[];
  origin?: string;
}): string {
  const origin = input.origin ?? SITE_ORIGIN;
  const published = input.items.filter((item) => item.status === 'published');
  const best = [...published]
    .sort((left, right) => {
      const priority = { P1: 0, P2: 1, P3: 2 } as const;
      return (
        priority[left.priority] - priority[right.priority] ||
        left.title.localeCompare(right.title, 'en', { sensitivity: 'base' })
      );
    })
    .slice(0, 50);
  const lines = [
    `# ${SITE_NAME}`,
    '',
    `> ${SITE_DESCRIPTION}`,
    '',
    '## Main sections',
    '',
    ...input.hubs.map(
      (hub) => `- [${hub.label}](${absoluteUrl(hub.href, origin)})`,
    ),
    '',
    '## Published pages',
    '',
    ...(best.length
      ? best.map(
          (item) =>
            `- [${item.title}](${absoluteUrl(item.href, origin)}): ${item.description}`,
        )
      : ['- No published content pages yet.']),
    '',
  ];
  return lines.join('\n');
}

