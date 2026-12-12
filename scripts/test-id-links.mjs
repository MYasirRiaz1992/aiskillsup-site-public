#!/usr/bin/env node
// Tests for the Blueprint section 8 ID-link resolver (src/data/id-links.mjs).
//
// Fixtures are generated in a temporary directory, so no sample content is
// committed. The tree shapes below mirror the mdast nodes Astro passes to
// mdast plugins: text nodes transform, code and raw HTML do not.

import assert from 'node:assert/strict';
import { mkdtemp, mkdir, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {
  buildIdIndex,
  escapeIdLinksForMdx,
  idLinkMdastPlugin,
  idLinkNodes,
  resolveIdLink,
} from '../src/data/id-links.mjs';

const root = await mkdtemp(path.join(os.tmpdir(), 'id-links-'));
const contentRoot = path.join(root, 'content');

async function fixture(collection, name, fields) {
  const dir = path.join(contentRoot, collection);
  await mkdir(dir, { recursive: true });
  const frontmatter = Object.entries(fields)
    .map(([key, value]) => `${key}: ${value}`)
    .join('\n');
  await writeFile(path.join(dir, name), `---\n${frontmatter}\n---\n\nBody.\n`);
}

try {
  await fixture('courses', 'ai-fundamentals.md', {
    id: 'CRS-0177',
    title: 'Artificial Intelligence Fundamentals',
    slug: 'artificial-intelligence-fundamentals',
    status: 'published',
  });
  await fixture('lessons', 'what-is-ai.md', {
    id: 'LES-0001',
    title: 'What Is AI?',
    slug: 'what-is-ai',
    status: 'published',
    course: 'artificial-intelligence-fundamentals',
  });
  await fixture('ai-tools', 'best-chatbots.md', {
    id: 'AIT-0100',
    title: 'Best AI Chatbots',
    slug: 'best-ai-chatbots',
    status: 'published',
    kind: 'list',
  });
  await fixture('news', 'draft-news.md', {
    id: 'NWS-0099',
    title: 'Draft News Story',
    slug: 'draft-news-story',
    status: 'draft',
  });
  await fixture('guides', 'published-guide.md', {
    id: 'GDE-0007',
    title: 'Published Guide',
    slug: 'published-guide',
    status: 'published',
  });
  await fixture('blog', 'published-article.md', {
    id: 'BLG-70001',
    title: 'Published Article',
    slug: 'published-article',
    status: 'published',
  });

  const index = buildIdIndex(contentRoot);

  // Published targets link with the target title, including the Quill
  // course pattern {{link:CRS-...}} that prompted this resolver.
  assert.deepEqual(resolveIdLink('CRS-0177', undefined, index), {
    href: '/courses/artificial-intelligence-fundamentals/',
    text: 'Artificial Intelligence Fundamentals',
    reason: null,
  });
  assert.equal(
    resolveIdLink('LES-0001', undefined, index).href,
    '/courses/artificial-intelligence-fundamentals/what-is-ai/',
  );
  assert.equal(
    resolveIdLink('AIT-0100', undefined, index).href,
    '/ai-tools/best/best-ai-chatbots/',
  );

  // Custom anchor text wins over the target title.
  assert.deepEqual(resolveIdLink('CRS-0177', 'the AI course', index), {
    href: '/courses/artificial-intelligence-fundamentals/',
    text: 'the AI course',
    reason: null,
  });

  // Draft and missing targets stay plain text.
  assert.deepEqual(resolveIdLink('NWS-0099', undefined, index), {
    href: null,
    text: 'Draft News Story',
    reason: 'target is draft',
  });
  assert.deepEqual(resolveIdLink('CRS-9999', 'a future course', index), {
    href: null,
    text: 'a future course',
    reason: 'no content file yet',
  });
  // Guides and blog articles have detail routes, so ID links to
  // them resolve (blog brief B1: articles link by ID).
  assert.equal(
    resolveIdLink('GDE-0007', undefined, index).href,
    '/guides/published-guide/',
  );
  assert.equal(
    resolveIdLink('BLG-70001', undefined, index).href,
    '/blog/published-article/',
  );

  // The mdast transform rewrites text values into link/text nodes. Code
  // spans, code blocks and raw HTML never reach it: the plugin only visits
  // text nodes, which the fake visitor context below pins down.
  assert.deepEqual(
    idLinkNodes('Start with {{link:CRS-0177}} or {{link:NWS-0099|the draft story}}.', {
      index,
      source: 'source.md',
      insideLink: false,
    }),
    [
      { type: 'text', value: 'Start with ' },
      {
        type: 'link',
        url: '/courses/artificial-intelligence-fundamentals/',
        title: null,
        children: [{ type: 'text', value: 'Artificial Intelligence Fundamentals' }],
      },
      { type: 'text', value: ' or ' },
      { type: 'text', value: 'the draft story' },
      { type: 'text', value: '.' },
    ],
  );
  assert.equal(
    idLinkNodes('No links here.', { index, source: 'source.md', insideLink: false }),
    null,
  );

  const plugin = idLinkMdastPlugin({ contentRoot });
  assert.equal(plugin.name, 'aiskillsup-id-links');
  assert.equal(typeof plugin.text, 'function');
  assert.equal(plugin.code, undefined);
  assert.equal(plugin.inlineCode, undefined);
  assert.equal(plugin.html, undefined);

  let replaced;
  plugin.text(
    { type: 'text', value: 'See {{link:CRS-0177}}.' },
    {
      fileURL: new URL(`file://${path.join(root, 'source.md')}`),
      parent: () => ({ type: 'paragraph', children: [] }),
      replaceNode: (node, nodes) => {
        replaced = nodes;
      },
    },
  );
  assert.equal(replaced[1].type, 'link');
  assert.equal(replaced[1].url, '/courses/artificial-intelligence-fundamentals/');

  // Malformed syntax fails clearly instead of shipping unresolved.
  assert.throws(
    () =>
      idLinkNodes('Bad {{link:CRS_0177}} link.', {
        index,
        source: 'bad.md',
        insideLink: false,
      }),
    /malformed ID-link syntax/,
  );

  // MDX source escaping keeps code examples untouched.
  assert.equal(
    escapeIdLinksForMdx(
      'See {{link:CRS-0177|the course}} and `{{link:CRS-0177}}`.\n\n```\n{{link:CRS-0177}}\n```',
    ),
    'See \\{\\{link:CRS-0177|the course\\}\\} and `{{link:CRS-0177}}`.\n\n```\n{{link:CRS-0177}}\n```',
  );

  // Duplicate IDs fail the index build.
  await fixture('courses', 'duplicate.md', {
    id: 'CRS-0177',
    title: 'Duplicate Course',
    slug: 'duplicate-course',
    status: 'draft',
  });
  assert.throws(() => buildIdIndex(contentRoot), /duplicate content id "CRS-0177"/);

  console.log('ID-link resolver tests passed.');
} finally {
  await rm(root, { recursive: true, force: true });
}

