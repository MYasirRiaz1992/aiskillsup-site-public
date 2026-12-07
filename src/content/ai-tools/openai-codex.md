---
id: AIT-0030
title: OpenAI Codex
slug: openai-codex
description: "OpenAI Codex is OpenAI's coding agent for the terminal, IDE and cloud. It reads your codebase, edits files, runs tests and opens pull requests."
category: ai-coding-tools
subcategory: ""
topics: [coding, ai-agent, terminal]
entities: [openai-codex, openai]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: "Is OpenAI Codex free?"
    a: "Yes, with limits. ChatGPT Free gives limited Codex access with GPT-6 Luna in the desktop app, subject to rollout. The full CLI, IDE extension and cloud start at Plus, $20 a month."
  - q: "How much does Codex cost?"
    a: "Codex has no price of its own. It is included in ChatGPT plans: Free $0, Go $8 a month, Plus $20 a month, and Pro $100, $200 or $500 a month. Business seats start at $20 a user a month billed annually."
  - q: "What is the difference between Codex and ChatGPT?"
    a: "ChatGPT is the chatbot for questions, writing and research. Codex is the coding agent that works across a whole codebase: it reads files, edits code, runs commands and opens pull requests."
  - q: "Can Codex work in my IDE?"
    a: "Yes. There is a Codex extension for VS Code, Cursor and Windsurf, with integrations for JetBrains IDEs and Xcode. It works on your open files and shows diffs in the editor."
  - q: "What models does Codex use?"
    a: "GPT-6.2 Sol is the default for most tasks, GPT-6.2 Astra handles complex work, and GPT-6 Luna covers focused, high volume tasks. All three support up to 1 million tokens of context."
  - q: "Does Codex need an API key?"
    a: "No. Sign in with a ChatGPT plan and Codex draws on that plan's allowance. You can also sign in with an OpenAI API key instead, and then usage is billed per token at API rates."
  - q: "Can Codex open pull requests?"
    a: "Yes. Codex Cloud works on a GitHub repository in its own workspace and ends with a diff you can turn into a pull request. You can also trigger cloud tasks from GitHub, Slack or your IDE."
  - q: "Is my code safe with Codex?"
    a: "Codex runs inside an operating system sandbox, and you review every diff before it reaches git. Do not paste passwords, API keys or private customer data into any coding agent."
  - q: "What is AGENTS.md?"
    a: "AGENTS.md is a file of standing instructions for your project. Codex reads it before every task, so you can record your stack, your style rules and the commands it should run."
  - q: "Does Codex work on Windows?"
    a: "Yes. The CLI, the desktop app and the IDE extension run on Windows, macOS and Linux. There is also an iOS app for starting and checking cloud tasks."
vendor: OpenAI
officialUrl: https://openai.com/codex
pricing:
  free: true
  from: 8
  currency: USD
platforms: [web, windows, macos, linux, ios]
factsCheckedOn: 2026-12-06
alternatives: [github-copilot, cursor, claude]
kind: tool
---

## Summary

OpenAI Codex is OpenAI's coding agent. It works on a whole codebase, not just one file: it reads your repository, edits files, runs commands and opens pull requests. You run it in the terminal, in your IDE, in the ChatGPT desktop app or in the cloud, and it is included in ChatGPT plans from free to $500 a month.

## Key facts

| | |
|---|---|
| What it does | AI coding agent that works across a whole codebase |
| Vendor | OpenAI |
| Free plan | Yes, limited Codex access on ChatGPT Free |
| Paid plans from | $8 a month (Go), Plus $20, Pro from $100 |
| Current model | GPT-6.2 Sol by default, GPT-6.2 Astra for complex work |
| Platforms | Web, Windows, macOS, Linux, iOS |
| Official site | https://openai.com/codex |
| Facts checked on | 6 December 2026 |

## What is OpenAI Codex?

OpenAI Codex is a coding agent from OpenAI. You give it a task in plain words, and it plans the work, edits the files, runs the tests and hands you a diff to review. It is not a code completion tool that suggests the next line. It is an agent that takes on whole tasks across a project.

Codex comes in four forms, and all four draw on the same ChatGPT plan allowance. The CLI runs in your terminal against your local repository. The IDE extension brings the same agent into VS Code, Cursor, Windsurf, JetBrains IDEs and Xcode. The ChatGPT desktop app has a Codex mode for longer work. Codex Cloud runs tasks in OpenAI's cloud, in a workspace built from your GitHub repository, and keeps working while your computer sleeps.

Under the surface it runs on OpenAI's GPT-6 family. GPT-6.2 Sol is the default for most tasks. GPT-6.2 Astra handles complex projects. GPT-6 Luna covers focused, high volume work. The models support up to 1 million tokens of context, so Codex can hold a large codebase in view.

Codex reached general availability on 23 September 2026. OpenAI first shipped the CLI in April 2025 and the cloud agent in May 2025.

> **Tip:** Write an AGENTS.md file at the root of your project before your first task. Record your stack, your test command and your style rules there. Codex reads it every time, so you stop repeating the same instructions in every prompt.

## Features

1. **Codex CLI.** An open source terminal agent, written in Rust. Run `codex` in a project folder and work through tasks in conversation, with the sandbox keeping it inside your project.
2. **IDE extension.** The same agent inside VS Code, Cursor, Windsurf, JetBrains IDEs and Xcode. It works on open files and selections and shows diffs in the editor.
3. **Codex Cloud.** Hand a task to the cloud from the web, your phone, GitHub or Slack. Each task gets its own workspace, and you review the diff before it becomes a pull request.
4. **AGENTS.md support.** Standing instructions per project and per folder, read before every task. You set the rules once and Codex follows them.
5. **Sandboxed execution.** Codex runs commands inside an operating system sandbox, with read only, workspace write or full access modes. You choose how much freedom it gets.
6. **MCP, skills and subagents.** Connect MCP servers for extra tools, save reusable skills for repeated jobs, and let Codex split work across subagents. `codex exec` runs one task non interactively for scripts and CI, and `codex review` checks a diff without touching your files.

## Use cases

1. **Building a new feature.** A developer describes the feature, and Codex writes the code across several files, adds tests and opens a pull request.
2. **Fixing a bug.** A developer pastes the error and the failing test, and Codex finds the cause, fixes it and runs the test suite again.
3. **Refactoring a module.** A team asks Codex to split a large file into smaller modules, keeping the public API and the tests green.
4. **Reviewing a pull request.** A reviewer asks Codex to check a diff for bugs, security issues and missing tests before merging.
5. **Writing tests.** A developer asks for unit tests for a new function, including edge cases, and Codex writes them in the project's test style.
6. **Documenting a codebase.** A new team member asks Codex to explain how a service works, and gets a plain English tour of the modules and their links.
7. **Migrating a library.** A team upgrades a dependency across the codebase, and Codex updates the call sites and fixes the breakages.
8. **Working from Slack or GitHub.** A maintainer triggers a cloud task from an issue comment, and Codex works on it in the cloud while the team keeps coding.

## Best for

1. **ChatGPT subscribers.** If you already pay for ChatGPT Plus or Pro, Codex is included, so you get a coding agent without a second subscription.
2. **Terminal-first developers.** The CLI is fast, scriptable and open source, and it fits naturally into a terminal workflow.
3. **Teams on GitHub.** Codex Cloud turns issues and pull requests into agent tasks, with review built in before anything merges.
4. **Developers who want control.** The sandbox, the approval modes and AGENTS.md give you clear limits on what the agent can do.

## How to use OpenAI Codex

1. **Install the CLI.** On macOS or Linux run `curl -fsSL https://chatgpt.com/codex/install.sh | sh`, or install with npm (`npm install -g @openai/codex`) or Homebrew (`brew install --cask codex`).
2. **Sign in.** Run `codex` and choose "Sign in with ChatGPT" to use your plan allowance, or sign in with an API key for per token billing.
3. **Add an AGENTS.md file.** At the project root, write your stack, your test command and your style rules. Codex reads it before every task.
4. **Give it one task.** Start small: "Fix the failing test in auth.test.ts and explain the cause." Watch the diff, then accept or ask for changes.
5. **Review before you commit.** Read every diff Codex produces. Run the tests yourself. Only then commit or open a pull request.

## How to get the best results

1. **Start with small, clear tasks.** A single bug fix or a single function teaches you how Codex works in your codebase. Large vague tasks get weaker results.
2. **Write the AGENTS.md file first.** The test command, the build command and the style rules save you from repeating the same instructions in every session.
3. **Ask for a plan before the code.** For a bigger job, ask Codex to propose a plan first. Check the plan, then let it build. You catch bad ideas before they become code.
4. **Use the right mode for the job.** Use the CLI for work you want to watch, and Codex Cloud for long jobs you want to hand off while you do something else.
5. **Review every diff.** Codex can be confidently wrong about your project rules. Read the changes, run the tests, and never merge a diff you have not looked at.

## Prompts to try

These three prompts are ready to paste. Replace the bracketed parts with your own details.

1. **Fix a failing test.** "The test [test name] fails with [error message]. Find the cause, fix the code, run the test again, and explain what was wrong in two sentences." Good for a fast bug fix with proof it works.
2. **Add a feature with tests.** "Add [feature] to [module], following the existing code style. Write unit tests for the happy path and two edge cases, then run the test suite and report the result." Good for a complete small feature.
3. **Explain a module.** "Explain how [module or file] works in plain English: what it does, what it depends on, and where a new developer should start reading." Good for learning a codebase you just joined.

## Pros and cons

**Pros:** one agent across terminal, IDE, desktop app and cloud, all on the same allowance. Included in ChatGPT plans, with limited access even on Free. Open source CLI, strong sandbox, AGENTS.md keeps your rules in place. Up to 1 million tokens of context.

**Cons:** usage limits are ranges and estimates, not published numbers, so heavy users hit limits they cannot predict. Plus and Business share their allowance with ChatGPT from December 2026. The CLI, IDE and cloud start at Plus, so Free and Go get only the desktop app. API key use is billed per token with no included allowance.

## Pricing

Codex has no price of its own. It is included in ChatGPT plans, and the plan decides how much Codex you get. Prices checked 6 December 2026.

- **Free, $0.** Limited Codex access on quick tasks, with GPT-6 Luna at standard speed in the desktop app, subject to rollout. No Codex Cloud.
- **Go, $8 a month.** The same light access as Free, for small tasks.
- **Plus, $20 a month.** Codex on the web, in the CLI, in the IDE extension and on iOS. Automatic code review and Slack integration. GPT-6.1 Sol and GPT-6 Luna. Extra usage with ChatGPT credits. Five hour usage windows, and weekly limits may apply.
- **Pro, $100, $200 or $500 a month.** Everything in Plus, with higher allowances and no five hour limit at present. Pro $200 gives twenty times Plus usage, and Pro $500 adds Ultrafast mode.
- **Business Standard, $25 a seat a month ($20 billed annually).** Included Codex usage for teams. Business Premium is $125 a seat a month ($100 billed annually) with higher usage and no five hour limit.

If you sign in with an API key instead of a ChatGPT plan, there is no included allowance, and each request is billed at API rates.

### Monthly price at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of OpenAI Codex monthly prices by ChatGPT plan: Free 0 dollars, Go 8 dollars, Plus 20 dollars, Pro 100 dollars">
<title>OpenAI Codex monthly prices</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">Free</text>
<rect x="70" y="10" width="4" height="18" fill="#2563eb" />
<text x="80" y="22" font-size="14" fill="#0f1e3d">$0</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">Go</text>
<rect x="70" y="50" width="24" height="18" fill="#2563eb" />
<text x="100" y="62" font-size="14" fill="#0f1e3d">$8</text>
<text x="0" y="102" font-size="14" fill="#0f1e3d">Plus</text>
<rect x="70" y="90" width="60" height="18" fill="#2563eb" />
<text x="136" y="102" font-size="14" fill="#0f1e3d">$20</text>
<text x="0" y="142" font-size="14" fill="#0f1e3d">Pro</text>
<rect x="70" y="130" width="300" height="18" fill="#7c3aed" />
<text x="376" y="142" font-size="14" fill="#0f1e3d">$100</text>
<text x="0" y="170" font-size="12" fill="#64748b">Monthly price in US dollars, checked 6 December 2026. Pro also has $200 and $500 tiers.</text>
</svg>

## Responsible use

> **Note:** Codex can change many files at once, so a bad instruction can do real damage. Keep the sandbox on, review every diff, and never let it run commands you would not run yourself.

Do not paste passwords, API keys, private customer data or trade secrets into Codex. Do not let it commit or push on its own, and do not use it to write code you will submit as your own work without understanding it. Check its output before merging, especially security sensitive code such as auth, payments and database queries. For production changes, treat Codex as a junior developer: useful, fast, and always in need of review.

## OpenAI Codex vs alternatives

**GitHub Copilot** is the older coding assistant, built around inline completions and agent mode inside many editors, with a cloud agent of its own. Codex is the stronger agent for long, multi file work, and it is included in a ChatGPT plan you may already pay for. Copilot wins if your work lives in GitHub and you want the tightest loop with pull requests.

**Cursor** is an editor built around an agent, with Plan Mode, rules and cloud agents. Codex is not an editor: it meets you in the editor you already use, or in the terminal. Cursor wins if you want one editor where the agent is the main feature. Codex wins if you want to keep your current editor and pay nothing extra on a ChatGPT plan.

**Claude** is the chatbot and Claude Code is the coding agent. Claude Code is often praised for careful, well structured code. Codex matches it on agent features and adds the cloud, the iOS app and the ChatGPT bundle. Pick the one whose plan you already pay for, and test both on a real task.

### Compare at a glance

| | OpenAI Codex | GitHub Copilot | Cursor | Claude |
|---|---|---|---|---|
| Free plan | Yes, limited, GPT-6 Luna in desktop app | Yes, 2,000 completions a month | Yes, limited Agent and Chat | Yes |
| Paid plans from | $8 a month (Go) | $10 a month (Pro) | $8 a month (Plus) | $20 a month (Pro) |
| Best for | ChatGPT users who want an agent everywhere | Developers who live in GitHub | Agent coding in one editor | Long documents, careful writing |
| Coding agent | Codex | Agent mode, cloud agent | Agent, Plan Mode, Cloud agents | Claude Code |
| Image creation | No | Not stated | Not stated | No |
| Web search | Not stated | Not stated | Not stated | Yes |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: OpenAI Codex in action

Two videos, both checked 6 December 2026:

- **OpenAI Codex CLI Tutorial for Beginners: Install, AGENTS.md, Approvals, MCP and Skills** (YouTube, StackWhiz). Step by step install, sign in, first session, approvals and sandbox, then AGENTS.md, MCP servers, skills and `codex exec`. [Watch on YouTube](https://www.youtube.com/watch?v=dem7bS68CJY)
- **How to Use OpenAI Codex (Step-by-Step Tutorial)** (YouTube, Kevin Stratvert). Builds a complete project from scratch in the desktop app, with Git, parallel agents, reusable skills and Codex Cloud. [Watch on YouTube](https://www.youtube.com/watch?v=7XzjQa8z0uc)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, the cost, the difference from ChatGPT, IDE support, models, API keys, pull requests, safety, AGENTS.md and Windows support.

## Source

Facts and prices checked 6 December 2026 against OpenAI's Codex pricing page as reported by independent roundups dated 1 to 4 December 2026, and OpenAI's Codex documentation. Re-check on the official site before publishing: https://openai.com/codex
