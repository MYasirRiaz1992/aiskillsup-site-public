---
id: AIT-0841
title: Tabby
slug: tabby
description: "Tabby is a self hosted AI coding assistant for code completion and chat on your own hardware. Community is free for up to five users."
category: ai-coding-tools
subcategory: AI Coding Assistants
topics: [code completion, self hosted, open source]
entities: [tabby, tabbyml]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Tabby free?"
    a: "Yes. The Community plan is free for up to five users with local deployment, completion, chat and codebase context."
  - q: "How much is Tabby Team?"
    a: "Team costs $19 a seat a month for up to 50 users, with flexible deployment, usage reports and email support."
  - q: "Where does my code go?"
    a: "Nowhere outside your control. Tabby runs on your own infrastructure, and completions and answers are served from there."
  - q: "Which editors does Tabby support?"
    a: "Extensions are available for VS Code, JetBrains IDEs and Vim, among others listed in the documentation."
  - q: "What hardware do I need?"
    a: "It depends on the model. Tabby can run on consumer grade graphics hardware with smaller models, and larger models need stronger machines."
  - q: "Which models can Tabby run?"
    a: "Open code models from its registry, including StarCoder2, CodeLlama, DeepSeekCoder, CodeGemma and Qwen coder models."
  - q: "Is Tabby open source?"
    a: "The core is open source under Apache 2.0. Some enterprise features sit under a commercial licence."
  - q: "Does Tabby work offline?"
    a: "Yes, once deployed locally with a downloaded model, completion and chat can run without an outside cloud service."
  - q: "How many users does Enterprise allow?"
    a: "Enterprise allows unlimited users, with single sign on and customised deployment, at a custom price."
  - q: "Is Tabby a GitHub Copilot replacement?"
    a: "For teams that need self hosting, yes in spirit. Expect model quality to depend on your hardware and chosen open model."
vendor: TabbyML
officialUrl: https://tabbyml.com
pricing:
  free: true
  from: 19
  currency: USD
platforms: [macos, windows, linux, web]
factsCheckedOn: 2026-12-12
alternatives: [tabnine, supermaven, codegpt]
kind: tool
---

## Summary

Tabby is an open source AI coding assistant that you host yourself. It gives code completion, an answer engine and inline chat inside your editor, while your code stays on infrastructure you control. The Community plan is free for up to five users, and the Team plan costs $19 a seat a month for larger groups.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Tabby is an open source AI coding assistant that you host yourself. |
| Vendor | TabbyML |
| Free plan | Yes, Community up to 5 users |
| Paid plans from | $19 a seat a month Team |
| Category | ai-coding-tools |
| Official site | https://tabbyml.com |
| Facts checked on | 12 December 2026 |

## What is Tabby?

Tabby is built for teams that want AI coding help without sending their code to a vendor cloud. You run the Tabby server on your own machine or server, connect your editor, and completions and chat answers come from models running under your control. It is designed to be self contained, with no external database or cloud service required, and it can run on consumer grade graphics hardware.

The core is open source under the Apache 2.0 licence. The free Community plan covers up to five users with local deployment, code completion, the Answer Engine, inline chat and the Context Provider, which feeds relevant code from your repositories into answers. Paid plans raise the user limit and add deployment flexibility, usage reports and support.

Tabby supports open code models such as StarCoder2, CodeLlama, DeepSeekCoder, CodeGemma and Qwen coder models, among others in its model registry. That choice matters. A small model on modest hardware is fast and private but less capable, while a larger model needs stronger hardware. Your results depend on that trade off more than on the Tabby software itself.


## Features

1. **Code completion.** Inline suggestions as you type, served from your own Tabby instance, in editors such as VS Code, JetBrains IDEs and Vim.
2. **Answer Engine.** Ask coding questions and get answers grounded in your codebase, instead of generic replies that ignore your project structure.
3. **Inline chat.** Select code in the editor and ask Tabby to explain, refactor or fix it, without leaving the file you are working in.
4. **Context Provider.** Tabby indexes your repositories so completions and answers can use the right files, types and conventions from your own code.
5. **Self hosted deployment.** Run the server locally or on your own infrastructure. Code and prompts stay inside your network boundary.
6. **Open model choice.** Pick from a registry of open code models and match the model size to your hardware, budget and quality needs.

## Use cases

1. **Private team completion.** A company with strict data rules gives five developers AI completion with no code leaving the building.
2. **Offline development.** An engineer on a restricted network keeps completion and chat working because the server runs locally.
3. **Learning a codebase.** A new hire asks the Answer Engine how a module works and gets pointers to the real files involved.
4. **Refactoring help.** A developer selects a long function and asks inline chat for a cleaner version, then reviews the change.
5. **Cost control.** A small team avoids per seat cloud pricing by running the free Community plan on hardware it already owns.
6. **Model experiments.** A platform team swaps open models in the registry and measures completion quality on its own code.
7. **Regulated industries.** A finance or health team keeps prompts and code inside its own environment for compliance review.
8. **Homelab coding.** A hobbyist runs Tabby on a home server and connects a laptop editor from anywhere on the network.

## Best for

1. **Privacy conscious teams.** Self hosting is the whole point. If code cannot go to a vendor cloud, Tabby is built for you.
2. **Small teams.** Five free users cover many small groups, and the Team plan is simple per seat pricing after that.
3. **Self hosters.** If you already run your own services, adding Tabby fits your habits and your hardware.
4. **Organisations with compliance needs.** Unlimited users, single sign on and telemetry controls sit in the Enterprise plan for larger rollouts.

## How to use Tabby

1. **Check the pricing page.** Decide whether the free Community plan for up to five users is enough, or whether you need Team or Enterprise.
2. **Deploy the server.** Follow the official documentation to run Tabby with Docker or a direct install on a machine with suitable hardware.
3. **Choose a model.** Pick an open code model from the registry that fits your hardware. Start smaller for speed, then test larger models.
4. **Connect your editor.** Install the Tabby extension for VS Code, JetBrains or Vim and point it at your server address.
5. **Index your repositories.** Add your projects to the Context Provider so answers and completions understand your codebase.

## How to get the best results

1. **Match model to hardware.** A model that swaps or crawls will annoy developers into disabling it. Fast and good beats slow and brilliant.
2. **Index the right repositories.** Context quality drives answer quality. Index active projects and remove stale ones.
3. **Pilot with a few developers.** Start with the free five users, gather feedback, then decide on Team seats with evidence.
4. **Keep the server updated.** Self hosting means updates and backups are your job. Put Tabby on the same patch schedule as other internal tools.
5. **Set expectations plainly.** Open models on local hardware will not match the largest cloud models on hard tasks. Say so before rollout.

## Prompts to try

These four prompts are ready to paste or adapt. Replace the details with your own.

1. **Explain this module.** "Explain what this module does, list its main entry points, and show where it is called from in this repository."
2. **Refactor for clarity.** "Refactor this function for readability without changing behaviour, and explain each change in one line."
3. **Write tests.** "Write unit tests for this function covering the normal case, empty input and one error case, using the test style in this project."
4. **Find the pattern.** "How does this codebase usually handle database errors? Show two examples from the repository and follow the same pattern."

## Pros and cons

**Pros:** Free for up to five users, fully self hosted so code stays private, open source core, editor extensions for the main IDEs, and freedom to choose open models.

**Cons:** You run and maintain the server, hardware limits model quality, and the free plan stops at five users. Setup takes more effort than a cloud plugin, and support on the free plan is community based.

## Pricing

- **Community, free.** Open source, up to 5 users, local deployment, code completion, Answer Engine, inline chat and Context Provider.
- **Team, $19 a seat a month.** Up to 50 users, flexible deployment, usage reports and analytics, and email support.
- **Enterprise, custom price.** Unlimited users, customised deployment, single sign on, a dedicated Slack channel and roadmap input. Prices checked 12 December 2026 against recent readings of the official pricing page. Confirm before you buy.

## Responsible use

Self hosting keeps code inside your boundary, but it does not remove responsibility. Protect the Tabby server like any internal service, control who can reach it, and review AI suggestions before merging. Check the licence terms for the model you choose, since open models carry different conditions, and do not paste secrets into prompts even on your own server.

## Tabby vs alternatives

**Tabnine.** Tabnine offers cloud and private deployment options with a polished product. Tabby is the open source, self hosted route with a free five user plan.

**Supermaven.** Supermaven focuses on very fast completion in the editor. Tabby adds chat, codebase answers and full control of hosting and models.

**CodeGPT.** CodeGPT brings many hosted models into several IDEs with a free tier. Tabby suits teams that would rather run everything themselves.


### Compare at a glance

| Feature | Tabby | Tabnine | Supermaven | CodeGPT |
| --- | --- | --- | --- | --- |
| Free plan | Yes, up to 5 users | Yes | Yes | Yes |
| Paid plans from | $19 a seat a month | Check official site | Check official site | Check official site |
| Hosting | Self hosted | Cloud or private | Cloud | Cloud or your keys |
| Best for | Private team coding help | Enterprise completion | Fast completion | Multi model IDE chat |
| Open source | Yes, Apache 2.0 core | No | No | No |

Prices checked 12 December 2026. Check the official site before you pay, because prices change.

## Watch: Tabby in action

No verified video is listed here, because video lengths could not be confirmed from an official source. Start with the official site and documentation instead: https://tabbyml.com

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers covering the free plan, pricing, main features, limits and who the tool suits.

## Source

Facts and prices checked 12 December 2026 against the official TabbyML site and pricing page as reported in recent readings dated October to November 2026: https://tabbyml.com
