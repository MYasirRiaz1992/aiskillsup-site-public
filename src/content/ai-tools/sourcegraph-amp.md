---
id: AIT-0352
title: Sourcegraph Amp
slug: sourcegraph-amp
description: "Amp is an AI coding agent for the terminal, editor and cloud orbs, using models you already pay for. Free Hobby tier, paid plans from $20 a month."
category: ai-coding-tools
subcategory: ""
topics: [coding-agent, ai-coding, developer-tools, cli]
entities: [amp, sourcegraph-amp, sourcegraph]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: "What is Sourcegraph Amp?"
    a: "Amp is an AI coding agent that reads your code, edits files and runs commands for you. It runs in the terminal, in your editor and in cloud machines called orbs. It began inside Sourcegraph and became a separate company, Amp Frontier Corporation, on 2 December 2025."
  - q: "Is Amp free?"
    a: "Yes, the Hobby tier is free. You get every feature and use your own ChatGPT or Claude subscription or API keys, paying as you go only for Amp-hosted cloud machines. Megawatt costs $20 a month and includes 45,000 minutes of hosted orbs."
  - q: "How much does Amp cost?"
    a: "Hobby is free, Megawatt is $20 a month, Gigawatt is $200 a month and Teams costs nothing extra. Enterprise is custom. Students and teachers get Megawatt for $10 a month."
  - q: "What are orbs in Amp?"
    a: "Orbs are cloud machines, one per thread, that keep working after you close your laptop. You can check them from a browser, terminal or phone. Pay-as-you-go orbs cost $0.08 an hour for the smallest size up to $2.13 an hour for the largest."
  - q: "Which models does Amp use?"
    a: "Amp routes work across several frontier models and lets you bill each to the subscription or key you already pay for: a ChatGPT plan for OpenAI models, a Claude plan for Claude models, and Grok too. There are no Amp token fees when you bring your own access."
  - q: "Does Amp work in VS Code?"
    a: "Yes. Amp installs into VS Code and its derivatives such as Cursor, and it also runs as a CLI in the terminal, on the web and in apps for Mac, iPhone and Android."
  - q: "What is the difference between Amp and Claude Code?"
    a: "Amp is multi-model and runs in cloud orbs that keep working after you close your laptop. Claude Code is Claude only and runs on your own machine. Amp suits developers who want several models and async cloud work."
  - q: "Can Amp work while I am away?"
    a: "Yes. An orb keeps working after you close your laptop, and you can check progress from the web or your phone. That is the point of orbs: the agent works while you do other things."
  - q: "What is AGENTS.md in Amp?"
    a: "AGENTS.md is a file you put in your project with instructions for the agent: how the project is structured, which commands to run and what style to follow. Amp reads it on every thread."
  - q: "Is Amp still part of Sourcegraph?"
    a: "No. Amp spun out of Sourcegraph on 2 December 2025 and is now Amp Frontier Corporation, an independent agent research lab. Older pages that call it Sourcegraph Amp are out of date, and the npm package moved from @sourcegraph/amp to @ampcode/cli in May 2026."
vendor: Amp
officialUrl: https://ampcode.com
pricing:
  free: true
  from: 20
  currency: USD
platforms: [web, ios, android, macos, windows, linux]
factsCheckedOn: 2026-12-06
alternatives: [cursor, claude-code, github-copilot]
kind: tool
---


## Summary

Amp is an AI coding agent that reads your code, edits files and runs commands for you. It works in the terminal, in your editor and in cloud machines called orbs, and it routes work across several frontier models using the subscriptions you already pay for. The Hobby tier is free, and paid plans start at $20 a month.

## Key facts

| | |
|---|---|
| What it does | AI coding agent that implements features, fixes bugs and refactors code in the terminal, editor and cloud |
| Vendor | Amp (Amp Frontier Corporation, spun out of Sourcegraph on 2 December 2025) |
| Free plan | Yes, Hobby tier with your own model subscriptions or keys |
| Paid plans from | $20 a month (Megawatt) |
| Current plans | Hobby, Megawatt, Gigawatt, Teams, Enterprise |
| Platforms | Web, terminal on macOS, Linux and Windows, iOS, Android |
| Official site | https://ampcode.com |
| Facts checked on | 6 December 2026 |

## What is Sourcegraph Amp?

Amp is a coding agent built by Sourcegraph and spun out as a separate company, Amp Frontier Corporation, on 2 December 2025. It calls itself an independent agent research lab. Older pages that call it Sourcegraph Amp are out of date, and the npm package moved from @sourcegraph/amp to @ampcode/cli in May 2026.

The agent is opinionated and multi-model. It routes each task to the frontier model best suited for it, and it lets you bill each model to the subscription or key you already pay for: a ChatGPT plan for OpenAI models, a Claude plan for Claude models, and Grok too. Since 13 September 2026, Amp charges no token fee and no markup when you bring your own model access. You pay Amp for hosted compute, not for the agent.

Amp runs in three places: a terminal UI built from scratch, an editor panel in VS Code and its derivatives, and cloud machines called orbs, one per thread, that keep working after you close your laptop. You can check an orb from the web, the terminal or your phone.

> **Tip:** Put an AGENTS.md file in your project before you ask Amp for anything big. A short file that explains the structure, the commands and the style saves you from reviewing the same mistakes on every thread.

## Features

1. **Multi-model routing.** Amp uses several frontier models, each for what it does best, and shows which subscription, key or credit balance each model bills.
2. **Orbs.** Cloud machines, one per thread, that keep working after you close your laptop. Pay-as-you-go orbs cost $0.08 an hour for the smallest size up to $2.13 an hour for the largest.
3. **Terminal, editor and web.** Run Amp from the terminal, from an editor panel in VS Code or Cursor, or from the web and mobile apps.
4. **Subagents.** Specialised subagents handle codebase search, deep reasoning and refactoring, so the main agent can focus on the task.
5. **AGENTS.md and skills.** Guide the agent with project instructions in AGENTS.md, custom commands and skills, so it follows your conventions on every thread.
6. **Durable threads and team sharing.** Threads persist across sessions, and teams can share threads, pooled credits and billing, with SSO on Teams at no extra charge.

## Use cases

1. **Implementing a feature.** A developer describes a feature in plain words, and Amp plans it, writes the code, runs the tests and opens a diff for review.
2. **Fixing a bug.** A developer pastes an error message, and Amp finds the cause in the codebase, fixes it and explains what went wrong.
3. **Refactoring code.** A developer asks Amp to split a large file into modules, and it restructures the code while keeping the tests green.
4. **Reviewing a diff.** A developer asks Amp to review a pull request, and it flags risky changes, missing tests and style problems before a human looks.
5. **Writing tests.** A developer asks for tests for a new function, and Amp writes them, runs them and fixes the failures it finds.
6. **Documenting a project.** A developer asks Amp to write a README from the code, and it documents the setup, commands and structure.
7. **Running agents in parallel.** A developer starts several orbs on separate tasks, and each one works in its own cloud machine while the developer reviews the finished diffs.
8. **Checking work from a phone.** A developer starts a long task, closes the laptop and checks progress from the Amp mobile app on the way home.

## Best for

1. **Solo developers.** The free Hobby tier gives every feature, and you only pay for cloud compute when you use it.
2. **Small teams.** Teams cost nothing extra, members pick their own tier, and shared threads and pooled credits keep everyone in sync.
3. **Open-source contributors.** Amp works well on unfamiliar codebases, with subagents that search and explain the code before changing it.
4. **Power users.** Developers who want several models, async cloud work and fine control over how the agent behaves.

## How to use Sourcegraph Amp

1. **Install Amp.** On macOS, Linux or Windows, run the installer with `curl -fsSL https://ampcode.com/install.sh | bash`, or install the VS Code extension.
2. **Sign in.** Run `amp` in your project folder and sign in. Add your ChatGPT or Claude subscription, or your own API keys.
3. **Add an AGENTS.md file.** Write a short file that explains the project structure, the commands to run and the style to follow.
4. **Describe the task.** Ask in plain words, such as "Add a login page with email and password, using the existing auth module." Mention files with @ to give context.
5. **Review the diff.** Amp streams its diffs as it works. Review each change, run the tests and accept what is right before you commit.

## How to get the best results

1. **Give one clear job per thread.** A thread that does one thing well beats a thread that tries to do five things at once.
2. **Point Amp at the code.** Mention the files and folders that matter with @, so the agent does not guess from the whole codebase.
3. **Let the subagents search first.** Ask Amp to explore the codebase before it changes anything, so it understands the patterns in use.
4. **Review every diff.** Never merge code you have not read. Amp is fast, but it can misunderstand a requirement and build the wrong thing well.
5. **Use orbs for long tasks.** Start a long task in an orb and let it run in the cloud, instead of blocking your own machine for an hour.

## Prompts to try

These four prompts are ready to paste into Amp. Replace the bracketed parts with your own details.

1. **Add a feature.** "Add a [feature name] to this project. First explore the codebase and explain your plan, then implement it, run the tests and list what you changed." Good for a first task with Amp.
2. **Fix a bug.** "This [function or endpoint] returns the wrong result when [describe the case]. Find the cause, fix it and add a test that covers the case." Good for a fast fix.
3. **Refactor safely.** "Split [file name] into smaller modules without changing behaviour. Keep all existing tests passing and explain the new structure." Good for cleaning up a large file.
4. **Review my code.** "Review the changes in this thread for bugs, security problems and missing tests. List each issue with the file and line, and suggest a fix." Good before a pull request.

## Pros and cons

**Pros:** the agent itself is free on Hobby with your own model access, multi-model routing with no Amp token fees, orbs keep working after you close your laptop, strong terminal and editor experience, teams cost nothing extra, students and teachers get Megawatt for $10 a month.

**Cons:** the plan structure changed twice in 2026, so it is hard to trust it will stay still, the Gigawatt price is hidden behind a tab on the pricing page, you still pay for model use through your own subscriptions or Amp credits, cloud orbs add a cost on top of model costs, and the product is young and changes fast.

## Pricing

Amp charges for hosted compute, not for the agent. Prices in US dollars, checked 6 December 2026.

- **Hobby, $0.** Every feature, your ChatGPT, Claude or Grok subscriptions, your own API keys, unlimited runners and self-hosted orbs. Amp-hosted orbs are pay as you go.
- **Megawatt, $20 a month ($10 for students and teachers).** 45,000 minutes of Amp-hosted orbs, included Amp credits and your own domains for portals. Megawatt has cost $20 a month since subscriptions launched on 18 July 2026.
- **Megawatt 50, $50 a month.** 2.5 times the included agent and orb usage of Megawatt. It shows only after you sign in.
- **Gigawatt, $200 a month.** 480,000 minutes of Amp-hosted orbs and access to the largest orb size. The price is taken from the July and September 2026 snapshots of the pricing page, so check the current price on Amp's site.
- **Teams, no extra charge.** Members pick their own tier, with shared threads, pooled credits, SSO and shared billing.
- **Enterprise, custom.** Pooled credits with no seats, directory sync, audit logs, spend limits and MCP access controls.

Pay-as-you-go orbs cost $0.08 an hour for the smallest size (1 CPU, 2 GB) up to $2.13 an hour for the largest (16 CPUs, 44 GB). Model use not covered by your own subscriptions or keys is paid in Amp credits at the providers' API prices, with no markup for individuals.

### Monthly price at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of Amp monthly prices: Hobby 0 dollars, Megawatt 20 dollars, Gigawatt 200 dollars">
<title>Amp monthly prices</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">Hobby</text>
<rect x="80" y="10" width="4" height="18" fill="#2563eb" />
<text x="90" y="22" font-size="14" fill="#0f1e3d">$0</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">Megawatt</text>
<rect x="80" y="50" width="30" height="18" fill="#2563eb" />
<text x="116" y="62" font-size="14" fill="#0f1e3d">$20</text>
<text x="0" y="102" font-size="14" fill="#0f1e3d">Gigawatt</text>
<rect x="80" y="90" width="300" height="18" fill="#7c3aed" />
<text x="386" y="102" font-size="14" fill="#0f1e3d">$200</text>
<text x="0" y="140" font-size="14" fill="#0f1e3d">Students</text>
<text x="80" y="140" font-size="14" fill="#0f1e3d">Megawatt $10 a month for students and teachers</text>
<text x="0" y="170" font-size="12" fill="#64748b">Monthly price in US dollars, checked 6 December 2026. Model use is extra unless you bring your own access.</text>
</svg>

## Responsible use

> **Note:** Amp can read your code and run commands on your machine. Review every diff before you commit, and never let it run with credentials or production access it does not need.

Do not paste API keys, passwords or private customer data into a prompt, and do not let the agent commit code you have not read. Check the tests it writes, because a test that passes for the wrong reason is worse than no test. For work code, check your employer's rules on AI coding tools and on sending code to third-party models.

## Sourcegraph Amp vs alternatives

**Cursor** is an AI code editor with the agent built into the editor itself. It is better for developers who want to stay in one editor all day. Amp is better for async work in cloud orbs and for using several models.

**Claude Code** is Anthropic's coding agent, Claude only, running on your own machine. It is better for developers who are happy with Claude alone and want a simple setup. Amp is better when you want several models and cloud orbs.

**GitHub Copilot** is the most widely used AI coding assistant, built into GitHub and VS Code. It is better for teams that already live in GitHub. Amp is better for agentic work that runs on its own in the cloud.

### Compare at a glance

| | Amp | Cursor | Claude Code | GitHub Copilot |
|---|---|---|---|---|
| Free plan | Yes, Hobby | Yes, limited | No, Pro only | Yes, limited |
| Paid plans from | $20 a month | $20 a month | $20 a month | $10 a month |
| Best for | Multi-model, cloud orbs | In-editor agent | Claude-only coding | GitHub teams |
| Cloud agents | Yes, orbs | Yes, background agents | No, local only | Yes, coding agent |
| Models | Several, your subscriptions | Several, own plans | Claude only | Several, own plans |
| Works in terminal | Yes | Yes | Yes | Yes |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: Sourcegraph Amp in action

Two videos, both checked 6 December 2026:

- **Amp Code: Next Generation AI Coding** (YouTube, Beyang Liu). The Amp team explains the multi-model agent, subagents and the terminal UI, with a live demo. [Watch on YouTube](https://www.youtube.com/watch?v=gvIAkmZUEZY)
- **Amp Code Deep Dive and Talk** (YouTube, Isaac Flath). A real task built with Amp from setup to finished docs, plus an interview with Sourcegraph CEO Quinn Slack. Note that this video is from July 2025, when Amp still offered a $10 free tier, so its prices are out of date while the page facts are current to 6 December 2026. [Watch on YouTube](https://www.youtube.com/watch?v=rWGGPJSnxI0)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering what Amp is, the free tier, pricing, orbs, models, VS Code, Claude Code, working while away, AGENTS.md and the Sourcegraph spin-out.

## Source

Facts and prices checked 6 December 2026 against ampcode.com and its pricing page as reported by independent reviews dated November 2026. Re-check on the official site before publishing: https://ampcode.com
