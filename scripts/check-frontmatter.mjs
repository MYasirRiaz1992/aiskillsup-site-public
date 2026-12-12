#!/usr/bin/env node
// Frontmatter lint for AISkillsUp content collections.
//
// This intentionally uses only Node.js built-ins. It validates the small
// YAML subset used by Blueprint section 6 and src/content.config.ts, so CI
// does not need another dependency just to check content files.

import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';

const args = process.argv.slice(2);
let contentRoot = 'src/content';
for (let i = 0; i < args.length; i += 1) {
  if (args[i] === '--root' && args[i + 1]) {
    contentRoot = args[i + 1];
    i += 1;
  } else {
    console.error(`Unknown argument: ${args[i]}`);
    process.exit(2);
  }
}

const collections = {
  tools: {
    extensions: new Set(['.md', '.mdx']),
    required: ['toolType', 'toolFolder'],
    fields: ['toolType', 'toolFolder'],
  },
  'ai-tools': {
    extensions: new Set(['.md', '.mdx']),
    // officialUrl is required only for kind: tool, not for kind: list or
    // comparison (those pages have no single official site). See
    // validateCollectionFields below; it checks officialUrl only for tools.
    required: ['vendor', 'pricing', 'platforms', 'factsCheckedOn', 'kind'],
    fields: ['vendor', 'officialUrl', 'pricing', 'platforms', 'factsCheckedOn', 'alternatives', 'kind'],
  },
  courses: {
    extensions: new Set(['.md', '.mdx']),
    required: ['level', 'wave', 'hours'],
    fields: ['level', 'wave', 'hours', 'prerequisites', 'lessons'],
  },
  lessons: {
    extensions: new Set(['.md', '.mdx']),
    required: ['course', 'order'],
    fields: ['course', 'order', 'previous', 'next'],
  },
  roadmaps: {
    extensions: new Set(['.md', '.mdx']),
    required: ['steps'],
    fields: ['steps'],
  },
  prompts: {
    extensions: new Set(['.md', '.mdx']),
    required: ['promptText', 'worksWith'],
    fields: ['promptText', 'worksWith', 'variables'],
  },
  guides: {
    extensions: new Set(['.md', '.mdx']),
    required: ['level', 'readingMinutes'],
    fields: ['level', 'readingMinutes'],
  },
  learn: {
    extensions: new Set(['.md', '.mdx']),
    required: ['level', 'readingMinutes'],
    fields: ['level', 'readingMinutes'],
  },
  news: {
    extensions: new Set(['.md', '.mdx']),
    required: ['sourceName', 'sourceUrl', 'newsCategory'],
    fields: ['sourceName', 'sourceUrl', 'newsCategory'],
  },
  glossary: {
    extensions: new Set(['.md', '.mdx']),
    required: ['term', 'shortDefinition'],
    fields: ['term', 'shortDefinition', 'related'],
  },
  'cheat-sheets': { extensions: new Set(['.md', '.mdx']), required: [], fields: [] },
  projects: { extensions: new Set(['.md', '.mdx']), required: [], fields: [] },
  'career-hub': { extensions: new Set(['.md', '.mdx']), required: [], fields: [] },
  resources: {
    extensions: new Set(['.md', '.mdx']),
    required: ['externalUrl', 'verifiedOn'],
    fields: ['externalUrl', 'verifiedOn'],
  },
  compare: { extensions: new Set(['.md', '.mdx']), required: [], fields: [] },
  'use-cases': { extensions: new Set(['.md', '.mdx']), required: [], fields: [] },
  blog: {
    extensions: new Set(['.md', '.mdx']),
    required: ['articleType'],
    fields: ['articleType', 'mainPhrase', 'level', 'readingMinutes', 'indexFrom', 'checkedOn'],
  },
};

const commonRequired = [
  'id',
  'title',
  'slug',
  'description',
  'category',
  'priority',
  'status',
  'datePublished',
  'dateModified',
  'author',
];
const commonFields = [
  ...commonRequired,
  'subcategory',
  'topics',
  'entities',
  'faq',
  'oldUrl',
];

const errors = [];
const warnings = [];

function addError(file, message) {
  errors.push(`${file}: ${message}`);
}

function addWarning(file, message) {
  warnings.push(`${file}: ${message}`);
}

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

function stripComment(value) {
  let quote = null;
  for (let i = 0; i < value.length; i += 1) {
    const char = value[i];
    if (quote) {
      if (char === quote && value[i - 1] !== '\\') quote = null;
    } else if (char === '"' || char === "'") {
      quote = char;
    } else if (char === '#' && (i === 0 || /\s/.test(value[i - 1]))) {
      return value.slice(0, i).trimEnd();
    }
  }
  return value.trim();
}

function splitTopLevel(value) {
  const parts = [];
  let start = 0;
  let depth = 0;
  let quote = null;
  for (let i = 0; i < value.length; i += 1) {
    const char = value[i];
    if (quote) {
      if (char === quote && value[i - 1] !== '\\') quote = null;
    } else if (char === '"' || char === "'") {
      quote = char;
    } else if (char === '[' || char === '{') {
      depth += 1;
    } else if (char === ']' || char === '}') {
      depth -= 1;
    } else if (char === ',' && depth === 0) {
      parts.push(value.slice(start, i).trim());
      start = i + 1;
    }
  }
  const last = value.slice(start).trim();
  if (last) parts.push(last);
  return parts;
}

function parseScalar(rawValue) {
  const value = stripComment(rawValue);
  if (value === '') return '';
  if (value.startsWith('[') && value.endsWith(']')) {
    const inner = value.slice(1, -1).trim();
    return inner ? splitTopLevel(inner).map(parseScalar) : [];
  }
  if (value.startsWith('{') && value.endsWith('}')) {
    const inner = value.slice(1, -1).trim();
    const object = {};
    if (!inner) return object;
    for (const part of splitTopLevel(inner)) {
      const match = part.match(/^([^:]+):\s*(.*)$/);
      if (!match) throw new Error(`invalid inline object entry "${part}"`);
      object[match[1].trim()] = parseScalar(match[2]);
    }
    return object;
  }
  if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
    const quote = value[0];
    const inner = value.slice(1, -1);
    return quote === '"' ? inner.replace(/\\"/g, '"').replace(/\\\\/g, '\\') : inner.replace(/''/g, "'");
  }
  if (value === 'true') return true;
  if (value === 'false') return false;
  if (value === 'null' || value === '~') return null;
  if (/^-?\d+$/.test(value)) return Number.parseInt(value, 10);
  if (/^-?(?:\d+\.\d+|\d+\.|\.\d+)$/.test(value)) return Number.parseFloat(value);
  return value;
}

function parseYamlSubset(lines, file) {
  const meaningful = [];
  lines.forEach((raw, index) => {
    if (!raw.trim() || raw.trimStart().startsWith('#')) return;
    const indent = raw.match(/^ */)[0].length;
    if (raw.includes('\t')) throw new Error(`${file}:${index + 2}: tabs are not supported in frontmatter`);
    meaningful.push({ indent, text: raw.trim(), line: index + 2 });
  });

  let cursor = 0;

  function parseBlock(indent) {
    if (cursor >= meaningful.length || meaningful[cursor].indent < indent) return null;
    if (meaningful[cursor].indent > indent) {
      throw new Error(`${file}:${meaningful[cursor].line}: unexpected indentation`);
    }
    return meaningful[cursor].text.startsWith('- ')
      || meaningful[cursor].text === '-'
      ? parseSequence(indent)
      : parseMapping(indent);
  }

  function parseMapping(indent, initial = {}) {
    const object = initial;
    while (cursor < meaningful.length) {
      const current = meaningful[cursor];
      if (current.indent < indent || current.text.startsWith('- ')) break;
      if (current.indent > indent) {
        throw new Error(`${file}:${current.line}: unexpected indentation`);
      }
      const match = current.text.match(/^([A-Za-z][A-Za-z0-9_-]*):(?:\s+(.*))?$/);
      if (!match) throw new Error(`${file}:${current.line}: expected "key: value"`);
      const [, key, rawValue = ''] = match;
      if (Object.hasOwn(object, key)) {
        throw new Error(`${file}:${current.line}: duplicate frontmatter key "${key}"`);
      }
      cursor += 1;
      if (stripComment(rawValue) !== '') {
        object[key] = parseScalar(rawValue);
      } else if (cursor < meaningful.length && meaningful[cursor].indent > indent) {
        object[key] = parseBlock(meaningful[cursor].indent);
      } else {
        object[key] = null;
      }
    }
    return object;
  }

  function parseSequence(indent) {
    const items = [];
    while (cursor < meaningful.length) {
      const current = meaningful[cursor];
      if (current.indent !== indent || !(current.text === '-' || current.text.startsWith('- '))) break;
      const rest = current.text === '-' ? '' : current.text.slice(2).trim();
      cursor += 1;
      if (!rest) {
        items.push(
          cursor < meaningful.length && meaningful[cursor].indent > indent
            ? parseBlock(meaningful[cursor].indent)
            : null,
        );
        continue;
      }
      const mappingMatch = rest.match(/^([A-Za-z][A-Za-z0-9_-]*):(?:\s+(.*))?$/);
      if (mappingMatch) {
        const itemIndent = indent + 2;
        const item = {};
        const [, key, rawValue = ''] = mappingMatch;
        if (stripComment(rawValue) !== '') {
          item[key] = parseScalar(rawValue);
        } else if (cursor < meaningful.length && meaningful[cursor].indent > itemIndent) {
          item[key] = parseBlock(meaningful[cursor].indent);
        } else {
          item[key] = null;
        }
        if (cursor < meaningful.length && meaningful[cursor].indent === itemIndent) {
          parseMapping(itemIndent, item);
        }
        items.push(item);
      } else {
        items.push(parseScalar(rest));
      }
    }
    return items;
  }

  if (!meaningful.length) return {};
  const result = parseBlock(meaningful[0].indent);
  if (cursor !== meaningful.length) {
    throw new Error(`${file}:${meaningful[cursor].line}: could not parse frontmatter`);
  }
  if (!result || Array.isArray(result) || typeof result !== 'object') {
    throw new Error(`${file}: frontmatter must be a mapping`);
  }
  return result;
}

function extractFrontmatter(text, file) {
  const normalized = text.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
  if (!normalized.startsWith('---\n')) {
    throw new Error(`${file}: missing opening frontmatter delimiter`);
  }
  const end = normalized.indexOf('\n---\n', 4);
  const endAtEof = normalized.endsWith('\n---') ? normalized.length - 4 : -1;
  const closing = end >= 0 ? end : endAtEof;
  if (closing < 0) throw new Error(`${file}: missing closing frontmatter delimiter`);
  return parseYamlSubset(normalized.slice(4, closing).split('\n'), file);
}

function isPlainObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim() !== '';
}

function isStringArray(value) {
  return Array.isArray(value) && value.every(isNonEmptyString);
}

function isValidDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year
    && date.getUTCMonth() === month - 1
    && date.getUTCDate() === day;
}

function isValidUrl(value) {
  if (!isNonEmptyString(value)) return false;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.protocol === 'http:';
  } catch {
    return false;
  }
}

function requireString(data, field, file) {
  if (!isNonEmptyString(data[field])) addError(file, `${field} must be a non-empty string`);
}

function optionalStringArray(data, field, file) {
  if (data[field] !== undefined && !isStringArray(data[field])) {
    addError(file, `${field} must be an array of non-empty strings`);
  }
}

function requiredStringArray(data, field, file) {
  if (!isStringArray(data[field])) {
    addError(file, `${field} must be an array of non-empty strings`);
  }
}

function validateCollectionFields(collection, data, file) {
  switch (collection) {
    case 'tools':
      if (!['browser', 'ai', 'api'].includes(data.toolType)) {
        addError(file, 'toolType must be browser, ai or api');
      }
      requireString(data, 'toolFolder', file);
      break;
    case 'ai-tools': {
      requireString(data, 'vendor', file);
      // officialUrl is required only for a single tool page. List and
      // comparison pages have no single official site, so they must not
      // carry a placeholder officialUrl.
      if (data.kind === 'tool' && !isValidUrl(data.officialUrl)) {
        addError(file, 'officialUrl must be a valid http(s) URL');
      } else if (data.officialUrl !== undefined && !isValidUrl(data.officialUrl)) {
        addError(file, 'officialUrl must be a valid http(s) URL');
      }
      if (!isPlainObject(data.pricing) || typeof data.pricing.free !== 'boolean') {
        addError(file, 'pricing must be an object with boolean pricing.free');
      } else {
        if (data.pricing.from !== undefined
          && typeof data.pricing.from !== 'string'
          && typeof data.pricing.from !== 'number') {
          addError(file, 'pricing.from must be a string or number when present');
        }
        if (data.pricing.currency !== undefined && !isNonEmptyString(data.pricing.currency)) {
          addError(file, 'pricing.currency must be a non-empty string when present');
        }
      }
      requiredStringArray(data, 'platforms', file);
      if (!isValidDate(data.factsCheckedOn)) addError(file, 'factsCheckedOn must be a valid YYYY-MM-DD date');
      optionalStringArray(data, 'alternatives', file);
      if (!['tool', 'list', 'comparison'].includes(data.kind)) {
        addError(file, 'kind must be tool, list or comparison');
      }
      break;
    }
    case 'courses':
      requireString(data, 'level', file);
      if (!Number.isInteger(data.wave)) addError(file, 'wave must be an integer');
      if (typeof data.hours !== 'number' || Number.isNaN(data.hours)) addError(file, 'hours must be a number');
      optionalStringArray(data, 'prerequisites', file);
      optionalStringArray(data, 'lessons', file);
      break;
    case 'lessons':
      requireString(data, 'course', file);
      if (!Number.isInteger(data.order)) addError(file, 'order must be an integer');
      if (data.previous !== undefined && !isNonEmptyString(data.previous)) {
        addError(file, 'previous must be a non-empty string when present');
      }
      if (data.next !== undefined && !isNonEmptyString(data.next)) {
        addError(file, 'next must be a non-empty string when present');
      }
      break;
    case 'roadmaps':
      requiredStringArray(data, 'steps', file);
      break;
    case 'prompts':
      requireString(data, 'promptText', file);
      requiredStringArray(data, 'worksWith', file);
      optionalStringArray(data, 'variables', file);
      break;
    case 'guides':
    case 'learn':
      requireString(data, 'level', file);
      if (!Number.isInteger(data.readingMinutes)) addError(file, 'readingMinutes must be an integer');
      break;
    case 'news':
      requireString(data, 'sourceName', file);
      if (!isValidUrl(data.sourceUrl)) addError(file, 'sourceUrl must be a valid http(s) URL');
      requireString(data, 'newsCategory', file);
      break;
    case 'glossary':
      requireString(data, 'term', file);
      requireString(data, 'shortDefinition', file);
      optionalStringArray(data, 'related', file);
      break;
    case 'blog':
      requireString(data, 'articleType', file);
      requireString(data, 'subcategory', file);
      if (data.readingMinutes !== undefined && !Number.isInteger(data.readingMinutes)) {
        addError(file, 'readingMinutes must be an integer when present');
      }
      if (data.indexFrom !== undefined && !isValidDate(data.indexFrom)) {
        addError(file, 'indexFrom must be a valid YYYY-MM-DD date when present');
      }
      if (data.checkedOn !== undefined && !isValidDate(data.checkedOn)) {
        addError(file, 'checkedOn must be a valid YYYY-MM-DD date when present');
      }
      break;
    case 'resources':
      if (!isValidUrl(data.externalUrl)) addError(file, 'externalUrl must be a valid http(s) URL');
      if (!isValidDate(data.verifiedOn)) addError(file, 'verifiedOn must be a valid YYYY-MM-DD date');
      break;
    default:
      break;
  }
}

const files = await walk(contentRoot);
const seenIds = new Map();
const seenSlugs = new Map();

for (const fullPath of files) {
  const relative = path.relative(contentRoot, fullPath).split(path.sep).join('/');
  const displayPath = path.join(contentRoot, relative).split(path.sep).join('/');
  const [collection] = relative.split('/');
  const config = collections[collection];
  if (!config || !relative.includes('/')) {
    addError(displayPath, `unknown content collection "${collection}"`);
    continue;
  }
  const extension = path.extname(fullPath).toLowerCase();
  if (!config.extensions.has(extension)) {
    addError(displayPath, `${extension} files are not allowed in the ${collection} collection`);
  }

  let data;
  try {
    data = extractFrontmatter(await readFile(fullPath, 'utf8'), displayPath);
  } catch (error) {
    errors.push(error.message);
    continue;
  }

  for (const field of [...commonRequired, ...config.required]) {
    if (data[field] === undefined || data[field] === null || data[field] === '') {
      addError(displayPath, `missing required frontmatter field "${field}"`);
    }
  }

  const allowedFields = new Set([...commonFields, ...config.fields]);
  for (const field of Object.keys(data)) {
    if (!allowedFields.has(field)) addWarning(displayPath, `unknown frontmatter field "${field}"`);
  }

  for (const field of ['id', 'title', 'slug', 'description', 'category', 'author']) {
    if (data[field] !== undefined) requireString(data, field, displayPath);
  }
  if (data.subcategory !== undefined && typeof data.subcategory !== 'string') {
    addError(displayPath, 'subcategory must be a string when present');
  }
  optionalStringArray(data, 'topics', displayPath);
  optionalStringArray(data, 'entities', displayPath);

  const filenameSlug = path.basename(fullPath, extension);
  if (isNonEmptyString(data.slug) && data.slug !== filenameSlug) {
    addError(displayPath, `slug "${data.slug}" must equal filename "${filenameSlug}"`);
  }
  if (isNonEmptyString(data.slug) && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(data.slug)) {
    addError(displayPath, 'slug must use lowercase letters, numbers and single hyphens');
  }
  if (isNonEmptyString(data.title) && [...data.title].length > 60) {
    addWarning(displayPath, `title is ${[...data.title].length} characters; Blueprint guidance is 60 or fewer`);
  }
  if (isNonEmptyString(data.description)) {
    const length = [...data.description].length;
    if (length < 120 || length > 155) {
      addError(displayPath, `description is ${length} characters; required range is 120 to 155`);
    }
  }
  if (!['P1', 'P2', 'P3'].includes(data.priority)) {
    addError(displayPath, 'priority must be P1, P2 or P3');
  }
  if (!['draft', 'published'].includes(data.status)) {
    addError(displayPath, 'status must be draft or published');
  }
  for (const field of ['datePublished', 'dateModified']) {
    if (!isValidDate(data[field])) addError(displayPath, `${field} must be a valid YYYY-MM-DD date`);
  }
  if (isValidDate(data.datePublished)
    && isValidDate(data.dateModified)
    && data.dateModified < data.datePublished) {
    addError(displayPath, 'dateModified must not be before datePublished');
  }
  if (data.oldUrl !== undefined && !isValidUrl(data.oldUrl)) {
    addError(displayPath, 'oldUrl must be a valid http(s) URL when present');
  }
  if (data.faq !== undefined) {
    if (!Array.isArray(data.faq)
      || data.faq.some((item) => !isPlainObject(item)
        || !isNonEmptyString(item.q)
        || !isNonEmptyString(item.a))) {
      addError(displayPath, 'faq must be an array of objects with non-empty q and a strings');
    }
  }

  validateCollectionFields(collection, data, displayPath);

  if (isNonEmptyString(data.id)) {
    if (seenIds.has(data.id)) {
      addError(displayPath, `duplicate id "${data.id}" also used by ${seenIds.get(data.id)}`);
    } else {
      seenIds.set(data.id, displayPath);
    }
  }
  if (isNonEmptyString(data.slug)) {
    const key = `${collection}/${data.slug}`;
    if (seenSlugs.has(key)) {
      addError(displayPath, `duplicate slug "${data.slug}" in ${collection} also used by ${seenSlugs.get(key)}`);
    } else {
      seenSlugs.set(key, displayPath);
    }
  }
}

for (const warning of warnings) console.warn(`Warning: ${warning}`);
if (errors.length) {
  console.error(`Frontmatter lint failed with ${errors.length} error(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`Frontmatter lint passed for ${files.length} content file(s).`);


