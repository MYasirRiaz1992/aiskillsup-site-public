---
id: AIT-0641
title: Factory
slug: factory
description: "Factory builds Droids, AI coding agents that plan, build and review code. Free with your own model access, paid plans from $20 a month."
category: ai-coding-tools
subcategory: AI Coding Agents
topics: [coding agent, code review, automation]
entities: [factory, droids]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: Is Factory free?
    a: Yes. Factory lists a free plan where you bring your own model access, such as a ChatGPT or GitHub Copilot sign in, your own API keys, or a custom endpoint.
  - q: How much does Factory cost?
    a: Paid individual plans start at $20 a month for Pro, with Plus at $100 and Max at $200 a month. Teams and enterprise plans are priced separately.
  - q: What are Droids?
    a: Droids are Factory AI software agents. They can plan work, write code, run checks, review pull requests and help with longer multi step projects.
  - q: Where does Factory run?
    a: Factory offers a desktop app, a command line tool and an SDK. Agents can work on your machine or on Factory managed cloud machines.
  - q: Can Factory review pull requests?
    a: Yes. Code review on pull requests is one of the listed uses, alongside building features, fixing bugs and writing documentation.
  - q: What is bring your own inference?
    a: It means the model work runs on access you already have, such as your own subscription or API key, instead of Factory managed model usage.
  - q: Does Factory work with my existing tools?
    a: Factory is built to fit engineering workflows, with a CLI, SDK and integrations for common development tools. Check the official docs for your exact stack.
  - q: How is Factory different from an AI editor?
    a: An editor helps while you type. Factory agents take on whole tasks, work in the background, and return changes for you to review.
  - q: Are usage limits included in paid plans?
    a: Yes. Paid plans include usage with rolling rate limits. When standard usage runs out, Factory lists options such as open weight fallback models or extra prepaid usage.
  - q: Is Factory suitable for small teams?
    a: Yes, if the team reviews agent work carefully. Start with small tasks, keep tests strong, and grow the scope as trust builds.
vendor: Factory
officialUrl: https://factory.com
pricing:
  free: true
  from: 20
  currency: USD
platforms: [web, macos, windows, linux]
factsCheckedOn: 2026-12-12
alternatives: [devin, openhands, claude-code]
kind: tool
---

## Summary

Factory builds Droids, AI coding agents that plan, build, validate and review code changes. You can start free by bringing your own model access, and paid individual plans start at $20 a month. It suits developers and teams who want agent help on whole tasks, not only autocomplete while typing.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | AI coding agents for building, reviewing and documenting code |
| Vendor | Factory |
| Free plan | Yes, with your own model access or API keys |
| Paid plans from | $20 a month for Pro |
| Platforms | Web, desktop app, command line, SDK |
| Official site | https://factory.com |
| Facts checked on | 12 December 2026 |

## What is Factory?

Factory is an AI software development platform. Its agents, called Droids, take on engineering tasks such as implementing a feature, fixing a bug, writing tests, reviewing a pull request or updating documentation. You describe the job, the agent works through the codebase, and you review the result before anything is merged.

The product spans a desktop app, a command line tool and an SDK, so agents can fit different workflows. Longer multi step projects can be tracked as missions, and cloud machines can keep work running when your laptop is closed. Factory also lists repository documentation and readiness scoring among its features.

Factory is not a replacement for engineering judgement. Agents can move fast and still miss product context, security rules or subtle behaviour. The teams that get value treat Droids like junior teammates with strong supervision: clear tasks, good tests, careful review and small steps.

## Features

1. **Droid agents.** Assign a task and let the agent plan, edit code, run checks and report back with changes to review.
2. **Code review.** Droids can review pull requests, flag issues and suggest fixes before a human reviewer spends time.
3. **Missions.** Longer projects can be broken into steps and monitored in one place instead of scattered chat threads.
4. **Cloud machines.** Factory managed machines let agents keep working in the background with your code and tools ready.
5. **Bring your own model access.** The free plan runs on your own subscription sign in, API keys or custom endpoint.
6. **Documentation help.** AutoWiki style features keep repository documentation closer to the current code.

## Use cases

1. **Implementing a small feature.** A developer assigns a clear ticket and reviews the pull request the agent prepares.
2. **Fixing failing tests.** The agent reads the failure, finds the cause and proposes a focused fix.
3. **Reviewing pull requests.** A team gets a first pass review on every change, so humans focus on design and risk.
4. **Updating documentation.** Docs are refreshed after a release so they match the shipped code.
5. **Migrating repetitive code.** Many similar files are updated in a consistent way, with tests checking each step.
6. **Exploring a new repository.** A new joiner asks the agent to map the codebase and explain key flows.
7. **Background chores.** Dependency updates and lint fixes run while the team works on product features.
8. **Prototyping.** A founder tests an idea quickly, then decides what deserves proper engineering time.

## Best for

1. **Teams with strong tests.** Agents are safest when automated checks catch mistakes early.
2. **Developers who delegate chores.** Routine tickets and reviews can move without constant hand holding.
3. **Engineering leads.** Missions and review help give visibility across many agent tasks.
4. **Users with existing model access.** The free plan makes use of subscriptions or keys you already pay for.

## How to use Factory

1. **Create an account.** Sign up on the official site and choose the free plan or a paid plan.
2. **Connect your code.** Link the repository you want the agent to work on and set access rules with care.
3. **Pick model access.** Use your own sign in or keys on free, or Factory managed usage on a paid plan.
4. **Assign a small task first.** Write a clear ticket with the goal, limits and tests that must pass.
5. **Review before merging.** Read the diff, check the test results and ask for changes where needed.

## How to get the best results

1. **Write tickets like briefs.** State the goal, the files in scope, and what must not change.
2. **Keep tests close.** Tell the agent which tests to run and treat failures as part of the task.
3. **Start narrow.** Small tasks build trust and show where the agent needs better instructions.
4. **Review the reasoning.** Ask why a change was made, not only what changed.
5. **Watch usage limits.** Paid plans use rolling limits, so plan heavy agent work across the month.

## Prompts to try

These four prompts are ready to paste. Replace the bracketed parts with your own details.

1. **Fix this bug.** "Fix [bug] in [area]. Keep the change small, add a test that fails before the fix, and explain the root cause." Good for focused repairs.
2. **Review this change.** "Review this pull request for bugs, security issues and missing tests. List findings by severity." Good for a first pass review.
3. **Add this feature.** "Implement [feature] following the existing patterns in [folder]. Do not change public APIs." Good for clear tickets.
4. **Document this module.** "Write documentation for [module] covering purpose, main functions and one usage example." Good for stale docs.

## Pros and cons

**Pros:** agents handle whole tasks, free plan uses model access you already have, desktop and command line options fit different workflows, and review plus documentation help goes beyond code generation.

**Cons:** agent output still needs careful human review, paid usage is limited by rolling caps, the free plan depends on your own model access, and teams without tests will feel the risk quickly.

## Pricing

Factory lists a free plan and paid individual plans. Prices checked 12 December 2026.

- **Free, $0.** Bring your own inference through a supported sign in, your own API keys or a custom endpoint.
- **Pro, $20 a month.** Desktop app, CLI and SDK with Factory managed model usage for individuals.
- **Plus, $100 a month.** About five times the Pro usage, for heavier agent work.
- **Max, $200 a month.** About ten times the Pro usage, for very heavy use.
- **Teams and enterprise, custom or per seat.** Central billing and controls for organisations. Check the official pricing page for current team terms.

Usage limits apply on paid plans. Extra prepaid usage may be available when included usage runs out.

## Responsible use

Give agents the least access they need, especially to production systems and secrets. Never paste passwords or private customer data into a task. Review every diff before merging, keep branch protection on, and make sure a human owns the final decision. If an agent touches security, payments or personal data, slow down and add extra review.

## Factory vs alternatives

**Devin** is another autonomous coding agent aimed at whole tasks. Factory stands out for its free bring your own access plan and its mix of app, CLI and SDK.

**OpenHands** is open source and self hosted, which suits teams that want full control of the stack. Factory is a managed product with support and cloud machines included.

**Claude Code** lives in the terminal and suits developers who want an agent close to their own workflow. Factory adds missions, review and team oriented tracking around the agent work.

### Compare at a glance

| Feature | Factory | Devin | OpenHands | Claude Code |
| --- | --- | --- | --- | --- |
| Free plan | Yes, own model access | Check official site | Yes, open source | No, needs a plan |
| Paid plans from | $20 a month | Check official site | Hosted plans vary | Check official site |
| Main style | Agents, missions, review | Autonomous agent | Open source agents | Terminal agent |
| Best for | Teams delegating tasks | Long tasks | Self hosting | Terminal workflow |

Prices checked 12 December 2026. Check the official site before you pay, because prices change.

## Watch: Factory in action

No verified video length was available for this page, so there is no video link here. See the product on the official site at https://factory.com and judge it from its own demos and documentation.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, price, Droids, where it runs, code review, bring your own inference, tools, editors, usage limits and small teams.

## Source

Facts and prices checked 12 December 2026 against the Factory official site and current listings of its pricing page. Re-check on the official site before publishing: https://factory.com
