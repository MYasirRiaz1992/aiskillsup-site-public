#!/usr/bin/env node
// Committer email check.
//
// Fails if any commit in the checked range has an author or committer
// email that is not a GitHub noreply address. A personal email address
// (for example a Gmail address) must never enter this repo, because
// the repo is public and git history is copied with every clone.
//
// Allowed:
//   - <id>+<username>@users.noreply.github.com
//   - noreply@github.com (GitHub's own web-flow address, not a person)
//
// Usage:
//   node scripts/check-committer-email.mjs
//     checks only the HEAD commit (local use)
//   node scripts/check-committer-email.mjs --base <sha> --head <sha>
//     checks every commit in base..head (CI use, pull request range)
//   node scripts/check-committer-email.mjs --all
//     checks every commit reachable from HEAD (use before a first push
//     of a new repo; must pass with zero bad commits)
import { execFileSync } from 'node:child_process';
import process from 'node:process';

const args = process.argv.slice(2);
function flag(name) {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
}

const base = flag('--base');
const head = flag('--head') || 'HEAD';
const checkAll = args.includes('--all');

let range;
if (checkAll) {
  range = head;
} else if (base && !/^0+$/.test(base)) {
  range = `${base}..${head}`;
} else if (base) {
  // First push to a new repo: GitHub sends an all-zero before SHA.
  // There is no base, so check the whole history being pushed.
  range = head;
} else {
  // No base given: check only the HEAD commit, as the usage comment
  // says. `git log HEAD` would re-judge the whole history on every
  // run, so one old bad commit would block every deploy forever.
  // A repo with a single commit has no HEAD~1; fall back to HEAD then.
  let hasParent = false;
  try {
    execFileSync('git', ['rev-parse', '--verify', `${head}~1`], { encoding: 'utf-8' });
    hasParent = true;
  } catch {
    hasParent = false;
  }
  range = hasParent ? `${head}~1..${head}` : head;
}

function gitLog(rangeArg) {
  // One commit per line: sha, author email, committer email, subject.
  // The subject is needed to recognise GitHub's own test-merge commits
  // (see the filter below): their author is the pull request author's
  // public email, which is not a commit anyone wrote.
  const out = execFileSync(
    'git',
    ['log', '--format=%H %ae %ce %s', rangeArg],
    { encoding: 'utf-8' },
  );
  return out
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [sha, authorEmail, committerEmail, ...subjectParts] = line.split(' ');
      return {
        sha,
        authorEmail,
        committerEmail,
        subject: subjectParts.join(' '),
      };
    });
}

function isNoreply(email) {
  return (
    typeof email === 'string' &&
    (email.endsWith('@users.noreply.github.com') ||
      email === 'noreply@github.com')
  );
}

let commits;
try {
  commits = gitLog(range);
} catch (error) {
  console.error(`Committer email check failed: could not read git log for "${range}".`);
  console.error(String(error.message || error));
  process.exit(1);
}

// GitHub creates a test-merge commit for every pull request checkout
// (refs/pull/N/merge, subject "Merge <head> into <base>", committer
// noreply@github.com, author the pull request author's public email).
// That commit is never landed in history — a squash merge lands only the
// branch commits — so it must not fail the check. Real merge commits
// landed on main are judged by the provenance check instead.
const checked = commits.filter(
  (c) => !(
    c.committerEmail === 'noreply@github.com'
    && (c.subject ?? '').startsWith('Merge ')
  ),
);

const bad = checked.filter(
  (c) => !isNoreply(c.authorEmail) || !isNoreply(c.committerEmail),
);

if (bad.length > 0) {
  console.error(
    `Committer email check failed: ${bad.length} of ${checked.length} commit(s) use a non-noreply email.`,
  );
  for (const c of bad) {
    // Show the email domain only, never a full personal address.
    const domain = (email) => (email || '').split('@')[1] || '(missing)';
    console.error(
      `  ${c.sha.slice(0, 12)} author domain: ${domain(c.authorEmail)}, committer domain: ${domain(c.committerEmail)}`,
    );
  }
  console.error(
    'Fix: set git config user.email to a GitHub noreply address ' +
      '(<id>+<username>@users.noreply.github.com) and rewrite the commit.',
  );
  process.exit(1);
}

console.log(
  `Committer email check passed: ${checked.length} commit(s) checked, all noreply addresses.`,
);
