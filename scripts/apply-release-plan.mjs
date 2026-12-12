#!/usr/bin/env node
// Apply a blog release plan (Blog Mass Production brief, B4).
//
// The Planner decides which articles get which indexFrom date
// (launch wave first, then daily waves). This command writes those
// dates into the article frontmatter. It never touches the
// site-wide indexing switch: staging stays noindex until Muhammad
// writes LAUNCH, and indexFrom works per article on top of that.
//
// Usage:
//   node scripts/apply-release-plan.mjs <plan.csv> [--write]
//     [--root src/content/blog]
//
// plan.csv has a header row and one row per article:
//   ID,indexFrom
//   BLG-70000,2027-01-01
//   BLG-10001,2027-01-15
//
// Dry run is the default: it prints exactly what would change and
// writes nothing. Add --write to apply. Unknown IDs, duplicate IDs
// in the plan, and malformed dates refuse the whole run before any
// file is touched, so a plan is applied completely or not at all.
// Land the result through a normal pull request.

import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';

const args = process.argv.slice(2);
let planPath = null;
let write = false;
let root = 'src/content/blog';
for (let i = 0; i < args.length; i += 1) {
  if (args[i] === '--write') write = true;
  else if (args[i] === '--root' && args[i + 1]) root = args[++i];
  else if (!args[i].startsWith('--') && planPath === null) planPath = args[i];
  else {
    console.error(`Unknown argument: ${args[i]}`);
    process.exit(2);
  }
}
if (!planPath) {
  console.error('Usage: node scripts/apply-release-plan.mjs <plan.csv> [--write]');
  process.exit(2);
}

// --- read the plan ---

const planText = await readFile(planPath, 'utf8');
const lines = planText.trim().split(/\r?\n/).filter(Boolean);
const headers = lines[0].split(',').map((h) => h.trim().toLowerCase());
const idColumn = headers.findIndex((h) => h === 'id');
const dateColumn = headers.findIndex((h) => h === 'indexfrom' || h === 'index from');
if (idColumn === -1 || dateColumn === -1) {
  console.error('Plan CSV needs ID and indexFrom columns.');
  process.exit(2);
}

const plan = new Map();
const problems = [];
for (const line of lines.slice(1)) {
  const cells = line.split(',').map((c) => c.trim());
  const id = cells[idColumn];
  const date = cells[dateColumn];
  if (!id) continue;
  if (plan.has(id)) problems.push(`duplicate ID in plan: ${id}`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date))) {
    problems.push(`${id}: indexFrom "${date}" is not a YYYY-MM-DD date`);
  }
  plan.set(id, date);
}

// --- find the article files ---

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

const byId = new Map();
for (const file of await blogFiles(root)) {
  const text = await readFile(file, 'utf8');
  const idMatch = text.match(/^id:\s*(\S+)\s*$/m);
  if (idMatch) byId.set(idMatch[1], { file, text });
}

for (const id of plan.keys()) {
  if (!byId.has(id)) problems.push(`unknown ID: ${id} (no article file in ${root})`);
}

if (problems.length > 0) {
  console.error('Release plan refused; nothing was changed:');
  for (const problem of problems) console.error(`  - ${problem}`);
  process.exit(1);
}

// --- compute and apply the changes ---

let changed = 0;
for (const [id, date] of plan) {
  const { file, text } = byId.get(id);
  const current = text.match(/^indexFrom:\s*(\S+)\s*$/m);
  if (current && current[1] === date) {
    console.log(`${id} ${file}: already ${date}, no change`);
    continue;
  }
  let next;
  if (current) {
    next = text.replace(/^indexFrom:\s*\S+\s*$/m, `indexFrom: ${date}`);
    console.log(`${id} ${file}: indexFrom ${current[1]} -> ${date}`);
  } else {
    // Insert before the closing frontmatter fence.
    const closing = text.indexOf('\n---', 4);
    if (!text.startsWith('---') || closing === -1) {
      console.error(`${id} ${file}: no frontmatter to update; refused`);
      process.exit(1);
    }
    next = `${text.slice(0, closing)}\nindexFrom: ${date}${text.slice(closing)}`;
    console.log(`${id} ${file}: indexFrom (none) -> ${date}`);
  }
  changed += 1;
  if (write) await writeFile(file, next);
}

console.log(
  write
    ? `Applied ${changed} change(s). Land them through a pull request.`
    : `Dry run: ${changed} change(s) would be made. Re-run with --write to apply.`,
);
