// Generated hub index.
//
// One build-time source for the mega menu, the command palette and the
// All hubs page: every hub definition joined with its live published
// count, its published categories and its featured pages. Taxonomy is
// derived from published content only, so a new category appears in
// navigation on the next build with no hand editing, and drafts never
// leak into the menu.

import { HUBS, HUB_KEYS, type HubDefinition, type HubKey } from './hubs';
import { loadPublishedContent, type ContentItem } from './auto-fetch';
import { categoryLabel } from './detail-routes';
import { categoryHref } from './category-routes';

export interface HubCategory {
  label: string;
  href: string;
  count: number;
}

export interface HubIndexEntry {
  key: HubKey;
  definition: HubDefinition;
  href: string;
  count: number;
  categories: HubCategory[];
  featured: ContentItem[];
}

function hubItems(key: HubKey, allItems: ContentItem[]): ContentItem[] {
  const definition = HUBS[key];
  return allItems.filter(
    (item) =>
      definition.collections.includes(item.collection) ||
      (key === 'compare' &&
        item.collection === 'ai-tools' &&
        item.data.kind === 'comparison'),
  );
}

let hubIndexPromise: Promise<HubIndexEntry[]> | undefined;

/** Every hub with live counts and taxonomy, once per build. */
export function loadHubIndex(): Promise<HubIndexEntry[]> {
  hubIndexPromise ??= loadPublishedContent().then((allItems) =>
    HUB_KEYS.map((key) => {
      const definition = HUBS[key];
      const href = `/${key}/`;
      const items = hubItems(key, allItems);
      const counts = new Map<string, number>();
      for (const entry of items) {
        if (entry.category) {
          counts.set(entry.category, (counts.get(entry.category) ?? 0) + 1);
        }
      }
      const categories = [...counts.entries()]
        .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
        .map(([value, count]) => ({
          label: categoryLabel(value),
          count,
          href: categoryHref(key, value) ?? `${href}#browse`,
        }));
      const featured = [...items]
        .sort(
          (a, b) =>
            a.priority.localeCompare(b.priority) ||
            a.title.localeCompare(b.title),
        )
        .slice(0, 3);
      return { key, definition, href, count: items.length, categories, featured };
    }),
  );
  return hubIndexPromise;
}

export async function hubIndexEntry(
  key: HubKey,
): Promise<HubIndexEntry | undefined> {
  const index = await loadHubIndex();
  return index.find((entry) => entry.key === key);
}
