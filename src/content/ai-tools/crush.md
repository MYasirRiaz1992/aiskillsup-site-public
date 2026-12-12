---
id: AIT-0716
title: Crush
slug: crush
description: "Crush is Charm's AI coding agent for the terminal. Pick any model, switch mid session, and code with LSP and MCP support. Free to use."
category: ai-coding-tools
subcategory: AI Coding Agents
topics: [coding agent, terminal, mcp, open source]
entities: [crush, charm]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: Is Crush free?
    a: Yes. Crush is free to download and use. You pay only for the model you connect, through your own API key or Charm's Hyper service.
  - q: Who makes Crush?
    a: Charm, the team behind popular terminal tools. Crush is part of the Charm ecosystem and its code is public on GitHub.
  - q: Which models does Crush support?
    a: Anthropic, OpenAI, Gemini, OpenRouter, Amazon Bedrock, local models and many more. You can also add any OpenAI or Anthropic compatible API.
  - q: What is Hyper?
    a: Hyper is Charm's own model provider for Crush, built on open weight models. It offers subscription and prepaid options, including zero data retention.
  - q: Can I switch models mid session?
    a: Yes. Crush lets you change the model during a session while keeping your context, so a hard problem can move to a stronger model.
  - q: What does LSP support mean?
    a: Crush talks to language servers, the same helpers your editor uses. That gives the agent accurate knowledge of types, errors and definitions in your code.
  - q: Does Crush support MCP?
    a: Yes. You can add Model Context Protocol servers over http, stdio or sse to give Crush extra tools and data.
  - q: Which systems does Crush run on?
    a: macOS, Linux, Windows through PowerShell or WSL, Android, and the BSD family. It runs in any modern terminal.
  - q: How do I install Crush?
    a: With Homebrew, npm, Winget, your Linux package manager or Go. The official repository lists every option with exact commands.
  - q: What licence is Crush under?
    a: FSL-1.1-MIT. You can use it freely, including at work, and each release becomes MIT licensed after two years.
vendor: Charm
officialUrl: https://github.com/charmbracelet/crush
pricing:
  free: true
  currency: USD
platforms: [macos, linux, windows, android]
factsCheckedOn: 2026-12-12
alternatives: [claude-code, opencode, cline]
kind: tool
---

## Summary

Crush is an AI coding agent that lives in your terminal, built by Charm. You describe the job, and it reads your project, edits files and runs tools with the model you choose. It is free to use, supports almost every major provider, and lets you switch models in the middle of a session.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | AI coding agent in the terminal |
| Vendor | Charm |
| Free plan | Yes, the tool is free |
| Paid plans | None for Crush itself. Model use is billed by your provider |
| Models | Anthropic, OpenAI, Gemini, OpenRouter, Bedrock, local and more |
| Platforms | macOS, Linux, Windows, Android and BSD |
| Official site | https://github.com/charmbracelet/crush |
| Facts checked on | 12 December 2026 |

## What is Crush?

Charm builds tools that make the terminal feel friendly, and Crush is its answer to the wave of AI coding agents. Instead of a new editor or a web page, you get a polished terminal app that sits next to your usual commands.

Crush wires your tools, code and workflows into the language model of your choice. It reads your project, uses language servers for accurate context about your code, and can call extra tools through MCP servers. Sessions are kept per project, so you can hold several threads of work at once and return to each one.

The model list is wide open. Bring a key for Anthropic, OpenAI, Gemini, OpenRouter or Bedrock, run a local model, or use Hyper, Charm's own provider built on open weight models. Hyper offers subscription and prepaid plans with a zero data retention option. Because the model is your choice, your costs and privacy terms are also your choice.

## Features

1. **Multi model by design.** Choose from a wide range of models, or add your own through an OpenAI or Anthropic compatible API.
2. **Switch models mid session.** Start cheap, then move a hard problem to a stronger model without losing context.
3. **Sessions per project.** Keep multiple work sessions and contexts for one project, each with its own history.
4. **LSP enhanced context.** Crush uses language servers, so it sees the same errors, types and definitions your editor sees.
5. **MCP extensions.** Add capabilities through Model Context Protocol servers over http, stdio or sse.
6. **Runs almost everywhere.** First class support in every terminal on macOS, Linux, Windows, Android and the BSD systems.

## Use cases

1. **Fixing bugs without leaving the terminal.** Paste the error, let Crush find the cause, patch it and rerun the failing test.
2. **Writing a new module.** Describe the interface you want and review the code it writes against your project patterns.
3. **Refactoring with confidence.** Rename a concept across the codebase while language server context keeps references correct.
4. **Learning an unfamiliar repo.** Ask Crush to map the folders and explain how a request flows through the system.
5. **Comparing models on real work.** Run the same task on two providers and keep the better result, all in one session.
6. **Automating project chores.** Update dependencies, tidy configuration, or generate release notes from recent commits.
7. **Coding on a remote server.** Because it is a terminal app, Crush works over SSH where a desktop editor cannot.
8. **Private work with local models.** Point Crush at a local model so your code never leaves the machine.

## Best for

1. **Terminal first developers.** If you live in the shell, Crush meets you there with no new editor to learn.
2. **Model shoppers.** Wide provider support and mid session switching suit people who test models often.
3. **Remote and server work.** A terminal agent travels well to cloud boxes and containers.
4. **Charm fans.** The interface has the same care and polish as the rest of the Charm tool family.

## How to use Crush

1. **Install it.** Use Homebrew, npm, Winget or your package manager. The official repository lists the exact command for each system.
2. **Choose a model.** Pick a Hyper model from the picker for the fastest start, or press the model shortcut and paste your own API key.
3. **Open your project.** Start Crush inside the folder you want to work on, so it can read the right files.
4. **Ask for the job.** Describe the change, the files involved and how you will know it worked, such as a passing test.
5. **Review the diff.** Check every change before you commit. Treat Crush output like a pull request from a fast junior developer.

## How to get the best results

1. **Write project rules once.** A short rules file with your stack, style and test command saves repeated corrections.
2. **Keep tasks small and clear.** One feature or one bug per request gives cleaner diffs than a long wish list.
3. **Let LSP do its work.** Make sure your language server runs for the project, so Crush gets accurate errors and references.
4. **Switch up for hard parts.** Use a cheaper model for bulk edits and a stronger one for design decisions.
5. **Commit often.** Small commits make it easy to keep the good changes and drop the rest.

## Prompts to try

These four prompts are ready to paste into Crush. Replace the bracketed parts with your own details.

1. **Explain then fix.** "The test [name] fails with [error]. Explain the root cause first, then fix it and rerun the test." Good for bugs you want to understand, not just patch.
2. **Add tests.** "Write unit tests for [file], covering the edge cases you can find. Match the style of the existing tests." Good for raising coverage fast.
3. **Refactor safely.** "Split [function] into smaller functions without changing behaviour. Run the full test suite when you finish." Good for careful cleanup.
4. **Map the project.** "Summarise how this project is organised and where I should add [feature]. List the files you would touch and why." Good before you start a bigger change.

## Pros and cons

**Pros:** free to use, beautiful terminal interface, almost any model, mid session model switching, language server context, MCP support, and it runs on nearly every system including remote servers.

**Cons:** it is terminal only, so there is no graphical editor view. You manage your own API keys and model bills. The licence is source available rather than classic open source, which matters if you plan to build a competing product. New users face a learning curve with sessions and configuration.

## Pricing

Crush itself is free. There is no subscription for the tool and no seat price.

- **Crush, $0.** Download and use it on as many machines as you like.
- **Your model provider, varies.** Anthropic, OpenAI and others bill per token through your own key. Costs depend on the model and how much context you send.
- **Hyper, optional.** Charm's provider offers subscription and prepaid options, including zero data retention. Check current Hyper prices on its site before you buy.
- **Local models, $0.** Connect a local model and pay nothing per task, within the limits of your hardware.

Because model costs sit outside Crush, this page lists no starting price.

## Responsible use

Crush can edit files and run commands, so work on a branch and review diffs before merging. Keep API keys in environment variables or a secrets manager, never in code you commit. Check generated code for security holes, copied licence text and invented library calls. If you work on client or private code, choose a provider with data terms you accept, or use a local model. Do not let any agent push to production without a human check.

## Crush vs alternatives

**Claude Code** is Anthropic's terminal agent. It is deeply tuned for Claude models and very capable, but you cannot swap in another provider. Crush trades that tight fit for total model freedom.

**OpenCode** is the closest rival, another open source terminal agent with many providers. Crush stands out for its interface polish, language server use and the Hyper option.

**Cline** lives inside Visual Studio Code rather than the terminal. Choose Cline if you want the agent beside your editor, and Crush if your home is the shell.

### Compare at a glance

| Feature | Crush | Claude Code | OpenCode | Cline |
| --- | --- | --- | --- | --- |
| Free to use | Yes | No, paid plan or API | Yes, open source | Yes, open source |
| Model choice | Many providers, local | Claude only | Many providers, local | Many providers, local |
| Where it runs | Terminal | Terminal | Terminal | VS Code |
| LSP context | Yes | Limited | Yes | Editor based |
| Best for | Terminal polish and model choice | Claude users | Open source terminal work | Editor based agent work |

Features checked 12 December 2026. Check the official sites before you choose, because these tools change fast.

## Watch: Crush in action

No video with a verified length was available when this page was checked. The official repository at https://github.com/charmbracelet/crush shows a demo, install commands and links to the full documentation.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free price, who makes Crush, supported models, Hyper, model switching, LSP, MCP, platforms, installation and the licence.

## Source

Facts checked 12 December 2026 against the official Crush repository at https://github.com/charmbracelet/crush. Re-check on the official site before publishing.
