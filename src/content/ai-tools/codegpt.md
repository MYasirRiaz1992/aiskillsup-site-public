---
id: AIT-0815
title: CodeGPT
slug: codegpt
description: "CodeGPT is an AI coding assistant for VS Code and JetBrains with chat, agents and your own model keys. Free plan, paid from $9 a month."
category: ai-coding-tools
subcategory: AI Coding Assistants
topics: [coding, ai agents, code completion]
entities: [codegpt]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is CodeGPT free?"
    a: "Yes. The free plan gives ten hosted interactions a day on Economy models, plus unlimited use with your own API keys or a local model."
  - q: "How much is CodeGPT Professional?"
    a: "Professional is $10 a month, or $9 a month billed yearly. It adds unlimited Economy use and autocomplete, with a monthly premium model allowance."
  - q: "Which editors does CodeGPT support?"
    a: "Visual Studio Code, JetBrains editors such as IntelliJ IDEA and PyCharm, and Visual Studio."
  - q: "What does bring your own key mean?"
    a: "You connect your own API key from a model provider. CodeGPT runs in your editor, and the provider bills you for model use."
  - q: "Can CodeGPT run a local model?"
    a: "Yes. You can connect local models through tools such as Ollama or LM Studio, so code can stay on your computer."
  - q: "Does the free plan include autocomplete?"
    a: "Unlimited autocomplete is a paid feature. The free plan covers chat and agent interactions within its limits, plus your own keys."
  - q: "Can CodeGPT write whole features?"
    a: "The agent can plan and make changes across files. You should review the change and run tests before you keep it."
  - q: "Is my code private with CodeGPT?"
    a: "It depends on the model route you pick. A local model keeps code on your machine. A hosted model sends prompts to that provider, so check its policy."
  - q: "CodeGPT or Cursor?"
    a: "Pick Cursor if you want an AI first editor. Pick CodeGPT if you want to stay in your current editor and choose your models."
  - q: "Do I need a credit card to start?"
    a: "No. You can start on the free plan without a card and upgrade only if you need more."
vendor: CodeGPT
officialUrl: https://www.codegpt.co
pricing:
  free: true
  from: 9
  currency: USD
platforms: [web, windows, macos, linux]
factsCheckedOn: 2026-12-12
alternatives: [cursor, windsurf, github-copilot]
kind: tool
---

## Summary

CodeGPT is an AI coding assistant that lives inside your editor. Yes, 10 hosted interactions a day plus unlimited use with your own keys. Paid plans start from $9 a month. This guide explains what it does, who it suits, what the free plan really covers, and where the limits sit, based on the official site checked on 12 December 2026.

## Key facts

| Fact | Detail |
|---|---|
| What it does | CodeGPT is an AI coding assistant for VS Code and JetBrains with chat, agents and your own model keys. |
| Vendor | CodeGPT |
| Free plan | Yes, 10 hosted interactions a day plus unlimited use with your own keys |
| Paid plans from | $9 a month |
| Platforms | web, windows, macos, linux |
| Official site | https://www.codegpt.co |
| Facts checked on | 12 December 2026 |

## What is CodeGPT?

CodeGPT is an AI coding assistant that lives inside your editor. It works in Visual Studio Code, JetBrains editors and Visual Studio, and it lets you choose which AI model does the work. You can use the models CodeGPT hosts, connect your own API keys from more than fifteen providers, or run a local model with tools such as Ollama or LM Studio.

The idea behind CodeGPT is choice. Many coding assistants lock you into one model and one bill. CodeGPT splits the two jobs. The extension gives you chat, agent tasks and code completion in the editor. The model can come from CodeGPT, from your own provider account, or from your own computer. That matters if your team already pays for model access, if you want to test a new model without changing editors, or if your code must stay on your own machine.

CodeGPT is not magic and it does not remove the need to read code. An agent can write a feature that looks right and still breaks a rule your team cares about. Treat its output like work from a fast junior developer. Review the change, run the tests, and keep the parts that earn their place.

## Features

1. **Chat in the editor.** Ask questions about your code, request a function, or paste an error and ask for the cause. The chat sits beside the file you are editing, so you do not copy code back and forth.
2. **Agent tasks.** Give the agent a job in plain words and let it plan and make changes across files. You review the result before you keep it, which keeps you in control of the final code.
3. **Code completion.** Paid plans add unlimited autocomplete that suggests lines and blocks as you type. The completion is included in the plan price and does not use your own model credits.
4. **Bring your own key.** Connect your own API keys and use models from more than fifteen providers with unlimited interactions through CodeGPT. Your provider sets the rate limits and the model bill.
5. **Local models.** Connect a local model through Ollama, LM Studio or a similar tool. This is the route for private code, offline work, or a strict data policy.
6. **Credits when you want them.** If you do not want to manage keys, buy token credits from CodeGPT and spend them on hosted models. There is no need to open accounts with every provider.

## Use cases

1. **Explaining old code.** A new developer opens a file nobody has touched in two years and asks what it does, what calls it, and where the risk sits.
2. **Writing a first version.** A founder building a small tool describes a login page and gets a working draft to shape, instead of starting from a blank file.
3. **Fixing an error.** A developer pastes a failing test and the error message, then asks for the smallest fix and the reason behind it.
4. **Adding tests.** A team asks for tests around a payment function before a refactor, so the behaviour is pinned down first.
5. **Trying a new model.** A developer who already pays for one provider connects that key and compares answers in the same editor, on the same code.
6. **Working with private code.** A consultant on a client project runs a local model, so the code does not leave the laptop while still getting help.
7. **Refactoring a messy file.** A maintainer asks the agent to split a long function into smaller parts and explain each change for review.
8. **Learning a framework.** A student asks for a small example, then asks why each line is there, which teaches faster than copying code blind.

## Best for

1. **Developers who want model choice.** You pick the model per job instead of accepting the one a single vendor picked for you.
2. **Teams with existing model accounts.** Your provider keys and budgets keep working. CodeGPT becomes the editor layer, not another model bill.
3. **Privacy careful work.** Local models keep code on your machine, which suits client work and regulated projects.
4. **VS Code and JetBrains users.** The extension meets you in the editor you already use, so there is no new workspace to learn.

## How to use CodeGPT

1. **Install the extension.** Add CodeGPT from your editor marketplace, in Visual Studio Code, a JetBrains editor or Visual Studio, then sign in.
2. **Pick how models are supplied.** Start with the free hosted interactions, connect your own API key, or point CodeGPT at a local model. You can change this later.
3. **Open your project.** Open the folder you work in, so answers can use the context of your files instead of guessing.
4. **Ask for one clear job.** Describe the change, the file, and what done looks like. Small, clear jobs get better results than one huge request.
5. **Review and test.** Read every change, run your tests, and ask for fixes where the result is wrong. Keep only what passes.

## How to get the best results

1. **Name the files.** Tell CodeGPT which files matter. Good context beats a long prompt with no context.
2. **State your rules.** Say which library to use, which pattern to follow, and what not to touch. The agent follows rules it can see.
3. **Work in small steps.** Ask for one function or one fix at a time. Small changes are easier to review and easier to undo.
4. **Match the model to the job.** Use a fast, cheap model for simple questions and a stronger model for hard design or debugging work.
5. **Always run the tests.** Green tests are the proof. If there are no tests, ask for them before you accept a big change.

## Prompts to try

These four prompts are ready to adapt. Replace the bracketed parts with your own details, and review every result before you use it.

1. **Explain this file.** "Explain what this file does, who calls it, and where it could break, in plain words." Good for old code you have just inherited.
2. **Write the tests first.** "Write tests for this function that cover the normal case, empty input and one error case." Good before a refactor.
3. **Fix the failing test.** "This test fails with the error below. Find the cause and make the smallest fix: [paste error]." Good for a fast second pair of eyes.
4. **Split the long function.** "Split this long function into smaller named parts without changing behaviour, and explain each part." Good for cleaning messy code.

## Pros and cons

**Pros:** real model choice, unlimited use with your own keys, local model support for private code, a free plan you can start today, and it works in the editors most developers already use.

**Cons:** the free hosted allowance is small at ten interactions a day, so heavy free use means bringing your own key or a local model. Premium model use on paid plans has a monthly allowance, and prices and model names change often, so check the official page before you pay. Agent output still needs review and tests.

## Pricing

Prices checked 12 December 2026 on the official site, in US dollars. Confirm the current price before you pay, because plans and offers change.

- **Free, $0.** Ten hosted chat and agent interactions every day on Economy models, a small welcome credit for premium models, unlimited use with your own API keys, and local model support.
- **Professional, $10 a month or $9 a month billed yearly.** Unlimited Economy model use, unlimited autocomplete, premium model access with a monthly allowance, and credit top ups when you need more.
- **Teams, $30 a user a month or $27 billed yearly.** Professional features for a team, with pooled credits, central billing and an admin view of usage.
- **Credits and add ons.** You can buy token credits instead of a subscription. An autocomplete add on has also been listed from $6.67 a month billed yearly. Check the official pricing page, because the plan names and prices change.

## Responsible use

Do not paste passwords, private keys or customer data into any hosted model. If the code is sensitive, use a local model or a provider account your organisation has approved. Check licences before you ship generated code, and never accept a change you do not understand into a system that handles money, health or safety.

## CodeGPT vs alternatives

**Cursor.** Cursor is a full editor built around AI, with strong agent work across a project. CodeGPT is an extension for the editor you already have, with wider model choice and a bring your own key route.

**Windsurf.** Windsurf is also an AI first editor with its own agent flow. CodeGPT suits you better if you want to stay in VS Code or JetBrains and choose your models.

**GitHub Copilot.** Copilot is the safe default for many teams, with deep GitHub ties. CodeGPT wins on model choice and local models. Copilot wins on simple team rollout.

### Compare at a glance

| Feature | CodeGPT | Cursor | Windsurf | GitHub Copilot |
|---|---|---|---|---|
| Free plan | Yes, 10 hosted interactions a day | Check official site | Check official site | Check official site |
| Paid plans from | $9 a month billed yearly | Check official site | Check official site | Check official site |
| Bring your own key | Yes, unlimited | Check official site | Check official site | Check official site |
| Local models | Yes | Check official site | Check official site | Check official site |
| Where it runs | VS Code, JetBrains, Visual Studio | Own editor | Own editor | Many editors |

Rival prices change often, so check each official site before you pay. The right choice depends on your workflow, your budget and how much control you want.

## Watch: CodeGPT in action

No verified video length was available when this page was checked, so no video is embedded here. Start with the official site and its help pages, which show the current product and prices: [CodeGPT official site](https://www.codegpt.co)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers covering the free plan, pricing, main features, limits and how CodeGPT compares with alternatives.

## Source

Facts and prices checked 12 December 2026 on the official CodeGPT site and docs. Prices and model names change often, so confirm on the official site before you pay: https://www.codegpt.co
