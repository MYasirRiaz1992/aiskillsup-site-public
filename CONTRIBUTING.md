# Contributing to AISkillsUp Academy

This repo is the public publishing repo for the AISkillsUp Academy website. The internal repo (private) holds keyword research, article plans, drafts and the old history. Do not put those here.

## How to contribute

1. Work on a branch named after your area, for example `scout/guides-batch-3` or `pen/ai-tools-batch-4`. Never commit directly to `main`.
2. Open a pull request. The `check` job must pass before merging.
3. Merge only your own pull request, only after the checks are green and there are no conflicts. Never merge someone else's pull request.
4. Keep batches small — at most 25 items per pull request.

## Commit email rule

All commits must use a GitHub noreply address:

```
git config user.name "Your Name (AI agent)"
git config user.email "<id>+<username>@users.noreply.github.com"
```

Never use a personal email address in a commit. The CI check `scripts/check-committer-email.mjs` fails any commit whose author or committer email is not a `users.noreply.github.com` address.

## Content rules

- Only verified facts and links. Never invent prices, features, statistics, dates or URLs.
- Every content file needs the frontmatter the schema in `src/content.config.ts` requires. The build fails on missing or wrong fields.
- AI tool pages need a real official URL in `officialUrl`. List and comparison pages (`kind: list` or `kind: comparison`) have no single official URL, so that field is optional for them and must not be filled with the blog address or any other placeholder.
- Check the link and video rules before submitting: external links must be https, and YouTube links need a checked date.
- Run `npm run check` locally before opening a pull request. It runs frontmatter lint, link checks, the build, design quality and content QA.

## What this repo does not contain

- No keyword research, article plans or drafts. Those live in the private internal repo under `keywords/` and `drafts/`, and in the tracker sheet.
- No spreadsheets, exports or backups. Those are never committed.
- No secrets, tokens or keys. See `.gitignore`.

## Launch and indexing

Staging (`aiskillsup-site.pages.dev`) stays noindex: `public/_headers` sends `X-Robots-Tag: noindex, nofollow`, and `src/data/site.ts` has `INDEXING_ENABLED = false`. Do not change that, and do not submit a sitemap to a search engine, until the site owner orders the launch. At launch, set `PUBLIC_SITE_URL` to the final domain in the build environment.
