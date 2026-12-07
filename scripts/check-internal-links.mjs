#!/usr/bin/env node
// Internal-link check for the built Astro site.
//
// Planned hub and legal routes are read from the current navigation data
// and reported as warnings until those pages are built.
// Every other missing internal target is an error. ID links that point to
// draft or not-yet-created content are warnings, matching Blueprint
// section 8; malformed ID-link syntax is an error. ID-link examples inside
// code spans and code blocks are documentation, not links, and are ignored.

import { access, readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';

const options = {
  dist: 'dist',
  content: 'src/content',
  navigation: 'src/data/navigation.ts',
};
const args = process.argv.slice(2);
for (let i = 0; i < args.length; i += 1) {
  const arg = args[i];
  if (['--dist', '--content', '--navigation'].includes(arg) && args[i + 1]) {
    options[arg.slice(2)] = args[i + 1];
    i += 1;
  } else {
    console.error(`Unknown argument: ${arg}`);
    process.exit(2);
  }
}

const errors = [];
const warnings = new Set();

async function exists(file) {
  try {
    await access(file);
    return true;
  } catch {
    return false;
  }
}

async function walk(dir, pattern) {
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch (error) {
    if (error.code === 'ENOENT') return [];
    throw error;
  }
  const files = [];
  for (const entry of entries.sort((a, b) => a.name.localeCompare(b.name))) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...await walk(fullPath, pattern));
    else if (entry.isFile() && pattern.test(entry.name)) files.push(fullPath);
  }
  return files;
}

function decodeHtml(value) {
  return value
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

function normalizeRoute(route) {
  let decoded = route;
  try {
    decoded = decodeURIComponent(route);
  } catch {
    // Keep the original value; the file lookup below will report it.
  }
  if (!decoded.startsWith('/')) decoded = `/${decoded}`;
  return decoded.replace(/\/{2,}/g, '/');
}

async function plannedRoutes() {
  const routes = new Set();
  try {
    const navigation = await readFile(options.navigation, 'utf8');
    for (const match of navigation.matchAll(/href:\s*['"]([^'"]+)['"]/g)) {
      if (match[1].startsWith('/')) routes.add(normalizeRoute(match[1]));
    }
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
  return routes;
}

async function targetExists(route) {
  const cleanRoute = normalizeRoute(route);
  const relative = cleanRoute.replace(/^\//, '');
  const candidates = [];
  if (cleanRoute === '/') {
    candidates.push('index.html');
  } else if (cleanRoute.endsWith('/')) {
    candidates.push(path.join(relative, 'index.html'));
    candidates.push(`${relative.replace(/\/$/, '')}.html`);
  } else {
    candidates.push(relative);
    candidates.push(`${relative}.html`);
    candidates.push(path.join(relative, 'index.html'));
  }
  for (const candidate of candidates) {
    if (await exists(path.join(options.dist, candidate))) return true;
  }
  return false;
}

function pageRoute(htmlFile) {
  const relative = path.relative(options.dist, htmlFile).split(path.sep).join('/');
  if (relative === 'index.html') return '/';
  if (relative.endsWith('/index.html')) return `/${relative.slice(0, -'index.html'.length)}`;
  return `/${relative}`;
}

function shouldIgnore(rawHref) {
  const href = rawHref.trim();
  return href === ''
    || href.startsWith('#')
    || href.startsWith('//')
    || /^(?:[a-z][a-z0-9+.-]*:)/i.test(href);
}

async function checkBuiltHtml(planned) {
  const htmlFiles = await walk(options.dist, /\.html$/i);
  if (!htmlFiles.length) {
    errors.push(`${options.dist}: no built HTML files found; run the Astro build first`);
    return 0;
  }

  let checked = 0;
  for (const htmlFile of htmlFiles) {
    const html = await readFile(htmlFile, 'utf8');
    const source = htmlFile.split(path.sep).join('/');
    const htmlWithoutCode = html
      .replace(/<pre\b[^>]*>[\s\S]*?<\/pre>/gi, '')
      .replace(/<code\b[^>]*>[\s\S]*?<\/code>/gi, '');
    if (htmlWithoutCode.includes('{{link:')) {
      errors.push(`${source}: unresolved ID-link syntax remains in built HTML`);
    }
    const route = pageRoute(htmlFile);
    const attributePattern = /\b(?:href|src)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/gi;
    for (const match of html.matchAll(attributePattern)) {
      const rawHref = decodeHtml(match[1] ?? match[2] ?? match[3] ?? '');
      if (shouldIgnore(rawHref)) continue;
      let target;
      try {
        target = new URL(rawHref, `https://aiskillsup.local${route}`).pathname;
      } catch {
        errors.push(`${source}: invalid internal link "${rawHref}"`);
        continue;
      }
      target = normalizeRoute(target);
      checked += 1;
      if (await targetExists(target)) continue;
      if (planned.has(target)) {
        warnings.add(`planned route not built yet: ${target} (linked from ${source})`);
      } else {
        errors.push(`${source}: broken internal link "${rawHref}" -> ${target}`);
      }
    }
  }
  return checked;
}

function frontmatterValue(text, field) {
  const match = text.match(new RegExp(`^${field}:\\s*['"]?([^'"\\n#]+)['"]?\\s*$`, 'm'));
  return match ? match[1].trim() : '';
}

async function checkIdLinks() {
  const contentFiles = await walk(options.content, /\.(md|mdx)$/i);
  const byId = new Map();
  const texts = new Map();

  for (const file of contentFiles) {
    const text = await readFile(file, 'utf8');
    texts.set(file, text);
    const id = frontmatterValue(text, 'id');
    if (id) byId.set(id, { file, status: frontmatterValue(text, 'status') });
  }

  const validPattern = /\{\{link:([A-Za-z]+-\d+)(?:\|[^{}]+)?\}\}/g;
  for (const [file, rawText] of texts) {
    const text = rawText
      .replace(/```[\s\S]*?```/g, '')
      .replace(/~~~[\s\S]*?~~~/g, '')
      .replace(/`[^`\n]+`/g, '');
    const source = file.split(path.sep).join('/');
    const validStarts = new Set();
    for (const match of text.matchAll(validPattern)) {
      validStarts.add(match.index);
      const target = byId.get(match[1]);
      if (!target) {
        warnings.add(`${source}: ID link ${match[1]} has no content file yet`);
      } else if (target.status !== 'published') {
        warnings.add(`${source}: ID link ${match[1]} points to ${target.status || 'unknown-status'} content`);
      }
    }
    for (const match of text.matchAll(/\{\{link:/g)) {
      if (!validStarts.has(match.index)) {
        errors.push(`${source}: malformed ID-link syntax near character ${match.index}`);
      }
    }
  }
}

const planned = await plannedRoutes();
const checkedLinks = await checkBuiltHtml(planned);
await checkIdLinks();

for (const warning of [...warnings].sort()) console.warn(`Warning: ${warning}`);
if (errors.length) {
  console.error(`Internal-link check failed with ${errors.length} error(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(
  `Internal-link check passed: ${checkedLinks} internal link(s) checked, ${warnings.size} planned/unpublished warning(s).`,
);
