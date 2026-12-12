#!/usr/bin/env node
// Zone guard for AISkillsUp agent pull requests.
//
// The agent is taken from the head branch prefix. Compare belongs to the
// comparisons owner, and Use Cases has no named content owner yet.
// Owner branches bypass the guard; agent branches never do.

import { execFileSync } from 'node:child_process';
import process from 'node:process';

const zones = {
  scout: {
    prefixes: [
      '.github/',
      'public/',
      'redirects/',
      'scripts/',
      'src/components/',
      'src/content/blog/',
      'src/content/career-hub/',
      'src/content/guides/',
      'src/content/pages/',
      'src/content/resources/',
      'src/content/use-cases/',
      'src/data/',
      'src/layouts/',
      'src/pages/',
      'src/styles/',
    ],
    files: new Set([
      '.gitignore',
      '.nvmrc',
      'README.md',
      'astro.config.mjs',
      'astro.config.ts',
      'package-lock.json',
      'package.json',
      'src/content.config.ts',
      'src/env.d.ts',
      'tsconfig.json',
      'wrangler.json',
      'wrangler.jsonc',
      'wrangler.toml',
    ]),
  },
  atlas: {
    prefixes: [
      'src/content/blog/',
      'src/content/cheat-sheets/',
      'src/content/projects/',
      'src/content/tools/',
      'src/tools/',
    ],
    files: new Set(),
  },
  quill: {
    prefixes: [
      'src/content/blog/',
      'src/content/courses/',
      'src/content/learn/',
      'src/content/lessons/',
      'src/content/roadmaps/',
    ],
    files: new Set(),
  },
  pen: {
    prefixes: [
      'src/content/ai-tools/',
      'src/content/blog/',
      'src/content/compare/',
      'src/content/glossary/',
      'src/content/news/',
      'src/content/prompts/',
    ],
    files: new Set(),
  },
};

function parseArgs(argv) {
  const options = { files: [] };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--branch' || arg === '--base' || arg === '--head') {
      if (!argv[i + 1]) throw new Error(`${arg} needs a value`);
      options[arg.slice(2)] = argv[i + 1];
      i += 1;
    } else if (arg === '--files') {
      if (!argv[i + 1]) throw new Error('--files needs a comma-separated value');
      options.files.push(...argv[i + 1].split(',').map((file) => file.trim()).filter(Boolean));
      i += 1;
    } else if (arg === '--') {
      options.files.push(...argv.slice(i + 1));
      break;
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }
  return options;
}

function changedFilesFromGit(base, head) {
  const output = execFileSync(
    'git',
    ['diff', '--name-status', '-z', `${base}...${head}`],
    { encoding: 'utf8' },
  );
  const fields = output.split('\0').filter(Boolean);
  const files = [];
  for (let i = 0; i < fields.length;) {
    const status = fields[i];
    i += 1;
    if (/^[RC]/.test(status)) {
      // Renames and copies report both the old and new paths. Both sides
      // must be inside the agent zone.
      if (fields[i]) files.push(fields[i]);
      if (fields[i + 1]) files.push(fields[i + 1]);
      i += 2;
    } else {
      if (fields[i]) files.push(fields[i]);
      i += 1;
    }
  }
  return files;
}

function normalize(file) {
  return file.replace(/^\.\//, '').split('\\').join('/');
}

let options;
try {
  options = parseArgs(process.argv.slice(2));
} catch (error) {
  console.error(`Zone guard: ${error.message}`);
  process.exit(2);
}

const branch = options.branch || process.env.HEAD_REF || process.env.GITHUB_HEAD_REF || '';
if (!branch) {
  console.error('Zone guard: pass --branch or set HEAD_REF.');
  process.exit(2);
}

const [prefix] = branch.split('/');
if (prefix === 'muhammad' || prefix === 'manual') {
  console.log(`Zone guard bypassed for manual branch "${branch}".`);
  process.exit(0);
}

const zone = zones[prefix];
if (!zone) {
  console.error(
    `Zone guard failed: branch "${branch}" must start with scout/, atlas/, quill/, pen/, muhammad/ or manual/.`,
  );
  process.exit(1);
}

let files = options.files;
if (!files.length) {
  const base = options.base || process.env.BASE_SHA;
  const head = options.head || process.env.HEAD_SHA;
  if (!base || !head) {
    console.error('Zone guard: pass --files, or pass --base and --head.');
    process.exit(2);
  }
  try {
    files = changedFilesFromGit(base, head);
  } catch (error) {
    console.error(`Zone guard could not read changed files: ${error.message}`);
    process.exit(2);
  }
}

const normalizedFiles = [...new Set(files.map(normalize).filter(Boolean))];
const outside = normalizedFiles.filter((file) => !zone.files.has(file)
  && !zone.prefixes.some((allowedPrefix) => file.startsWith(allowedPrefix)));

if (outside.length) {
  console.error(`Zone guard failed for ${prefix} branch "${branch}". Files outside the ${prefix} zone:`);
  for (const file of outside) console.error(`- ${file}`);
  process.exit(1);
}

console.log(`Zone guard passed for ${prefix}: ${normalizedFiles.length} changed file(s) inside the zone.`);

