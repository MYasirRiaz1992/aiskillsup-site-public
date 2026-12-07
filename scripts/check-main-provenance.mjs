#!/usr/bin/env node
// Main-branch provenance check.
//
// The repository is private on GitHub's free plan, so branch protection and
// rulesets are not enforced: GitHub will not stop a direct push to main.
// This check runs in CI on every push to main, before deploy. Every commit
// introduced by the push must be associated with a pull request that was
// merged into main. A commit with no merged pull request is treated as a
// direct push and fails the deploy.
//
// Association uses the GitHub API endpoint
//   GET /repos/{owner}/{repo}/commits/{sha}/pulls
// which covers merge commits, squash merges and rebase merges. As a second
// signal for merge commits, the "Merge pull request #N" subject is checked
// against that pull request's merge_commit_sha.
//
// Only the push range is inspected, so history that predates this check is
// never re-judged. Nobody pushes to main: pull requests only.

import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import process from 'node:process';
import { pathToFileURL } from 'node:url';

const ZERO_SHA = '0000000000000000000000000000000000000000';

export function isMergedIntoMain(pull, baseBranch = 'main') {
  return Boolean(
    pull
    && pull.merged_at
    && pull.base
    && pull.base.ref === baseBranch,
  );
}

// Pure decision function, exercised by scripts/test-main-provenance.mjs.
// commits: [{ sha, subject, parents, pulls, mergePull }]
//   pulls: pull requests the API associates with the commit.
//   mergePull: for merge commits, the pull request named in the subject,
//              already fetched, or null.
export function evaluateCommits(commits, baseBranch = 'main') {
  const failures = [];
  for (const commit of commits) {
    const associated = (commit.pulls ?? []).some(
      (pull) => isMergedIntoMain(pull, baseBranch),
    );
    const mergeCommitOf = commit.mergePull
      && isMergedIntoMain(commit.mergePull, baseBranch)
      && commit.mergePull.merge_commit_sha === commit.sha;
    if (!associated && !mergeCommitOf) {
      failures.push(commit);
    }
  }
  return failures;
}

export function mergePullNumber(subject) {
  const match = /^Merge pull request #(\d+)\b/.exec(subject ?? '');
  return match ? Number(match[1]) : null;
}

function parseArgs(argv) {
  const options = {};
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg.startsWith('--')) {
      options[arg.slice(2)] = argv[i + 1];
      i += 1;
    }
  }
  return options;
}

function git(args) {
  return execFileSync('git', args, { encoding: 'utf8' }).trim();
}

// Commits introduced by this push. For an initial push (no before SHA) only
// the head commit is judged, never the whole pre-existing history.
export function pushRangeCommits(before, after) {
  if (!after) throw new Error('Missing --after <sha>.');
  if (!before || before === ZERO_SHA) return [after];
  try {
    git(['cat-file', '-e', `${before}^{commit}`]);
  } catch {
    // Force-push or shallow history: judge the head commit only rather
    // than failing on a range we cannot see.
    return [after];
  }
  const list = git(['rev-list', `${before}..${after}`]);
  return list ? list.split('\n') : [];
}

function commitMeta(sha) {
  const raw = git(['show', '-s', '--format=%P%x00%s', sha]);
  const [parents, subject] = raw.split('\0');
  return {
    sha,
    subject: subject ?? '',
    parents: parents ? parents.split(' ').filter(Boolean) : [],
  };
}

async function apiGet(apiBase, path, token) {
  let lastError;
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      const response = await fetch(`${apiBase}${path}`, {
        headers: {
          Accept: 'application/vnd.github+json',
          Authorization: `Bearer ${token}`,
          'X-GitHub-Api-Version': '2022-11-28',
        },
      });
      if (response.ok) return response.json();
      lastError = new Error(`GitHub API ${path} returned HTTP ${response.status}.`);
      if (response.status < 500) break;
    } catch (error) {
      lastError = error;
    }
    await new Promise((resolve) => { setTimeout(resolve, attempt * 1000); });
  }
  throw lastError;
}

async function loadCommits(options) {
  if (options.fixture) {
    return JSON.parse(readFileSync(options.fixture, 'utf8')).commits;
  }
  const repo = options.repo ?? process.env.GITHUB_REPOSITORY;
  const token = process.env.GITHUB_TOKEN;
  if (!repo) throw new Error('Missing --repo <owner/repo> (or GITHUB_REPOSITORY).');
  if (!token) throw new Error('Missing GITHUB_TOKEN environment variable.');
  const apiBase = options['api-base'] ?? 'https://api.github.com';
  const shas = pushRangeCommits(options.before, options.after);
  const commits = [];
  for (const sha of shas) {
    const meta = commitMeta(sha);
    const pulls = await apiGet(
      apiBase,
      `/repos/${repo}/commits/${sha}/pulls?per_page=100`,
      token,
    );
    let mergePull = null;
    const number = meta.parents.length > 1 ? mergePullNumber(meta.subject) : null;
    if (number !== null) {
      mergePull = await apiGet(apiBase, `/repos/${repo}/pulls/${number}`, token);
    }
    commits.push({ ...meta, pulls, mergePull });
  }
  return commits;
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  const baseBranch = options.base ?? 'main';
  const commits = await loadCommits(options);
  const failures = evaluateCommits(commits, baseBranch);
  if (failures.length > 0) {
    console.error(
      'Main provenance check failed. These commits on '
      + `${baseBranch} do not come from a merged pull request:`,
    );
    for (const commit of failures) {
      console.error(`  ${commit.sha}  ${commit.subject ?? ''}`);
    }
    console.error(
      'Nobody pushes to main. Revert the direct commit and land the change '
      + 'through a pull request. Deploy is blocked.',
    );
    process.exit(1);
  }
  console.log(
    `Main provenance check passed: ${commits.length} commit(s) in this push `
    + `all come from merged pull requests into ${baseBranch}.`,
  );
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((error) => {
    console.error(`Main provenance check error: ${error.message}`);
    process.exit(1);
  });
}
