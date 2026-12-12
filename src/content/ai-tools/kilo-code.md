---
id: AIT-0591
title: Kilo Code
slug: kilo-code
description: "Kilo Code is an open source AI coding agent for VS Code, JetBrains and the terminal. Free for individuals, Teams from $15 a user."
category: ai-coding-tools
subcategory: AI Coding Agents
topics: [coding agent, open source, byok]
entities: [kilo code, kilo]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Kilo Code free?"
    a: "Yes for individuals. The extension, plugin and CLI are open source and free. Model inference and cloud compute are separate usage costs."
  - q: "How do I use it without paying?"
    a: "Use Auto Free models where available, run a local model, or bring your own API key. No card is needed to start."
  - q: "What is Kilo Gateway?"
    a: "A pay as you go credit balance that works across 500 plus models at provider rates, with no markup and no subscription."
  - q: "What is Kilo Pass?"
    a: "An optional monthly credit subscription. Your payment becomes credits, with bonus credits added on top."
  - q: "How much are Teams?"
    a: "Teams cost $15 a user a month for central billing, analytics, shared configuration and controls. Inference is still separate."
  - q: "Where does Kilo Code run?"
    a: "In VS Code, JetBrains IDEs, the terminal, a desktop app and cloud agents."
  - q: "Does Kilo mark up model prices?"
    a: "No. Gateway inference uses provider rates. A 5 percent processing fee applies to card purchases of credits."
  - q: "Can I use local models?"
    a: "Yes, through tools such as Ollama and LM Studio."
  - q: "What does cloud compute cost?"
    a: "Cloud agents and hosted code review are billed per second of container time, plus model inference. Current rates are on the pricing page."
  - q: "Is my code private?"
    a: "It depends on the model route you pick. Free providers may log prompts. Local models and your own keys give you the most control."
vendor: Kilo
officialUrl: https://kilo.ai
pricing:
  free: true
  from: 15
  currency: USD
platforms: [web, macos, windows, linux]
factsCheckedOn: 2026-12-12
alternatives: [cline, aider, openhands]
kind: tool
---
## Summary

Kilo Code is an open source AI coding agent. It runs in VS Code, JetBrains IDEs, the terminal and the cloud. Individuals use it free, with free models, local models or their own API keys. Teams cost $15 a user a month, and model usage is billed separately at provider rates.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Kilo Code is an open source AI coding agent. |
| Vendor | Kilo |
| Free plan | Yes |
| Paid plans from | $15 a month, see Pricing below |
| Platforms | web, macos, windows, linux |
| Official site | https://kilo.ai |
| Facts checked on | 12 December 2026 |

## What is Kilo Code?

Kilo Code helps you plan, write, debug and review code with an AI agent. It is open source under the MIT licence. The same agent works across the VS Code extension, JetBrains plugin, command line tool and cloud agents, so you are not tied to one editor.

Kilo separates three costs. Platform access is free for individuals. Model inference is paid your way, through free models, local models, your own provider keys, Kilo Gateway credits at provider rates with no markup, or an optional Kilo Pass credit subscription. Cloud compute for cloud agents and hosted code review is charged by time, separately from inference.

That split is the point. You can start with no card and no subscription, then pay only for the models and compute you actually use. Teams add shared billing, analytics and controls on top.

The workflow is deliberately familiar. You open a project, describe a task, watch the agent plan, and approve edits and commands as they come. Because Kilo lives in VS Code, JetBrains and the terminal, your shortcuts, themes and Git flow stay where they are. Cloud agents are there when a task can run while you do something else, and hosted code review adds a first pass on pull requests.

Cost control is where Kilo earns attention. Free models and local models cover learning and small edits. Gateway credits buy frontier models only when a task deserves them, at provider rates. Your own keys avoid credit purchases altogether. Teams get visibility into usage instead of five separate subscriptions nobody can audit. The trade off is choice: with hundreds of models, you should set defaults for your team so quality and spend stay predictable.

Start with a small repository or a branch you can throw away. Learn how Kilo asks for approval, how it edits files, and how it reports costs. Once that rhythm feels safe, bring it to production work with rules, tests and review in place.

## Features

1. **Agentic coding.** The agent reads your project, plans changes, edits files and runs commands with your approval.
2. **500 plus models.** Use frontier models, free models where available, or local models through Ollama and LM Studio.
3. **Bring your own key.** Connect your own provider keys and pay your provider directly, with no Kilo markup.
4. **Kilo Gateway.** Buy credits once and spend them across models at provider rates, with no subscription required.
5. **Cloud agents and reviews.** Run agents and code reviews in the cloud, billed per second of container time plus inference.
6. **Team controls.** Teams adds central billing, usage analytics, shared configuration and data privacy controls.

## Use cases

1. **Building a feature.** Describe the feature and let the agent draft the code, tests and wiring for your review.
2. **Fixing bugs.** Paste an error or failing test and ask for a root cause and a small fix.
3. **Code review.** Run hosted reviews on pull requests to catch issues before a human looks.
4. **Refactoring.** Reshape code across files while keeping behaviour covered by tests.
5. **Trying models cheaply.** Compare models on the same task through the Gateway without new subscriptions.
6. **Working in the terminal.** Use the CLI agent on servers and in scripts where an editor is not available.
7. **Keeping code private.** Run local models for sensitive work, or use your own keys under your provider terms.
8. **Standardising a team.** Share agent modes and billing so a team uses AI in a consistent, visible way.

## Best for

1. **Individual developers.** Free platform access and free or local model routes make it easy to start.
2. **Model switchers.** One tool and one credit balance across hundreds of models.
3. **Teams watching costs.** Provider rates with no markup, plus analytics on who uses what.
4. **Open source fans.** MIT licensed clients you can inspect, fork and self host parts of.

## How to use Kilo Code

1. **Install Kilo Code.** Add the VS Code extension or JetBrains plugin, or install the CLI from kilo.ai.
2. **Pick a model route.** Start with Auto Free, a local model, your own key, or add Gateway credits.
3. **Open your project.** Let Kilo read the codebase. Add project rules so it follows your conventions.
4. **Give one clear task.** Ask for one change at a time and review the plan before it edits files.
5. **Check the diff and tests.** Read every change, run your tests, and only then commit.

## How to get the best results

1. **Start free, then measure.** Use free or local models for small tasks and save frontier models for hard ones.
2. **Write project rules.** Tell Kilo your stack, style and test commands once, in a rules file.
3. **Approve commands with care.** Read shell commands before you allow them, especially deletes and installs.
4. **Watch the three costs.** Platform, inference and cloud compute are separate. Check which meter a task uses.
5. **Keep secrets out.** Never paste API keys or private customer data into prompts.

## Prompts to try

These four prompts are ready to paste. Replace the bracketed parts with your own details.

1. **Plan before code.** "Plan how to add password reset to this app. List files to change and risks. Do not edit yet." Good for big tasks.
2. **Fix with evidence.** "This test fails. Explain the cause from the code, then make the smallest fix: [paste output]." Good for debugging.
3. **Add a feature.** "Add CSV export to the reports page, with a test. Follow the existing patterns." Good for routine building.
4. **Review this change.** "Review this diff for security issues, edge cases and missing tests." Good before merging.

## Pros and cons

**Pros:** Free for individuals, open source, huge model choice, and honest pricing with no inference markup. It works in the editors and terminal you already use, and free or local routes need no card.

**Cons:** The three part pricing takes a moment to understand. Free hosted models can change when provider offers end, and free providers may log prompts, so keep private code away. Cloud compute is an extra meter on top of inference.

## Pricing

Prices checked 12 December 2026 in US dollars. Check the official site before you pay, because prices change.

- **Individual, $0.** Open source VS Code, JetBrains and CLI tools. Model usage and cloud compute are separate.
- **Free routes, $0.** Auto Free models where available, local models, or your own API keys paid to your provider.
- **Kilo Gateway, pay as you go.** Credits spend across 500 plus models at provider rates with no markup. A 5 percent processing fee applies to card credit purchases.
- **Kilo Pass, optional subscription.** Monthly credits with bonus credits on top, up to 50 percent. Prices are shown on the pricing page.
- **Teams, $15 a user a month.** Central billing, analytics, shared agents and controls. Inference still billed separately.
- **Enterprise, custom.** SSO, SCIM, audit logs and support for larger organisations.

## Responsible use

Review agent edits and commands before you approve them. Keep private code off free hosted models that may log prompts. Use local models or your own keys for sensitive work, set spending limits where you can, and run your own tests and security checks before shipping.

## Kilo Code vs alternatives

**Cline** Cline is another open source agent in VS Code with bring your own key support. Kilo adds JetBrains, CLI, cloud agents and a credit gateway across models.

**Aider** Aider is a terminal pair programmer that works through Git. Kilo is broader, with editor plugins, cloud runs and team features.

**OpenHands** OpenHands focuses on running agents on your own infrastructure. Kilo is lighter to start in your editor, with hosted options when you want them.

### Compare at a glance

| Feature | Kilo Code | Cline | Aider | OpenHands |
| --- | --- | --- | --- | --- |
| Free plan | Yes | Yes | Yes | Yes |
| Open source | Yes, MIT | Yes | Yes | Yes |
| Best for | Model choice in your editor | VS Code agent with own keys | Terminal pair programming | Self hosted agents |
| Team plan | From $15 a user | Check official site | Check official site | Check official site |

Rival details change often, so check each official site before you choose.

## Watch: Kilo Code in action

No verified video is listed here yet. See the product in action on the official site: https://kilo.ai

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers covering the free plan, pricing, main features, limits and who it suits.

## Source

Facts and prices checked 12 December 2026 on the official Kilo pricing page: https://kilo.ai/pricing
