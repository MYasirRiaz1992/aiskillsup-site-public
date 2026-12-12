---
id: AIT-1615
title: Sourcegraph
slug: sourcegraph
description: "Sourcegraph is a code search and code intelligence platform for large codebases. Paid plans start at $19 per user a month for growing teams."
category: ai-coding-tools
subcategory: "Code Search Tools"
topics: [code search, code intelligence, batch changes]
entities: [sourcegraph, deep search, batch changes]
priority: P1
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "What is Sourcegraph?"
    a: "Sourcegraph is a code search and code intelligence platform. It indexes code across repositories and code hosts so developers and AI agents can find, understand and change code at scale."
  - q: "Is Sourcegraph free?"
    a: "The current official pricing centres on paid plans. Enterprise Starter is the self serve entry point at $19 per user a month, and larger Enterprise deployments are priced with the sales team."
  - q: "How much does Sourcegraph cost?"
    a: "Enterprise Starter costs $19 per user a month. It includes up to 50 GB of privately indexed code, support for up to 500 developers, and GitHub, GitLab and Bitbucket support."
  - q: "What is Deep Search in Sourcegraph?"
    a: "Deep Search is an AI search tool that answers plain language questions about a codebase. It runs searches, gathers evidence and shows the code behind its answer."
  - q: "What are Batch Changes?"
    a: "Batch Changes creates and tracks large code changes across many repositories. You define the change once, preview it, then Sourcegraph opens and tracks the pull requests."
  - q: "Which code hosts does Sourcegraph support?"
    a: "Enterprise Starter supports GitHub, GitLab and Bitbucket. The Enterprise plan supports all major code hosts, according to the official pricing page."
  - q: "Can Sourcegraph be self hosted?"
    a: "Yes. The Enterprise plan offers single tenant cloud and self hosted deployment, with enterprise admin and security controls."
  - q: "Is Sourcegraph the same as Amp?"
    a: "No. Amp is a separate coding agent product from the same company. Sourcegraph is the wider platform for code search, navigation, insights, monitoring and large changes across a codebase."
  - q: "Does Sourcegraph work with AI coding agents?"
    a: "Yes. The official pricing page lists an MCP server, APIs and a CLI, and says Sourcegraph works with Claude Code, Cursor, Codex, Amp and more."
  - q: "Who should use Sourcegraph?"
    a: "Engineering teams with many repositories, a large monorepo, or code spread across hosts. A solo developer on one small repository will usually get more value from an editor assistant."
vendor: Sourcegraph
officialUrl: https://sourcegraph.com
pricing:
  free: false
  from: 19
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-12
alternatives: [github-copilot, cursor, greptile]
kind: tool
---

## Summary

Sourcegraph is a code search and code intelligence platform for teams with a lot of code. It indexes repositories across code hosts, then lets developers search, navigate and understand that code in one place. AI features such as Deep Search answer plain language questions about the codebase, and Batch Changes applies one change across many repositories. Paid plans start at $19 per user a month. Amp is a separate coding agent from the same company and has its own page.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Code search, code navigation and code intelligence across repositories |
| Vendor | Sourcegraph |
| Free plan | No free plan is listed on the current pricing page |
| Paid plans from | $19 per user a month for Enterprise Starter |
| Code hosts on Starter | GitHub, GitLab and Bitbucket |
| Deployment | Shared cloud on Starter, single tenant cloud or self hosted on Enterprise |
| Official site | https://sourcegraph.com |
| Facts checked on | 12 December 2026 |

## What is Sourcegraph?

Code ends up spread across many repositories, services and code hosts. A developer needs to know where a function is used or which repositories still use an old library. Searching one repository at a time is slow, and a general chatbot cannot see your private code.

Sourcegraph connects to your code hosts and builds an index of your code. You can then run precise searches with keywords, regular expressions and symbol search. You can jump from a symbol to its definition and find its references across repositories. That precise layer is the core of the product, and it works whether or not you use any AI feature.

On top of that layer sits Deep Search. You ask in plain words, and an AI agent plans searches, reads matching code and answers with evidence. The same context can feed other AI coding agents through its MCP server, APIs and CLI.

Sourcegraph is not an editor or mainly an autocomplete tool. GitHub Copilot and Cursor help one developer in one project. Sourcegraph helps a whole organisation understand and change code everywhere. Many teams use both.

## Features

1. **Code Search.** Search literal text, patterns and symbols across every connected repository. Filters narrow results by repository, file, language and more, so you can find every use of a function or setting in seconds.
2. **Code navigation.** Jump to definitions and find references across repositories. This turns a search result into a map of how code connects, which is hard to build by reading files one by one.
3. **Deep Search.** Ask a plain language question about the codebase. The AI agent runs searches, gathers evidence and shows the code behind the answer, so you can check its work instead of trusting a summary.
4. **Batch Changes.** Define one change and apply it across many repositories. Sourcegraph creates the pull requests and tracks review, checks and merging in one dashboard, which suits migrations and security fixes.
5. **Code Insights and Code Monitoring.** Insights track trends in the codebase over time, such as migration progress. Monitoring alerts you when code matching a search changes, so owners hear about risky edits early.
6. **MCP server, APIs and CLI.** Sourcegraph exposes search and navigation to AI agents and scripts. The pricing page says it works with Claude Code, Cursor, Codex, Amp and more, so agents can ground their answers in your real code.

## Use cases

1. **Finding every caller before a refactor.** A platform team searches for every caller of a shared API and sizes the work before touching code.
2. **Answering questions in a new codebase.** A new hire asks Deep Search how billing retries work and gets the exact files to read.
3. **Patching a security flaw everywhere.** A vulnerable library version appears in many services. Search finds each use, then Batch Changes opens the upgrade pull requests and tracks them to merge.
4. **Tracking a migration.** A team is moving off a deprecated endpoint. Code Insights shows how many repositories still reference it and whether that number falls week by week.
5. **Investigating an incident.** An engineer traces a failing service to the changed code and its dependents, without cloning a dozen repositories.
6. **Checking code ownership and usage.** A lead searches for a feature flag or a config key to see where it is set and which teams own the matching code.
7. **Giving AI agents better context.** A coding agent connected through MCP searches the real codebase before editing, reducing invented names and wrong paths.
8. **Auditing a large codebase.** A security team searches for hard coded secrets patterns, old cryptography calls or risky settings across every repository in one query.

## Best for

1. **Large engineering organisations.** The value grows with repository count. Teams with hundreds of repositories or a huge monorepo gain the most from one search across everything.
2. **Platform and infrastructure teams.** Migrations, upgrades and deprecations are their daily work. Batch Changes and Code Insights fit that work directly.
3. **Teams spread across code hosts.** If code lives on GitHub, GitLab and Bitbucket at once, one index beats three different search tools.
4. **Teams adopting AI coding agents.** Agents make better edits when they can search the whole codebase. Sourcegraph supplies that context layer.

## How to use Sourcegraph

1. **Create an account and a workspace.** Sign up on sourcegraph.com and create an Enterprise Starter workspace, which is self serve.
2. **Connect your code hosts.** Link GitHub, GitLab or Bitbucket on Starter. Choose which repositories to index and wait for the first index.
3. **Run your first precise search.** Search for a function name or a config key. Add filters for repository and file type until the result list is exact.
4. **Ask Deep Search a question.** Start with a question you can already answer, then check the cited code to learn how much to trust it.
5. **Try a small Batch Change.** Start with a safe change in a few repositories, such as updating a comment or a version string. Preview the diffs, open the pull requests and watch the tracking dashboard.

## How to get the best results

1. **Index the code that matters first.** Connect the repositories your team ships and keep archived code out so results stay clean.
2. **Learn a few search filters.** Repository, file and language filters turn a noisy result list into an exact answer. Precise search is still the fastest way to count every use of something.
3. **Scope Deep Search questions.** Name the service or repository area. A scoped question gets a checked answer, a vague one gets a shallow one.
4. **Check the evidence, not just the answer.** Deep Search shows the searches and code behind its reply. Open the key files before you act, above all for security and money related code.
5. **Preview every Batch Change.** Read the diff in a few repositories before you open pull requests everywhere. A small mistake repeated across hundreds of repositories is still a big mistake.

## Prompts to try

These four prompts are for Deep Search. Replace the bracketed parts with your own details.

1. **Trace a feature.** "In [service name], how does [feature] work from the first request to the final response? Cite the main files." Good for onboarding and code reviews.
2. **Find risky code.** "Which repositories still call [deprecated function], and which teams own them? List the file and line for each use." Good before a removal or upgrade.
3. **Explain a failure path.** "What happens in [service name] when [dependency] times out? Show the retry logic and the tests that cover it." Good during incident follow up.
4. **Plan a migration.** "We want to replace [old library] with [new library]. Where is the old library used, and which uses look hardest to change?" Good for sizing a Batch Change.

## Pros and cons

**Pros:** search and navigation across repositories and hosts in one place. Precise queries give exact counts. Deep Search cites code. Batch Changes tracks pull requests. Enterprise offers single tenant cloud and self hosted deployment.

**Cons:** it is paid, from $19 per user a month. A tiny team with one repository will not use most of its power. Setup takes real work on code hosts, permissions and indexing. AI answers still need checking. Enterprise needs a sales conversation.

## Pricing

Prices checked 12 December 2026 on the official pricing page and help centre.

Enterprise Starter costs $19 per user a month. It is self serve for growing teams. It includes up to 50 GB of privately indexed code, up to 500 developers, GitHub, GitLab and Bitbucket support, a Deep Search quota per user, keyword and regex search, syntactic indexing and 9x5 support on shared cloud hosting.

The Enterprise plan is priced with the sales team. It lists Deep Search, Code Search, symbol search, navigation, insights, monitoring and Batch Changes, all major code hosts, an MCP server, APIs and a CLI. It offers single tenant cloud or self hosted deployment, enterprise admin and security, pooled credits and 24x5 support.

No free plan is listed on the current pricing page, so budget for a paid plan if you want to search your own private code. Check the official pricing page before you buy, because plans and quotas change.

## Responsible use

Sourcegraph indexes private code, so treat access control as a security task. Use the least permission needed, mirror repository permissions, and review who can see what after setup.

Check AI answers against the cited code. Deep Search can miss a repository or misread a pattern. Keep human review and tests on Batch Changes. Never paste secrets into queries, and rotate any secret you find in code.

## Sourcegraph vs alternatives

**GitHub Copilot** helps one developer inside the editor. Sourcegraph works at organisation scale across repositories and hosts. Many teams run both.

**Cursor** is an AI code editor for a project you have open. It does not replace an index of your whole organisation or track changes across hundreds of repositories.

**Greptile** also answers codebase questions with AI. Sourcegraph stands out for precise search, navigation, Batch Changes, insights and monitoring in one platform.

### Compare at a glance

| Feature | Sourcegraph | GitHub Copilot | Cursor | Greptile |
| --- | --- | --- | --- | --- |
| Main job | Search and understand code everywhere | AI help inside the editor | AI code editor | AI answers about a codebase |
| Paid plans from | $19 per user a month | See official site | See official site | See official site |
| Search across repositories | Yes, core feature | Limited to GitHub context | Project focused | Yes |
| Large changes across repositories | Yes, Batch Changes | No | No | No |
| Self hosted option | Yes, on Enterprise | No | No | See official site |
| Best for | Large teams and many repositories | Individual developers | Developers who want an AI editor | Teams asking codebase questions |

Prices and features checked 12 December 2026. Check each official site before you pay.

## Watch: Sourcegraph in action

No verified video is listed here yet. See the official site for a demo and current pricing.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers.

## Source

Facts and prices checked 12 December 2026 against the official Sourcegraph site, pricing page and help centre: https://sourcegraph.com and https://sourcegraph.com/pricing
