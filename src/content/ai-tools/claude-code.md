---
id: AIT-0029
title: Claude Code
slug: claude-code
description: "Claude Code is Anthropic's agentic coding tool for the terminal. It reads your codebase, edits files, runs tests and opens pull requests."
category: ai-coding-tools
subcategory: ""
topics: [coding, agent, terminal]
entities: [claude-code, anthropic]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: Is Claude Code free?
    a: No. Claude Code is included in every paid Claude plan, from Pro at $20 a month, or $17 a month on annual billing. The Free plan does not include it. You can also pay per token through an API account.
  - q: How much does Claude Code cost?
    a: Pro costs $20 a month, or $17 a month billed annually. Max costs $100 a month for 5x Pro usage. Ultra costs $200 a month for 10x weekly usage and no 5-hour limit.
  - q: What is Claude Code?
    a: Claude Code is Anthropic's agentic coding tool. It runs in your terminal, reads your codebase, edits files, runs commands and tests, and opens pull requests, with your permission.
  - q: How do I install Claude Code?
    a: Install it with the native installer, Homebrew or WinGet, then run claude in a project folder and sign in with a Claude subscription or a Console account.
  - q: What is plan mode?
    a: Plan mode is a read-only mode. Claude Code explores the code and writes a plan, but does not edit any files until you approve the plan.
  - q: What is CLAUDE.md?
    a: CLAUDE.md is a markdown file in your project that Claude Code reads at the start of every session. It holds your project rules, commands and conventions.
  - q: Can Claude Code work in my IDE?
    a: Yes. Claude Code runs in the terminal and works alongside your IDE, and it is also available in the Claude desktop app for Pro, Max, Ultra, Team and Enterprise users.
  - q: Does Claude Code use Git?
    a: Yes. It can read issues, write code, run tests and open pull requests on GitHub and GitLab, and it uses your normal Git commands.
  - q: Is Claude Code safe?
    a: It works inside limits you set. Permission modes, allow and deny rules and hooks decide what runs without your approval. Review every diff before you merge.
  - q: Can I pay per token instead of a subscription?
    a: Yes. With a Claude Console account, Claude Code bills per token at standard API rates. Sonnet 5.5 costs $2 input and $10 output per million tokens.
vendor: Anthropic
officialUrl: https://claude.com/product/claude-code
pricing:
  free: false
  from: 17
  currency: USD
platforms: [macos, windows, linux]
factsCheckedOn: 2026-12-06
alternatives: [github-copilot, cursor, chatgpt]
kind: tool
---

## Summary

Claude Code is Anthropic's agentic coding tool. It runs in your terminal, inside your project folder, and it does the coding work for you: it reads the codebase, edits files, runs commands and tests, and opens pull requests. You set the direction and the permissions, and it does the work. It is included in every paid Claude plan, from Pro at $20 a month, or $17 a month on annual billing. The Free plan does not include it. You can also pay per token through a Claude Console account.

## Key facts

| | |
|---|---|
| What it does | Agentic coding tool for the terminal: reads code, edits files, runs tests |
| Vendor | Anthropic |
| Free plan | No, needs a paid Claude plan or an API account |
| Paid plans from | $17 a month (Pro, annual billing), $20 monthly |
| Current models | Opus 5.5, Sonnet 5.5, Haiku 5.5 |
| Platforms | macOS, Linux, Windows |
| Official site | https://claude.com/product/claude-code |
| Facts checked on | 6 December 2026 |

## What is Claude Code?

Claude Code is a program that gives a Claude model access to your project. You run it from the terminal, and it can read your files, search them, edit them, run your tests and terminal commands, and use Git. It works through a loop: gather context, take action, verify the result. It plans first, asks questions when it is unsure, and checks its own work by running the tests.

It is not a chatbot and it is not an editor. It is an agent that lives in your project folder and works alongside the tools you already use. It runs in the terminal, it works with your IDE without replacing it, and it is also available in the Claude desktop app, on the web and on mobile. The same engine powers every surface, so your project instructions and settings carry over.

Claude Code handles routine work like bug fixes and tests, and larger jobs like refactors and new features that run for hours. You stay the architect. You describe what you want, it plans, writes code, runs tests and opens pull requests, and it surfaces the decisions it needs you to make.

Control is built in. Permission modes, allow and deny rules and hooks decide what runs with or without your approval. In auto mode, safeguards check higher-risk actions before they run and block the ones they flag as risky. You can still review every change before it is committed, and you should.

> **Tip:** Before you ask Claude Code to write anything, ask it to explain the codebase first. A short explanation tells you whether it understands the project, and it costs far less than a wrong refactor.

## Features

1. **Agentic coding loop.** Claude Code gathers context, takes action and verifies the result, running tests and fixing failures until the job is done.
2. **Plan mode.** A read-only mode that explores the code and writes a plan, but edits nothing until you approve it.
3. **CLAUDE.md project memory.** A markdown file in your project that Claude Code reads at the start of every session, holding your rules, commands and conventions.
4. **Subagents.** Helper agents that take on research or side jobs in parallel, keeping your main session clear.
5. **Permissions and hooks.** Permission modes, allow and deny rules and hooks decide what runs without asking, so you control the agent.
6. **Git and pull request workflow.** Claude Code works with GitHub and GitLab, reads issues, writes code, runs tests and opens pull requests.

## Use cases

1. **Fixing a bug.** A developer hands Claude Code a bug report, and it reproduces the fault, traces the cause, fixes it and runs the tests.
2. **Building a feature.** A developer describes a new endpoint in plain words, and Claude Code writes the code, the tests and the docs.
3. **Refactoring a module.** A team splits a large service into smaller files, with Claude Code doing the mechanical moves and the developer reviewing each diff.
4. **Onboarding to a codebase.** A new hire asks Claude Code to map a large project and explain how the parts connect, in a few seconds.
5. **Turning issues into PRs.** A maintainer points Claude Code at a GitHub issue, and it writes the fix, runs the tests and opens a pull request.
6. **Running a migration.** A developer asks for a multi-hour database migration, and Claude Code follows the imports, runs the tests and keeps going when something breaks.
7. **Automating in CI.** A team runs Claude Code with an API key in scripts and CI, paying per token for work that needs no human in the loop.
8. **Reviewing code.** A developer asks Claude Code to review a pull request and list the risks, the missing tests and the unclear parts.

## Best for

1. **Developers who live in the terminal.** The agent works where the code lives, with no new editor to learn.
2. **Teams doing long refactors.** Plan mode, subagents and multi-hour sessions suit work that takes days, not minutes.
3. **Solo developers.** One person can run several agents at once and keep building while the agents work.
4. **Automation and CI.** An API account lets Claude Code run in scripts and pipelines, paying only for the tokens it uses.

## How to use Claude Code

1. **Install it.** Use the native installer, Homebrew or WinGet. You need Node.js for the npm install, or use the native installer which keeps itself updated.
2. **Open a project folder.** Change into the folder in your terminal and type claude. On first use, sign in with a Claude subscription, a Console account or a supported cloud provider.
3. **Ask a question first.** Start with "Explain this codebase to me" and read the answer. Do not ask for code until you trust its understanding.
4. **Give it one job.** Describe the change, the files it touches and what done looks like. Use plan mode for big changes, so you approve the plan before it edits anything.
5. **Review the diff and run the tests.** Read every change, run the tests yourself and commit only what is right. Use /rewind to undo a session that went wrong.

## How to get the best results

1. **Write a lean CLAUDE.md.** Run /init once, then keep the file short: the build and test commands, the code style and the rules that matter. A long file wastes context on every session.
2. **Plan before it codes.** Use plan mode for anything bigger than a small fix. A plan you approved is cheaper than a refactor you must undo.
3. **Give one clear job per message.** Long lists of unrelated tasks in one message get a weaker answer. Break the work into steps and check each one.
4. **Watch the context meter.** Use /context and /compact when a session gets long. A session past half a million tokens gets worse, so start fresh for a new job.
5. **Check usage with /usage.** Type /usage to see what a session cost. On the API it shows token use and the estimated cost, so there are no surprises.

## Prompts to try

These three prompts are ready to paste into Claude Code. Replace the bracketed parts with your own details.

1. **Explain the codebase.** "Explain this codebase to me: what it does, how it is organized, and where the payment logic lives." Good for a first session in a project you do not know.
2. **Add a guarded feature.** "Add a rate limit to the login endpoint: 5 tries per 15 minutes per IP, then a clear error message. Run the tests after." Good for a small, testable change with a clear done state.
3. **Refactor safely.** "Refactor the user service into smaller modules, one file per concern, without changing any public function names." Good for seeing plan mode and careful editing in action.

## Pros and cons

**Pros:** a real agent that plans, codes, tests and opens pull requests, not just a chat panel. Plan mode and CLAUDE.md make long work safe and repeatable. It works in the terminal, the IDE, the desktop app and CI. Subagents and MCP servers extend it to your whole stack.

**Cons:** there is no free tier, so the cheapest entry is Pro at $20 a month. Usage limits are shared with your Claude chats, so a long coding session can use up your allowance. API costs can climb on long sessions, and a session that runs for hours uses a lot of context. It needs terminal comfort, so it suits developers more than beginners.

## Pricing

Claude Code is not sold separately. It comes with a Claude plan, or you pay per token through an API account. Prices checked 6 December 2026 on claude.com/pricing.

- **Free, $0.** Chat only. Claude Code is not included.
- **Pro, $20 a month.** Or $17 a month billed annually, $200 up front. Base usage, shared with your chats. The cheapest fixed-price way in.
- **Max, $100 a month.** 5x Pro usage every 5 hours and every week, plus $100 a month in API credits.
- **Ultra, $200 a month.** 10x Pro weekly usage, no 5-hour limit on verified accounts, plus $200 a month in API credits.
- **Team, $20 to $25 per standard seat.** Premium seats cost $100 to $125 and get 5x the standard usage.
- **Enterprise, $20 per seat a month.** Billed annually, plus usage at API rates.
- **API (Console), pay per token.** Sonnet 5.5 costs $2 input and $10 output per million tokens. Opus 5.5 costs $4 and $20. Haiku 5.5 costs $0.10 and $0.50. Anthropic reports an average of about $13 per developer per active day across enterprise deployments.

### Monthly price at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of Claude Code monthly prices: Pro 20 dollars, Max 100 dollars, Ultra 200 dollars">
<title>Claude Code monthly prices</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">Pro</text>
<rect x="70" y="10" width="30" height="18" fill="#2563eb" />
<text x="106" y="22" font-size="14" fill="#0f1e3d">$20</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">Max</text>
<rect x="70" y="50" width="150" height="18" fill="#2563eb" />
<text x="226" y="62" font-size="14" fill="#0f1e3d">$100</text>
<text x="0" y="102" font-size="14" fill="#0f1e3d">Ultra</text>
<rect x="70" y="90" width="300" height="18" fill="#7c3aed" />
<text x="376" y="102" font-size="14" fill="#0f1e3d">$200</text>
<text x="0" y="170" font-size="12" fill="#64748b">Monthly prices in US dollars, checked 6 December 2026. Pro is $17 a month on annual billing.</text>
</svg>

## Responsible use

> **Note:** Claude Code shares your plan's usage limits with your chats, so a long agent session can use up your allowance. On the API, every token is billed. Check /usage during a long session, and set a spending limit on your Console workspace before you automate anything.

Review every diff before you merge it. An agent can introduce a bug, delete a file or run a command you did not expect. Never let it work on production data without a backup, and never paste secrets or customer data into a session. Keep permission modes tight on unfamiliar code, and use plan mode for anything that touches payments, auth or user data. For security-critical changes, a human review is not optional.

## Claude Code vs alternatives

**GitHub Copilot** works inside the editors you already use and suits developers who want the full GitHub loop, with completions, chat, agents and code review in one place. Claude Code suits developers who want the agent in the terminal, with plan mode and long multi-hour sessions.

**Cursor** is an AI-first editor with agent coding, Tab autocomplete and PR review, and it suits developers who want one editor for agent work. Claude Code suits developers who want to keep their own editor and run the agent from the terminal instead.

**ChatGPT** is a general assistant with Codex for coding work across a project. It is the better choice for open-ended work that mixes writing, research and coding. Claude Code is the better choice when the work is deep, long and lives in one codebase.

### Compare at a glance

| | Claude Code | GitHub Copilot | Cursor | ChatGPT |
|---|---|---|---|---|
| Free plan | No, needs a paid plan or API | Yes | Yes | Yes |
| Paid plans from | $20 a month (Pro) | $10 a month (Pro) | $8 a month (Plus) | $8 a month (Go) |
| Best for | Long agent sessions in the terminal | Many editors, full GitHub loop | Agent coding in one editor | Everyday work, drafting, coding |
| Coding agent | Built in (agentic coding) | Agent mode, cloud agent | Agent, Plan Mode, Cloud agents | Codex |
| Image creation | No | Not stated | Not stated | Yes |
| Web search | Not stated | Not stated | Not stated | Yes |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: Claude Code in action

Two videos, both checked 6 December 2026:

- **Claude Code for Beginners: Everything You Need in 10 Minutes (2026)** (YouTube). From zero to productive in ten minutes: install, first session, CLAUDE.md, plan mode and the commands that matter. [Watch on YouTube](https://www.youtube.com/watch?v=zXYQFO4wgvw)
- **Install Claude Code in 5 Minutes (Full Beginner Guide)** (YouTube, Digital Genie). A step-by-step install on Mac, Linux and Windows, with the two traps that stop beginners and how to fix them. [Watch on YouTube](https://www.youtube.com/watch?v=1byUTuMDaKk)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, the price, what Claude Code is, install, plan mode, CLAUDE.md, IDEs, Git, safety and pay per token.

## Source

Facts and prices checked 6 December 2026 against the official Claude pricing page at https://claude.com/pricing and the official Claude Code product page at https://claude.com/product/claude-code. Re-check on the official site before publishing: https://claude.com/product/claude-code
