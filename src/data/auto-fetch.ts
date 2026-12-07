// Astro content loader for the auto-fetch blocks.
//
// Draft entries are removed here and again in auto-fetch-core.ts, so a draft
// cannot appear through either the loader or a manually supplied item list.

import { getCollection, type CollectionEntry } from 'astro:content';
import {
  COLLECTION_NAMES,
  contentRoute,
  isPublished,
  type CollectionName,
  type ContentItem,
} from './auto-fetch-core';

export * from './auto-fetch-core';

type AnyCollectionEntry = CollectionEntry<CollectionName>;

function normalizeEntry(collection: CollectionName, entry: AnyCollectionEntry): ContentItem | null {
  const data = entry.data as Record<string, unknown>;
  const href = contentRoute(collection, String(data.slug ?? ''), data);
  if (!href) return null;

  return {
    collection,
    id: String(data.id),
    slug: String(data.slug),
    title: String(data.title),
    description: String(data.description),
    category: String(data.category),
    subcategory: typeof data.subcategory === 'string' ? data.subcategory : undefined,
    topics: Array.isArray(data.topics) ? data.topics.map(String) : [],
    entities: Array.isArray(data.entities) ? data.entities.map(String) : [],
    priority: data.priority as ContentItem['priority'],
    status: data.status as ContentItem['status'],
    datePublished: data.datePublished as Date,
    dateModified: data.dateModified as Date,
    href,
    data,
  };
}

let publishedContentPromise: Promise<ContentItem[]> | undefined;

/** Load every published item from every collection, once per build. */
export function loadPublishedContent(): Promise<ContentItem[]> {
  publishedContentPromise ??= Promise.all(
    COLLECTION_NAMES.map(async (collection) => {
      const entries = await getCollection(collection);
      return entries
        .map((entry) => normalizeEntry(collection, entry as AnyCollectionEntry))
        .filter((item): item is ContentItem => item !== null && isPublished(item));
    }),
  ).then((groups) => groups.flat());

  return publishedContentPromise;
}

/** Load published items from one collection. */
export async function loadPublishedCollection(
  collection: CollectionName,
): Promise<ContentItem[]> {
  const items = await loadPublishedContent();
  return items.filter((item) => item.collection === collection);
}
