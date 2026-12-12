---
id: AIT-0840
title: mini-SWE-agent
slug: mini-swe-agent
description: "mini-SWE-agent is a free open source coding agent that fixes GitHub issues from your terminal with any model. You pay only for model use."
category: ai-coding-tools
subcategory: AI Coding Agents
topics: [coding agent, open source, terminal]
entities: [mini-swe-agent, swe-bench]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is mini-SWE-agent free?"
    a: "Yes. It is open source under the MIT licence and free to run. You pay only for the model you connect, or nothing if you run a local model."
  - q: "Who made mini-SWE-agent?"
    a: "The SWE-agent team from Princeton and Stanford, the researchers behind the SWE-bench benchmark and the original SWE-agent."
  - q: "How is it different from SWE-agent?"
    a: "It is the simpler successor. The original SWE-agent is in maintenance mode, and the maintainers recommend mini-SWE-agent for new work."
  - q: "Which models does it support?"
    a: "Almost any model, through LiteLLM, OpenRouter and similar gateways. You supply your own API key and choose the model."
  - q: "Does it work on Windows?"
    a: "It is a Python package and can run on macOS, Linux and Windows, though the shell based design feels most natural on macOS and Linux."
  - q: "Is it safe to run on my project?"
    a: "Use a sandbox such as Docker or a disposable clone, and keep confirm mode on. The agent runs real shell commands, so treat it like a new hire with terminal access."
  - q: "Does it need an account?"
    a: "No. There is no sign up and no hosted service. Install the package, add a model key and run it."
  - q: "What is SWE-bench Verified?"
    a: "A benchmark of real GitHub issues used to test coding agents. The project reports scores above 74 percent, which depends on the model used."
  - q: "Can I use it in my own code?"
    a: "Yes. Python bindings let you import the agent, model and environment classes and build your own workflow."
  - q: "Does it open pull requests?"
    a: "It produces changes in your working copy or sandbox. Reviewing, committing and opening a pull request remain your job."
vendor: SWE-agent team, Princeton and Stanford
officialUrl: https://mini-swe-agent.com
pricing:
  free: true
  currency: USD
platforms: [macos, linux, windows]
factsCheckedOn: 2026-12-12
alternatives: [aider, opencode, cline]
kind: tool
---

## Summary

mini-SWE-agent is a free open source coding agent from the Princeton and Stanford team behind SWE-bench and SWE-agent. It runs in your terminal, gives a language model one tool, the bash shell, and lets it explore a repository, edit files, run tests and work toward a fix. There is no subscription. You bring your own model access and pay that provider for what you use.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | mini-SWE-agent is a free open source coding agent from the Princeton and Stanford team behind SWE-bench and SWE-agent. |
| Vendor | SWE-agent team, Princeton and Stanford |
| Free plan | Yes, fully free open source |
| Paid plans from | No paid plan. You pay your model provider |
| Category | ai-coding-tools |
| Official site | https://mini-swe-agent.com |
| Facts checked on | 12 December 2026 |

## What is mini-SWE-agent?

mini-SWE-agent is the successor to SWE-agent. The older project is now in maintenance mode, and its maintainers point new users to mini-SWE-agent instead. Version 2 is current, with a migration guide for version 1 users. The design is deliberately small. The core agent class is about 100 lines of Python, the message history stays linear, and every action runs as an independent shell command.

That simplicity is the point. Many coding agents add custom tools, special editing formats and provider specific tool calling. mini-SWE-agent skips all of that. The model writes a bash command, the command runs, and the output goes back into the history. Because the interface is just the shell, the agent works with almost any model through LiteLLM, OpenRouter and similar gateways, and it is easy to read, audit and sandbox.

The project reports scores above 74 percent on SWE-bench Verified, the benchmark that tests whether an agent can fix real GitHub issues. Treat that number as the project claim, not a promise for your codebase. Results depend heavily on the model you connect, the quality of the issue description and whether your tests actually catch regressions.


## Features

1. **Bash only tool use.** The model gets one tool, the shell. It lists files, reads code, edits with standard commands and runs your test suite, with no custom tool format to learn.
2. **Any model through LiteLLM.** Connect models from many providers through LiteLLM or a gateway such as OpenRouter. You choose the model and pay that provider directly.
3. **Confirm mode by default.** The command line tool starts by asking you to approve each command. You can switch to a faster mode once you trust the setup, or type commands yourself.
4. **Sandboxed environments.** Run the agent locally or inside Docker, Podman, Singularity, Apptainer or bubblewrap, so a wrong command cannot reach the rest of your machine.
5. **Batch inference.** Run the agent across many tasks at once, which suits benchmark work, regression studies and trying the same issue with different models.
6. **Python bindings.** Use the agent classes from your own Python code to build a custom workflow, a research harness or an internal tool on top of the same small core.

## Use cases

1. **Fixing a GitHub issue.** A maintainer points the agent at a reported bug in a sandboxed copy of the repository, reviews the proposed patch, then runs the full test suite before merging.
2. **Comparing models.** A researcher runs the same set of issues through three models and compares pass rates and cost, because the agent scaffold stays identical.
3. **Learning how agents work.** A developer reads the short source code and the companion tutorial to understand the agent loop without a large framework in the way.
4. **Terminal chores.** An engineer asks the agent to find every call site of a deprecated function and update them, approving each command as it goes.
5. **Benchmark research.** A lab runs batch inference on SWE-bench style tasks to measure a new model under controlled conditions.
6. **Trying a local model.** A hobbyist connects a local model and tests whether it can fix small issues with no cloud bill at all.
7. **Reproducing a failure.** A tester asks the agent to write and run a script that reproduces a bug before any fix is attempted.
8. **Auditing agent behaviour.** A security reviewer reads the linear history of commands and outputs to see exactly what the agent did and why.

## Best for

1. **Researchers.** The small codebase, batch mode and benchmark heritage make it a clean test bed for model and scaffold experiments.
2. **Open source maintainers.** It is free, MIT licensed and model neutral, so a project can try automated fixes without buying seats.
3. **Developers who like the terminal.** There is no editor plugin to install and no account to create. If you live in the shell, it fits your habits.
4. **Teams with strict data rules.** Run it in a sandbox with a model you control, and no vendor platform sits between the agent and your code.

## How to use mini-SWE-agent

1. **Install the package.** Run pip install mini-swe-agent, or try it without a permanent install by using uvx or pipx. Python is required.
2. **Set up your model.** Run the first time setup wizard and add the API key for your chosen provider. Include the provider in the model name.
3. **Open a safe copy of your project.** Work in a clone or a container, never in the only copy of important work. A sandbox environment is the safer default.
4. **Give the agent a task.** Start the mini command with a clear task description, such as the issue text, the failing test and what done looks like.
5. **Review before you merge.** Read every change, run your own tests and check the diff by hand. The agent proposes, you decide.

## How to get the best results

1. **Write the issue like a ticket.** Include the error, the expected behaviour and the file or test that shows the problem. Vague tasks produce wandering agents.
2. **Start in confirm mode.** Approve commands until you see how the model behaves in your repository. Speed comes later, trust comes first.
3. **Use a sandbox for anything risky.** Containers limit the blast radius of a bad command and make runs repeatable for comparison.
4. **Cap the cost per run.** Set a spending limit in your provider account or run configuration so a stuck loop cannot run up a large bill.
5. **Keep tests fast and honest.** The agent relies on test output to judge itself. A quick, reliable test suite improves every result.

## Prompts to try

These four prompts are ready to paste or adapt. Replace the details with your own.

1. **Fix the failing test.** "The test in tests/test_parser.py fails with an index error on empty input. Reproduce it, find the cause, fix the code and run the full test file."
2. **Find and update call sites.** "Find every place that calls the old save_record function, update them to the new signature, then run the test suite and summarise the changes."
3. **Explain before editing.** "Explore this repository and explain how authentication works. Do not change any file yet. List the key files and the flow in plain words."
4. **Reproduce first.** "Write a small script that reproduces the bug described in this issue, run it to confirm the failure, and only then propose a fix."

## Pros and cons

**Pros:** Free and MIT licensed, tiny readable codebase, works with almost any model, strong benchmark heritage, easy to sandbox, no account and no seat pricing.

**Cons:** Terminal only, with no editor interface or visual diff view. You manage installation, model keys and costs yourself. It is a research grade tool, so polish and support are limited, and a weak model gives weak results.

## Pricing

- **Free, $0.** The software is open source under the MIT licence. Every feature, including the command line tool, batch inference and Python bindings, is included.
- **Model costs are yours.** You pay the provider of the model you connect, per token or per request, under that provider pricing. A local model can remove that cost.
- **No paid tier.** There is no subscription, no seat licence and no hosted plan to upgrade to. Support comes from the documentation and the community.

## Responsible use

An agent with shell access can delete files, leak secrets or run harmful commands if you let it. Run it in a sandbox or a disposable clone, keep confirm mode on for sensitive work, and never give it production credentials. Review every patch before merging, and check that generated code does not copy licensed material in ways your project cannot accept.

## mini-SWE-agent vs alternatives

**Aider.** Aider is a terminal pair programmer built for interactive editing with you in the loop, including git commits as it goes. mini-SWE-agent is more autonomous and more minimal, aimed at task completion and research.

**OpenCode.** OpenCode is a fuller terminal coding assistant with a richer interface and provider support. mini-SWE-agent trades that polish for a tiny, auditable core.

**Cline.** Cline works inside VS Code with visual diffs and approval buttons. mini-SWE-agent stays in the shell and suits users who prefer commands over panels.


### Compare at a glance

| Feature | mini-SWE-agent | Aider | OpenCode | Cline |
| --- | --- | --- | --- | --- |
| Free plan | Yes, fully free | Yes | Yes | Yes |
| Paid plans from | None, pay your model provider | Check official site | Check official site | Check official site |
| Interface | Terminal | Terminal | Terminal | VS Code |
| Best for | Research and autonomous fixes | Interactive editing | Terminal assistance | Editor based agent work |
| Open source | Yes, MIT | Yes | Yes | Yes |

Prices checked 12 December 2026. Check the official site before you pay, because prices change.

## Watch: mini-SWE-agent in action

No verified video is listed here, because video lengths could not be confirmed from an official source. Start with the official site and documentation instead: https://mini-swe-agent.com

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers covering the free plan, pricing, main features, limits and who the tool suits.

## Source

Facts checked 12 December 2026 against the official mini-SWE-agent documentation and project pages, including the version 2 migration notes and installation guide: https://mini-swe-agent.com
