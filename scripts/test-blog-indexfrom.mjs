#!/usr/bin/env node
// Tests for scheduled indexing (Blog Mass Production brief, B4).
//
// The behaviour under test is the shared predicate in
// src/data/index-from.mjs, which the blog article layout uses for the
// noindex meta and the sitemap builder uses for exclusion:
//   future indexFrom  -> noindex meta, absent from sitemap
//   past indexFrom    -> indexable, in sitemap
//   missing/invalid   -> indexable (never blocks by accident)
// The site-wide noindex until LAUNCH is separate and untouched.

import assert from 'node:assert/strict';
import { awaitingIndex } from '../src/data/index-from.mjs';

const now = Date.parse('2026-12-15T00:00:00Z');

// Future date: waiting, so noindex and out of the sitemap.
assert.equal(awaitingIndex('2027-01-01', now), true);
assert.equal(awaitingIndex(new Date('2026-12-16T00:00:00Z'), now), true);

// Past date: released, indexable and in the sitemap.
assert.equal(awaitingIndex('2026-12-01', now), false);
assert.equal(awaitingIndex(new Date('2026-01-01T00:00:00Z'), now), false);

// Exactly now is released (the date has arrived).
assert.equal(awaitingIndex('2026-12-15T00:00:00Z', now), false);

// Missing or invalid values never block indexing.
assert.equal(awaitingIndex(undefined, now), false);
assert.equal(awaitingIndex(null, now), false);
assert.equal(awaitingIndex('', now), false);
assert.equal(awaitingIndex('not-a-date', now), false);

// Sitemap filter shape used by src/data/seo-content.ts.
const items = [
  { slug: 'future', status: 'published', indexFrom: '2027-01-01' },
  { slug: 'past', status: 'published', indexFrom: '2026-12-01' },
  { slug: 'none', status: 'published' },
  { slug: 'draft', status: 'draft', indexFrom: '2026-12-01' },
];
const inSitemap = items
  .filter((item) => item.status === 'published' && !awaitingIndex(item.indexFrom, now))
  .map((item) => item.slug);
assert.deepEqual(inSitemap, ['past', 'none']);

console.log('Blog indexFrom tests passed.');
