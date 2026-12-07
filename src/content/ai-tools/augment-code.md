---
id: AIT-0353
title: Augment Code
slug: augment-code
description: "Augment Code is an AI coding platform built for large codebases, with a context engine, cloud agents and a CLI. Team plans from $20 a month."
category: ai-coding-tools
subcategory: ""
topics: [coding, agent, codebase]
entities: [augment-code, harness]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: Is Augment Code free?
    a: "No. Augment Code has no free plan. The cheapest plan is Standard at $20 a month, a flat price for a whole team of up to 50 seats, with $20 of usage included."
  - q: How much does Augment Code cost?
    a: "Standard costs $20 a month flat for up to 50 seats, with $20 of usage included. Business costs $100 a month flat for up to 50 seats, with $100 of usage included. Enterprise is custom priced."
  - q: What is the Augment Code Context Engine?
    a: "The Context Engine indexes your whole codebase, plus docs and dependencies, so the agent answers and edits with full project context instead of guessing from one open file."
  - q: What is Cosmos in Augment Code?
    a: "Cosmos is Augment Code's cloud agent platform. It runs always-on loops for code review, ticket to pull request, vulnerability fixes and incident response, without a developer watching."
  - q: What is Auggie CLI?
    a: "Auggie is Augment Code's command line agent. It runs in any terminal, indexes a workspace, edits code, runs shell commands and works in scripts and CI pipelines."
  - q: Which models does Augment Code support?
    a: "As of late November 2026 it supports Claude Fable 5.1, Opus 5.5, Sonnet 5.5 and Haiku 5.5, the GPT-6 family, Gemini 4, Grok 4.7, Kimi K3, DeepSeek V4.1 Flash and GLM 5.3 Flash."
  - q: Who owns Augment Code now?
    a: "Harness acquired Cosmos, the Auggie CLI and the Code Context Engine on 8 October 2026. The product still sells under the Augment Code name."
  - q: Does Augment Code work with VS Code and JetBrains?
    a: "Yes. It has extensions for VS Code and JetBrains IDEs, plus the Auggie CLI for the terminal and Cosmos on the web."
  - q: How is usage billed?
    a: "Model tokens are billed at the provider's public API list price plus a 40 percent service fee. Cosmos compute costs $0.19 an hour, billed in 5 minute steps."
  - q: Is Augment Code good for small teams?
    a: "It can work for a small team, but it is built for large codebases and teams. A solo developer who wants a simple assistant will usually find Cursor or GitHub Copilot cheaper and simpler."
vendor: Augment Code
officialUrl: https://www.augmentcode.com
pricing:
  free: false
  from: 20
  currency: USD
platforms: [web, windows, macos, linux]
factsCheckedOn: 2026-12-06
alternatives: [cursor, github-copilot, claude-code]
kind: tool
---


## Summary

Augment Code is an AI coding platform built for large codebases. Its Context Engine indexes your whole project, including code, docs and dependencies, so its agents can plan, edit and review with real context instead of guessing from one open file. It sells Cosmos cloud agents that run always-on loops, the Auggie CLI for the terminal, and extensions for VS Code and JetBrains IDEs. There is no free plan. Team plans start at $20 a month flat for up to 50 seats, with usage billed on top. Harness acquired its core products in October 2026.

## Key facts

| | |
|---|---|
| What it does | AI coding platform for large codebases: context engine, coding agent, cloud agents, CLI |
| Vendor | Augment Code (Harness since October 2026) |
| Free plan | No |
| Paid plans from | $20 a month (Standard, flat for up to 50 seats) |
| Current models | Claude Fable 5.1, Opus 5.5, Sonnet 5.5, GPT-6 family, Gemini 4, Grok 4.7, Kimi K3, DeepSeek V4.1 Flash |
| Platforms | VS Code, JetBrains IDEs, CLI, web (Cosmos) |
| Official site | https://www.augmentcode.com |
| Facts checked on | 6 December 2026 |

## What is Augment Code?

Augment Code is a coding agent platform for teams that work in large, messy codebases. Most AI assistants see only the files you paste or the file open in your editor. Augment Code takes a different route: its Context Engine indexes the whole repository, plus documentation and dependencies, and keeps the index fresh as code changes. The agent then answers questions, plans changes and writes code with the full project in view.

The product has three parts. In the IDE, an agent chats, edits and reviews inside VS Code or a JetBrains IDE. In the terminal, Auggie CLI brings the same agent to any shell, script or CI pipeline. On the web, Cosmos runs cloud agents that work on their own: reviewing every pull request, turning tickets into pull requests, fixing vulnerabilities and responding to incidents.

On 8 October 2026, Harness announced it had acquired Cosmos, the Auggie CLI and the Code Context Engine, along with the team behind them. The product still sells under the Augment Code name, and its pricing page now carries Harness branding. Neither side has said publicly what happens to existing contracts, credits or code indexes, so a buyer should check contract terms before signing.

Augment Code is not a tool for a quick snippet. It is a platform for teams that live in code with millions of lines, where the hard part is knowing what exists, what depends on what, and what will break if you change it.

> **Tip:** Augment Code's value is the index. Give it a full repository, not a single file. The agent is at its best when it can trace a change across modules, tests and docs on its own.

## Features

1. **Context Engine.** Indexes the whole codebase, documentation and dependencies, and updates the index as code changes, so the agent works with live project context.
2. **Coding agent in the IDE.** Chat, plan, edit and review inside VS Code or JetBrains IDEs, with the agent able to run tests and check its own work.
3. **Cosmos cloud agents.** Always-on agents that run loops for code review, ticket to pull request, vulnerability remediation and incident response.
4. **Auggie CLI.** A terminal agent installed with one npm command. It indexes any workspace, edits code, runs shell commands and works in scripts and CI.
5. **Code review loops.** Cosmos reviews pull requests and posts inline findings, with pair review, deep review and pull request risk analysis.
6. **MCP and native tools.** Connects to GitHub, Linear, Notion, Slack, Jira and other tools through MCP and native integrations, so agents can pull tickets and context themselves.

## Use cases

1. **Onboarding into a huge codebase.** A new developer asks the agent how a feature works and gets an answer traced through the real modules, instead of reading for a week.
2. **Legacy refactors.** A team renames a core service across dozens of files, and the agent finds every call site, test and doc that mentions it.
3. **Fixing bugs across files.** A developer describes a bug, and the agent traces it through layers, edits the code and runs the tests.
4. **Reviewing every pull request.** Cosmos reviews each pull request automatically and posts inline findings before a human looks at it.
5. **Turning tickets into pull requests.** A team wires a loop that picks up a Linear or Jira ticket, implements it and opens a pull request for review.
6. **Dependency upgrades.** A team upgrades a framework version, and the agent finds the breaking changes and updates the call sites.
7. **Vulnerability remediation.** A security scan flags a vulnerable library, and an agent loop patches it and opens the pull request.
8. **Incident response.** When an incident fires, an agent gathers logs and code context and drafts the first fix while the team triages.

## Best for

1. **Teams with large codebases.** The Context Engine earns its keep when a repo has millions of lines and deep dependencies.
2. **Platform and backend teams.** Long-lived services with many modules, where a change in one place ripples everywhere.
3. **Teams automating review and triage.** Cosmos loops suit teams that want pull requests reviewed and tickets worked without a human in the loop first.
4. **Terminal-first developers.** Auggie CLI fits developers who live in the shell and want an agent in scripts and CI.

## How to use Augment Code

1. **Sign up on augmentcode.com.** Create an account with a work email, Google, Microsoft or GitHub account, and pick Standard or Business.
2. **Install the extension or the CLI.** Add the Augment Code extension in VS Code or a JetBrains IDE, or install Auggie with npm in your terminal.
3. **Connect a repository.** Point Augment Code at your GitHub or GitLab repo. The Context Engine indexes the codebase, docs and dependencies.
4. **Describe the task in plain words.** Ask a question, or give the agent a task with the files and the outcome you want. It plans first, then edits.
5. **Review the diff and run the tests.** Check the changes the agent made, run the tests it suggests, and merge when you are happy.

## How to get the best results

1. **Let the index finish before you judge it.** The agent is only as good as the index. Give it time to sync a large repo before asking hard questions.
2. **Write guidelines once.** Put your coding rules, naming conventions and test expectations in user guidelines, so every agent run follows them.
3. **Ask for a plan before the code.** For a big change, ask the agent to write the plan first. Review the plan, fix it, then let it code.
4. **Point at the ticket.** Connect Linear or Jira so the agent reads the ticket, the acceptance criteria and the linked pull requests itself.
5. **Watch the usage meter.** Usage is billed at model list price plus a 40 percent fee, so a long agent run on a frontier model costs real money. Pick cheaper models for routine work.

## Prompts to try

These four prompts are ready to paste. Replace the bracketed parts with your own details.

1. **Explain a legacy module.** "Explain what [module name] does, which other modules call it, and what would break if I changed its public API. List the files involved." Good for onboarding into old code.
2. **Plan a refactor.** "Plan a refactor that moves [feature] from [old location] to [new location]. List every file, test and doc that must change, then stop and wait for my approval." Good for big moves.
3. **Fix a bug across layers.** "This error appears when [describe the symptom]: [paste error]. Trace it through the code, find the root cause, fix it, and run the related tests." Good for bugs that span files.
4. **Review a pull request.** "Review this pull request for logic errors, security issues and missing tests. Rank the findings by severity and suggest a fix for each." Good for a second pair of eyes before merge.

## Pros and cons

**Pros:** the deepest codebase context of any coding assistant, with a live index of code, docs and dependencies. Flat team pricing with no per-seat charge. Cloud agents that work while you sleep. A strong CLI for terminal and CI workflows. A wide model menu, including Claude, GPT-6, Gemini and Grok.

**Cons:** no free plan, and usage on top of the flat fee can be hard to predict for heavy users. Inline completions and Next Edit ended on 31 March 2026 for every plan except Enterprise. The Harness acquisition leaves contract continuity unanswered in public. It is overkill for a solo developer or a small project.

## Pricing

Augment Code has no free plan. It sells two flat team plans and a custom one, in US dollars. Prices checked 6 December 2026.

- **Standard, $20 a month.** Flat for a whole team of up to 50 seats, no per-seat charge. Includes $20 of usage every month across models, the Context Engine and compute.
- **Business, $100 a month.** Flat for a whole team of up to 50 seats, no per-seat charge. Includes $100 of usage every month. Same features as Standard, with five times the usage.
- **Enterprise, custom.** Unlimited users, custom usage and top-ups, SSO, OIDC and SCIM, SOC 2 and security reports, CMEK and ISO compliance, data residency options and dedicated support.

Usage beyond the included amount is billed at the model provider's public API list price, plus a 40 percent service fee on model tokens. Cosmos compute costs $0.19 an hour, billed in 5 minute steps. The included usage and any top-ups are pooled across the whole team. Prices changed on 2 November 2026, when Standard dropped from $60 to $20 a month and the old Indie and Max plans were removed.

### Monthly price at a glance

<svg width="100%" height="140" viewBox="0 0 480 140" role="img" aria-label="Bar chart of Augment Code monthly prices: Standard 20 dollars, Business 100 dollars">
<title>Augment Code monthly prices</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">Standard</text>
<rect x="95" y="10" width="60" height="18" fill="#2563eb" />
<text x="161" y="22" font-size="14" fill="#0f1e3d">$20</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">Business</text>
<rect x="95" y="50" width="300" height="18" fill="#7c3aed" />
<text x="401" y="62" font-size="14" fill="#0f1e3d">$100</text>
<text x="0" y="102" font-size="14" fill="#0f1e3d">Enterprise</text>
<rect x="95" y="90" width="4" height="18" fill="#2563eb" />
<text x="105" y="102" font-size="14" fill="#0f1e3d">Custom</text>
<text x="0" y="132" font-size="12" fill="#64748b">Flat monthly price per team, up to 50 seats, checked 6 December 2026. Usage is billed on top.</text>
</svg>

## Responsible use

> **Note:** Augment Code indexes your whole codebase, so your code leaves your machine. Check the data residency and training terms in your plan before you connect a private repo, and never let an agent commit secrets or keys.

Do not let an agent merge its own work without a human review. Agents can introduce subtle bugs, weaken security checks or delete tests that look unused. Review every diff, run the tests, and keep secrets out of prompts and tickets. For regulated work, check the SOC 2 and data residency terms on the Enterprise plan before you sign.

## Augment Code vs alternatives

**Cursor** is the better pick for an individual developer. It is cheaper per person, has inline completions, and feels faster for day-to-day editing. Augment Code wins when the codebase is huge and the team needs shared context and cloud loops.

**GitHub Copilot** is the safe default for teams already on GitHub. It is cheaper per seat and reviews pull requests too, but its context is shallower than Augment Code's index, and it has no equivalent of Cosmos cloud agents.

**Claude Code** is the strongest terminal agent for a single developer, and it runs the same Claude models. Augment Code wins for teams that need a shared index, a pooled usage budget and agents that run without a developer at the keyboard.

### Compare at a glance

| | Augment Code | Cursor | GitHub Copilot | Claude Code |
|---|---|---|---|---|
| Free plan | No | Yes | Yes | No |
| Paid plans from | $20 a month, flat team | $20 a month per user | $10 a month per user | $20 a month (Claude Pro) |
| Best for | Large codebases, teams | Solo developers | GitHub teams | Terminal-first developers |
| Codebase index | Full repo, docs, deps | Project files | Repo, with limits | Working directory |
| Cloud agents | Yes, Cosmos | No | Yes, coding agent | No |
| Inline completions | Enterprise only | Yes | Yes | No |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: Augment Code in action

Two videos, both checked 6 December 2026:

- **This Free AI Coding Assistant Might Destroy Cursor** (YouTube). A hands-on how-to that walks through signing up, installing the extension and using the agent in VS Code. Note the video predates the 2026 pricing change, so its prices are out of date while the page facts are current to 6 December 2026. [Watch on YouTube](https://www.youtube.com/watch?v=RzupEPRF6As)
- **Auggie CLI: This AI Coder CLI is the Real Workhorse** (YouTube). A walkthrough of the Auggie CLI, including install, workspace indexing, the task manager and custom commands. [Watch on YouTube](https://www.youtube.com/watch?v=Tjl8tlVC5YQ)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, pricing, the Context Engine, Cosmos, Auggie CLI, supported models, the Harness acquisition, IDE support, usage billing and small teams.

## Source

Facts and prices checked 6 December 2026 against the Augment Code pricing page and independent roundups dated 17 to 27 November 2026. Re-check on the official site before publishing: https://www.augmentcode.com
