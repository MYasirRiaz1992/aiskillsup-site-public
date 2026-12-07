// Single site identity and origin configuration point.
//
// Staging default: the Cloudflare Pages project host. This is not the
// future production domain. At cutover, after the domain is bought
// and launch is explicitly ordered, set PUBLIC_SITE_URL to the final www
// origin (or change the fallback here) and follow CONTRIBUTING.md. Nothing
// in this file submits the site to a search engine.

export const SITE_NAME = 'AISkillsUp Academy';
export const SITE_DESCRIPTION =
  'A learning platform for all curious minds: free tools, AI tools, courses, guides, prompts and news.';
export const SITE_LOCALE = 'en_US';
export const SITE_LANGUAGE = 'en';

const configuredOrigin = (
  globalThis as { process?: { env?: Record<string, string | undefined> } }
).process?.env?.PUBLIC_SITE_URL;

export const SITE_ORIGIN = (
  configuredOrigin || 'https://aiskillsup-site.pages.dev'
).replace(/\/+$/, '');

/** Staging remains closed to indexing until the explicit launch cutover. */
export const INDEXING_ENABLED = false;
export const ROBOTS_META = INDEXING_ENABLED
  ? 'index, follow'
  : 'noindex, nofollow';
