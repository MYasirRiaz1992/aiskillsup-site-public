---
id: AIT-0355
title: JetBrains Junie
slug: jetbrains-junie
description: "Junie is JetBrains' AI coding agent inside Air, the IDE, the terminal and CI. It plans, codes and tests, then hands you a diff. Free to start."
category: ai-coding-tools
subcategory: ""
topics: [coding, agent, ide]
entities: [junie, jetbrains]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: Is JetBrains Junie free?
    a: "Yes, to start. Junie Lite is free in every JetBrains account, with no card needed. The AI Free plan adds 3 AI credits every 30 days, and paid plans start at $10 a month."
  - q: How much does JetBrains Junie cost?
    a: "Junie is billed through JetBrains AI plans. AI Pro costs $10 a month or $100 a year with 10 AI credits. AI Ultimate costs $30 a month or $300 a year with 35 AI credits."
  - q: What happened to the Junie plugin?
    a: "It is retiring. It is already off in the 2026.3 IDEs, and on 2026.2 it stops working on 3 December 2026. Junie now lives in Air, and your account, AI plan and .junie files move with it."
  - q: What is JetBrains Air?
    a: "Air is the agent workspace inside JetBrains IDEs, launched in September 2026. It runs Junie alongside Claude Agent, Codex, Gemini CLI and GitHub Copilot, each in its own session."
  - q: What is Junie Lite?
    a: "Junie Lite is a free model tier for Junie, included in every JetBrains account. It runs OpenAI GPT-6 Luna on JetBrains servers. The homepage says the offer runs until 31 December 2026."
  - q: Can I use Junie without JetBrains credits?
    a: "Yes. You can bring your own API key and pay the model provider's rate with no markup from JetBrains, or use Junie Lite free, or run Junie Local on your own hardware."
  - q: What is Junie Local?
    a: "Junie Local runs the model on your own machine, so nothing leaves it. It needs an Apple Silicon M4 or newer Mac with 48 GB of RAM, or a Windows 11 PC with an NVIDIA RTX GPU and 16 GB of video memory."
  - q: Where does Junie run?
    a: "In Air inside JetBrains IDEs, in the terminal through Junie CLI, and in CI through GitHub Actions and GitLab CI/CD. It is also available in Android Studio."
  - q: When did Junie leave beta?
    a: "Junie left beta on 17 June 2026. It is now the coding agent JetBrains builds into its IDEs, its CLI and its CI integrations."
  - q: How much cheaper is Junie per task?
    a: "JetBrains says Junie spends up to 35 percent less per task than other agents on the same model and the same tasks. That is the vendor's own measurement, not an independent test."
vendor: JetBrains
officialUrl: https://junie.jetbrains.com
pricing:
  free: true
  from: 10
  currency: USD
platforms: [web, windows, macos, linux]
factsCheckedOn: 2026-12-06
alternatives: [cursor, claude-code, github-copilot]
kind: tool
---


## Summary

Junie is JetBrains' AI coding agent. You give it a task in plain words, and it reads the code, writes a plan, makes the change, runs the tests and hands you a diff to review. It runs in Air inside JetBrains IDEs, in the terminal through Junie CLI, and in CI through GitHub and GitLab. Junie Lite is free in every JetBrains account, and paid use runs on JetBrains AI plans from $10 a month. The standalone Junie plugin is retiring: it is already off in the 2026.3 IDEs and stops working on 2026.2 on 3 December 2026. Junie itself is not going away. It now lives in Air.

## Key facts

| | |
|---|---|
| What it does | AI coding agent: plans, codes, tests and hands you a diff |
| Vendor | JetBrains |
| Free plan | Yes, Junie Lite free in every JetBrains account |
| Paid plans from | $10 a month (AI Pro, with 10 AI credits) |
| Runs in | Air in JetBrains IDEs, Junie CLI, GitHub Actions, GitLab CI |
| Standalone plugin | Retiring: off in 2026.3, stops on 2026.2 on 3 December 2026 |
| Official site | https://junie.jetbrains.com |
| Facts checked on | 6 December 2026 |

## What is Junie?

Junie is the coding agent JetBrains builds. It is not a chat box that answers questions about code. It is an agent that takes on a whole task: it reads the project, writes a plan, edits the files, runs the tests, fixes what fails, and gives you a diff to review. You stay in control, because nothing is merged until you approve it.

Junie is built for developers who already live in a JetBrains IDE. It uses the IDE's own code intelligence, inspections and refactoring tools to check its work, so its edits fit the project instead of fighting it. It also knows the frameworks the IDE knows, from Spring Boot in IntelliJ IDEA to Kotlin Multiplatform and Android in Android Studio.

Junie left beta on 17 June 2026. In September 2026, JetBrains launched Air, a new agent workspace inside its IDEs, and Junie moved into it. Air runs several agents side by side, each in its own session or Git worktree, and lets you review their diffs with IDE inspections. It also runs Claude Agent, Codex, Gemini CLI and GitHub Copilot, so choosing Air does not tie you to Junie alone.

The standalone Junie plugin is retiring. JetBrains says it plainly on its own site: on 2026.3 it is already off, and on 2026.2 it stops working on 3 December 2026. Your account, AI plan and .junie files move into Air with it. Junie CLI keeps running unchanged, so the terminal and CI workflows are not affected.

> **Tip:** If you still use the Junie plugin on a 2026.2 IDE, move to Air before 3 December 2026. Your plans in .junie/plans and your guidelines move with you, but schedule the move rather than discovering it mid-sprint.

## Features

1. **Agentic task execution.** Junie plans a task, edits files, runs tests and hands you a diff, instead of only answering questions.
2. **JetBrains Air.** The agent workspace in the IDE. Run Junie next to Claude Agent, Codex or Copilot, each in its own session, and review diffs with IDE inspections.
3. **Junie CLI.** The same agent in any terminal on Linux, macOS and Windows, with custom agents, session transfer between devices and a hard credit cap for goals.
4. **Junie Local.** Run the model on your own hardware, so nothing leaves your machine. Needs an Apple Silicon M4 or newer Mac with 48 GB of RAM, or a Windows 11 PC with an NVIDIA RTX GPU and 16 GB of video memory.
5. **Junie Lite.** A free model tier in every JetBrains account, running OpenAI GPT-6 Luna on JetBrains servers, with no card needed.
6. **CI integrations.** The same agent runs in GitHub Actions and GitLab CI/CD, so you can assign it issues and let it open pull requests for review.

## Use cases

1. **Implementing a feature.** A developer describes a feature in plain words, and Junie writes the code, the tests and the diff, ready for review.
2. **Migrating a framework.** A team upgrades Spring Boot across a large project, and Junie works through the modules one by one while the team reviews each diff.
3. **Fixing bugs with tests.** A bug report goes to Junie, which reproduces it, fixes it and adds a test that proves the fix.
4. **Working in the terminal.** A developer runs Junie CLI in a script or a pipeline, using the same agent without opening an IDE.
5. **Keeping code private.** A team with strict data rules runs Junie Local on its own hardware, so no code ever reaches a cloud model.
6. **Reviewing agent work.** A tech lead runs Junie in Air next to Claude Agent, compares their diffs, and picks the better one.
7. **Building a demo from a diff.** Junie /demo builds and launches the app, interacts with its UI and records a video demo of the change.
8. **Learning a codebase.** A new developer asks Junie how a module works, and gets an answer traced through the real code and the IDE's own navigation.

## Best for

1. **JetBrains IDE users.** Junie is at its best inside IntelliJ IDEA, PyCharm, WebStorm and Android Studio, where it can use the IDE's own tools.
2. **Teams doing large migrations.** Long, multi-file work like framework upgrades suits an agent that plans first and works through the modules.
3. **Privacy-first teams.** Junie Local runs the model on your own hardware, with no cloud credits and no code leaving the machine.
4. **Developers who want one agent everywhere.** The same agent in the IDE, the terminal and CI means one workflow for every place code gets written.

## How to use Junie

1. **Open a JetBrains IDE.** Junie runs in Air, built into the 2026.3 IDEs. Open your project in IntelliJ IDEA, PyCharm, WebStorm or Android Studio.
2. **Start with Junie Lite.** Every JetBrains account includes Junie Lite free, with no card. Pick it as the model and describe your first task.
3. **Describe the task in plain words.** Say what you want and what done looks like. Junie writes a plan first, so review the plan before it codes.
4. **Review the diff.** Junie edits the files and runs the tests, then hands you a diff. Read it, run the tests yourself, and approve or ask for changes.
5. **Scale up when you need it.** When a task needs a frontier model, bring your own key at the provider's rate, or buy AI credits on AI Pro or AI Ultimate.

## How to get the best results

1. **Let it plan first.** For a big task, ask Junie to write the plan and stop. Fix the plan, then let it code. A bad plan makes bad code.
2. **Write guidelines in .junie.** Put your coding rules, test expectations and naming conventions in .junie/guidelines.md, so every run follows them.
3. **Give it one job at a time.** A single clear task with a definition of done beats a long list. Break big work into steps and check each diff.
4. **Use the right model for the job.** Junie Lite handles routine work free. Save paid credits and frontier models for the hard tasks.
5. **Set a credit cap for goals.** Junie CLI lets you set a hard cap on credits per goal, so a long agent run cannot spend more than you planned.

## Prompts to try

These four prompts are ready to paste. Replace the bracketed parts with your own details.

1. **Implement a feature.** "Implement [feature] in [module]. Write the code, add tests for the happy path and the main edge case, then show me the diff. Do not merge anything." Good for a first Junie task.
2. **Explain a module.** "Explain what [module] does, which other modules depend on it, and what would break if I changed its public API." Good for learning a codebase.
3. **Fix a failing test.** "This test fails: [paste the failure]. Find the root cause, fix the code, and make sure the whole test suite still passes." Good for a focused bug fix.
4. **Plan a migration.** "Plan a migration from [old version] to [new version] for this project. List the breaking changes, the files affected, and the order of work. Stop after the plan." Good for large upgrades.

## Pros and cons

**Pros:** deeply wired into JetBrains IDEs, with the IDE's own inspections and tools checking the agent's work. Junie Lite is genuinely free with no card. The same agent runs in the IDE, the terminal and CI. Junie Local keeps code on your own hardware. JetBrains says it spends up to 35 percent less per task than other agents on the same model.

**Cons:** the standalone plugin is retiring, so existing users must move to Air before 3 December 2026. Junie is at its best only inside JetBrains IDEs, so VS Code users get less. Paid use runs on credits, and a long agent run can burn through them. The Junie Lite offer is dated 31 December 2026 on the homepage, while the docs say it does not expire, so the free terms are unclear.

## Pricing

Junie is billed through JetBrains AI plans, in US dollars. Prices checked 6 December 2026.

- **AI Free, $0.** 3 AI credits every 30 days, plus unlimited code completion. Junie Lite is free in every JetBrains account on top of this, with no card needed.
- **AI Pro, $10 a month or $100 a year.** 10 AI credits every 30 days. A free 30-day trial includes 10 credits. JetBrains recommends AI Ultimate for regular Junie use.
- **AI Ultimate, $30 a month or $300 a year.** 35 AI credits every 30 days, which is 5 bonus credits over the price.
- **Bring your own key.** Use your own API key for Claude, ChatGPT or another provider, and pay the provider's rate with no markup from JetBrains.
- **Junie Local, free.** Runs the model on your own hardware with no credits, if your machine meets the requirements.

One AI credit is not one task. How far credits go depends on the model and the task, so a long agent run on a frontier model costs more credits than a short one on Junie Lite.

### Monthly price at a glance

<svg width="100%" height="140" viewBox="0 0 480 140" role="img" aria-label="Bar chart of JetBrains AI monthly prices: Free 0 dollars, Pro 10 dollars, Ultimate 30 dollars">
<title>JetBrains AI monthly prices</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">AI Free</text>
<rect x="95" y="10" width="4" height="18" fill="#2563eb" />
<text x="105" y="22" font-size="14" fill="#0f1e3d">$0</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">AI Pro</text>
<rect x="95" y="50" width="100" height="18" fill="#2563eb" />
<text x="201" y="62" font-size="14" fill="#0f1e3d">$10</text>
<text x="0" y="102" font-size="14" fill="#0f1e3d">AI Ultimate</text>
<rect x="95" y="90" width="300" height="18" fill="#7c3aed" />
<text x="401" y="102" font-size="14" fill="#0f1e3d">$30</text>
<text x="0" y="132" font-size="12" fill="#64748b">Monthly price in US dollars, checked 6 December 2026. Junie Lite is free on every account.</text>
</svg>

## Responsible use

> **Note:** Junie can run terminal commands and edit files on your behalf. Check its diffs before you approve them, and never let an agent run with broad permissions on a machine that holds production secrets.

Do not let Junie merge its own work without a human review. Agents can introduce subtle bugs, weaken security checks or delete tests that look unused. Keep secrets out of prompts, and check the data terms before you connect a private codebase to a cloud model. For work that must stay private, use Junie Local on your own hardware.

## Junie vs alternatives

**Cursor** is the better pick if you use VS Code. It is a full editor with an agent built in, and it works the same way for any project. Junie is the better pick if you already live in a JetBrains IDE and want the agent wired into its inspections and tools.

**Claude Code** is the strongest terminal agent, and it runs the same Claude models that Air can also run. Junie wins inside the IDE, where it can use JetBrains code intelligence, and for teams that want one agent in the IDE, the terminal and CI.

**GitHub Copilot** is the safe default for teams already on GitHub, with agent mode in VS Code and a coding agent for issues. Junie is deeper inside JetBrains IDEs and gives you a free local model, while Copilot is broader across editors.

### Compare at a glance

| | Junie | Cursor | Claude Code | GitHub Copilot |
|---|---|---|---|---|
| Free plan | Yes, Junie Lite | Yes | No | Yes |
| Paid plans from | $10 a month (AI Pro) | $20 a month per user | $20 a month (Claude Pro) | $10 a month per user |
| Best for | JetBrains IDE users | VS Code users | Terminal-first developers | GitHub teams |
| Runs in IDE | Yes, JetBrains Air | Yes, own editor | Via extension | Yes, VS Code and JetBrains |
| Runs in terminal | Yes, Junie CLI | Yes | Yes | Yes, CLI |
| Local model | Yes, Junie Local | No | No | No |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: Junie in action

Two videos, both checked 6 December 2026:

- **From Prompt to Demo with Junie CLI** (YouTube, JetBrains). Junie /demo builds and launches the app, interacts with its UI and records a video demo of the change. [Watch on YouTube](https://www.youtube.com/watch?v=eGDJhKrowWA)
- **How Junie Helps You Code Faster with Kotlin in IntelliJ IDEA** (YouTube, JetBrains). Junie handling full-stack Kotlin tasks in IntelliJ IDEA, with AI Assistant alongside it. [Watch on YouTube](https://www.youtube.com/watch?v=54__1gK2K4U)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, pricing, the retiring plugin, JetBrains Air, Junie Lite, bring your own key, Junie Local, where it runs, the beta exit and cost per task.

## Source

Facts and prices checked 6 December 2026 against the Junie site and JetBrains AI pricing as reported by independent roundups dated 24 to 28 November 2026. Re-check on the official site before publishing: https://junie.jetbrains.com
