// Build-time resolver for Blueprint section 8 ID links.
//
// Authors write {{link:TLS-0042}} or {{link:TLS-0042|word count tool}} in
// Markdown/MDX body text. This mdast plugin replaces each one while the
// content is rendered:
//
// - published target with a detail route: a normal anchor whose href comes
//   from the same route rules as contentRoute() in auto-fetch-core.ts and
//   whose text is the custom text, or the target title when none is given;
// - draft, missing or not-yet-routed target: plain text (custom text, else
//   the known target title, else the ID) plus one build warning per
//   source/target pair, so no broken href and no unresolved syntax ships.
//
// Only mdast text nodes are transformed, so code spans, code blocks and raw
// HTML (including attributes) are left exactly as written. Duplicate content
// IDs fail the build, matching the frontmatter linter.

import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import process from 'node:process';

export const ID_LINK_PATTERN =
  /\{\{link:([A-Za-z]{2,10}-\d{1,10})(?:\|([^{}|\r\n]+))?\}\}/g;

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

// Collections whose detail route page exists today. A published item in any
// other collection has a planned Blueprint route but no page yet, so ID links
// to it stay plain text instead of pointing at a route that would 404.
// Add a collection here in the same change that adds its detail route.
export const DETAIL_ROUTE_COLLECTIONS = new Set([
  'tools',
  'ai-tools',
  'courses',
  'lessons',
  'news',
  // Blog brief B1: articles link to guides, prompts, glossary and
  // sibling blog articles by ID, and those detail routes exist.
  'guides',
  'learn',
  'prompts',
  'glossary',
  'roadmaps',
  'cheat-sheets',
  'projects',
  'career-hub',
  'resources',
  'compare',
  'use-cases',
  'blog',
]);

const COLLECTION_ROUTES = {
  tools: '/free-tools/',
  courses: '/courses/',
  news: '/news/',
  guides: '/guides/',
  learn: '/learn/',
  prompts: '/prompts/',
  glossary: '/glossary/',
  roadmaps: '/roadmaps/',
  'cheat-sheets': '/cheat-sheets/',
  projects: '/projects/',
  'career-hub': '/career-hub/',
  resources: '/resources/',
  compare: '/compare/',
  'use-cases': '/use-cases/',
  blog: '/blog/',
};

function frontmatterFields(text) {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  const fields = {};
  if (!match) return fields;
  for (const line of match[1].split(/\r?\n/)) {
    const field = line.match(/^([A-Za-z][A-Za-z0-9]*):\s*(.*?)\s*$/);
    if (!field) continue;
    let value = field[2];
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    fields[field[1]] = value;
  }
  return fields;
}

function walkContent(dir) {
  let entries;
  try {
    entries = readdirSync(dir, { withFileTypes: true });
  } catch (error) {
    if (error.code === 'ENOENT') return [];
    throw error;
  }
  const files = [];
  for (const entry of entries.sort((a, b) => a.name.localeCompare(b.name))) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...walkContent(fullPath));
    else if (entry.isFile() && /\.(md|mdx)$/i.test(entry.name)) files.push(fullPath);
  }
  return files;
}

/**
 * Index every content file by its frontmatter ID.
 *
 * The collection is the first directory under the content root, matching
 * src/content.config.ts. Duplicate IDs throw, because an ID link must never
 * be ambiguous.
 */
export function buildIdIndex(contentRoot) {
  const index = new Map();
  for (const file of walkContent(contentRoot)) {
    const relative = path.relative(contentRoot, file).split(path.sep).join('/');
    const collection = relative.split('/')[0];
    const fields = frontmatterFields(readFileSync(file, 'utf8'));
    if (!fields.id) continue;
    const existing = index.get(fields.id);
    if (existing) {
      throw new Error(
        `ID link resolver: duplicate content id "${fields.id}" in ${existing.file} and ${relative}.`,
      );
    }
    index.set(fields.id, {
      id: fields.id,
      collection,
      file: relative,
      title: fields.title ?? '',
      slug: fields.slug ?? '',
      status: fields.status ?? '',
      kind: fields.kind ?? '',
      course: fields.course ?? '',
    });
  }
  return index;
}

/**
 * Detail route for an indexed entry, or null when no live page can be
 * linked. Mirrors contentRoute() in auto-fetch-core.ts for the collections
 * that have a detail route, including the lesson course segment and the
 * AI tool best-of route. Invalid or reserved slugs return null rather than
 * guessing a URL; the route pages themselves fail the build on those.
 */
export function detailRouteFor(entry) {
  if (!entry || entry.status !== 'published') return null;
  if (!DETAIL_ROUTE_COLLECTIONS.has(entry.collection)) return null;
  if (!SLUG_PATTERN.test(entry.slug)) return null;

  if (entry.collection === 'lessons') {
    return SLUG_PATTERN.test(entry.course)
      ? `/courses/${entry.course}/${entry.slug}/`
      : null;
  }
  if (entry.collection === 'ai-tools') {
    if (entry.kind === 'list') return `/ai-tools/best/${entry.slug}/`;
    return entry.slug === 'best' ? null : `/ai-tools/${entry.slug}/`;
  }
  return `${COLLECTION_ROUTES[entry.collection]}${entry.slug}/`;
}

/** Resolve one ID link against the index. Never invents a URL. */
export function resolveIdLink(id, customText, index) {
  const entry = index.get(id);
  const text = (customText ?? '').trim() || entry?.title || id;
  if (!entry) return { href: null, text, reason: 'no content file yet' };
  if (entry.status !== 'published') {
    return { href: null, text, reason: `target is ${entry.status || 'not published'}` };
  }
  const href = detailRouteFor(entry);
  if (!href) {
    return {
      href: null,
      text,
      reason: `published ${entry.collection} target has no detail route yet`,
    };
  }
  return { href, text, reason: null };
}

const indexCache = new Map();
const warnedPairs = new Set();

function indexFor(contentRoot) {
  if (!indexCache.has(contentRoot)) {
    indexCache.set(contentRoot, buildIdIndex(contentRoot));
  }
  return indexCache.get(contentRoot);
}

function sourceLabel(file) {
  const filePath = file?.path ?? file?.history?.[0] ?? '';
  if (!filePath) return 'content';
  const relative = path.relative(process.cwd(), filePath);
  return (relative.startsWith('..') ? filePath : relative).split(path.sep).join('/');
}

function warnOnce(source, id, reason) {
  const key = `${source}\0${id}\0${reason}`;
  if (warnedPairs.has(key)) return;
  warnedPairs.add(key);
  console.warn(`ID link report: ${source}: {{link:${id}}} left as plain text (${reason}).`);
}

/**
 * Turn one text value into mdast nodes with every ID link resolved.
 * Returns null when the value contains no ID-link syntax.
 */
export function idLinkNodes(value, context) {
  if (!value.includes('{{link:')) return null;

  const nodes = [];
  let lastIndex = 0;
  for (const match of value.matchAll(ID_LINK_PATTERN)) {
    const [syntax, id, customText] = match;
    if (customText !== undefined && !customText.trim()) {
      throw new Error(
        `ID link resolver: ${context.source}: empty custom text in ${syntax}.`,
      );
    }
    if (match.index > lastIndex) {
      nodes.push({ type: 'text', value: value.slice(lastIndex, match.index) });
    }
    const resolved = resolveIdLink(id, customText, context.index);
    if (resolved.href && !context.insideLink) {
      nodes.push({
        type: 'link',
        url: resolved.href,
        title: null,
        children: [{ type: 'text', value: resolved.text }],
      });
    } else {
      if (!resolved.href) warnOnce(context.source, id, resolved.reason);
      else warnOnce(context.source, id, 'already inside a link');
      nodes.push({ type: 'text', value: resolved.text });
    }
    lastIndex = match.index + syntax.length;
  }

  const rest = value.slice(lastIndex);
  if (rest.includes('{{link:') || nodes.length === 0) {
    const at = value.indexOf('{{link:');
    throw new Error(
      `ID link resolver: ${context.source}: malformed ID-link syntax near "${value.slice(
        Math.max(0, at),
        at + 40,
      )}". Use {{link:ID}} or {{link:ID|custom text}}.`,
    );
  }
  if (rest) nodes.push({ type: 'text', value: rest });
  return nodes;
}

function insideLink(node, context) {
  let current = node;
  for (let depth = 0; depth < 20; depth += 1) {
    let parent;
    try {
      parent = context.parent(current);
    } catch {
      return false;
    }
    if (!parent) return false;
    if (parent.type === 'link' || parent.type === 'linkReference') return true;
    current = parent;
  }
  return false;
}

/**
 * Satteri mdast plugin for Astro's Markdown processor.
 * Options: { contentRoot } defaults to src/content under the working
 * directory, which is the repository root during Astro builds.
 *
 * Only text nodes are visited, so code spans, code blocks and raw HTML
 * (including attributes) are left exactly as written.
 */
export function idLinkMdastPlugin(options = {}) {
  const contentRoot = options.contentRoot ?? path.join(process.cwd(), 'src/content');
  return {
    name: 'aiskillsup-id-links',
    text(node, context) {
      if (!node.value.includes('{{link:')) return;
      const source = context.fileURL
        ? sourceLabel({ path: decodeURIComponent(context.fileURL.pathname) })
        : 'content';
      const nodes = idLinkNodes(node.value, {
        index: indexFor(contentRoot),
        source,
        insideLink: insideLink(node, context),
      });
      if (nodes) context.replaceNode(node, nodes);
    },
  };
}

/**
 * Escape ID links in MDX source so the MDX parser treats them as text.
 *
 * Unescaped {{link:...}} is an MDX expression and fails to parse before
 * mdast plugins run. Escaping the braces makes it a text node, which
 * idLinkMdastPlugin then resolves. Code fences and inline code are left
 * exactly as written.
 */
export function escapeIdLinksForMdx(code) {
  const segments = code.split(/(```[\s\S]*?```|~~~[\s\S]*?~~~|`[^`\n]+`)/g);
  return segments
    .map((segment, index) => {
      if (index % 2 === 1) return segment;
      return segment.replace(
        ID_LINK_PATTERN,
        (syntax, id, customText) =>
          `\\{\\{link:${id}${customText !== undefined ? `|${customText}` : ''}\\}\\}`,
      );
    })
    .join('');
}

/** Vite pre-plugin applying escapeIdLinksForMdx to .mdx files only. */
export function idLinkMdxVitePlugin() {
  return {
    name: 'aiskillsup-id-links-mdx',
    enforce: 'pre',
    transform(code, id) {
      if (!/\.mdx(?:\?.*)?$/.test(id)) return null;
      if (!code.includes('{{link:')) return null;
      return { code: escapeIdLinksForMdx(code), map: null };
    },
  };
}

