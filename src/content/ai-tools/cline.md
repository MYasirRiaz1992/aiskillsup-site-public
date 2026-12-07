---
id: AIT-0036
title: Cline
slug: cline
description: "Cline is a free open-source AI coding agent for VS Code, the terminal and desktop. You bring your own model key and pay only for tokens."
category: ai-coding-tools
subcategory: ""
topics: [coding-agent, coding, vscode]
entities: [cline]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: "Is Cline free?"
    a: "Yes. Cline is free and open source under Apache 2.0. You pay only for the model tokens you use, either through your own API keys or through the Cline provider."
  - q: "What was Cline called before?"
    a: "Cline was called Claude Dev. It started as a VS Code extension built on Claude, then became an independent open-source project with its own name."
  - q: "What models does Cline work with?"
    a: "Cline works with Claude, GPT, Gemini, local models through Ollama and LM Studio, and any OpenAI-compatible endpoint. You pick the model and bring your own key."
  - q: "How do I install Cline?"
    a: "Install the extension from the VS Code marketplace, or run npm i -g cline for the terminal version. A desktop app and an SDK are also available."
  - q: "What is Plan mode?"
    a: "Plan mode lets you agree on a strategy with Cline before it changes any code. You review the plan, then switch to Act mode and Cline executes it."
  - q: "Does Cline run terminal commands?"
    a: "Yes. Cline runs bash commands in your terminal and reacts to the output, including dev servers, tests and deploys. It asks for approval first unless you turn on auto-approve."
  - q: "Is Cline safe to use on my code?"
    a: "Cline asks for approval before every file change and terminal command by default. The open-source client runs locally, and with your own keys your requests go straight to the model provider."
  - q: "What is MCP in Cline?"
    a: "MCP, the Model Context Protocol, lets Cline connect to outside tools such as databases, APIs and infrastructure, so the agent can use them while it works."
  - q: "Does Cline have an Enterprise plan?"
    a: "Yes. Enterprise is custom priced and adds a JetBrains extension, single sign-on, service level agreement, central billing and dedicated support."
  - q: "How is Cline different from Cursor?"
    a: "Cline is free and open source and works with any model you choose, inside VS Code or the terminal. Cursor is a paid editor with its own agent built in."
vendor: Cline
officialUrl: https://cline.bot
pricing:
  free: true
platforms: [vscode, macos, windows, linux]
factsCheckedOn: 2026-12-06
alternatives: [cursor, github-copilot, claude-code]
kind: tool
---


## Summary

Cline is a free, open-source AI coding agent. It lives in VS Code, in your terminal, or as a desktop app, and it does real coding work: it reads your codebase, edits files across folders, runs terminal commands and fixes its own errors. You bring your own model key and pay only for the tokens you use.

## Key facts

| | |
|---|---|
| What it does | Autonomous AI coding agent for your editor, terminal and desktop |
| Vendor | Cline, formerly Claude Dev |
| Free plan | Yes, free and open source under Apache 2.0 |
| Paid plans from | No monthly plan, you pay only for model tokens |
| Models | Claude, GPT, Gemini, local Ollama and LM Studio, any OpenAI-compatible endpoint |
| Platforms | VS Code, macOS, Windows, Linux, terminal, SDK |
| Official site | https://cline.bot |
| Facts checked on | 6 December 2026 |

## What is Cline?

Cline is an autonomous coding agent that runs inside your editor. It started as a VS Code extension called Claude Dev, built on Claude's agentic coding skills, and grew into an independent open-source project. Today it is one open agent runtime that you can use in your editor, your terminal, or embedded in your own products through an SDK.

Unlike a code completion tool, Cline carries a task from start to finish. You describe the job in plain words, and Cline reads the relevant files, makes coordinated changes across many files, runs the tests, watches the output and fixes what breaks. It presents every change as a diff, and it asks for your approval before it edits a file or runs a command, unless you turn on auto-approve.

Cline is open source and open choice. It works with Claude, GPT, Gemini, local models through Ollama and LM Studio, or any OpenAI-compatible endpoint. There is no vendor lock-in: you pick the model, bring your own key, and switch providers whenever you want. The Cline site says it is trusted by more than 11 million developers.

Cline is not a hosted service with a monthly bill. The agent itself costs nothing. Your only cost is the tokens the model uses, paid to the model provider or through the Cline provider. That makes it the cheapest way to run a serious coding agent, and the most flexible.

> **Tip:** Start in Plan mode. Describe the task, let Cline propose a plan, and correct the plan before any code changes. A good plan costs a few tokens and saves a long loop of wrong edits.

## Features

1. **Edits across your project.** Coordinated multi-file changes with linter-aware fixes, diffs, checkpoints and one-click undo on every step.
2. **Plan, then act.** Toggle Plan mode to agree on a strategy, then Act to execute. Approve every step, or flip auto-approve for autopilot.
3. **Every model, your choice.** Claude, GPT, Gemini, local Ollama and LM Studio, or any OpenAI-compatible endpoint. Bring your own key or your own weights.
4. **Runs bash commands.** Cline executes in your terminal and reacts to output as it appears. Long-running dev servers, tests and deploys are handled live.
5. **Rules and Skills.** Ship .clinerules files with your repo to teach the agent your coding standards, architecture and deployment conventions.
6. **Extends with MCP and plugins.** Register custom tools and lifecycle hooks through the SDK. Plug in MCP servers for databases, APIs and infrastructure.

## Use cases

1. **Building a feature end to end.** A developer describes a new feature, and Cline creates the files, wires the routes, adds the tests and runs them until they pass.
2. **Fixing a bug across files.** A developer pastes an error, and Cline traces it through the codebase, finds the real cause and fixes it in every place that matters.
3. **Refactoring a module.** A developer asks Cline to split a long file into clear modules, and Cline moves the code, updates the imports and checks the tests still pass.
4. **Writing tests.** A developer asks for tests for a new function, and Cline writes them, runs them, and fixes the failures it finds.
5. **Exploring a new codebase.** A developer opens an unfamiliar repo and asks Cline how the pieces fit together, then asks follow-up questions about files and behaviour.
6. **Running a dev server.** A developer asks Cline to start the server, watch the output, and fix the errors that appear while the site runs.
7. **Automating a repeat task.** A team schedules Cline on a cron job to run a recurring check or update, with coordinator agents that delegate to specialists.
8. **Working from chat apps.** A developer chats with the agent from Slack, Discord, Telegram or Linear, and Cline runs headlessly inside GitHub Actions or GitLab pipelines.

## Best for

1. **Developers who want a free agent.** The agent costs nothing, so the only bill is the tokens you use. That fits side projects, students and tight budgets.
2. **Developers who switch models.** If you want Claude today and a local model tomorrow, Cline lets you change providers without changing tools.
3. **Terminal-first developers.** The CLI runs the same agent in your terminal, with no editor required.
4. **Teams that build on agents.** The SDK lets you embed the agent runtime in your own products, and MCP connects it to your databases and APIs.

## How to use Cline

1. **Install it.** In VS Code, open Extensions, search for Cline and click Install. For the terminal, run npm i -g cline.
2. **Add a model key.** Sign in at app.cline.bot or paste your own API key from Anthropic, OpenAI, Google or OpenRouter. Pick your preferred model.
3. **Open your project.** Open the folder you want to work in. Cline reads the file structure and builds a picture of your codebase.
4. **Describe the task in Plan mode.** State the goal, the files involved and the result you want. Read the plan, correct it, then switch to Act.
5. **Review each change.** Cline shows a diff for every edit and asks before it runs a command. Approve the good changes, undo the bad ones, and ask it to fix what is wrong.

## How to get the best results

1. **Plan before you act.** A clear plan in Plan mode stops Cline from guessing. Correct the plan once, and the execution is far cleaner.
2. **Give it the files that matter.** Point Cline at the right files and folders. An agent that reads the whole repo wastes tokens and misses the point.
3. **Write .clinerules for your project.** Put your coding standards, folder layout and deploy steps in a rules file, so every task starts with the right context.
4. **Review every diff.** Read the diff before you approve it. Cline moves fast, and a wrong edit in ten files is harder to undo than a wrong edit in one.
5. **Pick the model for the job.** Use a strong model for hard reasoning and a cheaper one for simple edits. The token bill drops fast when the model fits the task.

## Prompts to try

These three prompts are ready to paste into Cline. Replace the bracketed parts with your own details.

1. **Build a small feature.** "In Plan mode, plan how to add a [feature] to this project. List the files to change, the new functions, and the tests to add. Do not change any code yet." Good for a first task that tests the agent on your codebase.
2. **Fix a real bug.** "The app fails with this error: [paste error]. Find the root cause, fix it in every place it appears, and run the tests to prove the fix." Good for a bug that spans more than one file.
3. **Refactor with tests.** "Split [file name] into smaller modules, one per responsibility. Update all imports, keep the public API the same, and run the full test suite." Good for cleaning up a file that grew too long.

## Pros and cons

**Pros:** free and open source, works with any model, runs in VS Code, the terminal, desktop and through an SDK, Plan and Act modes with human approval on every step, MCP support, and no vendor lock-in.

**Cons:** there is no hosted free tier with models included, so you must set up your own API key or credits before it does anything. A strong model costs real money on long tasks, and the token bill is yours to watch. The agent can make large changes fast, so a careless auto-approve can do real damage. There is no built-in image creation or web search.

## Pricing

Cline itself is free. Prices checked 6 December 2026 on cline.bot.

- **Cline, $0.** The extension, CLI, desktop app and SDK are free and open source under Apache 2.0. There is no monthly plan and no per-seat fee.
- **Model tokens, pay as you go.** You pay for the tokens the model uses. Bring your own API key from Anthropic, OpenAI, Google, OpenRouter or a local model, and pay that provider directly. Or buy credits through the Cline provider at cost.
- **Enterprise, custom.** Custom pricing adds a JetBrains extension, single sign-on, service level agreement, central billing, role-based access control and dedicated support.

Your cost depends on the model you pick and the size of the task. A short edit on a cheap model can cost a few cents. A long agent task on a top model can cost several dollars. Cline shows the token count and cost for each task, so you can watch the spend as you go.

### Monthly price at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart: Cline 0 dollars a month, Cursor from 8 dollars, GitHub Copilot from 10 dollars, Claude Code from 17 dollars">
<title>Monthly prices compared</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">Cline</text>
<rect x="110" y="10" width="4" height="18" fill="#2563eb" />
<text x="120" y="22" font-size="14" fill="#0f1e3d">$0</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">Cursor</text>
<rect x="110" y="50" width="141" height="18" fill="#2563eb" />
<text x="257" y="62" font-size="14" fill="#0f1e3d">$8</text>
<text x="0" y="102" font-size="14" fill="#0f1e3d">Copilot</text>
<rect x="110" y="90" width="176" height="18" fill="#2563eb" />
<text x="292" y="102" font-size="14" fill="#0f1e3d">$10</text>
<text x="0" y="142" font-size="14" fill="#0f1e3d">Claude Code</text>
<rect x="110" y="130" width="300" height="18" fill="#7c3aed" />
<text x="416" y="142" font-size="14" fill="#0f1e3d">$17</text>
<text x="0" y="170" font-size="12" fill="#64748b">Cline is free. You pay only for model tokens. The bars show the lowest paid monthly plan of each alternative, checked 6 December 2026.</text>
</svg>

## Responsible use

> **Note:** Cline asks for approval before it changes a file or runs a command. Keep that approval on. Auto-approve turns a helpful agent into a fast way to break a codebase, and a bad command can delete files or push secrets.

Do not give Cline your production credentials or let it run commands you would not run yourself. Review every diff before you approve it, and keep your API keys in a safe place, never in the code Cline writes. Do not use Cline to write work you submit as your own, and check its output before you ship it. For anything that touches user data or production, test first and deploy second.

## Cline vs alternatives

**Cursor** is a paid editor with its own agent built in. It is smoother out of the box, with Tab autocomplete, Plan Mode, Cloud agents and Bugbot. Cline is free and open, and it works inside the editor you already use, with any model you choose.

**GitHub Copilot** is the safe choice inside GitHub. It completes code, chats, reviews and runs agents, all tied to your GitHub account. Cline is the free, model-agnostic choice, and it runs agents with more freedom across files and commands.

**Claude Code** is Anthropic's own terminal agent. It is deep, fast and tied to a Claude plan or API account. Cline is the open alternative that runs the same kind of work with Claude, GPT, Gemini or a local model, for the price of tokens only.

### Compare at a glance

| | Cline | Cursor | GitHub Copilot | Claude Code |
|---|---|---|---|---|
| Free plan | Yes, free and open source | Yes | Yes | No, needs a paid Claude plan or API account |
| Paid plans from | No monthly plan, pay for tokens only | $8 a month (Plus) | $10 a month (Pro) | $17 a month (Pro, annual billing) |
| Best for | Developers who want a free open agent | Agent coding in one editor | Developers who want AI inside their editor and GitHub flow | Terminal-first agent coding |
| Coding agent | Yes, it is a coding agent | Yes, Agent, Plan Mode, Cloud agents | Yes, agent mode | Yes, it is a coding agent |
| Image creation | No | Not stated | Not stated | Not stated |
| Web search | No | Not stated | Not stated | Not stated |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: Cline in action

Two videos, both checked 6 December 2026:

- **Can Free Open-Source Beat Devin? Testing Cline AI Agent (Full Setup Guide)** (YouTube, DailyDev AI). A full setup guide and real-world benchmark that puts Cline through a coding task, from install to final verdict. [Watch on YouTube](https://www.youtube.com/watch?v=pM1lkHi7_eQ)
- **DGX Spark as the brain of your IDE coding agent: vLLM, LiteLLM, Cline, 17-min animated explainer** (YouTube, Suntiwong Sahairak). An animated explainer on running Cline with a local model server, so code never leaves your own network. [Watch on YouTube](https://www.youtube.com/watch?v=J1y-27CAHrE)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, the old name, models, install, Plan mode, terminal commands, safety, MCP, Enterprise and Cursor.

## Source

Facts and prices checked 6 December 2026 against the official site: https://cline.bot
