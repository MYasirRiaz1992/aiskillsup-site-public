---
id: AIT-0033
title: JetBrains AI Assistant
slug: jetbrains-ai-assistant
description: "JetBrains AI Assistant brings code completion, chat and the Junie coding agent into JetBrains IDEs. Free plan available, paid plans from $10 a month."
category: ai-coding-tools
subcategory: ""
topics: [coding, ai-agent, ide]
entities: [jetbrains-ai-assistant, jetbrains]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: "Is JetBrains AI Assistant free?"
    a: "Partly. AI Free costs $0 and gives unlimited code completion plus 3 AI credits every 30 days. It needs a commercial JetBrains IDE licence and IDE version 2025.1 or later."
  - q: "How much does JetBrains AI cost?"
    a: "AI Free is $0, AI Pro is $10 a month or $100 a year with 10 credits, and AI Ultimate is $30 a month or $300 a year with 35 credits. One credit equals $1 of AI use."
  - q: "What is Junie?"
    a: "Junie is JetBrains' coding agent. You give it a task, and it plans the work, edits files, runs tests and hands you a diff. It runs in the IDE, in the Junie CLI and in CI."
  - q: "Which IDEs work with JetBrains AI Assistant?"
    a: "IntelliJ IDEA, PyCharm, WebStorm, GoLand, Rider and the other JetBrains IDEs. AI Free needs IDE version 2025.1 or later and a commercial licence."
  - q: "What is JetBrains Air?"
    a: "Air is the agent workspace in JetBrains IDEs, launched in September 2026. It runs Junie and other agents such as Claude Agent, Codex, Gemini CLI and GitHub Copilot."
  - q: "What models does JetBrains AI use?"
    a: "It connects to models from OpenAI, Anthropic, Google and xAI, plus JetBrains' own Mellum model for code completion. You can also bring your own API key."
  - q: "Do I need a JetBrains IDE licence to use it?"
    a: "Yes. JetBrains AI is a service inside JetBrains IDEs, not a separate app. AI Free is not available in Community editions, in Android Studio or without a paid IDE subscription."
  - q: "What is an AI credit?"
    a: "One AI credit equals $1 of AI use on third-party models, billed at public API rates with no surcharge. Code completion on JetBrains' own models does not use credits."
  - q: "Is AI Pro included with the All Products Pack?"
    a: "Yes. AI Pro comes at no extra cost with the All Products Pack and dotUltimate subscriptions, with 10 credits every 30 days for individuals and 20 per seat for organisations."
  - q: "Can I use my own API key instead of credits?"
    a: "Yes. AI Assistant and Junie accept API keys from Anthropic, OpenAI and Google, so you can pay your model provider directly and skip the JetBrains credit system."
vendor: JetBrains
officialUrl: https://www.jetbrains.com/ai/
pricing:
  free: true
  from: 10
  currency: USD
platforms: [windows, macos, linux]
factsCheckedOn: 2026-12-06
alternatives: [github-copilot, cursor, claude]
kind: tool
---

## Summary

JetBrains AI Assistant is the AI layer built into JetBrains IDEs such as IntelliJ IDEA, PyCharm and WebStorm. It gives you code completion, chat, commit messages and coding agents, including Junie, JetBrains' own agent. It runs on a credit system: AI Free costs $0 with 3 credits a month, AI Pro is $10 a month with 10 credits, and AI Ultimate is $30 a month with 35 credits.

## Key facts

| | |
|---|---|
| What it does | AI completion, chat and coding agents inside JetBrains IDEs |
| Vendor | JetBrains |
| Free plan | Yes, AI Free with unlimited completion and 3 credits a month |
| Paid plans from | $10 a month (AI Pro), AI Ultimate $30 |
| Coding agent | Junie, plus Claude Agent, Codex and Gemini in Air |
| Platforms | Windows, macOS, Linux |
| Official site | https://www.jetbrains.com/ai/ |
| Facts checked on | 6 December 2026 |

## What is JetBrains AI Assistant?

JetBrains AI Assistant is a collection of AI features built into JetBrains IDEs. It is not a separate app. It lives in the IDE you already use, and it connects to AI models from OpenAI, Anthropic, Google and xAI, plus JetBrains' own Mellum model for code completion.

The Assistant covers the daily work: inline code completion as you type, chat about your code, code generation, commit messages, error explanations and test generation. For bigger jobs there is Junie, JetBrains' coding agent. You give Junie a task in plain words, and it plans the work, edits files, runs tests and hands you a diff. Junie also runs as a command line tool and in CI.

In September 2026 JetBrains launched Air, an agent workspace inside the IDE. Air runs Junie and other agents, including Claude Agent, Codex, Gemini CLI and GitHub Copilot, so you can pick the agent that fits the task.

JetBrains AI runs on credits. One AI credit equals $1 of AI use on third-party models, billed at public API rates with no surcharge. Code completion on JetBrains' own models does not use credits, and local models you run yourself through Ollama or LM Studio are unlimited.

> **Tip:** If you already pay for the JetBrains All Products Pack, check your account before you buy AI Pro. AI Pro is included at no extra cost, with 10 credits every 30 days.

## Features

1. **Code completion.** Unlimited inline completions on JetBrains' own Mellum model, on every plan including AI Free. Completion does not use credits.
2. **AI Chat.** Ask questions about your code, get explanations, generate code and fix errors, with the full context of your project.
3. **Junie.** The JetBrains coding agent. It plans a task, edits files, runs tests and gives you a diff. It works in the IDE, in the Junie CLI and in GitHub or GitLab CI.
4. **Air workspace.** The agent workspace that runs Junie, Claude Agent, Codex, Gemini CLI and GitHub Copilot side by side, so you can switch agents without leaving the IDE.
5. **Commit messages.** Generate clear commit messages from your diff, in the style your team uses.
6. **Local models.** Use your own local models through Ollama, LM Studio or any OpenAI compatible server, with no credit cost and no data leaving your machine.

## Use cases

1. **Completing code faster.** A Java developer types a method name and accepts the completion, which knows the project's types and conventions.
2. **Understanding a large codebase.** A new team member asks the chat to explain a module and its dependencies before touching the code.
3. **Building a feature with Junie.** A developer describes a REST endpoint, and Junie writes the code, the tests and the wiring, then hands over a diff.
4. **Writing commit messages.** A developer generates a message from the diff instead of writing one by hand.
5. **Fixing a failing test.** A developer asks why a test fails, gets the cause, and applies the suggested fix.
6. **Reviewing a pull request.** A reviewer asks the chat to summarise what a change does before reading the diff.
7. **Working offline with local models.** A developer with strict privacy rules uses a local model for completion and chat, with no cloud calls.
8. **Running agents in CI.** A team runs Junie in CI to check a change, with the agent reporting back on the pull request.

## Best for

1. **JetBrains IDE users.** If you live in IntelliJ IDEA, PyCharm or WebStorm, the Assistant is already where you work, with no new editor to learn.
2. **All Products Pack subscribers.** AI Pro is included at no extra cost, so the credit quota is already paid for.
3. **Java and Kotlin teams.** The completion and the agent understand JetBrains' deep language support, which is strongest for JVM languages.
4. **Privacy conscious teams.** Local models, your own API keys and the credit system give you control over where your code goes.

## How to use JetBrains AI Assistant

1. **Open a JetBrains IDE, version 2025.1 or later.** AI Free needs a commercial IDE licence. Community editions and Android Studio do not get AI Free.
2. **Enable JetBrains AI.** Go to Settings, then Tools, then AI Assistant, and enable it. Sign in with your JetBrains Account.
3. **Pick a plan.** AI Free gives 3 credits every 30 days. Start the 30 day AI Pro trial for 10 credits, or buy AI Pro at $10 a month.
4. **Try completion first.** Start typing in a file and accept a suggestion with Tab. Completion is unlimited and costs no credits.
5. **Use chat and Junie for bigger jobs.** Open the chat panel for questions, or ask Junie to take on a task. Review every diff before you accept it.

## How to get the best results

1. **Let completion do the small work.** Accept inline suggestions for boilerplate and let the agent handle the bigger jobs. That saves your credits for the work that needs them.
2. **Use Junie for multi file tasks.** A single chat message is fine for one function. For a feature that touches several files, give Junie the task and let it plan.
3. **Write guidelines for Junie.** Record your coding rules in a guidelines file. Junie follows them, so the code it writes matches your team's style.
4. **Bring your own key for heavy use.** If you run agents all day, an Anthropic or OpenAI API key can be cheaper than buying top-up credits at $1 each.
5. **Check the diff, not just the tests.** Junie can pass the tests and still write code you would not want. Read the changes before you merge.

## Prompts to try

These three prompts are ready to paste. Replace the bracketed parts with your own details. They work in the AI Chat panel or as a task for Junie.

1. **Explain a class.** "Explain what [class name] does in plain English, including its main methods and what it depends on." Good for learning unfamiliar code.
2. **Build an endpoint.** "Add a [method] endpoint to [controller] that [task]. Follow the existing code style, add validation, and write a unit test." Good for a complete small feature with Junie.
3. **Fix a test failure.** "The test [test name] fails with [error message]. Explain the cause in two sentences, then fix the code and run the test again." Good for a fast debugging loop.

## Pros and cons

**Pros:** unlimited code completion on every plan, including Free. Junie is a capable agent that lives in the IDE you already use. Air lets you run other agents too. You can bring your own API key or local models and skip the credits. AI Pro is included with the All Products Pack.

**Cons:** the credit system is thin for heavy agent use: 10 credits on Pro can go fast on long Junie tasks, and top-ups cost $1 each. AI Free needs a paid IDE licence, so it is not free for everyone. The Assistant is tied to JetBrains IDEs, so it does not help if you work in VS Code. Organisations buy shared credits, which needs admin setup.

## Pricing

JetBrains AI is a service inside JetBrains IDEs, billed separately from the IDE licence. Prices checked 6 December 2026.

- **AI Free, $0.** Unlimited AI completion in JetBrains IDEs, unlimited local models, and 3 AI credits every 30 days for cloud chat and agents. Only for commercial IDE versions. No top-up credits can be bought.
- **AI Pro, $10 a month or $100 a year.** Everything in Free, plus 10 AI credits every 30 days. A free 30 day trial is available on first activation. Included at no extra cost with the All Products Pack and dotUltimate.
- **AI Ultimate, $30 a month or $300 a year.** Everything in Pro, plus 35 AI credits every 30 days, which is 30 credits plus a 5 credit bonus. For frequent agent use.
- **Top-up credits, $1 each.** Buy more credits in the IDE widget or your JetBrains Account. Top-up credits are valid for 12 months.
- **Organisations.** Teams buy shared AI credits in any amount, valid for 12 months, at API rates. AI governance plans are also available: Basic is free, Business is free during early access, and Enterprise is priced by JetBrains.

One AI credit equals $1 of AI use. Third-party models are billed at public API rates, with no surcharge. JetBrains AI is not available in China.

### Monthly price at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of JetBrains AI monthly prices for individuals: Free 0 dollars, Pro 10 dollars, Ultimate 30 dollars">
<title>JetBrains AI monthly prices</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">Free</text>
<rect x="70" y="10" width="4" height="18" fill="#2563eb" />
<text x="80" y="22" font-size="14" fill="#0f1e3d">$0</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">Pro</text>
<rect x="70" y="50" width="100" height="18" fill="#2563eb" />
<text x="176" y="62" font-size="14" fill="#0f1e3d">$10</text>
<text x="0" y="102" font-size="14" fill="#0f1e3d">Ultimate</text>
<rect x="70" y="90" width="300" height="18" fill="#7c3aed" />
<text x="376" y="102" font-size="14" fill="#0f1e3d">$30</text>
<text x="0" y="170" font-size="12" fill="#64748b">Monthly price in US dollars, checked 6 December 2026. Yearly billing saves two months.</text>
</svg>

## Responsible use

> **Note:** Junie can change many files at once, so a bad instruction can do real damage. Keep it on tasks you understand, review every diff, and never let it run commands you would not run yourself.

Do not paste passwords, API keys, private customer data or trade secrets into the chat or into Junie. Do not accept generated code without reading it, and run the tests before you commit. For production changes, check security sensitive code by hand. If your team has privacy rules, check whether your model calls leave your machine: local models keep everything local, while cloud models send your code to the model provider.

## JetBrains AI Assistant vs alternatives

**GitHub Copilot** works in many editors, including VS Code, and has a free plan with 2,000 completions a month and Pro at $10 a month. JetBrains AI is the better fit if you already live in a JetBrains IDE, because its completion understands the IDE's language support. Copilot wins if you work across editors.

**Cursor** is an editor built around an agent, with a free plan and Plus at $8 a month. JetBrains AI meets you in the IDE you already use, and Air can even run other agents. Cursor wins if you want one editor where the agent is the main feature. JetBrains AI wins if you want to keep your JetBrains workflow.

**Claude** is the chatbot and Claude Code is the coding agent. Claude Code is often praised for careful, well structured code, and it can run inside JetBrains Air. JetBrains AI wins on completion and on price for light use, because completion is unlimited and free. Claude Code wins for long agent sessions where credit limits get in the way.

### Compare at a glance

| | JetBrains AI Assistant | GitHub Copilot | Cursor | Claude |
|---|---|---|---|---|
| Free plan | Yes, unlimited completion, 3 credits a month | Yes, 2,000 completions a month | Yes, limited Agent and Chat | Yes |
| Paid plans from | $10 a month (AI Pro) | $10 a month (Pro) | $8 a month (Plus) | $20 a month (Pro) |
| Best for | JetBrains IDE users | Developers who live in GitHub | Agent coding in one editor | Long documents, careful writing |
| Coding agent | Junie | Agent mode, cloud agent | Agent, Plan Mode, Cloud agents | Claude Code |
| Image creation | No | Not stated | Not stated | No |
| Web search | Not stated | Not stated | Not stated | Yes |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: JetBrains AI Assistant in action

Two videos, both checked 6 December 2026:

- **Stop Coding like it's 2020** (YouTube, EmbarkX). Works with Junie in JetBrains Air, builds a GitHub Profile Analyzer, and covers the Agent Client Protocol and reusable AI skills. [Watch on YouTube](https://www.youtube.com/watch?v=vMVSrd4XHHE)
- **How Junie Helps You Code Faster with Kotlin in IntelliJ IDEA** (YouTube, Kotlin by JetBrains, official). Junie takes on full-stack Kotlin tasks in IntelliJ IDEA, with the AI Assistant alongside it. [Watch on YouTube](https://www.youtube.com/watch?v=54__1gK2K4U)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, the cost, Junie, supported IDEs, Air, models, the IDE licence, AI credits, the All Products Pack and using your own API key.

## Source

Facts and prices checked 6 December 2026 against JetBrains' official AI plans and pricing page and the JetBrains AI plans and usage documentation. Re-check on the official site before publishing: https://www.jetbrains.com/ai/
