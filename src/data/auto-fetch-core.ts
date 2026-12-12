// Pure build-time auto-fetch logic for AISkillsUp Academy.
//
// This file intentionally has no Astro imports. The Astro loader in
// auto-fetch.ts normalizes collection entries into ContentItem objects, and
// the functions below apply the scoring, limits and ordering rules from
// Blueprint section 7. Keeping the logic pure makes it directly testable.

export const COLLECTION_NAMES = [
  'tools',
  'ai-tools',
  'courses',
  'lessons',
  'roadmaps',
  'prompts',
  'guides',
  'learn',
  'news',
  'glossary',
  'cheat-sheets',
  'projects',
  'career-hub',
  'resources',
  'compare',
  'use-cases',
  'blog',
] as const;

export type CollectionName = (typeof COLLECTION_NAMES)[number];
export type Priority = 'P1' | 'P2' | 'P3';
export type ContentStatus = 'draft' | 'published';

export interface ContentItem {
  collection: CollectionName;
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  subcategory?: string;
  topics: string[];
  entities: string[];
  priority: Priority;
  status: ContentStatus;
  datePublished: Date | string;
  dateModified: Date | string;
  href: string;
  data: Record<string, unknown>;
}

export interface ScoredContentItem {
  item: ContentItem;
  score: number;
}

export interface ContentGroup {
  collection: CollectionName;
  label: string;
  items: ContentItem[];
}

export interface NextPrevious {
  previous?: ContentItem;
  next?: ContentItem;
}

export interface FilterOptions {
  query?: string;
  category?: string;
  topic?: string;
  entity?: string;
  priority?: Priority | '';
  sort?: 'recommended' | 'title' | 'newest' | 'priority';
}

export const COLLECTION_LABELS: Record<CollectionName, string> = {
  tools: 'Free Tools',
  'ai-tools': 'AI Tools',
  courses: 'Courses',
  lessons: 'Lessons',
  roadmaps: 'Roadmaps',
  prompts: 'Prompts',
  guides: 'Guides',
  learn: 'Learn',
  news: 'News',
  glossary: 'Glossary',
  'cheat-sheets': 'Cheat Sheets',
  projects: 'Projects',
  'career-hub': 'Career Hub',
  resources: 'Resources',
  compare: 'Compare',
  'use-cases': 'Use Cases',
  blog: 'Blog',
};

const COLLECTION_ROUTES: Record<Exclude<CollectionName, 'ai-tools' | 'lessons'>, string> = {
  tools: '/free-tools/',
  courses: '/courses/',
  roadmaps: '/roadmaps/',
  prompts: '/prompts/',
  guides: '/guides/',
  learn: '/learn/',
  news: '/news/',
  glossary: '/glossary/',
  'cheat-sheets': '/cheat-sheets/',
  projects: '/projects/',
  'career-hub': '/career-hub/',
  resources: '/resources/',
  compare: '/compare/',
  'use-cases': '/use-cases/',
  blog: '/blog/',
};

const PRIORITY_ORDER: Record<Priority, number> = {
  P1: 0,
  P2: 1,
  P3: 2,
};

function cleanSlug(value: string): string {
  return value.trim().replace(/^\/+|\/+$/g, '');
}

/**
 * Return the Blueprint section 3 detail route for a content item.
 *
 * Lessons need their course slug. If that required frontmatter value is
 * missing, return null so the loader can exclude the item safely instead of
 * inventing a route. AI tool lists use the Blueprint best-of route.
 */
export function contentRoute(
  collection: CollectionName,
  slug: string,
  data: Record<string, unknown> = {},
): string | null {
  const clean = cleanSlug(slug);
  if (!clean) return null;

  if (collection === 'lessons') {
    const course = typeof data.course === 'string' ? cleanSlug(data.course) : '';
    return course ? `/courses/${course}/${clean}/` : null;
  }

  if (collection === 'ai-tools') {
    return data.kind === 'list' ? `/ai-tools/best/${clean}/` : `/ai-tools/${clean}/`;
  }

  return `${COLLECTION_ROUTES[collection]}${clean}/`;
}

export function isPublished(item: ContentItem): boolean {
  return item.status === 'published';
}

function normalizedSet(values: string[]): Set<string> {
  return new Set(values.map((value) => value.trim().toLowerCase()).filter(Boolean));
}

function sharedCount(left: string[], right: string[]): number {
  const rightSet = normalizedSet(right);
  let count = 0;
  for (const value of normalizedSet(left)) {
    if (rightSet.has(value)) count += 1;
  }
  return count;
}

function dateValue(value: Date | string): number {
  const time = value instanceof Date ? value.getTime() : new Date(value).getTime();
  return Number.isFinite(time) ? time : 0;
}

function newsFreshnessBoost(candidate: ContentItem, now: Date): number {
  if (candidate.collection !== 'news') return 0;
  const published = dateValue(candidate.datePublished);
  if (!published) return 0;
  const ageDays = Math.max(0, (now.getTime() - published) / 86_400_000);
  // A small boost only: it can break near ties, but never outweighs one
  // shared topic (+1), a shared category (+3), or a shared entity (+5).
  return 0.99 * Math.exp(-ageDays / 30);
}

export interface ScoreOptions {
  includeCategory?: boolean;
  now?: Date;
}

/** Blueprint section 7 score for one candidate. */
export function scoreCandidate(
  current: ContentItem,
  candidate: ContentItem,
  options: ScoreOptions = {},
): number {
  const includeCategory = options.includeCategory ?? true;
  const now = options.now ?? new Date();

  return (
    sharedCount(current.entities, candidate.entities) * 5 +
    (includeCategory && current.category === candidate.category ? 3 : 0) +
    sharedCount(current.topics, candidate.topics) +
    newsFreshnessBoost(candidate, now)
  );
}

function comparePriorityThenTitle(left: ContentItem, right: ContentItem): number {
  return (
    PRIORITY_ORDER[left.priority] - PRIORITY_ORDER[right.priority] ||
    left.title.localeCompare(right.title, 'en', { sensitivity: 'base' }) ||
    left.collection.localeCompare(right.collection) ||
    left.slug.localeCompare(right.slug)
  );
}

function compareScored(left: ScoredContentItem, right: ScoredContentItem): number {
  return right.score - left.score || comparePriorityThenTitle(left.item, right.item);
}

function eligibleCandidates(
  current: ContentItem,
  items: ContentItem[],
  excludeIds: ReadonlySet<string> = new Set(),
): ContentItem[] {
  return items.filter(
    (item) => isPublished(item) && item.id !== current.id && !excludeIds.has(item.id),
  );
}

function selectScored(
  current: ContentItem,
  items: ContentItem[],
  limit: number,
  options: ScoreOptions & {
    excludeIds?: ReadonlySet<string>;
    requirePositiveScore?: boolean;
  } = {},
): ContentItem[] {
  if (limit <= 0) return [];

  return eligibleCandidates(current, items, options.excludeIds)
    .map((item) => ({ item, score: scoreCandidate(current, item, options) }))
    .filter(({ score }) => !options.requirePositiveScore || score > 0)
    .sort(compareScored)
    .slice(0, limit)
    .map(({ item }) => item);
}

/** Related items in the same collection, Blueprint limit 6 by default. */
export function relatedItems(
  current: ContentItem,
  items: ContentItem[],
  limit = 6,
  excludeIds: ReadonlySet<string> = new Set(),
): ContentItem[] {
  return selectScored(
    current,
    items.filter((item) => item.collection === current.collection),
    limit,
    { excludeIds, requirePositiveScore: true },
  );
}

/** Sidebar block: related items in the current section and category. */
export function relatedInCategory(
  current: ContentItem,
  items: ContentItem[],
  limit = 6,
  excludeIds: ReadonlySet<string> = new Set(),
): ContentItem[] {
  return selectScored(
    current,
    items.filter(
      (item) => item.collection === current.collection && item.category === current.category,
    ),
    limit,
    { excludeIds, requirePositiveScore: true },
  );
}

const ACROSS_SITE_COLLECTIONS: CollectionName[] = ['ai-tools', 'tools', 'courses', 'guides'];

/**
 * Sidebar block: AI tools, free tools, courses and guides across the site.
 * The current collection is omitted to avoid repeating the category block.
 * Category points are not counted here; Blueprint section 4 defines this
 * block by shared topics and entities. Limit is 3 per section.
 */
export function relatedAcrossSite(
  current: ContentItem,
  items: ContentItem[],
  limitPerSection = 3,
  excludeIds: ReadonlySet<string> = new Set(),
): ContentGroup[] {
  return ACROSS_SITE_COLLECTIONS.filter((collection) => collection !== current.collection)
    .map((collection) => ({
      collection,
      label: COLLECTION_LABELS[collection],
      items: selectScored(
        current,
        items.filter((item) => item.collection === collection),
        limitPerSection,
        { excludeIds, includeCategory: false, requirePositiveScore: true },
      ),
    }))
    .filter((group) => group.items.length > 0);
}

/** Flat same-entity list, useful for compact blocks and tests. */
export function sameEntityItems(
  current: ContentItem,
  items: ContentItem[],
  limit = 6,
  excludeIds: ReadonlySet<string> = new Set(),
): ContentItem[] {
  if (!current.entities.length) return [];
  return selectScored(
    current,
    items.filter((item) => sharedCount(current.entities, item.entities) > 0),
    limit,
    { excludeIds, requirePositiveScore: true },
  );
}

/**
 * Same-entity items grouped by section for entity hub pages and Keep
 * Exploring. Limit is 3 per section, matching the across-site rule.
 */
export function sameEntityByCollection(
  current: ContentItem,
  items: ContentItem[],
  limitPerSection = 3,
  excludeIds: ReadonlySet<string> = new Set(),
): ContentGroup[] {
  if (!current.entities.length) return [];

  return COLLECTION_NAMES.map((collection) => ({
    collection,
    label: COLLECTION_LABELS[collection],
    items: selectScored(
      current,
      items.filter(
        (item) =>
          item.collection === collection && sharedCount(current.entities, item.entities) > 0,
      ),
      limitPerSection,
      { excludeIds, requirePositiveScore: true },
    ),
  })).filter((group) => group.items.length > 0);
}

function compareLatest(left: ContentItem, right: ContentItem): number {
  return (
    dateValue(right.datePublished) - dateValue(left.datePublished) ||
    comparePriorityThenTitle(left, right)
  );
}

/**
 * Latest news, Blueprint limit 5. With a current item, matching entity or
 * topic news comes first and remaining places fall back to latest news.
 */
export function latestNews(
  items: ContentItem[],
  limit = 5,
  current?: ContentItem,
  excludeIds: ReadonlySet<string> = new Set(),
): ContentItem[] {
  if (limit <= 0) return [];

  const publishedNews = items.filter(
    (item) =>
      item.collection === 'news' &&
      isPublished(item) &&
      item.id !== current?.id &&
      !excludeIds.has(item.id),
  );

  if (!current) return [...publishedNews].sort(compareLatest).slice(0, limit);

  const matching = publishedNews
    .map((item) => ({
      item,
      score:
        sharedCount(current.entities, item.entities) * 5 +
        sharedCount(current.topics, item.topics),
    }))
    .filter(({ score }) => score > 0)
    .sort((left, right) => right.score - left.score || compareLatest(left.item, right.item))
    .map(({ item }) => item);

  const selected = matching.slice(0, limit);
  if (selected.length >= limit) return selected;

  const selectedIds = new Set(selected.map((item) => item.id));
  const fallback = publishedNews
    .filter((item) => !selectedIds.has(item.id))
    .sort(compareLatest)
    .slice(0, limit - selected.length);

  return [...selected, ...fallback];
}

/** Glossary block for detail sidebars. Blueprint limit is 4. */
export function glossaryTerms(
  current: ContentItem,
  items: ContentItem[],
  limit = 4,
  excludeIds: ReadonlySet<string> = new Set(),
): ContentItem[] {
  const explicitRelated =
    current.collection === 'glossary' && Array.isArray(current.data.related)
      ? new Set(
          current.data.related
            .filter((value): value is string => typeof value === 'string')
            .map((value) => value.trim().toLowerCase()),
        )
      : new Set<string>();

  return eligibleCandidates(current, items, excludeIds)
    .filter((item) => item.collection === 'glossary')
    .map((item) => ({
      item,
      score:
        (explicitRelated.has(item.slug.toLowerCase()) ? 10 : 0) +
        scoreCandidate(current, item, { includeCategory: false }),
    }))
    .filter(({ score }) => score > 0)
    .sort(compareScored)
    .slice(0, limit)
    .map(({ item }) => item);
}

function stringData(item: ContentItem, field: string): string {
  const value = item.data[field];
  return typeof value === 'string' ? value : '';
}

function numberData(item: ContentItem, field: string): number {
  const value = item.data[field];
  return typeof value === 'number' && Number.isFinite(value) ? value : Number.MAX_SAFE_INTEGER;
}

function lessonNextPrevious(current: ContentItem, items: ContentItem[]): NextPrevious {
  const course = stringData(current, 'course');
  const lessons = items
    .filter(
      (item) =>
        item.collection === 'lessons' &&
        isPublished(item) &&
        stringData(item, 'course') === course,
    )
    .sort(
      (left, right) =>
        numberData(left, 'order') - numberData(right, 'order') ||
        comparePriorityThenTitle(left, right),
    );

  const bySlug = new Map(lessons.map((item) => [item.slug, item]));
  const index = lessons.findIndex((item) => item.id === current.id);
  const explicitPrevious = bySlug.get(stringData(current, 'previous'));
  const explicitNext = bySlug.get(stringData(current, 'next'));

  return {
    previous: explicitPrevious ?? (index > 0 ? lessons[index - 1] : undefined),
    next: explicitNext ?? (index >= 0 && index < lessons.length - 1 ? lessons[index + 1] : undefined),
  };
}

/**
 * Previous and next published items.
 *
 * Lessons use explicit previous/next frontmatter first, then course order.
 * Other collections use the same collection and category in publication
 * order, with priority and title as stable tie-breakers.
 */
export function nextPrevious(current: ContentItem, items: ContentItem[]): NextPrevious {
  if (current.collection === 'lessons') return lessonNextPrevious(current, items);

  const sequence = items
    .filter(
      (item) =>
        item.collection === current.collection &&
        item.category === current.category &&
        isPublished(item),
    )
    .sort(
      (left, right) =>
        dateValue(left.datePublished) - dateValue(right.datePublished) ||
        comparePriorityThenTitle(left, right),
    );

  const index = sequence.findIndex((item) => item.id === current.id);
  if (index < 0) return {};

  return {
    previous: index > 0 ? sequence[index - 1] : undefined,
    next: index < sequence.length - 1 ? sequence[index + 1] : undefined,
  };
}

export interface KeepExploringBlocks {
  related: ContentItem[];
  sameEntity: ContentGroup[];
  guides: ContentItem[];
  courses: ContentItem[];
  news: ContentItem[];
}

/**
 * Detail-page Keep Exploring blocks from Blueprint section 4. Items are
 * de-duplicated across blocks so the same card is not repeated.
 */
export function keepExploring(current: ContentItem, items: ContentItem[]): KeepExploringBlocks {
  const used = new Set<string>();

  const related = relatedItems(current, items, 6, used);
  related.forEach((item) => used.add(item.id));

  const sameEntity = sameEntityByCollection(current, items, 3, used);
  sameEntity.forEach((group) => group.items.forEach((item) => used.add(item.id)));

  const guides =
    current.collection === 'guides'
      ? []
      : selectScored(
          current,
          items.filter((item) => item.collection === 'guides'),
          3,
          { excludeIds: used, includeCategory: false, requirePositiveScore: true },
        );
  guides.forEach((item) => used.add(item.id));

  const courses =
    current.collection === 'courses'
      ? []
      : selectScored(
          current,
          items.filter((item) => item.collection === 'courses'),
          3,
          { excludeIds: used, includeCategory: false, requirePositiveScore: true },
        );
  courses.forEach((item) => used.add(item.id));

  const news = latestNews(items, 5, current, used);

  return { related, sameEntity, guides, courses, news };
}

export interface DetailSidebarBlocks {
  relatedInCategory: ContentItem[];
  acrossSite: ContentGroup[];
  news: ContentItem[];
  glossary: ContentItem[];
}

/** Automatic detail sidebar blocks from Blueprint section 4. */
export function detailSidebar(current: ContentItem, items: ContentItem[]): DetailSidebarBlocks {
  const category = relatedInCategory(current, items, 6);
  const used = new Set(category.map((item) => item.id));
  const acrossSite = relatedAcrossSite(current, items, 3, used);
  acrossSite.forEach((group) => group.items.forEach((item) => used.add(item.id)));
  const news = latestNews(items, 5, current, used);
  news.forEach((item) => used.add(item.id));
  const glossary = glossaryTerms(current, items, 4, used);

  return { relatedInCategory: category, acrossSite, news, glossary };
}

function includesNormalized(values: string[], wanted: string): boolean {
  const target = wanted.trim().toLowerCase();
  return values.some((value) => value.trim().toLowerCase() === target);
}

/** Pure filter and sort logic used by the filter component tests. */
export function filterItems(items: ContentItem[], options: FilterOptions = {}): ContentItem[] {
  const query = options.query?.trim().toLowerCase() ?? '';

  const filtered = items.filter((item) => {
    if (!isPublished(item)) return false;
    if (options.category && item.category !== options.category) return false;
    if (options.topic && !includesNormalized(item.topics, options.topic)) return false;
    if (options.entity && !includesNormalized(item.entities, options.entity)) return false;
    if (options.priority && item.priority !== options.priority) return false;
    if (!query) return true;

    const haystack = [
      item.title,
      item.description,
      item.category,
      item.subcategory ?? '',
      ...item.topics,
      ...item.entities,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(query);
  });

  switch (options.sort) {
    case 'title':
      return filtered.sort((left, right) =>
        left.title.localeCompare(right.title, 'en', { sensitivity: 'base' }),
      );
    case 'newest':
      return filtered.sort(compareLatest);
    case 'priority':
      return filtered.sort(comparePriorityThenTitle);
    default:
      return filtered;
  }
}

export interface FilterFacets {
  categories: string[];
  topics: string[];
  entities: string[];
  priorities: Priority[];
}

function sortedUnique(values: string[]): string[] {
  return [...new Set(values.map((value) => value.trim()).filter(Boolean))].sort((left, right) =>
    left.localeCompare(right, 'en', { sensitivity: 'base' }),
  );
}

/** Facet values present in published items, for filter controls. */
export function filterFacets(items: ContentItem[]): FilterFacets {
  const published = items.filter(isPublished);
  return {
    categories: sortedUnique(published.map((item) => item.category)),
    topics: sortedUnique(published.flatMap((item) => item.topics)),
    entities: sortedUnique(published.flatMap((item) => item.entities)),
    priorities: (['P1', 'P2', 'P3'] as Priority[]).filter((priority) =>
      published.some((item) => item.priority === priority),
    ),
  };
}

