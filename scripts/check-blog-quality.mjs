#!/usr/bin/env node
// Blog quality gate (Blog Mass Production brief, Scout task B5).
//
// Blocking checks for published blog articles, from the brief's
// Common block: at least 1,500 words (600 only for Q&A short),
// KeyFacts, a table or chart, a Callout, FAQ with at least 4
// questions, at least 8 internal links, at least 2 external links,
// no banned phrases, no placeholders, YouTube only through
// YouTubeLite with an 11-character ID. Readability (average
// sentence length) is report-only: it warns, never blocks.
//
// Drafts are skipped and counted; the gate judges what readers get.
// Node.js built-ins only, like the other check scripts.
//
// Usage:
//   node scripts/check-blog-quality.mjs [--root src/content/blog]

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

const BANNED_PHRASES = [
  'delve',
  'unlock the power',
  'game-changer',
  'revolutionize',
  'seamless',
  'tapestry',
  'navigate the landscape',
  'in conclusion',
  'as an ai',
  'look no further',
  "in today's fast-paced world",
];

const PLACEHOLDERS = [
  { pattern: /\bTODO\b/, label: 'TODO' },
  { pattern: /\blorem\b/i, label: 'lorem' },
  { pattern: /example\.com/i, label: 'example.com' },
  { pattern: /\bXXX\b/, label: 'XXX' },
  { pattern: /\[\[VERIFY/, label: '[[VERIFY' },
];

const OWN_HOSTS = [
  'aiskillsupacademy.com',
  'aiskillsup-site.pages.dev',
  'aiskillsup.blogspot.com',
];

const failures = [];
const warnings = [];
const fail = (file, message) => failures.push(`${file}: ${message}`);
const warn = (file, message) => warnings.push(`${file}: ${message}`);

function splitFrontmatter(text) {
  const normalized = text.replace(/\r\n/g, '\n');
  if (!normalized.startsWith('---\n')) return null;
  const closing = normalized.indexOf('\n---', 4);
  if (closing === -1) return null;
  const frontmatter = normalized.slice(4, closing);
  const fields = {};
  for (const line of frontmatter.split('\n')) {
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
  const faqCount = (frontmatter.match(/^\s*-\s+q:/gm) ?? []).length;
  const body = normalized.slice(closing + 4);
  return { fields, faqCount, body };
}

// Words a reader sees: drop code fences, component tags and props,
// keep link anchor text.
function bodyWords(body) {
  const text = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/\{\{link:[^}|]+\|([^}]*)\}\}/g, '$1')
    .replace(/\{\{link:[^}]+\}\}/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\{[^}]*\}/g, ' ');
  return text.split(/\s+/).filter((word) => /[A-Za-z0-9]/.test(word));
}

function averageSentenceLength(body) {
  const text = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#>*_`|]/g, ' ');
  const sentences = text
    .split(/[.!?]+/)
    .map((s) => s.split(/\s+/).filter((w) => /[A-Za-z0-9]/.test(w)).length)
    .filter((n) => n >= 3);
  if (sentences.length === 0) return 0;
  return sentences.reduce((sum, n) => sum + n, 0) / sentences.length;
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

const files = await blogFiles(root);
let checked = 0;
let drafts = 0;

for (const file of files) {
  const parsed = splitFrontmatter(await readFile(file, 'utf8'));
  if (!parsed) {
    fail(file, 'missing or unclosed frontmatter');
    continue;
  }
  const { fields, faqCount, body } = parsed;
  if (fields.status === 'draft') {
    drafts += 1;
    continue;
  }
  checked += 1;

  // Word count. The schema keeps articleType as free text; the
  // brief's short form is "Q&A short", matched case-insensitively.
  const isQaShort = /q&a/i.test(fields.articleType ?? '');
  const minimum = isQaShort ? 600 : 1500;
  const words = bodyWords(body).length;
  if (words < minimum) {
    fail(file, `${words} words; minimum is ${minimum}${isQaShort ? ' for Q&A short' : ''}`);
  }

  // Required components.
  if (!/<KeyFacts[\s>]/.test(body)) fail(file, 'missing KeyFacts component');
  if (!/<(DataTable|Chart)[\s>]/.test(body)) fail(file, 'missing table or chart component (DataTable or Chart)');
  if (!/<Callout[\s>]/.test(body)) fail(file, 'missing Callout component');
  if (faqCount < 4) fail(file, `FAQ has ${faqCount} question(s); at least 4 required`);

  // Internal links: {{link:ID}} plus markdown/HTML links to site paths.
  const idLinks = (body.match(/\{\{link:[^}]+\}\}/g) ?? []).length;
  const pathLinks = (body.match(/\]\(\/[^)\s]*\)/g) ?? []).length;
  const hrefLinks = (body.match(/href="\/[^"]*"/g) ?? []).length;
  const internal = idLinks + pathLinks + hrefLinks;
  if (internal < 8) {
    fail(file, `${internal} internal link(s); at least 8 required ({{link:ID}} or site paths)`);
  }

  // External links: https links that are not to our own hosts.
  const urls = [
    ...(body.match(/\]\((https:\/\/[^)\s]+)\)/g) ?? []).map((m) => m.slice(2, -1)),
    ...(body.match(/href="(https:\/\/[^"]+)"/g) ?? []).map((m) => m.slice(6, -1)),
  ];
  const external = urls.filter((url) => {
    try {
      const host = new URL(url).hostname;
      return !OWN_HOSTS.some((own) => host === own || host.endsWith(`.${own}`));
    } catch {
      return false;
    }
  }).length;
  if (external < 2) {
    fail(file, `${external} external link(s); at least 2 authoritative sources required`);
  }

  // Banned phrases and placeholders, body and title/description.
  const haystack = `${fields.title ?? ''}\n${fields.description ?? ''}\n${body}`.toLowerCase();
  for (const phrase of BANNED_PHRASES) {
    if (haystack.includes(phrase)) fail(file, `banned phrase: "${phrase}"`);
  }
  for (const { pattern, label } of PLACEHOLDERS) {
    if (pattern.test(body)) fail(file, `placeholder left in article: ${label}`);
  }

  // YouTube only through YouTubeLite with an 11-character ID.
  for (const match of body.matchAll(/<YouTubeLite[^>]*\bid="([^"]*)"/g)) {
    if (!/^[A-Za-z0-9_-]{11}$/.test(match[1])) {
      fail(file, `YouTubeLite id "${match[1]}" is not an 11-character video ID`);
    }
  }
  if (/youtube\.com\/embed\//.test(body) || /<iframe[^>]+youtube/i.test(body)) {
    fail(file, 'raw YouTube embed found; use the YouTubeLite component');
  }

  // Readability is report-only.
  const average = averageSentenceLength(body);
  if (average > 20) {
    warn(file, `average sentence length ${average.toFixed(1)} words; aim under 20`);
  }
}

console.log('Blog quality gate');
console.log(`  published articles checked: ${checked}; drafts skipped: ${drafts}`);
for (const warning of warnings) console.log(`  warning: ${warning}`);
if (failures.length > 0) {
  console.error(`Blog quality gate failed (${failures.length}):`);
  for (const failure of failures) console.error(`  - ${failure}`);
  process.exit(1);
}
console.log('Blog quality gate passed.');
