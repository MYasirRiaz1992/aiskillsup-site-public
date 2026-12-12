---
id: AIT-0566
title: OpenHands
slug: openhands
description: "OpenHands is the open source platform for AI coding agents that you host yourself with your own model key. Free to self host, Teams $500 a month."
category: ai-coding-tools
subcategory: AI Coding Agents
topics: [coding, ai agent, open source]
entities: [openhands, all-hands-ai]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: Is OpenHands free?
    a: Yes. The open source version is free to self host under the MIT licence. You pay for your own model usage and hosting.
  - q: How much is OpenHands Teams?
    a: Teams costs $500 a month with 10 users included. Extra seats cost $50 a month each. It is self hosted and capped at 5,000 sessions a month.
  - q: Who makes OpenHands?
    a: OpenHands is built by All Hands AI. The project is open source and published under the MIT licence.
  - q: Do I need my own model key?
    a: Yes. Every plan uses your own LLM key, so model costs are paid to your provider and stay under your control.
  - q: Which agents can OpenHands run?
    a: OpenHands is model agnostic and can run third party agents such as Claude and Codex, alongside its own agent setup.
  - q: Where does OpenHands run?
    a: The free version runs on your laptop or a shared virtual machine. Teams and Enterprise are self hosted on your infrastructure.
  - q: Is there an OpenHands free trial?
    a: The Teams plan lists a 30 day trial on the pricing page. The open source version is free with no time limit.
  - q: What does OpenHands Enterprise add?
    a: Unlimited seats and users, an enterprise agreement, support with response times and a customer success manager. Pricing is custom.
  - q: Can OpenHands automate work?
    a: Yes. Automations are listed on every plan, so agents can run repeated jobs without someone starting each one by hand.
  - q: Is OpenHands good for a single developer?
    a: Yes, if you are comfortable hosting software. The free version is aimed at individual developers running agents locally or in the cloud.
vendor: All Hands AI
officialUrl: https://www.openhands.dev
pricing:
  free: true
  from: 500
  currency: USD
platforms: [web, linux, macos, windows]
factsCheckedOn: 2026-12-12
alternatives: [devin, cline, aider]
kind: tool
---

## Summary

OpenHands is an open source platform for AI coding agents. You host it yourself, bring your own model key, and let agents read code, edit files and run commands in a sandbox. The open source version is free. Paid plans start at $500 a month for teams.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Open source platform for AI coding agents |
| Vendor | All Hands AI |
| Free plan | Yes, open source and free to self host |
| Paid plans from | $500 a month (Teams, 10 users included) |
| Licence | MIT |
| Official site | https://www.openhands.dev |
| Facts checked on | 12 December 2026 |

## What is OpenHands?

OpenHands is software for running AI coding agents on your own infrastructure. Most coding agents are services you rent. You send your code to a vendor cloud and pay per seat. OpenHands flips that model. The code is open source under the MIT licence. You run it on your laptop, a shared virtual machine or your company servers. Your repositories and your model keys stay with you.

An agent session looks like pair programming with a tireless junior. You describe a task, such as fixing a failing test or adding an endpoint. The agent reads the repository, plans its steps, edits files and runs commands in an isolated environment. You watch the work, steer it when it drifts, and review the final change before it merges.

OpenHands is model agnostic. You bring your own LLM key and choose the provider and model. The pricing page also says you can use any agent, naming Codex and Claude as examples. That matters for teams that do not want to bet the whole workflow on one model vendor.

The trade is clear. You gain control over data, models and costs. In return, you own the hosting, the updates and the sandbox security. For a single developer that is an evening of setup. For a company it is a platform decision, which is why the paid plans add identity, access control, budgets and single sign on.

## Features

1. **Self hosting.** Run agents on your laptop, a shared virtual machine or company infrastructure. Your code stays on machines you control.
2. **Bring your own model key.** Use your own LLM account and pay your provider directly, with no markup from OpenHands.
3. **Any agent.** Run third party agents such as Claude and Codex inside the same platform, next to the built in setup.
4. **Automations.** Repeated agent jobs run on their own, so routine fixes and checks do not wait for a human to start them.
5. **Team controls.** On Teams, multi user identity, role based access, budgeting controls and SSO with SAML.
6. **Integrations.** Built in integrations on paid plans, plus MCP and secrets handling across the platform.

## Use cases

1. **Fixing failing tests.** A developer hands the agent a red build. It reads the errors, patches the code and reruns the suite in the sandbox.
2. **Private code work.** A finance team runs agents inside its own network, so source code never leaves company machines.
3. **Trying new models.** A team swaps the model behind the same agent setup and compares cost and quality on real tasks.
4. **Routine maintenance.** Automations open small fix jobs on a schedule, such as updating dependencies or cleaning lint warnings.
5. **Onboarding help.** A new hire asks the agent to explain a service and make a first small change with review.
6. **Parallel experiments.** A founder runs several agent sessions at once on different branches and keeps the best result.
7. **Controlled team rollout.** An engineering manager sets budgets and access rules before giving agents to the whole team.
8. **Research and prototypes.** A researcher tests agent ideas on the open source build without a vendor contract.

## Best for

1. **Developers who want control.** Free, open source and self hosted, with your own model key and no seat fee.
2. **Teams with strict data rules.** Code and conversations stay on infrastructure the company runs.
3. **Platform teams.** One place to run several agents and models, with budgets and access control on paid plans.
4. **Model experimenters.** Swapping providers is a settings change, not a migration.

## How to use OpenHands

1. **Install the open source version.** Follow the official docs at openhands.dev and run it on your laptop or a shared virtual machine.
2. **Add your model key.** Connect your LLM provider account. Model costs go to that provider, so set a spending limit there too.
3. **Connect a repository.** Point OpenHands at a project you can afford to experiment on first.
4. **Give one clear task.** Describe the change, the files involved and how success is tested. Small tasks review faster.
5. **Review before merging.** Read the diff, run your own tests, and treat the agent output like a pull request from a new hire.

## How to get the best results

1. **Start with small, testable tasks.** A bug fix with a failing test gives the agent a clear target and gives you a clear check.
2. **Write the acceptance test first.** If the agent knows how success is measured, it stops guessing and starts verifying.
3. **Keep secrets out of the sandbox.** Use the secrets handling on purpose. Never paste production keys into a task prompt.
4. **Watch model spend.** Your key means your bill. Pick a model that fits the job and check usage after long sessions.
5. **Review like a maintainer.** Read every diff. Agents are fast and confident, and both traits hide mistakes well.

## Prompts to try

These four prompts are ready to paste. Replace the bracketed parts with your own details.

1. **Fix the test.** "The test [test name] fails with [error]. Find the cause, fix the code, and rerun the test suite." Good for a first session.
2. **Add an endpoint.** "Add a [method] endpoint at [path] that returns [data]. Follow the patterns in [folder] and add a test." Good for routine feature work.
3. **Explain the repo.** "Explain how [service] is structured, where requests enter, and which files I should read first." Good for onboarding.
4. **Clean up safely.** "Remove the unused code in [folder]. Do not change behaviour. Run the tests and list every file you touched." Good for maintenance with a safety net.

## Pros and cons

**Pros:** free and open source under the MIT licence. Your code, keys and data stay on your machines. Any model and several agents in one platform. Automations on every plan. Paid plans add real team controls instead of per seat rent for individuals.

**Cons:** you host and maintain it yourself. Model and infrastructure costs are yours on top. There is no cheap paid tier for one person, because Teams starts at $500 a month. Sandbox security is your responsibility. Setup takes more skill than signing up for a hosted tool.

## Pricing

Prices checked 12 December 2026 on the official pricing page. Model usage is separate on every plan, because you bring your own LLM key.

- **Open Source, free.** MIT licence, runs on your laptop or a shared virtual machine, single user or shared identity, automations included.
- **Teams, $500 a month.** 10 users included, extra seats $50 a month each, self hosted, identity and role based access, budgeting controls, SSO and SAML, capped at 5,000 sessions a month, with a 30 day trial.
- **Enterprise, custom pricing.** Everything in Teams, unlimited seats and users, enterprise agreement, support with response times and a customer success manager.

There is no paid plan priced for a single developer. For one person, the free open source version is the product.

## Responsible use

An agent with shell access is powerful and risky in equal measure. Run it in an isolated sandbox, never against production systems, and keep production secrets out of reach. Review diffs for security holes, licence issues and data loss before merging. Set budget limits on your model account. If your company has data rules, confirm where code and prompts go before the first session, not after.

## OpenHands vs alternatives

**Devin** is a hosted autonomous software engineer. It is easier to start, because the vendor runs everything. OpenHands is the choice when hosting and data control matter more than convenience.

**Cline** is an open source agent inside VS Code. It lives in your editor and suits hands on work. OpenHands suits longer autonomous sessions and team platform needs.

**Aider** is a terminal pair programmer that edits code with git in the loop. It is light and direct. OpenHands is heavier, with a web interface, automations and team controls.

### Compare at a glance

| Feature | OpenHands | Devin | Cline | Aider |
| --- | --- | --- | --- | --- |
| Free plan | Yes, open source | Check official site | Yes, open source | Yes, open source |
| Paid plans from | $500 a month (Teams) | Check official site | Check official site | Check official site |
| Hosting | Self hosted | Vendor cloud | Your editor | Your terminal |
| Model key | Your own | Vendor managed | Your own | Your own |
| Best for | Controlled agent platform | Hosted autonomous work | Editor based agent work | Terminal pair programming |

Prices checked 12 December 2026 for OpenHands. Check each official site before you pay, because prices change.

## Watch: OpenHands in action

No verified video is listed here yet. Start with the official site at https://www.openhands.dev, where the pricing page and docs explain self hosting, plans and automations.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free version, Teams pricing, the vendor, model keys, agents, hosting, the trial, Enterprise, automations and solo use.

## Source

Facts and prices checked 12 December 2026 against the official OpenHands pricing page: https://www.openhands.dev/pricing
