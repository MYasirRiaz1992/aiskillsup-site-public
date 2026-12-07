#!/usr/bin/env node
// Content quality gate for the AISkillsUp Academy site.
//
// Scans published Markdown/MDX files in src/content and checks them
// against the Part 4 content minimums from the Phase 2 brief. It uses
// only Node.js built-ins, like the other check scripts, and it never
// edits a content file.
//
// What it checks on every published file:
//   1. The four common minimums: a KeyFacts block, a table or chart,
//      a callout, and an FAQ. Writers may use the content components
//      (<KeyFacts>, <DataTable>, <Chart>, <Callout>, <FAQ>) or the
//      Markdown equivalents the existing pages already use: a
//      "Key facts" heading with a table, a Markdown table or an
//      inline SVG chart, a blockquote starting "> **Tip:**" or
//      "> **Note:**", and FAQ items in frontmatter or a FAQ heading.
//   2. Banned phrases from the brief (delve, unlock the power,
//      game-changer, revolutionize, seamless, tapestry, navigate the
//      landscape, in conclusion, as an AI, look no further). Code
//      blocks are excluded, so an example that quotes a phrase is
//      not flagged.
//   3. Placeholders and unfinished text: TODO, TBD, lorem ipsum,
//      coming soon, [insert ...], FIXME.
//   4. External links must be https and must not point at
//      example.com or localhost. Video links get a warning when the
//      file carries no "checked" date for them.
//   5. Collection minimums (see the rules table in
//      CONTRIBUTING.md): lesson word count and structure, prompt
//      sections, glossary sections, news source, free-tool how-to
//      and worked example, course sections.
//
// Verdicts per file: PASS, WARN (warnings only) or FAIL (a required
// item is missing or a banned phrase/placeholder is present).
//
// Exit code and the existing-content problem:
//   Existing content was written before this standard, so a large
//   part of it fails today. Failing the whole build on that would
//   block every pull request, including fixes, so the default run is
//   a report: it prints every failing and warning file, prints the
//   counts per collection, and exits 0. The failures are the
//   writers' backlog, listed in CONTRIBUTING.md.
//   --strict exits 1 when any file fails. Use it for new content:
//   run it on the files a pull request touches, and promote it to
//   the default once the backlog in CONTRIBUTING.md is cleared.
//   --files <a.md,b.mdx> checks only those files, relative to the
//   content root. --json prints the machine-readable report instead
//   of the human one. --root <dir> overrides src/content.

import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';

const args = process.argv.slice(2);
const options = { root: 'src/content', files: null, strict: false, json: false };
for (let i = 0; i < args.length; i += 1) {
  const arg = args[i];
  if (arg === '--root' && args[i + 1]) { options.root = args[i + 1]; i += 1; }
  else if (arg === '--files' && args[i + 1]) {
    options.files = args[i + 1].split(',').map((file) => file.trim()).filter(Boolean);
    i += 1;
  } else if (arg === '--strict') { options.strict = true; }
  else if (arg === '--json') { options.json = true; }
  else { console.error(`Unknown argument: ${arg}`); process.exit(2); }
}

const BANNED_PHRASES = [
  'delve', 'unlock the power', 'game-changer', 'game changer',
  'revolutionize', 'revolutionise', 'seamless', 'tapestry',
  'navigate the landscape', 'in conclusion', 'as an ai',
  'look no further', "in today's fast-paced", 'in the ever-evolving',
  'in the digital age', 'in this blog post',
];
const PLACEHOLDERS = [
  /coming soon/i, /\[insert[^\]]*\]/i, /\bFIXME\b/,
];
const SUPERLATIVES = [
  'fastest growing', 'best in the world', 'most widely used',
  'no. 1', 'world’s best', "world's best",
];

async function walk(dir) {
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
    if (entry.isDirectory()) files.push(...await walk(fullPath));
    else if (entry.isFile() && /\.(md|mdx)$/i.test(entry.name)) files.push(fullPath);
  }
  return files;
}

function relative(file) {
  return file.split(path.sep).join('/');
}

function splitFrontmatter(text, file) {
  const normalized = text.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
  if (!normalized.startsWith('---\n')) return { frontmatter: {}, body: normalized };
  const closing = normalized.indexOf('\n---\n', 4);
  if (closing < 0) return { frontmatter: {}, body: normalized };
  const raw = normalized.slice(4, closing);
  const frontmatter = {};
  let faqCount = 0;
  let inFaq = false;
  for (const line of raw.split('\n')) {
    const indent = line.match(/^ */)[0].length;
    const trimmed = line.trim();
    if (!trimmed) continue;
    if (indent === 0) {
      const match = trimmed.match(/^([A-Za-z][A-Za-z0-9_-]*):(?:\s+(.*))?$/);
      if (!match) { inFaq = false; continue; }
      inFaq = match[1] === 'faq';
      frontmatter[match[1]] = (match[2] || '').trim();
    } else if (inFaq && /^-\s+q:/.test(trimmed)) {
      faqCount += 1;
    }
  }
  frontmatter.faqCount = faqCount;
  return { frontmatter, body: normalized.slice(closing + 5) };
}

function stripCode(text) {
  return text
    .replace(/```[\s\S]*?```/g, '\n')
    .replace(/~~~[\s\S]*?~~~/g, '\n');
}

function stripImports(text) {
  return text.split('\n').filter((line) => !line.trim().startsWith('import ')).join('\n');
}

function wordCount(text) {
  // Count the words a reader actually reads. JSX prop strings (Quiz
  // options, KeyFacts values, table cells) are rendered, so collect
  // them first, then strip the tags that held them. Brace blocks can
  // nest (an array of objects), so repeat until none are left.
  const propWords = [];
  let withoutBraces = text;
  for (let pass = 0; pass < 5; pass += 1) {
    const next = withoutBraces.replace(/\{([^{}]*)\}/g, (_match, inner) => {
      for (const quoted of inner.matchAll(/['"]([^'"]+)['"]/g)) propWords.push(quoted[1]);
      return ' ';
    });
    if (next === withoutBraces) break;
    withoutBraces = next;
  }
  const plain = stripCode(withoutBraces)
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#>*`_[\]()|]/g, ' ');
  return [...plain.split(/\s+/).filter(Boolean), ...propWords.join(' ').split(/\s+/).filter(Boolean)].length;
}

function headings(body) {
  const found = [];
  for (const line of body.split('\n')) {
    const match = line.match(/^#{1,6}\s+(.+?)\s*$/);
    if (match) found.push(match[1].trim().toLowerCase().replace(/[^a-z0-9 ]/g, ''));
  }
  return found;
}

function hasHeading(list, ...needles) {
  return list.some((heading) => needles.some((needle) => heading.includes(needle)));
}

function sectionText(body, ...needles) {
  const lines = body.split('\n');
  const starts = [];
  for (let i = 0; i < lines.length; i += 1) {
    const match = lines[i].match(/^#{1,6}\s+(.+?)\s*$/);
    if (match && needles.some((needle) => match[1].toLowerCase().includes(needle))) starts.push(i);
  }
  if (!starts.length) return '';
  const start = starts[0];
  let end = lines.length;
  for (let i = start + 1; i < lines.length; i += 1) {
    if (/^#{1,2}\s+/.test(lines[i])) { end = i; break; }
  }
  return lines.slice(start, end).join('\n');
}

function hasMarkdownTable(body) {
  const lines = stripCode(body).split('\n');
  for (let i = 0; i < lines.length - 1; i += 1) {
    if (/^\s*\|.*\|\s*$/.test(lines[i]) && /^\s*\|[\s:|-]+\|\s*$/.test(lines[i + 1])) return true;
  }
  return false;
}

function hasCallout(body) {
  if (body.includes('<Callout')) return true;
  return body.split('\n').some((line) => /^>\s*\*\*(tip|note|warning|important|key point):?\*\*/i.test(line.trim()));
}

function checkFile(file, text) {
  const fails = [];
  const warns = [];
  const { frontmatter, body } = splitFrontmatter(text, file);
  const collection = relative(file).split('/')[2] || '';
  const prose = stripCode(body);
  const heads = headings(body);
  const words = wordCount(stripImports(body));

  const hasKeyFacts = body.includes('<KeyFacts')
    || hasHeading(heads, 'key facts', 'facts at a glance');
  const hasTableOrChart = hasMarkdownTable(body)
    || body.includes('<DataTable') || body.includes('<Chart')
    || body.includes('<Compare') || /<svg\b/i.test(body);
  const calloutFound = hasCallout(body);
  const hasFaq = (frontmatter.faqCount || 0) > 0
    || body.includes('<FAQ')
    || hasHeading(heads, 'frequently asked', 'common questions', 'faq');

  // Banned phrases and placeholders, prose only (code excluded).
  const lowerProse = prose.toLowerCase();
  for (const phrase of BANNED_PHRASES) {
    if (lowerProse.includes(phrase)) fails.push(`banned phrase "${phrase}"`);
  }
  for (const pattern of PLACEHOLDERS) {
    const match = prose.match(pattern);
    if (match) fails.push(`placeholder text "${match[0]}"`);
  }
  for (const line of prose.split('\n')) {
    if (/^\s*(>\s*)?[-*]?\s*(TODO|TBD)\b/.test(line)) {
      fails.push(`leftover task marker "${line.trim().slice(0, 40)}"`);
      break;
    }
  }
  if (/lorem ipsum/i.test(prose) && !/lorem-ipsum/i.test(frontmatter.slug || '')) {
    warns.push('sample filler text "lorem ipsum" in the page (fine only as a worked-example sample)');
  }
  for (const claim of SUPERLATIVES) {
    if (lowerProse.includes(claim)) warns.push(`unverified superlative "${claim}" (needs a source)`);
  }

  // Links: https only, no example hosts; videos need a checked date.
  const externalLinks = [...prose.matchAll(/https?:\/\/[^\s)'"<>]+/gi)].map((m) => m[0]);
  if (externalLinks.some((link) => link.startsWith('http://'))) warns.push('external link uses http, not https');
  if (externalLinks.some((link) => /example\.(com|org|net)|localhost|127\.0\.0\.1/i.test(link))) {
    warns.push('example or local address in the text (check it is a marked sample, not a real link)');
  }
  if (/youtube\.com|youtu\.be/i.test(prose) && !/checked/i.test(prose)) {
    warns.push('video link without a "checked" date in the file');
  }

  const needCommon = (level) => {
    const add = level === 'fail' ? fails : warns;
    if (!hasKeyFacts) add.push('missing KeyFacts (component or "Key facts" heading with a table)');
    if (!hasTableOrChart) add.push('missing table or chart (Markdown table, DataTable, Chart, Compare or SVG)');
    if (!calloutFound) add.push('missing callout (Callout component or "> **Tip:**" blockquote)');
    if (!hasFaq) add.push('missing FAQ (frontmatter faq, FAQ component or FAQ heading)');
  };

  switch (collection) {
    case 'lessons': {
      needCommon('fail');
      if (words < 1200) fails.push(`lesson is ${words} words, minimum 1200`);
      if (words > 2200) warns.push(`lesson is ${words} words, over the 2200 maximum`);
      if (!hasHeading(heads, 'goal', 'how this lesson will help you', 'what you will learn')) fails.push('missing "Goal" section');
      if (!hasHeading(heads, 'prerequisite')) warns.push('missing "Prerequisite check" section');
      if (!hasHeading(heads, 'worked example')) fails.push('missing "Worked example" section');
      if (!hasHeading(heads, 'build')) warns.push('missing "Build it" section');
      if (!hasHeading(heads, 'common mistakes', 'mistakes')) warns.push('missing "Common mistakes" section');
      if (!hasHeading(heads, 'practice')) fails.push('missing "Practice" section');
      if (!hasHeading(heads, 'quiz', 'check what you learned', 'test yourself')) fails.push('missing "Quiz" section');
      if (!hasHeading(heads, 'go deeper')) fails.push('missing "Go deeper" section');
      if (!hasHeading(heads, 'recap', 'next steps', 'what next', 'summary')) warns.push('missing "Recap" or "Next" section');
      if (!body.includes('<CodeRunner') && !/```/.test(body) && !body.includes('<Quiz') && !body.includes('<Checklist')) {
        warns.push('no CodeRunner, code example, Quiz or Checklist in the lesson');
      }
      break;
    }
    case 'ai-tools': {
      needCommon('fail');
      if (!frontmatter.factsCheckedOn) fails.push('missing factsCheckedOn in frontmatter');
      if (!hasHeading(heads, 'pros and cons', 'pros & cons') && !body.includes('<ProsCons')) {
        warns.push('missing "Pros and cons" section');
      }
      if (!hasHeading(heads, 'watch', 'video')) warns.push('missing "Watch" video section');
      if (!/checked/i.test(prose)) warns.push('no "checked" date in the body for prices and facts');
      break;
    }
    case 'news': {
      needCommon('fail');
      if (!hasHeading(heads, 'what happened')) warns.push('missing "What happened" section');
      if (!hasHeading(heads, 'what it means')) warns.push('missing "What it means" section');
      if (!hasHeading(heads, 'source') && !/source:/i.test(prose)) warns.push('missing "Source" section');
      if (!frontmatter.sourceUrl) fails.push('missing sourceUrl in frontmatter');
      break;
    }
    case 'prompts': {
      if (!frontmatter.promptText) fails.push('missing promptText in frontmatter');
      if (!hasHeading(heads, 'why it works')) fails.push('missing "Why it works" section');
      if (!hasHeading(heads, 'variations')) {
        fails.push('missing "Variations" section');
      } else {
        const section = sectionText(body, 'variations');
        const items = section.split('\n').filter((line) => /^\s*(\*\*[^*]+\*\*|[-*]\s+\S|\d+\.\s+\S)/.test(line)).length;
        if (items < 2) fails.push(`"Variations" has ${items} item(s), minimum 2`);
      }
      if (!hasHeading(heads, 'when it fails')) fails.push('missing "When it fails" section');
      if (!hasFaq) fails.push('missing FAQ (frontmatter faq, FAQ component or FAQ heading)');
      if (words < 300) warns.push(`prompt page is ${words} words, thin for a prompt page`);
      break;
    }
    case 'tools': {
      if (!hasHeading(heads, 'how to use')) fails.push('missing "How to use" section');
      if (!hasHeading(heads, 'worked example')) fails.push('missing "Worked example" section');
      if (!hasFaq) fails.push('missing FAQ (frontmatter faq, FAQ component or FAQ heading)');
      needCommon('warn');
      if (words < 200) warns.push(`tool page is ${words} words, thin for a tool page`);
      break;
    }
    case 'glossary': {
      if (!hasHeading(heads, 'what it means')) fails.push('missing "What it means" section');
      if (!hasHeading(heads, 'common confusion')) fails.push('missing "Common confusion" section');
      if (!hasHeading(heads, 'example')) warns.push('missing "Example" section');
      if (!hasHeading(heads, 'related terms')) warns.push('missing "Related terms" section');
      if (words < 150) warns.push(`glossary term is ${words} words, thin for a term page`);
      break;
    }
    case 'courses': {
      if (!hasHeading(heads, 'what you will learn', 'after this course you can', 'skills you will build')) fails.push('missing "What you will learn" section');
      if (!hasHeading(heads, 'lessons in this course')) fails.push('missing "Lessons in this course" section');
      if (!hasHeading(heads, 'how to use')) warns.push('missing "How to use this course" section');
      if (!hasHeading(heads, 'before you start', 'who this course is for')) warns.push('missing "Before you start" section');
      if (!hasFaq) fails.push('missing FAQ (frontmatter faq, FAQ component or FAQ heading)');
      if (words < 600) warns.push(`course page is ${words} words, thin for a course page`);
      break;
    }
    case 'guides':
    case 'learn': {
      needCommon('fail');
      if (words < 800) warns.push(`${collection} page is ${words} words, thin for a guide page`);
      break;
    }
    case 'compare': {
      if (!body.includes('<Compare') && !hasMarkdownTable(body)) fails.push('missing comparison table or Compare component');
      if (!hasHeading(heads, 'pros and cons') && !body.includes('<ProsCons')) warns.push('missing "Pros and cons" section');
      if (!hasFaq) fails.push('missing FAQ (frontmatter faq, FAQ component or FAQ heading)');
      if (!hasKeyFacts) warns.push('missing KeyFacts (component or "Key facts" heading with a table)');
      break;
    }
    default: {
      // cheat-sheets, projects, resources, career-hub, use-cases and
      // any future collection: common minimums are warnings until
      // the brief sets a minimum for that collection.
      needCommon('warn');
      if (words < 200) warns.push(`page is ${words} words, thin for a content page`);
      break;
    }
  }

  return { file: relative(file), collection, words, fails, warns };
}

let files = await walk(options.root);
if (options.files) {
  const wanted = new Set(options.files.map((file) => file.replace(/^\.\//, '')));
  files = files.filter((file) => wanted.has(relative(file).replace(/^src\/content\//, '')) || wanted.has(relative(file)));
}

const results = [];
let skippedDrafts = 0;
for (const file of files) {
  const text = await readFile(file, 'utf8');
  const { frontmatter } = splitFrontmatter(text, file);
  if (frontmatter.status && frontmatter.status !== 'published') { skippedDrafts += 1; continue; }
  results.push(checkFile(file, text));
}

const byCollection = {};
for (const result of results) {
  const entry = byCollection[result.collection] || { total: 0, pass: 0, warn: 0, fail: 0, issues: {} };
  entry.total += 1;
  const verdict = result.fails.length ? 'fail' : result.warns.length ? 'warn' : 'pass';
  entry[verdict] += 1;
  for (const issue of [...result.fails, ...result.warns]) {
    const key = issue.replace(/\d+ words/g, 'N words').replace(/has \d+ item/g, 'has N item');
    entry.issues[key] = (entry.issues[key] || 0) + 1;
  }
  byCollection[result.collection] = entry;
}

const failing = results.filter((result) => result.fails.length);
const warning = results.filter((result) => !result.fails.length && result.warns.length);
const passing = results.filter((result) => !result.fails.length && !result.warns.length);

const report = {
  checked: results.length,
  skippedDrafts,
  pass: passing.length,
  warn: warning.length,
  fail: failing.length,
  byCollection,
  failing: failing.map((result) => ({ file: result.file, collection: result.collection, words: result.words, fails: result.fails, warns: result.warns })),
  warning: warning.map((result) => ({ file: result.file, collection: result.collection, words: result.words, warns: result.warns })),
};

if (options.json) {
  console.log(JSON.stringify(report, null, 2));
} else {
  console.log(`Content QA: ${report.checked} published files checked (${report.skippedDrafts} drafts skipped)`);
  console.log(`  PASS ${report.pass}  WARN ${report.warn}  FAIL ${report.fail}`);
  console.log('');
  console.log('By collection:');
  for (const [collection, entry] of Object.entries(byCollection).sort(([a], [b]) => a.localeCompare(b))) {
    console.log(`  ${collection}: ${entry.total} checked, ${entry.pass} pass, ${entry.warn} warn, ${entry.fail} fail`);
    const top = Object.entries(entry.issues).sort(([, a], [, b]) => b - a).slice(0, 5);
    for (const [issue, count] of top) console.log(`    - ${count}x ${issue}`);
  }
  if (failing.length) {
    console.log('');
    console.log('Failing files:');
    for (const result of failing) {
      console.log(`  FAIL ${result.file} (${result.words} words)`);
      for (const issue of result.fails) console.log(`    - ${issue}`);
      for (const issue of result.warns) console.log(`    - warn: ${issue}`);
    }
  }
  if (warning.length) {
    console.log('');
    console.log(`Warning files: ${warning.length} (first 20 shown)`);
    for (const result of warning.slice(0, 20)) {
      console.log(`  WARN ${result.file} (${result.words} words)`);
      for (const issue of result.warns) console.log(`    - ${issue}`);
    }
  }
  if (!options.strict) {
    console.log('');
    console.log('Report mode: failures are listed above and do not fail the build.');
    console.log('Run with --strict to exit 1 when any file fails (new content).');
  }
}

process.exitCode = options.strict && failing.length ? 1 : 0;
