#!/usr/bin/env node
// Blog registry checks (Blog Mass Production brief, Scout task B3).
//
// Validates every article under src/content/blog/ against the registry
// rules: unique slug, permalink, normalised title and main phrase,
// near-duplicate titles, valid category and sub-category from
// src/data/blog-taxonomy.ts, and IDs inside the owner ranges
// (Quill BLG-10000-29999, Pen BLG-30000-49999, Atlas BLG-50000-69999,
// Scout BLG-70000 and up).
//
// The registry itself lives in the Master Tracker "Blog Articles" tab.
// When a CSV or JSON export of that tab exists, pass it with
// --registry <path> and each row is compared with the repo file
// (ID, slug, title, status). Without the flag the comparison is
// skipped cleanly.
//
// Node.js built-ins only, like the other check scripts, so it runs in
// CI without installing dependencies and stays fast when there are
// few or no blog files.
//
// Usage:
//   node scripts/check-blog-registry.mjs [--root src/content/blog]
//     [--taxonomy src/data/blog-taxonomy.ts] [--registry export.csv]

import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';

const args = process.argv.slice(2);
const options = {
  root: 'src/content/blog',
  taxonomy: 'src/data/blog-taxonomy.ts',
  registry: null,
};
for (let i = 0; i < args.length; i += 1) {
  const flag = args[i];
  if (flag === '--root' && args[i + 1]) options.root = args[++i];
  else if (flag === '--taxonomy' && args[i + 1]) options.taxonomy = args[++i];
  else if (flag === '--registry' && args[i + 1]) options.registry = args[++i];
  else {
    console.error(`Unknown argument: ${flag}`);
    process.exit(2);
  }
}

const OWNER_RANGES = [
  { owner: 'Quill', min: 10000, max: 29999 },
  { owner: 'Pen', min: 30000, max: 49999 },
  { owner: 'Atlas', min: 50000, max: 69999 },
  { owner: 'Scout', min: 70000, max: Number.POSITIVE_INFINITY },
];

const STOPWORDS = new Set([
  'a', 'an', 'and', 'are', 'as', 'at', 'be', 'by', 'for', 'from', 'how',
  'in', 'into', 'is', 'it', 'of', 'on', 'or', 'that', 'the', 'this', 'to',
  'what', 'when', 'why', 'with', 'you', 'your',
]);

const failures = [];
const warnings = [];
const fail = (file, message) => failures.push(`${file}: ${message}`);
const warn = (file, message) => warnings.push(`${file}: ${message}`);

// --- small parsers (frontmatter scalars and the taxonomy file) ---

function frontmatterScalars(text) {
  const normalized = text.replace(/\r\n/g, '\n');
  if (!normalized.startsWith('---\n')) return null;
  const closing = normalized.indexOf('\n---', 4);
  if (closing === -1) return null;
  const fields = {};
  for (const line of normalized.slice(4, closing).split('\n')) {
    const match = line.match(/^([A-Za-z][A-Za-z0-9_]*):\s*(.*)$/);
    if (!match) continue;
    let value = match[2].trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    fields[match[1]] = value;
  }
  return fields;
}

// Reads category('Label', 'intro', ['Sub', ...]) calls from the
// taxonomy source. The file format is controlled by Scout (B1), and
// this scanner respects quoted strings, so intros may contain commas,
// brackets and apostrophes.
function parseTaxonomy(source) {
  const categories = new Map();
  const callPattern = /(^|\n)\s*category\(/g;
  let match;
  while ((match = callPattern.exec(source)) !== null) {
    let i = match.index + match[0].length;
    const readString = () => {
      while (i < source.length && /[\s,]/.test(source[i])) i += 1;
      const quote = source[i];
      if (quote !== "'" && quote !== '"' && quote !== '`') return null;
      i += 1;
      let value = '';
      while (i < source.length && source[i] !== quote) {
        if (source[i] === '\\') {
          value += source[i + 1] ?? '';
          i += 2;
        } else {
          value += source[i];
          i += 1;
        }
      }
      i += 1; // closing quote
      return value;
    };
    const label = readString();
    const intro = readString();
    if (!label || intro === null) continue;
    while (i < source.length && source[i] !== '[') i += 1;
    i += 1; // opening bracket of the sub-category array
    const subcategories = [];
    while (i < source.length && source[i] !== ']') {
      const sub = readString();
      if (sub === null) break;
      subcategories.push(sub);
      while (i < source.length && /[\s,]/.test(source[i])) i += 1;
    }
    categories.set(label, new Set(subcategories));
  }
  return categories;
}

function normalise(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((word) => word && !STOPWORDS.has(word))
    .join(' ');
}

function tokenSet(value) {
  return new Set(normalise(value).split(' ').filter(Boolean));
}

function jaccard(a, b) {
  if (a.size === 0 || b.size === 0) return 0;
  let shared = 0;
  for (const token of a) if (b.has(token)) shared += 1;
  return shared / (a.size + b.size - shared);
}

async function blogFiles(dir) {
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return [];
  }
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await blogFiles(full)));
    else if (/\.(md|mdx)$/.test(entry.name)) files.push(full);
  }
  return files.sort();
}

// --- load inputs ---

let taxonomy;
try {
  taxonomy = parseTaxonomy(await readFile(options.taxonomy, 'utf8'));
} catch {
  console.error(`Cannot read taxonomy file: ${options.taxonomy}`);
  process.exit(2);
}
if (taxonomy.size === 0) {
  console.error(`No categories parsed from ${options.taxonomy}; parser or file changed.`);
  process.exit(2);
}

const files = await blogFiles(options.root);
const articles = [];
for (const file of files) {
  const fields = frontmatterScalars(await readFile(file, 'utf8'));
  if (!fields) {
    fail(file, 'missing or unclosed frontmatter');
    continue;
  }
  articles.push({ file, fields });
}

// --- per-article checks ---

const seen = { id: new Map(), slug: new Map(), title: new Map(), phrase: new Map() };
const byOwner = new Map();
const byCategory = new Map();

for (const { file, fields } of articles) {
  for (const required of ['id', 'title', 'slug', 'category', 'subcategory']) {
    if (!fields[required]) fail(file, `missing frontmatter field: ${required}`);
  }
  const { id, title, slug, category, subcategory, mainPhrase, author } = fields;

  if (id) {
    const idMatch = id.match(/^BLG-(\d+)$/);
    if (!idMatch) {
      fail(file, `id "${id}" is not in BLG-<number> format`);
    } else {
      const number = Number(idMatch[1]);
      const range = OWNER_RANGES.find((r) => number >= r.min && number <= r.max);
      if (!range) {
        fail(file, `id ${id} is outside every owner range`);
      } else {
        byOwner.set(range.owner, (byOwner.get(range.owner) ?? 0) + 1);
        // The ID range is the hard rule. The author field is free text
        // today (the seed article is authored by Muhammad), so a
        // mismatch warns instead of failing.
        if (author && !author.toLowerCase().includes(range.owner.toLowerCase())) {
          warn(file, `id ${id} is in ${range.owner}'s range but author is "${author}"`);
        }
      }
    }
    if (seen.id.has(id)) fail(file, `duplicate id ${id} (also ${seen.id.get(id)})`);
    else seen.id.set(id, file);
  }

  if (slug) {
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
      fail(file, `slug "${slug}" must be lowercase words joined by hyphens`);
    }
    if (slug === 'category') fail(file, 'slug "category" is reserved for category listings');
    if (seen.slug.has(slug)) {
      fail(file, `duplicate slug/permalink /blog/${slug}/ (also ${seen.slug.get(slug)})`);
    } else seen.slug.set(slug, file);
  }

  if (title) {
    const key = normalise(title);
    if (seen.title.has(key)) {
      fail(file, `duplicate normalised title "${title}" (also ${seen.title.get(key)})`);
    } else seen.title.set(key, file);
  }

  if (mainPhrase) {
    const key = normalise(mainPhrase);
    if (seen.phrase.has(key)) {
      fail(file, `duplicate main phrase "${mainPhrase}" (also ${seen.phrase.get(key)})`);
    } else seen.phrase.set(key, file);
  } else {
    warn(file, 'no mainPhrase; one main phrase per article is required by the brief');
  }

  if (category) {
    byCategory.set(category, (byCategory.get(category) ?? 0) + 1);
    const subcategories = taxonomy.get(category);
    if (!subcategories) {
      fail(file, `category "${category}" is not in the blog taxonomy`);
    } else if (subcategory && !subcategories.has(subcategory)) {
      fail(file, `sub-category "${subcategory}" is not under "${category}" in the taxonomy`);
    }
  }
}

// --- near-duplicate titles ---

for (let i = 0; i < articles.length; i += 1) {
  for (let j = i + 1; j < articles.length; j += 1) {
    const a = articles[i];
    const b = articles[j];
    if (!a.fields.title || !b.fields.title) continue;
    if (normalise(a.fields.title) === normalise(b.fields.title)) continue; // already failed
    const similarity = jaccard(tokenSet(a.fields.title), tokenSet(b.fields.title));
    if (similarity >= 0.9) {
      fail(b.file, `near-duplicate title of ${a.file} (similarity ${similarity.toFixed(2)}): "${b.fields.title}"`);
    } else if (similarity >= 0.8) {
      warn(b.file, `title is very close to ${a.file} (similarity ${similarity.toFixed(2)}): "${b.fields.title}"`);
    }
  }
}

// --- optional registry export comparison ---

let registryNote = 'registry export not provided; row comparison skipped';
if (options.registry) {
  const raw = await readFile(options.registry, 'utf8');
  let rows;
  if (options.registry.endsWith('.json')) {
    rows = JSON.parse(raw);
  } else {
    const lines = raw.trim().split(/\r?\n/);
    const headers = lines[0].split(',').map((h) => h.trim().toLowerCase());
    rows = lines.slice(1).filter(Boolean).map((line) => {
      const cells = line.split(',').map((c) => c.trim());
      return Object.fromEntries(headers.map((h, index) => [h, cells[index] ?? '']));
    });
  }
  const pick = (row, names) => {
    for (const name of names) {
      const key = Object.keys(row).find((k) => k.toLowerCase() === name);
      if (key && row[key]) return String(row[key]).trim();
    }
    return '';
  };
  const byId = new Map(articles.map((a) => [a.fields.id, a]));
  const registryIds = new Set();
  for (const row of rows) {
    const id = pick(row, ['id']);
    if (!id) continue;
    registryIds.add(id);
    const article = byId.get(id);
    const status = pick(row, ['status']);
    if (!article) {
      // Planned rows have no file yet; anything further along must.
      if (status && !/planned/i.test(status)) {
        fail(options.registry, `registry row ${id} has status "${status}" but no repo file`);
      }
      continue;
    }
    const slug = pick(row, ['slug']);
    if (slug && slug !== article.fields.slug) {
      fail(article.file, `slug "${article.fields.slug}" does not match registry slug "${slug}"`);
    }
    const title = pick(row, ['title']);
    if (title && normalise(title) !== normalise(article.fields.title ?? '')) {
      fail(article.file, `title does not match registry title "${title}"`);
    }
    if (status) {
      const expected = /published/i.test(status) ? 'published' : null;
      if (expected && article.fields.status !== expected) {
        fail(article.file, `status "${article.fields.status}" does not match registry status "${status}"`);
      }
    }
  }
  for (const article of articles) {
    if (article.fields.id && !registryIds.has(article.fields.id)) {
      fail(article.file, `id ${article.fields.id} has no registry row`);
    }
  }
  registryNote = `registry export compared: ${rows.length} rows`;
}

// --- report for the Planner ---

console.log('Blog registry check');
console.log(`  articles: ${articles.length} in ${options.root}`);
console.log(`  taxonomy: ${taxonomy.size} categories`);
console.log(`  ${registryNote}`);
if (byOwner.size > 0) {
  console.log(`  by owner range: ${[...byOwner].map(([o, n]) => `${o} ${n}`).join(', ')}`);
}
if (byCategory.size > 0) {
  console.log(`  by category: ${[...byCategory].map(([c, n]) => `${c} ${n}`).join(', ')}`);
}
for (const warning of warnings) console.log(`  warning: ${warning}`);
if (failures.length > 0) {
  console.error(`Blog registry check failed (${failures.length}):`);
  for (const failure of failures) console.error(`  - ${failure}`);
  process.exit(1);
}
console.log('Blog registry check passed.');
