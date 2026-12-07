---
id: AIT-0038
title: Aider
slug: aider
description: "Aider is a free open-source AI pair programmer that runs in your terminal. It edits code in your Git repo and commits every change."
category: ai-coding-tools
subcategory: ""
topics: [coding, terminal, pair-programming]
entities: [aider]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: "Is Aider free?"
    a: "Yes. Aider is free and open source under Apache 2.0. There is no paid tier. You pay only your LLM provider for the API calls Aider makes."
  - q: "How do I install Aider?"
    a: "Run python -m pip install aider-install, then run aider-install. You can also install it with uv, pipx, or the install script from aider.chat."
  - q: "What models does Aider work with?"
    a: "Aider works with Claude, GPT, Gemini, DeepSeek, xAI, OpenRouter, Azure, Bedrock and Vertex AI, plus local models through Ollama, LM Studio or any OpenAI-compatible API."
  - q: "What is the repo map?"
    a: "The repo map is a compact map of your whole codebase that Aider builds for the model. It helps Aider work well in larger projects where the model cannot read every file."
  - q: "Does Aider commit my changes?"
    a: "Yes. Aider automatically commits each change with a sensible commit message. You can review, diff and undo every change with normal Git tools."
  - q: "Can I use Aider inside my editor?"
    a: "Yes. You can run Aider from within your editor, or ask for changes by adding comments to your code and Aider will get to work on them."
  - q: "Is Aider still maintained?"
    a: "Aider is not archived and its site still presents it as a maintained product, but the public repo has been quiet since May 2026. Check the repo before you adopt it for a long project."
  - q: "What is Architect mode?"
    a: "Architect mode splits the work between two models. One model plans the change and another edits the code, which gives more controlled results on multi-file changes."
  - q: "Can Aider test my code?"
    a: "Yes. Aider can run your linters and test suites every time it makes a change, and it can fix the problems your tests find."
  - q: "How is Aider different from Cursor?"
    a: "Aider runs in your terminal, works with any model, and costs nothing but API calls. Cursor is a paid editor with its own agent built in."
vendor: Aider
officialUrl: https://aider.chat
pricing:
  free: true
platforms: [macos, windows, linux]
factsCheckedOn: 2026-12-06
alternatives: [claude-code, cursor, github-copilot]
kind: tool
---


## Summary

Aider is a free, open-source AI pair programmer that runs in your terminal. You chat with it about your code, and it edits the files in your Git repository, runs your tests, and commits each change with a clear message. It works with almost any language model, and it costs nothing but the API calls you make.

## Key facts

| | |
|---|---|
| What it does | AI pair programming in your terminal, with Git-aware editing |
| Vendor | Aider, created by Paul Gauthier |
| Free plan | Yes, free and open source under Apache 2.0 |
| Paid plans from | No paid tier, you pay your LLM provider directly |
| Models | Claude, GPT, Gemini, DeepSeek, local models and more |
| Platforms | macOS, Windows, Linux, terminal |
| Official site | https://aider.chat |
| Facts checked on | 6 December 2026 |

## What is Aider?

Aider is a command-line tool that lets you pair program with a large language model. You open a terminal in your project folder, start Aider, and talk about the code in plain words. Aider edits the files for you, in place, and tracks every change with Git commits by default. You can start a new project from nothing or build on a codebase that already exists.

Aider builds a map of your entire codebase, called the repo map, and gives it to the model. That map is what lets Aider work well in larger projects, where the model cannot read every file. It works with most popular programming languages, including Python, JavaScript, Rust, Ruby, Go, C++, PHP, HTML and CSS, and dozens more.

Aider connects to almost any model. It works best with Claude, DeepSeek, GPT and Gemini, and it also connects to local models through Ollama and LM Studio. You can even talk to a model through its web chat interface, and Aider streamlines the copy and paste back and forth. You can add images and web pages to the chat for visual context, and you can speak to Aider with your voice.

Aider is not a hosted service. There is no account, no monthly plan and no dashboard. It runs on your machine, in your terminal, on your repository. That is the whole point: a simple tool that does one job well, for the price of the API calls alone.

One honest note: the public repo has been quiet since May 2026. It is not archived, and the site still presents Aider as a maintained product, but no new commits have landed in months. The tool still works, and the community still uses it, but check the repo before you adopt it for a long project.

> **Tip:** Add the files you want to change with the /add command before you ask for an edit. Aider works best when it knows exactly which files are in play, and the repo map fills in the rest.

## Features

1. **Git-aware editing.** Aider edits files in your repository and commits each change with a sensible message. You can diff, manage and undo every change with familiar Git tools.
2. **Repo map.** Aider builds a map of your whole codebase, so the model understands how the pieces fit together, even in a large project.
3. **Any model.** Connect to Claude, GPT, Gemini, DeepSeek and many more, or run a local model. Switch models with a single flag.
4. **Architect mode.** Split the work between two models: one plans the change and another edits the code. This gives more controlled results on multi-file changes.
5. **Automatic lint and test.** Aider can run your linters and test suites every time it makes a change, and fix the problems your tests find.
6. **Voice and images.** Speak to Aider about your code, or add images and web pages to the chat for visual context, screenshots and reference docs.

## Use cases

1. **Building a new feature.** A developer describes the feature in the terminal, and Aider creates the files, writes the code and commits it step by step.
2. **Fixing a bug.** A developer pastes an error message, and Aider finds the cause, edits the right files and runs the tests to prove the fix.
3. **Refactoring a module.** A developer asks Aider to split a long file, and Aider moves the code, updates the imports and commits each step.
4. **Adding tests.** A developer asks for tests for a new function, and Aider writes them, runs them and fixes the failures.
5. **Onboarding to a codebase.** A developer opens an unfamiliar repo and asks Aider how it works, then asks follow-up questions about files and behaviour.
6. **Working in any editor.** A developer runs Aider from inside their editor of choice, or leaves comments in the code and lets Aider get to work on them.
7. **Coding on a remote server.** A developer SSHs into a server, starts Aider in the terminal, and edits the code where it lives, with no editor to install.
8. **Trying a cheap model first.** A developer points Aider at DeepSeek or a local model for a simple edit, and saves the expensive model for the hard reasoning.

## Best for

1. **Terminal-first developers.** If you live in the terminal, Aider meets you there, with no editor, no browser tab and no account.
2. **Developers who want any model.** Aider connects to almost any LLM, so you can pick the model that fits the job and the budget.
3. **Developers who trust Git.** Every change is a commit, so you can review, undo and compare with tools you already know.
4. **Budget-conscious builders.** Aider itself costs nothing. A small edit on a cheap model can cost a few cents, and you pay only for what you use.

## How to use Aider

1. **Install it.** Run python -m pip install aider-install, then run aider-install. You can also use uv, pipx, or the install script from aider.chat.
2. **Open your project.** Change into your project folder with cd, so Aider works on the right repository.
3. **Pick a model and key.** Start Aider with your model and API key, for example aider --model deepseek --api-key deepseek=YOUR_KEY, or aider --model sonnet for Claude.
4. **Add files and ask.** Add the files you want to change with /add, then describe the change in plain words. Aider edits the files and shows you a diff.
5. **Review and commit.** Check the diff, run the tests, and let Aider commit the change. Use /undo to revert the last commit if something is wrong.

## How to get the best results

1. **Add files before you ask.** Tell Aider which files are in play. The repo map helps, but a clear file list keeps the model focused.
2. **Ask for one change at a time.** A single clear task gets a clean edit. A long list of unrelated changes in one message gets a messy one.
3. **Use Architect mode for big changes.** Let one model plan and another edit when a change spans many files. The plan costs a little extra, and the result is far cleaner.
4. **Let it run the tests.** Turn on lint and test runs so Aider catches its own mistakes. A fix that passes your tests is a fix you can trust.
5. **Commit often, undo fast.** Aider commits each change, so you can undo the last one with /undo. Small steps make a wrong turn cheap to reverse.

## Prompts to try

These three prompts are ready to paste into Aider. Replace the bracketed parts with your own details.

1. **Add a feature.** "Add a [feature] to this project. Create the files it needs, wire it into [entry point], and add tests that cover the new behaviour." Good for a first task that shows the full loop.
2. **Fix a failing test.** "The test [test name] fails with this error: [paste error]. Find the root cause, fix the code, and run the test again to prove it passes." Good for a bug with a clear signal.
3. **Refactor safely.** "Refactor [file name] to split it into smaller modules, one per responsibility. Keep the public API the same, update all imports, and run the full test suite." Good for cleaning up a file that grew too long.

## Pros and cons

**Pros:** free and open source, works with almost any model including local ones, Git-aware editing with automatic commits, a repo map that handles large codebases, runs in any terminal on any machine, and no account or monthly bill.

**Cons:** there is no hosted version and no graphical interface, so you must be comfortable in a terminal. You need your own API key before it does anything. The homepage still lists older models, so the docs feel dated. The public repo has been quiet since May 2026, which raises a question about long-term maintenance. There is no built-in image creation or web search.

## Pricing

Aider is free. Prices checked 6 December 2026 on aider.chat.

- **Aider, $0.** The tool is free and open source under Apache 2.0. There is no paid tier, no monthly plan and no per-seat fee.
- **Model API calls, pay as you go.** You pay your LLM provider for the calls Aider makes. Bring your own key from Anthropic, OpenAI, Google, DeepSeek, OpenRouter or a local model, and pay that provider directly.

Your cost depends on the model and the size of the task. A short edit on DeepSeek or a local model can cost a few cents or nothing at all. A long session on a top Claude model costs more. Aider shows the token count and cost as you work, so you can watch the spend.

### Monthly price at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart: Aider 0 dollars a month, Cursor from 8 dollars, GitHub Copilot from 10 dollars, Claude Code from 17 dollars">
<title>Monthly prices compared</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">Aider</text>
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
<text x="0" y="170" font-size="12" fill="#64748b">Aider is free. You pay only for model API calls. The bars show the lowest paid monthly plan of each alternative, checked 6 December 2026.</text>
</svg>

## Responsible use

> **Note:** Aider commits every change to Git by default, so a mistake is easy to undo, but a bad commit can still reach a shared branch. Review each diff before you push, and never let Aider commit secrets or keys.

Do not give Aider your production credentials or let it run commands you would not run yourself. Keep your API keys out of the code and out of the chat. Review every diff before you push it, and run your tests before you ship. Do not use Aider to write work you submit as your own, and check its output before you trust it with user data or production code.

## Aider vs alternatives

**Claude Code** is Anthropic's own terminal agent. It is deeper, faster and tied to a Claude plan or API account, with a polished agent loop. Aider is the free, open, model-agnostic version of the same idea, and it costs nothing but API calls.

**Cursor** is a paid editor with its own agent built in. It is smoother out of the box, with Tab autocomplete, Plan Mode and Cloud agents. Aider is the terminal-first choice for developers who want any model and no monthly bill.

**GitHub Copilot** is the safe choice inside GitHub. It completes code, chats, reviews and runs agents, all tied to your GitHub account. Aider is the free, open choice that works with any provider and keeps every change as a Git commit you can inspect.

### Compare at a glance

| | Aider | Claude Code | Cursor | GitHub Copilot |
|---|---|---|---|---|
| Free plan | Yes, free and open source | No, needs a paid Claude plan or API account | Yes | Yes |
| Paid plans from | No paid tier, pay your LLM provider only | $17 a month (Pro, annual billing) | $8 a month (Plus) | $10 a month (Pro) |
| Best for | Terminal-first developers who want any model | Terminal-first agent coding | Agent coding in one editor | Developers who want AI inside their editor and GitHub flow |
| Coding agent | Yes, it is a coding agent | Yes, it is a coding agent | Yes, Agent, Plan Mode, Cloud agents | Yes, agent mode |
| Image creation | No | Not stated | Not stated | Not stated |
| Web search | No | Not stated | Not stated | Not stated |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: Aider in action

One video, checked 6 December 2026:

- **I Let Aider AI Refactor My App** (YouTube, Better Stack). A hands-on walkthrough that shows Aider refactoring a real app in the terminal, from install to a working refactor. [Watch on YouTube](https://www.youtube.com/watch?v=cTSvN0YLMgw)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, install, models, the repo map, commits, editors, maintenance, Architect mode, tests and Cursor.

## Source

Facts and prices checked 6 December 2026 against the official site: https://aider.chat
