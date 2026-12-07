---
id: AIT-0434
title: "Mintlify"
slug: mintlify
description: "Mintlify is an AI-ready documentation platform for developer teams. Docs live in Git as MDX, with a web editor, API playground and a free plan."
category: ai-coding-tools
subcategory: "Developer Tools"
kind: tool
vendor: Mintlify
officialUrl: https://mintlify.com
pricing:
  free: true
  from: 450
  currency: USD
platforms: [web]
alternatives: [notion-ai, mem, clickup-brain]
factsCheckedOn: 2026-12-06
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: "Is Mintlify free?"
    a: "Yes. Mintlify has a free plan for up to five editors. It includes hosting, search, a custom domain, the web editor, Git sync, authentication, an MCP server and the API playground."
  - q: "How much is Mintlify Pro?"
    a: "Pro costs $450 a month when billed annually, or $540 a month when billed monthly. It adds unlimited editors, the AI assistant, the writing agent, Autopilot, preview deployments and 10,000 AI credits a month."
  - q: "What is Mintlify Autopilot?"
    a: "Autopilot is an agent on Pro and Enterprise plans that watches your code for changes and opens pull requests to update your docs. Each update costs 250 credits, and costs nothing when nothing needs updating."
  - q: "Does Mintlify work with OpenAPI?"
    a: "Yes. Mintlify reads OpenAPI 3.0, 3.1 and 3.2 specifications and generates API reference pages automatically, with an interactive playground where readers can send live requests."
  - q: "Do I own my documentation on Mintlify?"
    a: "Yes. Your pages live as Markdown or MDX files in Git. You can connect your own repository or move from a Mintlify-managed repository to your own, and you keep the files and their Git history if you leave."
  - q: "What is the Mintlify MCP server?"
    a: "Mintlify generates an MCP server for every docs site, so AI tools such as Claude, Cursor and ChatGPT can search your documentation and read full pages as Markdown. It is included on the Free plan."
  - q: "Does Mintlify have a free trial of Pro?"
    a: "Yes. Every new account gets Mintlify Pro free for 14 days with no credit card required, including 5,000 AI credits. You can stay on the Free plan when the trial ends."
  - q: "Can open source projects use Mintlify Pro for free?"
    a: "Yes. Non-commercial open source projects get Pro free forever through the OSS Program, if they have a recognized open source license and are not owned or mainly maintained by a for-profit company."
  - q: "How do AI credits work on Mintlify?"
    a: "AI features are billed in credits. An Assistant answer costs 25 credits and an Autopilot or automation update costs 250 credits. You pay nothing when the Assistant cannot answer or when a run finds nothing to update. Overages cost $0.01 per credit."
  - q: "Can I migrate existing docs to Mintlify?"
    a: "Yes. Mintlify supports migration from 21 sources, including Docusaurus, ReadMe, GitBook, Fern, Document360, Confluence, MkDocs and PDFs. Run mint migrate and a coding agent moves your docs, or the Mintlify team runs the migration on Enterprise."
---

## Summary

Mintlify is a documentation platform built for developer teams and for AI agents. You write your docs in Markdown or MDX files that live in Git, and Mintlify turns them into a polished, searchable documentation site with hosting, search, an API playground and an AI assistant built in. It is free for up to five editors, with Pro from $450 a month.

## Key facts

| | |
|---|---|
| What it does | Documentation platform for developer products, with docs-as-code authoring, API references and AI agents |
| Vendor | Mintlify |
| Free plan | Yes, up to five editors, hosting and search included |
| Paid plans from | $450 a month (Pro, billed annually), $540 billed monthly |
| Platforms | Web, with a command line tool for local preview |
| Official site | https://mintlify.com |
| Facts checked on | 6 December 2026 |

## What is Mintlify?

Mintlify is a hosted platform for building product documentation. Instead of a separate content system, your documentation lives in a Git repository as Markdown or MDX files, plus one configuration file called docs.json that controls navigation, styling and integrations. When you push a change, Mintlify builds and deploys the site for you.

That docs-as-code model is the core idea. Engineers edit docs in their IDE with the same pull request workflow they use for code, while product managers and technical writers use Mintlify's web editor, which supports real-time collaboration, comments and suggestions. Both sides edit the same files, and preview deployments let reviewers see a rendered version of each change before it goes live.

Mintlify is also built for a world where AI agents read documentation. Every site publishes llms.txt and llms-full.txt files, serves each page as Markdown, and gets an auto-generated MCP server, so tools such as Claude, Cursor and ChatGPT can search your docs and pull full pages into their answers. On paid plans, an AI assistant answers reader questions with citations, and Autopilot watches your code and opens pull requests to update the docs when the code changes.

Mintlify is used by teams at companies including Anaconda, Replit, Coinbase, Vercel, HubSpot and Zapier. Its homepage reports more than 1.4 billion visits to Mintlify docs sites in the past year, and 99.99 percent uptime across its services.

> **Tip:** Start on the Free plan and connect your GitHub repository first. You get hosting, search, a custom domain and the API playground for nothing, and you only need Pro when you want the AI assistant, Autopilot or unlimited editor seats.

## Features

1. **Docs-as-code authoring.** Pages are Markdown or MDX files in Git, with a docs.json file for navigation and settings. Changes flow through pull requests, and Mintlify deploys on every push.
2. **Web editor.** A browser editor with real-time collaboration, comments and suggestions, so non-engineers can edit the same docs without touching Git. It is included on the Free plan.
3. **API playground.** Mintlify reads OpenAPI 3.0, 3.1 and 3.2 specifications and AsyncAPI specs, generates reference pages automatically, and adds an interactive playground where readers can send live requests with authentication and see real responses.
4. **AI assistant.** On Pro and Enterprise, an assistant sits inside your docs and answers reader questions from your content, with citations and copyable code examples. An answer costs 25 credits, and costs nothing when the assistant cannot answer.
5. **Autopilot and Automations.** Autopilot watches your code repositories, drafts documentation updates when the code changes, validates the docs build and opens a pull request. Each update costs 250 credits, and costs nothing when nothing needs updating. Scheduled automations are Enterprise only.
6. **Agent-ready output.** Every site serves pages as Markdown, publishes llms.txt and llms-full.txt, and hosts an MCP server that AI tools can query. Pro and Enterprise sites also get a skill.md file. These ship free on all plans, including Free.

## Use cases

1. **Publishing API documentation.** An API team connects its OpenAPI specification and gets generated reference pages with a live playground, so developers can try endpoints without leaving the docs.
2. **Running a developer portal.** A startup puts guides, tutorials, API references and changelogs in one Mintlify project, with a single navigation structure and one deployment.
3. **Keeping docs in step with code.** A team turns on Autopilot, and when a pull request changes an endpoint or a feature, Mintlify drafts the matching docs update and opens a pull request for review.
4. **Answering reader questions.** A support team lets the AI assistant answer questions from the docs, with citations, so readers get answers at any hour and support tickets drop.
5. **Building a help center.** A product team writes guides and troubleshooting pages in the web editor while engineers keep the API reference in Git, all on the same site.
6. **Documenting an open source project.** A maintainer uses the free OSS Program to host Pro features for a public project, with version navigation for each release.
7. **Serving AI agents.** A team that ships an SDK publishes llms.txt and an MCP server, so coding agents can read the docs accurately instead of guessing from stale training data.
8. **Migrating off an old docs tool.** A team runs mint migrate to move docs from Docusaurus, ReadMe, GitBook or Confluence, with a coding agent doing the move step by step.

## Best for

1. **Developer tool startups.** Teams that need polished API docs fast, without building and maintaining a docs site themselves.
2. **API-first products.** Companies whose docs are mostly API references, where the auto-generated playground saves real work.
3. **Small teams.** The Free plan covers up to five editors with hosting, search and a custom domain, which is enough for many small products.
4. **Teams serving AI agents.** Products whose users build with coding agents benefit from llms.txt, Markdown serving and the MCP server on every plan.

## How to use Mintlify

1. **Create an account at mintlify.com.** Sign up and click Get started. New accounts get Pro free for 14 days with no credit card required.
2. **Choose how you want to make updates.** Pick the code editor workflow with Git and the command line tool, the web editor in the browser, or MCP from an AI tool. You can use every method later.
3. **Create your project.** Mintlify deploys your site at a mintlify.site address. Connect your GitHub repository and install the GitHub App so pushes deploy automatically.
4. **Write pages in Markdown or MDX.** Edit index.mdx and add pages, then set up navigation in docs.json. Use the built-in components for notes, warnings, steps, code groups and cards.
5. **Publish and add your domain.** Push to your production branch to deploy, then point your own domain at the site from the dashboard. Every page is also available as Markdown by adding .md to its URL.

## How to get the best results

1. **Keep docs in the same repo workflow as code.** Put docs changes through pull requests with preview deployments, so a second person reviews every change before it ships.
2. **Write the OpenAPI spec first.** The API playground is only as good as the spec behind it. A complete spec with examples and auth settings gives readers a playground that actually works.
3. **Structure navigation by task.** Group pages by what the reader wants to do, such as getting started, core concepts and guides, rather than by internal feature names.
4. **Use custom components sparingly.** Built-in components cover most needs. Custom React components are powerful, but each one is something your team has to maintain.
5. **Turn on the MCP server and llms.txt early.** They cost nothing and they are what lets AI agents find and use your docs correctly. Check them from an AI tool before you announce the docs.

## Prompts to try

These four prompts are ready to paste into an AI coding agent to set up or improve a Mintlify site. Replace the bracketed parts with your own details.

1. **Set up a docs site.** "Set up a Mintlify documentation site for [product name] using the quickstart: create the project, connect the GitHub repo, and deploy a first version with a getting started page and an API reference from our OpenAPI spec at [spec path]." Good for a first Mintlify site.
2. **Plan the navigation.** "Draft a docs.json navigation structure for [product], grouped by reader task: getting started, core concepts, guides, API reference and changelog. Keep group names short and put the most used pages first." Good for organising a growing docs site.
3. **Write a guide page.** "Write a Mintlify MDX guide page that shows a new user how to [task] in five steps, with a code group showing the request in cURL, Python and JavaScript, and a note warning about [common mistake]." Good for consistent, useful guides.
4. **Audit the docs.** "Review our Mintlify docs at [site URL] and list every page that is out of date, every broken link, and every API endpoint in the OpenAPI spec that has no reference page. Rank the fixes by reader impact." Good for a docs health check.

## Pros and cons

**Pros:** a genuinely useful free plan with hosting, search, a custom domain and the API playground; docs live in Git so you own your content; the API playground is strong; llms.txt and the MCP server make docs usable by AI agents on every plan; migration from 21 sources is built in.

**Cons:** Pro is expensive at $450 a month billed annually, and AI features are metered in credits on top of that; the AI assistant and Autopilot are paid only; older reviews quote $150 a month for Pro, which is out of date and confusing; the free plan caps you at five editors; self-hosting is Enterprise only.

## Pricing

Mintlify has a free plan and two paid tiers, in US dollars. Prices checked 6 December 2026.

- **Free, $0.** Full platform for up to five editors: web editor, Git sync, search, custom domain, authentication, MCP server and API playground. Hosting and search included.
- **Pro, $450 a month billed annually, or $540 a month billed monthly.** Everything in Free, plus unlimited editors, Autopilot, the Assistant, the writing agent, preview deployments and admin APIs. Includes 10,000 AI credits a month, with overages at $0.01 per credit.
- **Enterprise, custom price.** Everything in Pro, plus Automations, SSO, SCIM and role-based access, performance SLA, advanced insights, enterprise security and legal review, migration and support. Self-hosting is available.

Every new account gets Pro free for 14 days with no credit card required, including 5,000 AI credits. Non-commercial open source projects get Pro free forever through the OSS Program. Venture-backed startups founded in the past two years that raised less than $2 million get 50 percent off Pro for 12 months through the Startup Program, as do Y Combinator alumni, and the current Y Combinator batch gets 12 months free. Both programs need an application.

Note that older reviews quote $150 a month for Pro. That price is out of date. The official pricing page now lists $450 a month billed annually, or $540 billed monthly.

### Monthly price at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of Mintlify monthly prices: Free 0 dollars, Pro 450 dollars billed annually">
<title>Mintlify monthly prices</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">Free</text>
<rect x="70" y="10" width="4" height="18" fill="#2563eb" />
<text x="80" y="22" font-size="14" fill="#0f1e3d">$0</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">Pro</text>
<rect x="70" y="50" width="270" height="18" fill="#2563eb" />
<text x="346" y="62" font-size="14" fill="#0f1e3d">$450</text>
<text x="0" y="102" font-size="14" fill="#0f1e3d">Enterprise</text>
<text x="70" y="102" font-size="14" fill="#0f1e3d">Custom price, contact sales</text>
<text x="0" y="170" font-size="12" fill="#64748b">Monthly price in US dollars, checked 6 December 2026. Pro is $450 billed annually, $540 billed monthly.</text>
</svg>

## Responsible use

> **Note:** Mintlify hosts your documentation, so keep secrets out of your docs. Never put API keys, passwords or private customer data in a docs page, and remember that public docs are public: search engines and AI agents can read them.

Do not publish private information in documentation, even on a private plan, without checking who can see it. Review AI assistant answers and Autopilot pull requests before they go live, because the AI can be wrong about your product. If your docs cover a regulated product, have a qualified person check the claims before publishing.

## Mintlify vs alternatives

**Notion AI** is a general workspace with AI writing help, not a docs platform. It is good for internal notes and wikis, but it does not generate API references, host a public docs site, or serve llms.txt and an MCP server. Mintlify is the tool when the docs are a public product surface.

**Mem** is a personal knowledge tool that organises your own notes and memories. It is built for one person's thinking, not for publishing product documentation to thousands of readers. Mintlify is built for teams shipping docs to the public.

**ClickUp Brain** is an AI layer inside a project management tool. It answers questions about your tasks and docs, but it is not a documentation hosting platform. Mintlify is the choice when the docs themselves are the product.

### Compare at a glance

| | Mintlify | Notion AI | Mem | ClickUp Brain |
|---|---|---|---|---|
| Free plan | Yes, 5 editors | Yes | Yes | Yes |
| Paid plans from | $450 a month (Pro) | $10 a month (Plus) | $9 a month (Plus) | $9 a month (Core) |
| Best for | Public developer docs | Internal wikis | Personal knowledge | AI inside project work |
| API playground | Yes | No | No | No |
| Docs in Git | Yes | No | No | No |
| MCP server | Yes, on every plan | No | No | No |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: Mintlify in action

No verified video is included here. No Mintlify video could be verified on 6 December 2026, so no link is listed rather than an unchecked one. The fastest way to see Mintlify work is the free plan itself: sign up at mintlify.com, connect a repository, and deploy a docs site in minutes.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, Pro pricing, Autopilot, OpenAPI support, content ownership, the MCP server, the Pro trial, the open source program, AI credits and migration.

## Source

Facts and prices checked 6 December 2026 against the official Mintlify pricing page and homepage at mintlify.com. Re-check on the official site before publishing: https://mintlify.com
