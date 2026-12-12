#!/usr/bin/env node
// Blog internal-link report (Blog Mass Production brief, Scout task B8).
//
// Report-only: this script never blocks a build and always exits 0
// (exit 2 only for a bad argument). It answers two questions for the
// Planner:
//   1. Which published blog articles have fewer than 8 internal links
//      in the body? (The brief's minimum; the B5 quality gate blocks
//      on it, this report just lists them in one place.)
//   2. Which published blog articles have zero inbound links from
//      other blog articles (orphans)? An article nobody links to is
//      hard for readers and search engines to find, even with the
//      automatic related blocks.
//
// Internal links are counted the same way as the B5 quality gate:
// {{link:ID}} plus markdown/HTML links to site paths. An inbound link
// from another article is a {{link:BLG-...}} naming this article's
// ID, or a site-path link to /blog/<slug>/.
//
// Drafts are listed separately and never counted as orphans: they
// have no route yet. Articles waiting for their indexFrom date are
// published and linkable, so they are judged like any other article.
//
// Node.js built-ins only, like the other check scripts.
//
// Usage:
//   node scripts/report-blog-links.mjs [--root src/content/blog]

import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';

const args = process.argv.slice(2);
let root = 'src/content/blog';
for (let i = 0; i < args.length; i += 1) {
  if (args[i] === '--root' && args[i + 1]) root = args[++i];
  else {
    console.error(`Unknown argument: ${args[i]}`);
    process.exit(2);
  }
}

const MIN_INTERNAL_LINKS = 8;

function frontmatterField(frontmatter, field) {
  const match = frontmatter.match(
    new RegExp(`^${field}:\\s*"?([^"\\n]+)"?\\s*$`, 'm'),
  );
  return match ? match[1].trim() : '';
}

let files = [];
try {
  files = (await readdir(root)).filter((name) => /\.mdx?$/.test(name)).sort();
} catch {
  console.log(`Blog link report: no articles found under ${root}.`);
  process.exit(0);
}

const articles = [];
for (const file of files) {
  const text = await readFile(path.join(root, file), 'utf8');
  const match = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  const frontmatter = match ? match[1] : '';
  const body = match ? match[2] : text;
  articles.push({
    file,
    id: frontmatterField(frontmatter, 'id'),
    slug: frontmatterField(frontmatter, 'slug'),
    status: frontmatterField(frontmatter, 'status'),
    body,
  });
}

const published = articles.filter((a) => a.status === 'published');
const drafts = articles.filter((a) => a.status !== 'published');
const byId = new Map(published.filter((a) => a.id).map((a) => [a.id, a]));
const bySlug = new Map(published.filter((a) => a.slug).map((a) => [a.slug, a]));

for (const article of published) {
  const idLinks = [...article.body.matchAll(/\{\{link:([^}|]+)(?:\|[^}]*)?\}\}/g)].map(
    (m) => m[1].trim(),
  );
  const pathLinks = [
    ...article.body.matchAll(/\]\((\/[^)\s]*)\)/g),
    ...article.body.matchAll(/href="(\/[^"]*)"/g),
  ].map((m) => m[1]);
  article.internalLinks = idLinks.length + pathLinks.length;
  article.outboundBlogIds = new Set();
  for (const id of idLinks) {
    const target = byId.get(id);
    if (target && target !== article) article.outboundBlogIds.add(target.id);
  }
  for (const linkPath of pathLinks) {
    const slugMatch = linkPath.match(/^\/blog\/([^/]+)\/?$/);
    const target = slugMatch ? bySlug.get(slugMatch[1]) : undefined;
    if (target && target !== article) article.outboundBlogIds.add(target.id);
  }
  article.inbound = 0;
}
for (const article of published) {
  for (const targetId of article.outboundBlogIds) {
    byId.get(targetId).inbound += 1;
  }
}

const thin = published.filter((a) => a.internalLinks < MIN_INTERNAL_LINKS);
const orphans = published.filter((a) => a.inbound === 0);

console.log(
  `Blog link report: ${published.length} published article(s), ${drafts.length} draft(s) skipped.`,
);
console.log('');
console.log(
  `Articles with fewer than ${MIN_INTERNAL_LINKS} internal links: ${thin.length}`,
);
for (const a of thin) {
  console.log(`  ${a.id || '(no id)'} ${a.file} — ${a.internalLinks} internal link(s)`);
}
console.log('');
console.log(`Orphan articles (no inbound link from another article): ${orphans.length}`);
for (const a of orphans) {
  console.log(`  ${a.id || '(no id)'} ${a.file} — /blog/${a.slug}/`);
}
if (published.length > 1 && orphans.length === published.length) {
  console.log(
    '  Note: no article links to any other article yet. Sibling links start with the first batches.',
  );
}
