# AISkillsUp Academy

The AISkillsUp Academy website. Built with Astro (static output, TypeScript), hosted on Cloudflare Pages, deployed by GitHub Actions. The Blogger blog stays online separately.

Live staging: https://aiskillsup-site.pages.dev (noindex — staging only, not the production site).

## What is in this repo

Content, counted from the files in `src/content/`:

- 1,359 free tools (`tools`)
- 512 AI tools (`ai-tools`)
- 389 lessons (`lessons`)
- 146 glossary terms (`glossary`)
- 105 prompts (`prompts`)
- 59 cheat sheets (`cheat-sheets`)
- 46 courses (`courses`)
- 28 news posts (`news`)
- 10 guides, 10 resources, 10 career hub pages, 3 projects

Total: **2,677 content files**, all published. There are no draft content files in this repo. Drafts, keyword research and plans live in the private internal repo, not here.

The site also has a Code Playground (`/playground/`), a search index built with Pagefind, hub and category pages, and 12 Trust and Legal pages.

## Content collections

Every content directory is a collection defined in `src/content.config.ts`. Writers: put Markdown files in `src/content/<collection>/`. The build fails on missing or wrong frontmatter fields, so check the schema in `src/content.config.ts` before writing. Tool content may be MDX; everything else is Markdown.

Internal links in body text use ID links such as `{{link:CRS-0177}}`. Free tool packages follow the ToolShell contract: `src/tools/<slug>/tool.html` + `tool.js`, with content in `src/content/tools/<slug>.md`.

## Commands

```sh
npm install   # install dependencies
npm run dev   # local development server
npm run build # production build into dist/ (Astro, then Pagefind index)
npm run check # frontmatter lint, link checks, build, design quality, content QA
```

Site search is Pagefind at `/search/`. Staging stays noindex until launch: see `public/_headers` and `src/data/site.ts` (`INDEXING_ENABLED`).

## Rules

- Never commit to `main`. Work on a branch, open a pull request, and merge your own PR only after GitHub checks are green with no conflicts.
- A ruleset on `main` blocks direct pushes, force pushes and deletions, and requires the `check` job to pass. There is no admin bypass.
- Never commit with a personal email address. All commits must use a GitHub noreply address (`<id>+<username>@users.noreply.github.com`). A CI check enforces this; see `scripts/check-committer-email.mjs`.
- Never commit a secret, token, key, spreadsheet or export. See `.gitignore` and `.gitleaks.toml`.
- Only verified facts and links. Never invent prices, features, statistics or URLs.
- See `CONTRIBUTING.md` for how to contribute, and `SECURITY.md` for how to report a security problem.
