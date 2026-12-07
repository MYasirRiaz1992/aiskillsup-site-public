---
id: AIT-0047
title: Warp
slug: warp
description: "Warp is a modern terminal with an AI coding agent built in. The terminal is free, the agent runs on your own API key or a paid plan from $20 a month."
category: ai-coding-tools
subcategory: ""
topics: [coding, terminal, agent]
entities: [warp]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: Is Warp free?
    a: "Yes. The Warp terminal is free, with the core terminal, blocks and the Agent CLI. The AI agent needs a paid plan, purchased usage, or your own API key."
  - q: How much does Warp cost?
    a: "Warp Build costs $20 a month, or $18 a month billed annually, and includes $20 of agent usage. Max costs $200 a month, and Business costs $50 per user a month."
  - q: What is Warp?
    a: "Warp is a modern terminal for macOS, Linux and Windows with an AI coding agent built in. Warp 2.0 turned it into an Agentic Development Environment with code, agents, terminal and Drive in one app."
  - q: What is the Warp Agent?
    a: "The Warp Agent is an AI coding agent inside the terminal. You describe a goal in plain words, and it plans the steps, runs commands, edits code and reports back."
  - q: Can I use Warp with my own API key?
    a: "Yes. On any plan, including Free, you can connect an OpenAI, Anthropic or Google API key, a SuperGrok subscription, or an OpenAI-compatible endpoint, and the provider bills you directly."
  - q: What are Warp Blocks?
    a: "A Block is one command and its output, grouped together. Blocks are searchable, shareable and easy to copy, which makes the terminal feel like an editor."
  - q: Is Warp open source?
    a: "The Warp client is open source under the AGPL v3 licence since 28 April 2026, published at github.com/warpdotdev/warp."
  - q: What shells does Warp work with?
    a: "Warp works with zsh, bash, fish and other common shells. It detects your shell on first launch, and your existing scripts and configs keep working."
  - q: Does Warp need an account?
    a: "Yes. Warp asks you to sign in with GitHub or email on first launch, and AI features need that account."
  - q: How is Warp different from Cursor?
    a: "Cursor is an AI code editor. Warp is a terminal first, with the agent living where your commands run, so it fits developers who live in the shell."
vendor: Warp
officialUrl: https://www.warp.dev
pricing:
  free: true
  from: 20
  currency: USD
platforms: [macos, windows, linux]
factsCheckedOn: 2026-12-06
alternatives: [cursor, github-copilot, claude-code]
kind: tool
---


## Summary

Warp is a modern terminal for macOS, Linux and Windows with an AI coding agent built in. Every command becomes a block you can search, share and reuse, and the agent turns plain words into commands and multi-step coding work. The terminal is free, and the agent runs on your own API key or a paid plan from $20 a month.

## Key facts

| | |
|---|---|
| What it does | Modern terminal with an AI coding agent built in |
| Vendor | Warp |
| Free plan | Yes, full terminal with no included agent usage |
| Paid plans from | $20 a month (Build), Max $200, Business $50 per user |
| Current version | Warp 2.0, Agentic Development Environment, launched June 2025 |
| Platforms | macOS, Windows, Linux |
| Official site | https://www.warp.dev |
| Facts checked on | 6 December 2026 |

## What is Warp?

Warp is a terminal that works like a modern app. It is built in Rust for speed, and it replaces the plain shell window with a block-based interface. Every command you run produces a Block, a self-contained unit of input and output. Blocks are searchable, so you can find a command you ran last week, and shareable, so you can send one to a teammate.

Warp 2.0, launched in June 2025, turned Warp from a smart terminal into what Warp calls an Agentic Development Environment. Four capabilities sit in one app: Code, Agents, Terminal and Drive. The Warp Agent takes a goal in plain words and works through it, running commands, editing code and reporting back. You can run several agents at the same time and watch them in one dashboard.

Warp is not an IDE and it is not a chatbot. It is the terminal, with the agent living where your commands already run. That matters, because the agent sees the same output you see: logs, test results and error messages, right in the shell.

The Warp client is open source under the AGPL v3 licence since 28 April 2026. Warp asks you to sign in with GitHub or email on first launch, and AI features need that account.

> **Tip:** Try the Free plan with your own API key first. Connect an OpenAI, Anthropic or Google key and you can use the Warp Agent without paying Warp anything, which is the cheapest way to learn whether the agent fits your work.

## Features

1. **Blocks.** Every command and its output form a block. Blocks are searchable, copyable and shareable, and you can jump back to any earlier command in seconds.
2. **Warp Agent.** An AI agent that turns plain words into commands and multi-step tasks, runs them, and shows you each step before it acts on important changes.
3. **Warp Agent CLI.** The agent from the command line, so you can use Warp's AI without leaving the shell you already use.
4. **Warp Code.** A set of features that take agent-written code from a prompt to production, with review and approval of each diff before it lands.
5. **Warp Drive.** A shared space for prompts, workflows and agent sessions, so a team can reuse what works instead of starting from scratch.
6. **Workflows.** Saved commands and command sequences you can run again with one click, or share with your team through Warp Drive.

## Use cases

1. **Finding a command you forgot.** A developer types what they want in plain words, such as finding files over 100 MB, and Warp returns the exact command to run.
2. **Debugging a failing build.** A developer pastes the error into the agent, and it reads the logs, finds the cause and suggests the fix.
3. **Setting up a project.** A developer asks the agent to set up a Python virtual environment and install the packages, and it proposes the steps and runs them.
4. **Running several tasks at once.** A developer starts three agents in parallel, one on a feature, one on a code review and one on logs, and watches them in one dashboard.
5. **Repeating a deploy.** A team saves a deploy sequence as a workflow, and any member can run it the same way every time.
6. **Learning a new codebase.** A developer asks the agent to explain how a feature is implemented, and it walks through the code and shows the files that matter.
7. **Sharing terminal knowledge.** A team keeps common commands and runbooks in Warp Drive, so a new hire can find them without asking around.
8. **Working on a server.** A developer uses Warp's terminal on a remote machine, with the same blocks, history and agent as on their own laptop.

## Best for

1. **Terminal-first developers.** If you live in the shell, Warp puts the agent where you already work, instead of making you switch to an editor.
2. **DevOps and platform engineers.** Logs, deploys, servers and scripts are terminal work, and Warp's agent reads the output directly.
3. **Developers learning the command line.** The agent explains commands in plain words, so a beginner learns the shell while getting work done.
4. **Small teams.** Warp Drive and shared workflows keep a team's terminal knowledge in one place, and Business adds team controls for up to 25 seats.

## How to use Warp

1. **Download Warp from warp.dev.** The site detects your operating system. Install it like any app, or with Homebrew on macOS.
2. **Sign in.** Open Warp and sign in with GitHub or email. Pick your default shell when it asks, such as zsh, bash or fish.
3. **Run a command as a block.** Type a command as usual. Warp groups the input and output into a block you can search and share later.
4. **Ask the agent in plain words.** Press the AI input bar and describe what you want, such as "find all files over 100 MB in this folder". Read the command it proposes before you run it.
5. **Save what works.** Turn a command you will reuse into a workflow, and share it with your team through Warp Drive.

## How to get the best results

1. **Read the command before you run it.** The agent proposes a command, and you can edit it first. A quick read catches a wrong folder or a destructive flag.
2. **Give it one job at a time.** "Set up a virtual environment and install requests" works better than a long list of unrelated tasks in one message.
3. **Use your own key on the Free plan.** If you already pay a model provider, connect your key and skip Warp's usage meter while you learn the agent.
4. **Save workflows for repeated work.** Any command you run twice a month is worth saving as a workflow, so the next run takes one click.
5. **Watch the usage meter.** Agent usage is priced in dollars at API rates, and bigger models burn the allowance faster. Pick a smaller model for routine tasks.

## Prompts to try

These three prompts are ready to paste into the Warp Agent. Replace the bracketed parts with your own details.

1. **Find large files.** "Find all files over 100 MB in [folder] and list them with their sizes, largest first." Good for cleaning up disk space fast.
2. **Explain an error.** "This command failed with the error below. Explain the cause in plain words and give me the fixed command: [paste the error]." Good for errors you have not seen before.
3. **Set up a project.** "Set up a Python virtual environment in [folder], install [packages], and check that the tests run." Good for starting a new project without typing each step.

## Pros and cons

**Pros:** a fast, modern terminal that is genuinely free, an agent that reads real terminal output, bring-your-own-key on every plan including Free, an open source client, and parallel agents with a shared team drive.

**Cons:** the Free plan includes no agent usage, so you need a key or a paid plan to use the agent. Agent usage is metered in dollars, so costs are hard to predict before you run a task. Warp needs an account and a sign-in, which does not suit air-gapped work. Top-ups on the Free plan cost 20 percent more than on paid plans.

## Pricing

Warp has a free plan and four paid tiers, in US dollars. Prices checked 6 December 2026 on warp.dev/pricing.

- **Free, $0.** The full modern terminal, with blocks, the Agent CLI and limited cloud agents and Warp Drive. No monthly agent usage is included, but you can bring your own API key or buy extra usage.
- **Build, $20 a month, or $18 a month billed annually.** Everything in Free, plus $20 of agent usage each month at API rates, full agent access across frontier and open models, and unlimited cloud conversation storage.
- **Max, $200 a month, or $180 a month billed annually.** Everything in Build, plus $200 of agent usage each month, for heavy agent and cloud agent use.
- **Business, $50 per user a month, or $45 billed annually.** Everything in Max for teams of up to 25 seats, with $20 of usage per seat each month, single sign-on and team controls.
- **Enterprise, custom.** A shared usage pool, self-hosted cloud agents, unlimited seats and your own cloud, priced by contract.

Agent usage is priced in dollars at the model's API rate. Paid plans draw from the included monthly allowance first, then from purchased usage.

### Monthly price at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of Warp monthly prices: Free 0 dollars, Build 20 dollars, Business 50 dollars, Max 200 dollars">
<title>Warp monthly prices</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">Free</text>
<rect x="70" y="10" width="4" height="18" fill="#2563eb" />
<text x="80" y="22" font-size="14" fill="#0f1e3d">$0</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">Build</text>
<rect x="70" y="50" width="30" height="18" fill="#2563eb" />
<text x="106" y="62" font-size="14" fill="#0f1e3d">$20</text>
<text x="0" y="102" font-size="14" fill="#0f1e3d">Business</text>
<rect x="70" y="90" width="75" height="18" fill="#2563eb" />
<text x="151" y="102" font-size="14" fill="#0f1e3d">$50</text>
<text x="0" y="142" font-size="14" fill="#0f1e3d">Max</text>
<rect x="70" y="130" width="300" height="18" fill="#7c3aed" />
<text x="376" y="142" font-size="14" fill="#0f1e3d">$200</text>
<text x="0" y="170" font-size="12" fill="#64748b">Monthly price in US dollars, checked 6 December 2026. Business is $50 per user per month.</text>
</svg>

## Responsible use

> **Note:** The agent runs commands on your machine, so read every command it proposes before you run it. Never let it run a command that deletes files, changes permissions or touches production unless you checked it first.

Do not run agent commands on a production server without a backup and a plan to undo the change. Do not paste secrets, API keys or customer data into the agent. Check the data policy if you work in a strict-privacy environment, because Warp needs an account and sends agent requests to its cloud. The agent can suggest a wrong command with confidence, so treat its output as a draft, not a fact.

## Warp vs alternatives

**Cursor** is an AI-first code editor with an agent that plans, writes and tests code in your project. It is the better pick if you want to stay in an editor. Warp is the better pick if your work lives in the terminal, because the agent runs where your commands run.

**GitHub Copilot** is the assistant inside your editor and inside GitHub, with completions as you type and an agent mode for larger tasks. Warp is different in kind: it is a terminal with an agent, not an editor, so it fits command line work like deploys, logs and servers.

**Claude Code** is Anthropic's terminal agent. It reads your codebase, edits files, runs tests and opens pull requests from the command line. Warp adds a full modern terminal, blocks, a shared drive and parallel agents around a similar agent idea, while Claude Code stays a focused coding tool.

### Compare at a glance

| | Warp | Cursor | GitHub Copilot | Claude Code |
|---|---|---|---|---|
| Free plan | Yes | Yes | Yes | No, needs a paid Claude plan or API account |
| Paid plans from | $20 a month (Build) | $8 a month (Plus) | $10 a month (Pro) | $17 a month (Pro, annual billing) |
| Best for | Terminal-first developers | Agent coding in one editor | Coding inside GitHub and VS Code | Terminal coding with Claude |
| Coding agent | Warp Agent | Agent mode | Agent mode | Itself, a terminal agent |
| Image creation | No | Not stated | Not stated | No |
| Web search | Not stated | Not stated | Not stated | Not stated |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: Warp in action

Two videos, both checked 6 December 2026:

- **Introducing Warp 2.0: The Agentic Development Environment** (YouTube, Warp). Founder and CEO Zach Lloyd introduces the four parts of Warp 2.0: Code, Agents, Terminal and Drive. [Watch on YouTube](https://www.youtube.com/watch?v=k9BRhSbVSpI)
- **The Future of Development: Introducing Warp 2.0** (YouTube, Warp). The official launch video, explaining why development needs a new interface for working with agents. [Watch on YouTube](https://www.youtube.com/watch?v=CDXqMd3klvo)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, pricing, what Warp is, the Warp Agent, bring-your-own-key, Blocks, open source, shells, the account, and how Warp differs from Cursor.

## Source

Facts and prices checked 6 December 2026 against the official pricing page at https://www.warp.dev/pricing and the official site at https://www.warp.dev. Re-check on the official site before publishing.
