#!/usr/bin/env node
// Lighthouse budget check.
//
// Reads Lighthouse JSON reports produced by the CI lighthouse job
// (one report per URL) and checks each category against its budget.
//
// Budgets (CONTRIBUTING.md):
//   performance    0.70  warning only, mobile throttling is noisy in CI
//   accessibility  0.90  fail
//   best-practices 0.90  fail
//   seo            0.90  warning only while staging is noindex: the
//                        is-crawlable audit fails by design until
//                        LAUNCH. Promote seo to fail at launch.
//
// LCP under 2.5 s and CLS under 0.05 are reported for the home page
// but do not fail the build yet; they become failing budgets once
// the CI baseline is measured. Run `npm run build` and the CI
// lighthouse job first; this script only reads reports, it never
// runs Lighthouse itself.

import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';

const options = { dir: 'reports/lighthouse' };
const args = process.argv.slice(2);
for (let i = 0; i < args.length; i += 1) {
  const arg = args[i];
  if (arg === '--dir' && args[i + 1]) {
    options.dir = args[i + 1];
    i += 1;
  } else {
    console.error(`Unknown argument: ${arg}`);
    process.exit(2);
  }
}

const FAIL_BUDGETS = {
  accessibility: 0.9,
  'best-practices': 0.9,
};
// Staging is noindex by design, so the is-crawlable audit fails on
// every page until LAUNCH. Seo stays a warning until then; promote
// it to FAIL_BUDGETS at launch.
const WARN_BUDGETS = { performance: 0.7, seo: 0.9 };

let reports;
try {
  const entries = await readdir(options.dir);
  reports = entries.filter((name) => name.endsWith('.json')).sort();
} catch (error) {
  if (error.code === 'ENOENT') {
    console.error(`Lighthouse check failed: no reports in ${options.dir}; run the CI lighthouse job first`);
    process.exit(1);
  }
  throw error;
}
if (!reports.length) {
  console.error(`Lighthouse check failed: no JSON reports in ${options.dir}`);
  process.exit(1);
}

const errors = [];
const warnings = [];
for (const name of reports) {
  const report = JSON.parse(await readFile(path.join(options.dir, name), 'utf8'));
  const url = report.finalUrl || report.requestedUrl || name;
  const categories = report.categories || {};
  const scores = {};
  for (const [key, budget] of Object.entries(FAIL_BUDGETS)) {
    const score = categories[key]?.score;
    scores[key] = score ?? null;
    if (score == null) {
      errors.push(`${url}: no ${key} score in ${name}`);
    } else if (score < budget) {
      errors.push(`${url}: ${key} ${(score * 100).toFixed(0)} is below ${(budget * 100).toFixed(0)}`);
    }
  }
  for (const [key, budget] of Object.entries(WARN_BUDGETS)) {
    const score = categories[key]?.score;
    scores[key] = score ?? null;
    if (score != null && score < budget) {
      warnings.push(`${url}: ${key} ${(score * 100).toFixed(0)} is below ${(budget * 100).toFixed(0)} (warning only)`);
    }
  }
  const audits = report.audits || {};
  const lcp = audits['largest-contentful-paint']?.displayValue;
  const cls = audits['cumulative-layout-shift']?.displayValue;
  const parts = Object.entries(scores)
    .map(([key, score]) => `${key} ${score == null ? 'n/a' : (score * 100).toFixed(0)}`)
    .join(', ');
  console.log(`${url}: ${parts}${lcp ? `, LCP ${lcp}` : ''}${cls ? `, CLS ${cls}` : ''}`);
}

for (const warning of warnings) console.warn(`Warning: ${warning}`);
if (errors.length) {
  console.error(`Lighthouse check failed with ${errors.length} error(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}
console.log(`Lighthouse check passed: ${reports.length} report(s), ${warnings.length} warning(s).`);
