// Category route registry (Blueprint section 3, ).
//
// Sections listed here get /<section>/category/<category>/ pages,
// generated only from categories that have published items, so no
// empty category pages are created early. When a writer publishes
// the first item in a new category, its page appears on the next
// build with no framework change. Roadmaps, Use Cases and Career
// Hub have no category page in the Blueprint, and Compare uses
// /compare/all/ instead.

import { getCollection } from 'astro:content';
import type { CollectionName } from './auto-fetch-core';
import { assertDetailSlug, categorySlug } from './detail-routes';

export interface CategorySection {
  collection: CollectionName;
  /** URL section segment, for example "free-tools" for tools. */
  section: string;
  /** Display label, for example "Free Tools". */
  label: string;
  /** Singular noun for counts, for example "tool". */
  noun: string;
}

export const CATEGORY_SECTIONS: CategorySection[] = [
  { collection: 'tools', section: 'free-tools', label: 'Free Tools', noun: 'tool' },
  { collection: 'ai-tools', section: 'ai-tools', label: 'AI Tools', noun: 'AI tool' },
  { collection: 'courses', section: 'courses', label: 'Courses', noun: 'course' },
  { collection: 'prompts', section: 'prompts', label: 'Prompts', noun: 'prompt' },
  { collection: 'guides', section: 'guides', label: 'Guides', noun: 'guide' },
  { collection: 'learn', section: 'learn', label: 'Learn', noun: 'article' },
  { collection: 'news', section: 'news', label: 'News', noun: 'story' },
  { collection: 'glossary', section: 'glossary', label: 'Glossary', noun: 'term' },
  { collection: 'cheat-sheets', section: 'cheat-sheets', label: 'Cheat Sheets', noun: 'cheat sheet' },
  { collection: 'projects', section: 'projects', label: 'Projects', noun: 'project' },
  { collection: 'resources', section: 'resources', label: 'Resources', noun: 'resource' },
  // Blog category routes are taxonomy driven (src/data/blog-taxonomy.ts)
  // with sub-categories and pagination; this entry only registers the
  // section for menu category links and sitemap category entries.
  { collection: 'blog', section: 'blog', label: 'Blog', noun: 'article' },
];

export function categorySection(
  collection: CollectionName,
): CategorySection | undefined {
  return CATEGORY_SECTIONS.find((entry) => entry.collection === collection);
}

/** Category page URL for a section, or null when the section has none. */
export function categoryHref(section: string, category: string): string | null {
  const known = CATEGORY_SECTIONS.some((entry) => entry.section === section);
  const slug = categorySlug(category);
  return known && slug ? `/${section}/category/${slug}/` : null;
}

/**
 * Astro getStaticPaths for one section's category pages.
 * Categories come from published entries only.
 */
export async function categoryStaticPaths(collection: CollectionName) {
  const definition = categorySection(collection);
  if (!definition) {
    throw new Error(`Category routes: ${collection} has no category section.`);
  }
  const entries = await getCollection(
    collection,
    ({ data }) => data.status === 'published',
  );
  const categories = new Map<string, string>();
  for (const entry of entries) {
    const slug = categorySlug(entry.data.category);
    if (slug) categories.set(slug, entry.data.category);
  }
  return [...categories.entries()]
    .sort(([left], [right]) => left.localeCompare(right))
    .map(([slug, category]) => ({
      params: {
        category: assertDetailSlug(slug, `${definition.label} category route`),
      },
      props: { category },
    }));
}

