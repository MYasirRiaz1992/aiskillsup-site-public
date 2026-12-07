---
id: AIT-0031
title: Gemini Code Assist
slug: gemini-code-assist
description: "Gemini Code Assist is Google's AI coding assistant for VS Code and JetBrains IDEs. New sales ended October 2026 and Google now points users to Antigravity."
category: ai-coding-tools
subcategory: ""
topics: [coding, ai-agent, ide]
entities: [gemini-code-assist, google]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: "Is Gemini Code Assist still available?"
    a: "Only for existing customers. Google stopped selling new Standard and Enterprise subscriptions on 9 October 2026. Existing subscriptions stay supported until the end of each contract."
  - q: "What replaces Gemini Code Assist?"
    a: "Google Antigravity. Google points all new users to Antigravity, its agentic development environment, which is included in Gemini Enterprise editions."
  - q: "When does Gemini Code Assist stop working?"
    a: "There is no single shutdown date. Annual plans can auto renew until 31 January 2027, monthly plans until 31 December 2027, and Gemini Enterprise entitlements end 31 March 2027."
  - q: "Is Gemini Code Assist free?"
    a: "No, not any more. The free tier for individuals stopped on 18 June 2026. Existing paid plans are Standard at $19 a user a month on an annual term and Enterprise at $45."
  - q: "Which IDEs does Gemini Code Assist support?"
    a: "VS Code and JetBrains IDEs, including IntelliJ IDEA and PyCharm. It also powers the Gemini CLI in the terminal."
  - q: "What models does Gemini Code Assist use?"
    a: "Support is limited to the Gemini 3.x model family. The newer Gemini 4 models are available in Antigravity, not in Code Assist."
  - q: "Can I still add licenses to my Code Assist subscription?"
    a: "Yes, until 31 January 2027. After that date no new licenses can be added to an existing subscription."
  - q: "What is agent mode in Gemini Code Assist?"
    a: "Agent mode turns Code Assist into a coding agent that plans a task and carries it out across files. It arrived as a preview in 2026 and works through the Gemini CLI."
  - q: "Does Gemini Code Assist train on my code?"
    a: "Google says Code Assist does not train on your code for enterprise plans. Check the current privacy terms on Google Cloud before you use it with private code."
  - q: "Should new users buy Gemini Code Assist?"
    a: "No. Google no longer sells it to new customers. New users should look at Antigravity, GitHub Copilot or Cursor instead."
vendor: Google
officialUrl: https://cloud.google.com/gemini/docs/codeassist
pricing:
  free: false
  from: 19
  currency: USD
platforms: [windows, macos, linux]
factsCheckedOn: 2026-12-06
alternatives: [github-copilot, cursor, claude]
kind: tool
---

## Summary

Gemini Code Assist is Google's AI coding assistant for VS Code and JetBrains IDEs. It completes code, chats about your project, generates code from prompts and fixes bugs. Google is winding it down: new sales stopped on 9 October 2026, the free tier ended on 18 June 2026, and Google now points users to Antigravity. Existing paid customers keep access until their contracts end.

## Key facts

| | |
|---|---|
| What it does | AI coding assistant for VS Code and JetBrains IDEs |
| Vendor | Google |
| Free plan | No, the free tier ended 18 June 2026 |
| Paid plans from | $19 a user a month (Standard, annual term, existing customers only) |
| Status | Sunset: no new sales since 9 October 2026, replacement is Antigravity |
| Platforms | Windows, macOS, Linux |
| Official site | https://cloud.google.com/gemini/docs/codeassist |
| Facts checked on | 6 December 2026 |

## What is Gemini Code Assist?

Gemini Code Assist is an AI assistant that lives inside your code editor. It suggests code as you type, answers questions about your codebase, generates functions from a description, writes unit tests and helps fix errors. It works in VS Code and JetBrains IDEs, and it also powers the Gemini CLI in the terminal.

Code Assist runs on Google's Gemini models. Support is now limited to the Gemini 3.x family. The newer Gemini 4 models are available in Antigravity, not in Code Assist. That freeze is part of the sunset: Google is not bringing new models to Code Assist.

The product is being retired in stages. The free tier for individuals stopped on 18 June 2026. Google stopped selling new Standard and Enterprise subscriptions on 9 October 2026, and new Gemini Enterprise subscriptions no longer include a Code Assist entitlement. Existing customers keep their access until the end of their contract, with the last renewal dates in 2027. Google's named replacement is Antigravity, an agentic development environment included in Gemini Enterprise editions.

> **Tip:** If you still have a Code Assist subscription, plan your move now, not at the last renewal date. Try Antigravity on a small project first, and check whether your team's workflows, quotas and compliance needs carry over.

## Features

1. **Code completion.** Inline suggestions as you type, trained on your open files and project context, in more than 20 programming languages including Python, JavaScript, Java and C++.
2. **AI chat.** Ask questions about your code, get explanations of a function, and ask for a summary of a module, all without leaving the editor.
3. **Code generation.** Describe what you want in plain words, and Code Assist writes the function, with a diff you review before accepting.
4. **Agent mode.** A preview agent mode that plans a task and carries it out across files, powered by the Gemini CLI. It works best on well scoped tasks.
5. **Debugging help.** Paste an error or select failing code, and Code Assist explains the cause and suggests a fix.
6. **Unit test generation.** Generate tests for a function from the editor, with cases for the happy path and common edge cases.

## Use cases

1. **Writing boilerplate fast.** A developer types a comment describing a function and accepts the generated code, then edits it to fit.
2. **Learning a new codebase.** A new hire asks Code Assist to explain a module and its dependencies before touching the code.
3. **Fixing a failing test.** A developer asks why a test fails, gets the cause, and applies the suggested fix.
4. **Generating unit tests.** A developer generates tests for a new function instead of writing each case by hand.
5. **Reviewing a pull request.** A reviewer asks Code Assist to summarise what a change does before reading the diff.
6. **Writing docs.** A developer asks for a plain English summary of a function to paste into the project docs.
7. **Migrating an API.** A team updates call sites after a library upgrade, with Code Assist suggesting the new pattern at each site.
8. **Working in the terminal.** A developer uses the Gemini CLI for the same chat and agent features without opening an IDE.

## Best for

1. **Existing Google Cloud customers.** If your team already pays for Code Assist, it keeps working until your contract ends, so there is no rush to switch mid project.
2. **VS Code and JetBrains users.** Code Assist is built for those editors, and it fits naturally into a Google Cloud workflow.
3. **Teams moving to Antigravity.** Code Assist users are Google's first audience for Antigravity, and the migration path is the one Google documents.
4. **Nobody new.** New users cannot buy Code Assist, so it is not a choice for a new project. Antigravity, GitHub Copilot or Cursor are the options instead.

## How to use Gemini Code Assist

1. **Check your subscription.** Code Assist is only available to existing subscribers. If you have no subscription, you cannot buy one, so go to Antigravity instead.
2. **Install the extension.** In VS Code, open Extensions, search for "Gemini Code Assist" and install the extension published by Google. JetBrains users install it from the JetBrains Marketplace.
3. **Sign in with your Google Cloud account.** Use the work account tied to your subscription, and pick the Google Cloud project your team uses.
4. **Try completion first.** Start typing in a file and accept a suggestion with Tab. This is the fastest way to learn what the tool does well.
5. **Use chat for bigger jobs.** Select code, open the chat panel, and ask for an explanation, a fix or a test. Review every diff before you accept it.

## How to get the best results

1. **Keep tasks small and clear.** Code Assist does best on one function or one bug at a time. Break large jobs into steps and check each one.
2. **Give it context.** Open the files that matter before you ask. The suggestions improve when the relevant code is already in view.
3. **Ask for a plan in agent mode.** For a multi file job, ask the agent to propose a plan first. Check the plan, then let it build.
4. **Review every suggestion.** Generated code can look right and be wrong. Read it, run the tests, and never accept a diff you have not looked at.
5. **Plan your exit.** Note your last renewal date and test Antigravity on a small project now, so the move is not a rush at the end of the contract.

## Prompts to try

These three prompts are ready to paste. Replace the bracketed parts with your own details. They work in the Code Assist chat panel.

1. **Explain a function.** "Explain what [function name] does in plain English, including its inputs, its outputs and any edge cases it handles." Good for learning unfamiliar code.
2. **Write a unit test.** "Write unit tests for [function name] in [file], covering the happy path and two edge cases, in the same style as the existing tests." Good for fast test coverage.
3. **Fix an error.** "This code fails with [error message]. Explain the cause in two sentences, then fix the code and show the diff." Good for a quick debugging loop.

## Pros and cons

**Pros:** strong completion in VS Code and JetBrains IDEs, chat and agent mode in the same tool, more than 20 languages, enterprise controls for Google Cloud teams, and it keeps working for existing customers until their contracts end.

**Cons:** it is being retired, so no new user can buy it and no new models are coming. The free tier is gone. Agent mode is still a preview. The replacement, Antigravity, is a different product with different quotas and licenses, so the move is real work, not a switch you flip.

## Pricing

Gemini Code Assist has no free plan and no new sales. The prices below are for existing customers only, checked 6 December 2026 against Google's sunset notice and pricing pages.

- **Standard, $19 a user a month on a 12 month term, or $22.80 monthly.** 1,500 model requests a user a day, with organisation controls. Annual plans can auto renew until 31 January 2027. Monthly plans can auto renew until 31 December 2027.
- **Enterprise, $45 a user a month on a 12 month term, or $54 monthly.** 2,000 model requests a user a day, with enterprise controls. The same renewal dates apply.
- **Gemini Enterprise bundled entitlement.** Existing Gemini Enterprise Standard and Plus subscriptions keep their Code Assist entitlement until 31 March 2027. New Gemini Enterprise subscriptions no longer include it.

After the last renewal date, the subscription cannot be renewed. Support runs to the end of each contract.

### Monthly price at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of Gemini Code Assist monthly prices for existing customers: Standard annual 19 dollars, Standard monthly 22.80 dollars, Enterprise annual 45 dollars, Enterprise monthly 54 dollars">
<title>Gemini Code Assist monthly prices</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">Std annual</text>
<rect x="110" y="10" width="106" height="18" fill="#2563eb" />
<text x="222" y="22" font-size="14" fill="#0f1e3d">$19</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">Std monthly</text>
<rect x="110" y="50" width="127" height="18" fill="#2563eb" />
<text x="243" y="62" font-size="14" fill="#0f1e3d">$22.80</text>
<text x="0" y="102" font-size="14" fill="#0f1e3d">Ent annual</text>
<rect x="110" y="90" width="250" height="18" fill="#2563eb" />
<text x="366" y="102" font-size="14" fill="#0f1e3d">$45</text>
<text x="0" y="142" font-size="14" fill="#0f1e3d">Ent monthly</text>
<rect x="110" y="130" width="300" height="18" fill="#7c3aed" />
<text x="416" y="142" font-size="14" fill="#0f1e3d">$54</text>
<text x="0" y="170" font-size="12" fill="#64748b">Monthly price in US dollars, existing customers only, checked 6 December 2026. No new sales.</text>
</svg>

## Responsible use

> **Note:** Code Assist is winding down, so do not build new workflows on it. Use it to finish current work, and move new projects to Antigravity or another coding assistant.

Do not paste passwords, API keys, private customer data or trade secrets into Code Assist. Do not accept generated code without reading it, and run the tests before you commit. For production changes, check security sensitive code by hand. If your team has compliance rules, check whether Antigravity meets them before you migrate, because Google lists certifications for Code Assist that Antigravity does not yet carry.

## Gemini Code Assist vs alternatives

**GitHub Copilot** is the safer long term choice. It has a free plan, a Pro plan at $10 a month, and agent mode in many editors. Code Assist has no future, so any team choosing today should pick Copilot over Code Assist.

**Cursor** is an editor built around an agent, with a free plan and Plus at $8 a month. It is a better fit than Code Assist for developers who want agent coding as the main feature, and it is still being sold and developed.

**Claude** is the chatbot and Claude Code is the coding agent. Claude Code is often praised for careful, well structured code. Code Assist cannot match it on model quality now, because it is frozen on the Gemini 3.x family while Claude keeps moving.

### Compare at a glance

| | Gemini Code Assist | GitHub Copilot | Cursor | Claude |
|---|---|---|---|---|
| Free plan | No, free tier ended 18 June 2026 | Yes, 2,000 completions a month | Yes, limited Agent and Chat | Yes |
| Paid plans from | $19 a month (Standard, existing customers only) | $10 a month (Pro) | $8 a month (Plus) | $20 a month (Pro) |
| Best for | Google Cloud teams already on it | Developers who live in GitHub | Agent coding in one editor | Long documents, careful writing |
| Coding agent | Agent mode, preview | Agent mode, cloud agent | Agent, Plan Mode, Cloud agents | Claude Code |
| Image creation | No | Not stated | Not stated | No |
| Web search | Not stated | Not stated | Not stated | Yes |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: Gemini Code Assist in action

Two videos, both checked 6 December 2026. Note that both were recorded when the free tier still existed. The free tier ended on 18 June 2026, and new sales stopped on 9 October 2026.

- **Gemini Code Assist Tutorial: GitHub Copilot Alternative** (YouTube, proflead). Sets up the extension in VS Code and walks through completion, generation, debugging and chat. [Watch on YouTube](https://www.youtube.com/watch?v=rdz-iKc1fEM)
- **Gemini Agent UPDATE: Powerful Coding Agent Can Build ANYTHING! Perfect for Beginners** (YouTube, Nathan Sebhastian). Shows the agent mode building a task management app, with a plan and execution. [Watch on YouTube](https://www.youtube.com/watch?v=hMmfOSZnI34)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering availability, the Antigravity replacement, the end dates, the free plan, supported IDEs, models, adding licenses, agent mode, privacy and whether new users should buy it.

## Source

Facts and prices checked 6 December 2026 against Google's official sunset notice for Gemini Code Assist Standard and Enterprise subscriptions and Google Cloud documentation. Re-check on the official site before publishing: https://cloud.google.com/gemini/docs/codeassist
