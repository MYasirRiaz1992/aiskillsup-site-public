---
id: AIT-0640
title: PearAI
slug: pearai
description: "PearAI is a free open source AI code editor built on VS Code. Bring your own model key or pay for hosted model access from $15 a month."
category: ai-coding-tools
subcategory: AI Code Editors
topics: [code editor, open source, autocomplete]
entities: [pearai, vs code]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: Is PearAI free?
    a: Yes. The editor is free and open source. You can use your own model API key or run a local model, so PearAI itself charges nothing on the free Intern tier.
  - q: How much does PearAI cost?
    a: The optional Maker plan has been listed at $15 a month with a matching monthly credit refill for hosted model access. Check the official pricing page before you pay, because prices change.
  - q: Is PearAI based on VS Code?
    a: Yes. PearAI is a fork of Visual Studio Code, so the layout, settings, themes, keybindings and many extensions feel familiar to VS Code users.
  - q: Which AI models can PearAI use?
    a: PearAI can connect to hosted models from providers such as Anthropic, OpenAI and Google with your own key, and it can also use local models through tools such as Ollama.
  - q: Does PearAI work offline?
    a: The editor works offline, and AI features can work offline when you run a local model. Hosted models need an internet connection.
  - q: What is bring your own key?
    a: It means you paste your own API key from a model provider into PearAI. You pay that provider for usage, and PearAI does not add a platform fee on the free tier.
  - q: Is PearAI good for beginners?
    a: It can suit beginners who already know VS Code and want AI chat inside the editor. Setting up keys or local models takes more effort than a hosted editor.
  - q: How is PearAI different from Cursor?
    a: Cursor is a closed product with hosted models included in its plans. PearAI is open source and lets you choose your own model, key or local setup.
  - q: Which systems does PearAI support?
    a: PearAI is a desktop editor for macOS, Windows and Linux. There is no full web or mobile version.
  - q: Is my code private with PearAI?
    a: With a local model, code can stay on your machine. With a hosted model, the code you send goes to that provider, so read the provider privacy terms first.
vendor: PearAI
officialUrl: https://trypear.ai
pricing:
  free: true
  from: 15
  currency: USD
platforms: [macos, windows, linux]
factsCheckedOn: 2026-12-12
alternatives: [cursor, windsurf, kiro]
kind: tool
---

## Summary

PearAI is a free open source AI code editor built on VS Code. It puts AI chat, inline edits and autocomplete inside a familiar editor, and it lets you bring your own model key or run a local model. An optional hosted plan has been listed from $15 a month for people who do not want to manage keys.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | AI code editor with chat, inline edits and autocomplete |
| Vendor | PearAI |
| Free plan | Yes, free open source editor with your own key or local model |
| Paid plans from | $15 a month for hosted model access, check official site |
| Platforms | macOS, Windows, Linux |
| Official site | https://trypear.ai |
| Facts checked on | 12 December 2026 |

## What is PearAI?

PearAI is a desktop code editor that starts from Visual Studio Code and adds AI features into the core of the editor. If you already use VS Code, the file tree, settings, themes and shortcuts should feel close to home. That matters, because learning a new editor is often the hidden cost of trying an AI coding tool.

The main idea is choice. Many AI editors bundle one hosted model service into a subscription. PearAI instead lets you connect your own API key from a model provider, or run an open model on your own machine through a local tool such as Ollama. The editor is open source, so its code can be inspected and modified.

PearAI is not magic and it is not a full software team. It helps you write, explain, edit and refactor code faster, but you still need to read the result, run tests and understand what changed. Treat every AI edit as a draft from a fast assistant, not as finished work.

## Features

1. **AI chat in the editor.** Ask questions about your code, request an explanation, or plan a change without leaving the project window.
2. **Inline edits.** Select code and ask PearAI to rewrite, simplify or fix that section in place, then accept or reject the change.
3. **Autocomplete.** PearAI can suggest the next lines while you type, which helps with routine code, tests and repeated patterns.
4. **Codebase context.** The editor can use files from your project as context, so answers can refer to your own functions and structure.
5. **Bring your own key.** Connect your own key from a model provider and pay that provider directly for usage, with no PearAI platform fee on the free tier.
6. **Local model support.** Run a model on your own machine for private work or offline use, with speed and quality set by your hardware.

## Use cases

1. **Learning a codebase.** A new developer asks PearAI to explain how a module works and where a feature starts.
2. **Fixing a bug.** You paste an error message, ask for likely causes, then apply a small edit and run the tests again.
3. **Writing tests.** PearAI drafts unit tests for a function, and you adjust the cases to match real behaviour.
4. **Refactoring old code.** A messy function is split into smaller parts with clearer names, one step at a time.
5. **Building a side project.** An indie maker uses chat and autocomplete to move from idea to working screens faster.
6. **Private client work.** A freelancer uses a local model so client code does not leave the laptop.
7. **Trying new models.** A developer swaps between hosted and local models to compare quality, speed and cost.
8. **Documenting code.** PearAI drafts comments and a short readme section from the code you select.

## Best for

1. **VS Code users.** The editor feels familiar, so the switch costs little time.
2. **Developers who want model choice.** You are not locked to one hosted model or one subscription.
3. **Privacy minded users.** Local models keep code on your own machine when the work is sensitive.
4. **Budget conscious makers.** The free editor plus a small API bill can cost less than a fixed hosted plan.

## How to use PearAI

1. **Download PearAI.** Get the desktop app for your system from the official site and install it like any other editor.
2. **Open your project.** Open a folder you already work on, so the AI can use real files as context.
3. **Connect a model.** Add your own API key from a provider, start a local model, or choose the hosted plan if you prefer simple setup.
4. **Ask for one clear job.** Select the code, describe the change in plain words, and say what must stay the same.
5. **Review and test.** Read every edit, run your tests, and only keep changes you understand.

## How to get the best results

1. **Give context first.** Point PearAI at the right files instead of asking it to guess your project structure.
2. **Keep tasks small.** One function or one bug at a time gives cleaner edits than a whole feature in one prompt.
3. **State your rules.** Mention your language version, style rules and libraries so suggestions match your project.
4. **Ask for a plan before code.** For bigger work, ask for steps first, check the plan, then ask for the code.
5. **Test like a reviewer.** Run tests, check edge cases and read the diff before you commit anything.

## Prompts to try

These four prompts are ready to paste. Replace the bracketed parts with your own details.

1. **Explain this file.** "Explain what this file does, list its main functions, and flag anything that looks risky." Good for learning a new codebase.
2. **Fix the error.** "This test fails with [error]. Explain the likely cause, then suggest the smallest fix." Good for calm debugging.
3. **Write tests.** "Write unit tests for [function], covering normal input, empty input and one edge case." Good for safer changes.
4. **Refactor safely.** "Refactor [function] for readability without changing behaviour, and explain each change." Good for cleaning old code.

## Pros and cons

**Pros:** free open source editor, familiar VS Code base, your choice of hosted or local models, no platform fee when you bring your own key, and a hosted option if you want simple setup.

**Cons:** setup takes more effort than a hosted editor, model quality depends on what you connect, local models need a capable machine, and the project is smaller than the big commercial editors, so support and polish can vary.

## Pricing

PearAI has a free tier and an optional hosted plan. Prices checked 12 December 2026, and the official pricing page is the final word.

- **Intern, free.** The full open source editor. Use your own API key or a local model. You pay your model provider for usage, or nothing for local models.
- **Maker, listed at $15 a month.** Hosted model access with a monthly credit refill, for people who do not want to manage keys and separate bills.
- **Enterprise, custom.** For teams that need central billing and support. Ask PearAI for a quote.

Your real cost depends on the model you choose and how much you use it. Heavy hosted usage can cost more than the base plan, so watch your provider usage page.

## Responsible use

Do not send passwords, private keys or customer data to a hosted model. If the code is sensitive, use a local model or remove secrets before you ask for help. Check licences before you ship AI written code into a commercial product, and never present AI output as tested when you have not run it. You are responsible for the code you commit, whoever or whatever drafted it.

## PearAI vs alternatives

**Cursor** is the polished commercial option. It bundles hosted models and a smooth agent workflow into paid plans. PearAI wins on openness and model choice, while Cursor wins on simple setup and product polish.

**Windsurf** focuses on agent style help inside the editor, with its own hosted service. PearAI is better if you want to inspect the editor code or run models yourself.

**Kiro** is built around spec driven development from AWS. PearAI is a lighter choice for everyday editing, chat and autocomplete in a VS Code style window.

### Compare at a glance

| Feature | PearAI | Cursor | Windsurf | Kiro |
| --- | --- | --- | --- | --- |
| Free plan | Yes, open source | Yes, limited | Yes, limited | Yes, limited credits |
| Paid plans from | $15 a month listed | Check official site | Check official site | $20 a month |
| Open source | Yes | No | No | No |
| Local models | Yes | No | No | No |
| Best for | Model choice and privacy | Polished agent workflow | Agent help in editor | Spec driven builds |

Prices checked 12 December 2026. Check the official site before you pay, because prices change.

## Watch: PearAI in action

No verified video length was available for this page, so there is no video link here. See the product on the official site at https://trypear.ai and judge the editor from its own demos and documentation.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, price, VS Code base, models, offline use, bring your own key, beginners, Cursor, platforms and privacy.

## Source

Facts and prices checked 12 December 2026 against the PearAI official site and current listings of its pricing. Re-check on the official site before publishing: https://trypear.ai
