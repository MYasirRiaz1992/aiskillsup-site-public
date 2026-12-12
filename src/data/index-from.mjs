// Scheduled indexing predicate (Blog Mass Production brief, B4).
//
// One definition, used by the blog article layout (noindex meta), the
// sitemap builder (exclusion), and scripts/test-blog-indexfrom.mjs.
// Plain JavaScript so Node tests can import it without a build.
//
// indexFrom is per-article and sits on top of the site-wide noindex:
// the whole site stays noindex until Muhammad writes LAUNCH, and an
// article whose indexFrom is still in the future stays noindex and
// out of the sitemap even after that.

/**
 * True while an article is waiting for its indexFrom date.
 * Missing or invalid dates never block indexing.
 *
 * @param {Date | string | number | undefined | null} indexFrom
 * @param {number} [now] milliseconds since epoch, for tests
 */
export function awaitingIndex(indexFrom, now = Date.now()) {
  if (indexFrom === undefined || indexFrom === null || indexFrom === '') {
    return false;
  }
  const time = new Date(indexFrom).getTime();
  return Number.isFinite(time) && time > now;
}
