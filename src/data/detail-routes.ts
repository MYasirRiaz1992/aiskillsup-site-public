// Shared validation for published content detail routes.
//
// Frontmatter slugs become URL path segments, so every segment must be a
// plain lowercase slug. This rejects path traversal, separators, spaces and
// reserved segments before Astro builds a route from them.

const DETAIL_SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function assertDetailSlug(
  value: string,
  label: string,
  reserved: readonly string[] = [],
): string {
  if (!DETAIL_SLUG_PATTERN.test(value)) {
    throw new Error(`${label}: invalid published slug "${value}".`);
  }
  if (reserved.includes(value)) {
    throw new Error(`${label}: slug "${value}" is reserved.`);
  }
  return value;
}

export function assertUniqueDetailRoute(
  seen: Set<string>,
  route: string,
  label: string,
): void {
  if (seen.has(route)) {
    throw new Error(`${label}: duplicate published route "${route}".`);
  }
  seen.add(route);
}

export function categoryLabel(category: string): string {
  return category
    .split('-')
    .map((word) =>
      word === 'and' ? 'and' : word.charAt(0).toUpperCase() + word.slice(1),
    )
    .join(' ');
}

/** URL segment for a category value, for example "AI Writing" to "ai-writing". */
export function categorySlug(category: string): string {
  return category
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
