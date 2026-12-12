---
id: AIT-0715
title: Goose
slug: goose
description: "Goose is a free open source AI agent for coding and automation on your own computer. Bring your own model or run a local one."
category: ai-coding-tools
subcategory: AI Coding Agents
topics: [coding agent, open source, automation, mcp]
entities: [goose, block, agentic ai foundation]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: Is Goose free?
    a: Yes. Goose is free and open source under the Apache 2.0 licence. You pay only your chosen model provider, and a local model costs nothing to run.
  - q: Who makes Goose?
    a: Block created Goose and released it in January 2025. It is now a founding project of the Agentic AI Foundation at the Linux Foundation.
  - q: Which models can Goose use?
    a: Goose works with more than 85 providers, including Anthropic, OpenAI, Google Gemini, OpenRouter and Amazon Bedrock. It can also load local models.
  - q: Does Goose have a desktop app?
    a: Yes. There is a native desktop app for macOS, Linux and Windows, plus a command line tool and an API for building on top of it.
  - q: What is MCP in Goose?
    a: MCP is the Model Context Protocol. Extensions built on it connect Goose to tools, databases, APIs and browsers, so the agent can act outside your files.
  - q: Can Goose run tasks on its own?
    a: Yes. It can read and edit files, run shell commands, install software and run tests. Permission settings let you control what needs your approval first.
  - q: What are Goose recipes?
    a: Recipes are reusable workflow files. You save a task once, share it with your team, and run it again the same way every time.
  - q: Can Goose work inside my editor?
    a: Yes. Goose can act as an Agent Client Protocol server, which lets editors such as Visual Studio Code, Zed and JetBrains products use it as their agent.
  - q: Is my code sent to Goose servers?
    a: Goose runs on your computer and has no hosted service of its own. Your prompts and files go to the model provider you choose, or nowhere if you use a local model.
  - q: How is Goose different from Claude Code?
    a: Claude Code is tied to Anthropic models and a subscription. Goose is free, open source and model independent, so you pick any provider or a local model.
vendor: Agentic AI Foundation
officialUrl: https://goose-docs.ai
pricing:
  free: true
  currency: USD
platforms: [macos, linux, windows]
factsCheckedOn: 2026-12-12
alternatives: [claude-code, opencode, aider]
kind: tool
---

## Summary

Goose is a free open source AI agent that runs on your own computer. Give it a task in plain words and it reads files, edits code, runs commands and tests the result. You bring your own model from more than 85 providers, or load a local model and pay nothing at all.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | AI agent for coding, research, writing and automation |
| Made by | Created by Block, now hosted by the Agentic AI Foundation |
| Licence | Apache 2.0, free and open source |
| Free plan | Yes, the whole tool is free |
| Paid plans | None. You pay your model provider, or use a local model |
| Models | 85 plus providers, plus local models |
| Platforms | macOS, Linux, Windows desktop app and command line |
| Official site | https://goose-docs.ai |
| Facts checked on | 12 December 2026 |

## What is Goose?

Goose started inside Block, the company behind Square and Cash App. Its engineers wanted an agent that could finish whole jobs, not just suggest the next line of code. Block released it as open source in January 2025 under the name codename goose.

In December 2025 Block gave Goose to the new Agentic AI Foundation at the Linux Foundation, alongside Anthropic's Model Context Protocol and OpenAI's AGENTS.md. The project moved there in April 2026. That means no single company owns it, and its direction is set in the open.

Goose is not a chat box. It is an agent with hands. With the Developer extension it can open your project, change files across the codebase, run your test suite, read the failures and try again. Through extensions it can also reach databases, APIs, browsers and other services. The same agent handles research, writing and data work, so it is wider than a pure coding tool.

## Features

1. **Any model you like.** Connect Anthropic, OpenAI, Google Gemini, OpenRouter, Amazon Bedrock, Azure and many more. Switch models when a task needs a stronger or cheaper one.
2. **Local models built in.** Recent versions load supported local models inside Goose itself, with no separate model server. That gives a fully free and private setup.
3. **Desktop app and command line.** Use the native app on macOS, Linux or Windows, or stay in the terminal. An API lets other programs drive the agent.
4. **MCP extensions.** Add tools and data through Model Context Protocol servers. Built in extensions cover development, computer control, memory and visualisation.
5. **Recipes and subagents.** Save a workflow as a recipe and run it again or share it. Goose can also split work across subagents that run in parallel.
6. **Editor support through ACP.** Goose can serve as the agent behind Visual Studio Code, Zed and JetBrains editors through the Agent Client Protocol.

## Use cases

1. **Fixing a failing test suite.** A developer points Goose at the project, it runs the tests, reads the errors, edits the code and runs them again.
2. **Building a small feature end to end.** Describe the feature, and Goose writes the code, adds tests and summarises what changed for your review.
3. **Updating an old codebase.** Ask it to move a project to a newer library version and fix every place that breaks along the way.
4. **Automating dull chores.** Rename files in bulk, clean up data, generate reports or check a list of links on a schedule.
5. **Research with sources.** Goose can browse and read through extensions, then write up what it found in a file you keep.
6. **Working with private code.** Run a local model so nothing leaves your machine, which suits client work and sensitive projects.
7. **Trying models side by side.** Run the same task on two providers and compare quality and cost before you commit to one.
8. **Team workflows in CI.** Recipes run in headless mode, so a pipeline can ask Goose to review a change or update documentation.

## Best for

1. **Developers who want model freedom.** You are never locked to one vendor or one subscription.
2. **Privacy minded teams.** Local models and self hosting keep code on your own machines.
3. **Power users and tinkerers.** Extensions, recipes and subagents reward people who shape their own tools.
4. **Small budgets.** The agent is free. A local model or a cheap provider keeps costs near zero.

## How to use Goose

1. **Install it.** Download the desktop app from goose-docs.ai, or install the command line tool with the install script on the same site.
2. **Pick a model.** Run the configure step and choose a provider. Paste your API key, or pick a local model to download.
3. **Open your project folder.** Start a session where your code lives, so Goose can see the files it needs.
4. **Describe the task plainly.** Say what done looks like, for example "add input validation to the signup form and run the tests".
5. **Review before you commit.** Read the diff, run your own checks, and only then merge the change into your branch.

## How to get the best results

1. **Work on a branch.** Goose acts on its own by default. A clean branch makes every change easy to review or throw away.
2. **Set permission rules early.** Decide which commands need your approval, such as deleting files or pushing code, and set that in the configuration.
3. **Give it your project rules.** A short file with your style, test command and folder layout saves corrections later.
4. **Use recipes for repeat work.** If you ask for the same job twice, save it as a recipe with clear steps and inputs.
5. **Match the model to the job.** Use a strong model for hard design work and a fast cheap one for bulk edits and summaries.

## Prompts to try

These four prompts are ready to paste into a Goose session. Replace the bracketed parts with your own details.

1. **Fix the tests.** "Run the test suite, find why [test name] fails, fix the cause in the code, and run the suite again until it passes." Good for a fast first win.
2. **Explain this codebase.** "Read this project and write a short guide in GUIDE.md that explains the folders, how to run it, and where new features should go." Good for joining a new team.
3. **Add a feature.** "Add a [feature] to [page or module]. Follow the existing patterns, write tests, and list every file you changed." Good for small, clear jobs.
4. **Clean up data.** "Read [file], remove duplicate rows, fix the date format to year month day, and save the result as [new file]. Show me a summary of changes." Good for chores outside code.

## Pros and cons

**Pros:** completely free and open source, works with almost any model, local models for privacy, desktop and terminal options, strong extension system through MCP, and governance under the Linux Foundation rather than one vendor.

**Cons:** you set it up yourself and bring your own model key, so the first hour takes more effort than a paid subscription. Costs depend on your provider and can surprise you on long tasks. It acts on its own by default, so permission settings matter. There is no hosted version and no support desk.

## Pricing

Goose itself costs nothing. There is no licence fee, no seat price and no usage cap from the project.

- **Goose, $0.** The desktop app, command line tool and extensions are free under Apache 2.0.
- **Model costs, varies.** You pay your provider per token. A heavy day on a top model can cost real money, while a small model costs very little.
- **Local models, $0.** Load a supported model inside Goose or connect one through Ollama and pay nothing per task. You need a computer with enough memory.

Because there is no Goose price list, this page lists no starting price. Your bill is whatever your model provider charges.

## Responsible use

Goose can run commands and change files without asking, so treat it like a new team member with full access. Work on a branch, set approval rules for risky actions, and read diffs before merging. Never give it production credentials or let it push straight to your main branch. Check generated code for security flaws, licences and copied text before you ship it. If your code is private, use a local model or a provider whose data terms you have read.

## Goose vs alternatives

**Claude Code** is Anthropic's own coding agent. It is polished and strong, but it runs only on Claude models and needs a paid plan or API billing. Goose gives you any model and costs nothing itself.

**OpenCode** is another open source terminal agent with wide model support. It is a close cousin. Goose adds a desktop app, recipes and a foundation behind the project.

**Aider** works in the terminal and edits code through git, with a long track record. It is narrower than Goose, which also handles research, automation and extension driven work beyond the repo.

### Compare at a glance

| Feature | Goose | Claude Code | OpenCode | Aider |
| --- | --- | --- | --- | --- |
| Free to use | Yes, open source | No, paid plan or API | Yes, open source | Yes, open source |
| Model choice | 85 plus providers, local | Claude only | Many providers, local | Many providers, local |
| Desktop app | Yes | No | No | No |
| Extensions | MCP servers | MCP servers | Plugins | Limited |
| Best for | Model freedom and automation | Claude users | Terminal first coding | Git based pair coding |

Prices and features checked 12 December 2026. Check the official sites before you choose, because these tools change fast.

## Watch: Goose in action

No video with a verified length was available when this page was checked. The official documentation at https://goose-docs.ai has install guides, extension lists and worked examples, and it is the best place to see Goose in use.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free licence, who makes Goose, model choice, the desktop app, MCP, autonomy, recipes, editor support, privacy and Claude Code.

## Source

Facts checked 12 December 2026 against the official Goose documentation at https://goose-docs.ai and the project history recorded there. Re-check on the official site before publishing.
