#!/usr/bin/env node
// Fixture tests for the main-branch provenance check.
// A direct commit must be detected; PR-associated commits must pass.

import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import process from 'node:process';

import {
  evaluateCommits,
  mergePullNumber,
} from './check-main-provenance.mjs';

const mergedPr = {
  number: 75,
  merged_at: '2026-12-05T17:40:00Z',
  base: { ref: 'main' },
  merge_commit_sha: 'merge-sha',
};

// 1. Direct commit: no associated pull request. Must fail.
assert.equal(
  evaluateCommits([
    { sha: 'direct-sha', subject: 'quick fix', parents: ['p'], pulls: [] },
  ]).length,
  1,
  'direct commit must be detected',
);

// 2. Squash/rebase merge commit associated with a merged PR. Must pass.
assert.equal(
  evaluateCommits([
    { sha: 'squash-sha', subject: ' theme (#75)', parents: ['p'], pulls: [mergedPr] },
  ]).length,
  0,
  'squash merge commit must pass',
);

// 3. Branch commits brought in by a merge, associated with the merged PR.
assert.equal(
  evaluateCommits([
    { sha: 'branch-1', subject: 'work', parents: ['p'], pulls: [mergedPr] },
    { sha: 'branch-2', subject: 'more work', parents: ['branch-1'], pulls: [mergedPr] },
  ]).length,
  0,
  'merged branch commits must pass',
);

// 4. Merge commit verified through its subject and merge_commit_sha.
assert.equal(mergePullNumber('Merge pull request #75 from scout/t-022'), 75);
assert.equal(
  evaluateCommits([
    {
      sha: 'merge-sha',
      subject: 'Merge pull request #75 from scout/t-022',
      parents: ['p1', 'p2'],
      pulls: [],
      mergePull: mergedPr,
    },
  ]).length,
  0,
  'merge commit must pass',
);

// 5. Commit only on an unmerged pull request. Must fail.
assert.equal(
  evaluateCommits([
    {
      sha: 'open-sha',
      subject: 'wip',
      parents: ['p'],
      pulls: [{ number: 99, merged_at: null, base: { ref: 'main' } }],
    },
  ]).length,
  1,
  'unmerged PR commit must be detected',
);

// 6. Commit merged into a different base branch. Must fail.
assert.equal(
  evaluateCommits([
    {
      sha: 'other-sha',
      subject: 'side branch',
      parents: ['p'],
      pulls: [{ number: 98, merged_at: '2026-12-05T00:00:00Z', base: { ref: 'develop' } }],
    },
  ]).length,
  1,
  'PR merged into another branch must be detected',
);

// 7. End to end through the CLI with a fixture file: a push containing a
// direct commit exits non-zero; a clean push exits zero.
const dir = mkdtempSync(join(tmpdir(), 'provenance-'));
const script = new URL('./check-main-provenance.mjs', import.meta.url).pathname;

function runFixture(commits) {
  const file = join(dir, 'fixture.json');
  writeFileSync(file, JSON.stringify({ commits }));
  try {
    execFileSync(process.execPath, [script, '--fixture', file], { encoding: 'utf8' });
    return 0;
  } catch (error) {
    return error.status;
  }
}

assert.equal(
  runFixture([
    { sha: 'ok-sha', subject: ' theme (#75)', parents: ['p'], pulls: [mergedPr] },
    { sha: 'direct-sha', subject: 'pushed straight to main', parents: ['ok-sha'], pulls: [] },
  ]),
  1,
  'CLI must fail a push containing a direct commit',
);
assert.equal(
  runFixture([
    { sha: 'ok-sha', subject: ' theme (#75)', parents: ['p'], pulls: [mergedPr] },
  ]),
  0,
  'CLI must pass a clean push',
);

console.log('Main provenance tests passed: direct commits detected, merged PR commits pass.');
