// Blog route helpers (Blog Mass Production brief, Scout task B1).
//
// Category and sub-category routes come from the fixed taxonomy in
// blog-taxonomy.ts, so every category has its intro page from day
// one. Listings (hub trending, menu) still show only categories
// with published articles, matching the site rule. Article lists
// paginate at 48: /blog/category/<cat>/, then
// /blog/category/<cat>/page/2/, and the same under a sub-category.

import { loadPublishedCollection, type ContentItem } from './auto-fetch';
import { categorySlug } from './detail-routes';
import {
  BLOG_TAXONOMY,
  type BlogCategory,
  type BlogSubcategory,
} from './blog-taxonomy';

export const BLOG_PAGE_SIZE = 48;

const byNewest = (a: ContentItem, b: ContentItem) =>
  new Date(b.datePublished).getTime() - new Date(a.datePublished).getTime() ||
  a.title.localeCompare(b.title);

/** Every published blog article, newest first. */
export async function blogArticles(): Promise<ContentItem[]> {
  const items = await loadPublishedCollection('blog');
  return [...items].sort(byNewest);
}

export function articlesInCategory(
  items: ContentItem[],
  categoryEntry: BlogCategory,
): ContentItem[] {
  return items.filter(
    (item) => categorySlug(item.category) === categoryEntry.slug,
  );
}

export function articlesInSubcategory(
  items: ContentItem[],
  categoryEntry: BlogCategory,
  subcategory: BlogSubcategory,
): ContentItem[] {
  return articlesInCategory(items, categoryEntry).filter(
    (item) => categorySlug(item.subcategory ?? '') === subcategory.slug,
  );
}

export interface BlogPage {
  page: number;
  totalPages: number;
  total: number;
  items: ContentItem[];
}

export function blogPage(items: ContentItem[], page: number): BlogPage {
  const totalPages = Math.max(1, Math.ceil(items.length / BLOG_PAGE_SIZE));
  const start = (page - 1) * BLOG_PAGE_SIZE;
  return {
    page,
    totalPages,
    total: items.length,
    items: items.slice(start, start + BLOG_PAGE_SIZE),
  };
}

/** Page 2..N paths for one listing; page 1 is the index route. */
function extraPages(total: number): number[] {
  const totalPages = Math.ceil(total / BLOG_PAGE_SIZE);
  return Array.from({ length: Math.max(0, totalPages - 1) }, (_, i) => i + 2);
}

export async function blogCategoryPagePaths() {
  const items = await blogArticles();
  return BLOG_TAXONOMY.flatMap((categoryEntry) =>
    extraPages(articlesInCategory(items, categoryEntry).length).map(
      (page) => ({
        params: { category: categoryEntry.slug, page: String(page) },
        props: { categoryEntry, page },
      }),
    ),
  );
}

export async function blogSubcategoryPagePaths() {
  const items = await blogArticles();
  return BLOG_TAXONOMY.flatMap((categoryEntry) =>
    categoryEntry.subcategories.flatMap((subcategory) =>
      extraPages(
        articlesInSubcategory(items, categoryEntry, subcategory).length,
      ).map((page) => ({
        params: {
          category: categoryEntry.slug,
          subcategory: subcategory.slug,
          page: String(page),
        },
        props: { categoryEntry, subcategory, page },
      })),
    ),
  );
}
