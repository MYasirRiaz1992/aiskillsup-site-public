---
id: AIT-1790
title: Ona
slug: ona
description: "Ona, formerly Gitpod, runs cloud development environments and background coding agents for teams. Free plan, Core from $20 a month."
category: ai-coding-tools
subcategory: "Cloud Development Environments"
topics: [cloud-ide, coding-agents, devcontainers]
entities: [ona, gitpod, openai]
priority: P2
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: "Is Ona free?"
    a: "Yes. The free plan allows up to 3 parallel environments on Ona Cloud, with machines up to 4 vCPU and 16 GB memory."
  - q: "How much does Ona cost?"
    a: "Core starts at $20 a month for up to 100 team members, with a monthly compute unit allowance. Enterprise is quote only."
  - q: "What happened to Gitpod?"
    a: "Gitpod rebranded to Ona in September 2025. Gitpod Classic pay as you go ended on 15 October 2025."
  - q: "Does OpenAI own Ona?"
    a: "December 2026 readings say Ona joined OpenAI and the deal closed in August 2026, with Ona inside the Codex team."
  - q: "What is a compute unit?"
    a: "Ona Compute Units meter environment and agent work. Subscription units expire monthly, and extra units start at $10 per 40."
  - q: "Can Ona run in our own cloud?"
    a: "Yes, on Enterprise, as a single tenant install in your AWS or GCP account."
  - q: "Which editors work with Ona?"
    a: "Ona works with popular editors through its environment connections. Check the official docs for your editor."
  - q: "Is Ona good for a solo developer?"
    a: "The free plan is fine for testing. Core makes most sense for a team, since the price covers up to 100 members."
  - q: "Do unused compute units roll over?"
    a: "No. Subscription units expire at the end of the billing month. Purchased add on credits last longer."
  - q: "What should we check before buying?"
    a: "Run a pilot month, measure compute unit use on real tasks, and ask about Enterprise pricing and the OpenAI roadmap in writing."
vendor: Ona (part of OpenAI)
officialUrl: https://ona.com
pricing:
  free: true
  from: 20
  currency: USD
platforms: [web, macos, windows, linux]
factsCheckedOn: 2026-12-13
alternatives: [codesandbox, stackblitz, replit]
kind: tool
---

## Summary

Ona is the new name for Gitpod. It runs ready made development environments in the cloud and now focuses on background coding agents that work in those environments while people review the result. There is a free plan, and the Core plan starts at $20 a month for a team, not per person.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Cloud Development Environments |
| Vendor | Ona (part of OpenAI) |
| Free plan | Yes |
| Paid plans from | $20 a month |
| Platforms | web, macos, windows, linux |
| Official site | https://ona.com |
| Facts checked on | 13 December 2026 |

## What is Ona?

Ona gives each project a clean, repeatable workspace defined by a devcontainer file in the repository. A new developer opens a link and gets the same tools, services and settings as the rest of the team, with no long laptop setup. Since the September 2025 rebrand from Gitpod, Ona has positioned itself as mission control for software engineering agents. Agents run in isolated environments with real services, and humans review plans, diffs and audit trails.

Two changes matter before you commit a team. Gitpod Classic pay as you go was switched off on 15 October 2025, and migration was manual. In 2026 Ona announced it was joining OpenAI, and December 2026 readings say the deal closed in August 2026 and Ona now sits inside the Codex team. Existing commitments are honoured, but the roadmap now serves OpenAI, so treat long term neutrality and pricing as open questions.

## Features

1. **Cloud environments.** Disposable workspaces defined in the repo, started on demand, up to 32 cores, 128 GB RAM and 200 GB disk on Core, with GPU support.
2. **Background agents.** Coding agents work in isolated environments against real services while you review the plan and the diff.
3. **Prebuilds.** Environments are prepared ahead of time so cold starts are short.
4. **Automations.** Core includes 50 automations with up to 10 parallel actions.
5. **Access controls.** Role based access, organisation wide command and deny lists, and MCP server support.
6. **Enterprise deployment.** Single tenant install in your own AWS or GCP account, SSO, audit trails, warm pools and SLAs.

## Use cases

1. **Fast onboarding.** A new hire opens one link and has a working environment on day one.
2. **Agent fleets.** A team runs several background agents on separate tasks and reviews each diff.
3. **Reproducible bugs.** A bug report links to an environment that matches production services.
4. **Heavy builds.** A large repo runs on a 32 core machine instead of a laptop.
5. **Contractor access.** A contractor works in a controlled cloud workspace with no code on a personal laptop.
6. **Workshops.** Every learner starts from the identical environment.
7. **GPU work.** A model experiment runs on a GPU environment without buying hardware.
8. **Review environments.** A pull request gets a live environment for testing before merge.

## Best for

1. **Engineering teams with painful setup.** If onboarding takes days, Ona removes that cost.
2. **Teams adopting coding agents.** Isolated environments and audit trails suit agent work.
3. **Large or complex repos.** Big machines and prebuilds help where laptops struggle.
4. **Regulated teams on Enterprise.** Own cloud deployment, SSO and audit logs.

## How to use Ona

1. **Open ona.com and sign up.** Start on the free plan to test one repository.
2. **Add a devcontainer file.** Describe the tools and services your project needs in the repo.
3. **Start an environment.** Ona builds it from the definition and opens your editor.
4. **Run an agent task.** Give a clear task, watch the plan, and review the diff before accepting.
5. **Roll out to the team.** Move to Core, set access rules, and watch compute unit use each month.

## How to get the best results

1. **Keep the devcontainer small.** Every extra tool slows the first build for everyone.
2. **Write agent tasks like tickets.** Goal, files, tests to pass and what not to touch.
3. **Watch compute units.** Subscription units expire monthly, so unused allowance is wasted money.
4. **Set deny lists early.** Block risky commands before agents run at scale.
5. **Plan an exit.** Keep your devcontainer standard so another tool can run it later.

## Prompts to try

These four prompts are ready to paste into your AI assistant while you work in Ona. Replace the bracketed parts with your own details.

1. **Explain the repo.** "Read this repository and explain how a request flows through it, with file names." Good for onboarding.
2. **Fix a failing test.** "Find why [test name] fails, fix the cause, and run the full suite." Good for agent work.
3. **Add a feature.** "Add [feature] following the existing patterns, with tests." Good for a scoped task.
4. **Review my diff.** "Review this diff for bugs, security issues and missing tests." Good before merge.

## Pros and cons

**Pros:** identical environments for the whole team, fast onboarding, strong agent isolation and audit trails, Core priced per team rather than per seat, serious Enterprise deployment in your own cloud.

**Cons:** compute unit pricing is hard to model and subscription units expire monthly, most compliance features are Enterprise only with no published price, Gitpod Classic migration was manual, and the OpenAI acquisition makes the long term roadmap uncertain.

## Pricing

Ona has a free plan and two paid routes. Prices checked 13 December 2026.

- **Free, $0.** Up to 3 parallel environments, machines up to 4 vCPU, 16 GB memory and 80 GB disk, on Ona Cloud only.
- **Core, from $20 a month.** Up to 100 team members with no per seat fee. Includes 80 to 2,200 Ona Compute Units a month depending on tier, unlimited parallel environments, prebuilds and 50 automations. Extra units start at $10 per 40 units. Subscription units expire at the end of the month.
- **Enterprise, quote only.** Single tenant deployment in your AWS or GCP account, SSO, audit trails, warm pools, API access and SLAs. No public price.

The honest warning: a compute unit is not a simple hour of machine time, and Ona does not publish a plain mapping. Budget with a pilot month before you standardise a whole team.

## Responsible use

Agents can change code fast and break things fast. Require human review on every diff, protect main branches, and keep secrets out of environments that agents can read. Set command deny lists, review audit trails, and never give an agent production credentials.

## Ona vs alternatives

**CodeSandbox** is lighter and friendlier for web projects and quick sharing. Ona is built for full team environments and agent fleets.

**StackBlitz** runs in the browser with instant starts for front end work. Ona runs full machines with real services.

**Replit** suits learners and quick apps with an agent built in. Ona suits engineering teams that need identical, governed environments.

### Compare at a glance

| Feature | Ona | Alternative 1 | Alternative 2 | Alternative 3 |
|---|---|---|---|---|
| Free plan | Yes | Yes | Yes | Yes |
| Paid from | $20 a month per team | Check official site | Check official site | Check official site |
| Best for | Team environments and agents | Web projects and sharing | Instant browser coding | Learning and quick apps |
| Own cloud deploy | Enterprise | No | No | No |

Prices checked 13 December 2026. Check the official site before you pay, because prices change.

## Watch: Ona in action

The official site has product tours and help guides. Start there for current screens and steps: https://ona.com

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers covering the free plan, pricing, limits and who it suits.

## Source

Facts and prices checked 13 December 2026 against the official site and December 2026 readings of its pricing pages. Re-check before you pay: https://ona.com
