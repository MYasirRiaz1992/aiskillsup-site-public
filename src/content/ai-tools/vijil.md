---
id: AIT-0720
title: Vijil
slug: vijil
description: "Vijil tests and guards AI agents, with discovery, scored evaluations and runtime controls. One hosted agent is free, paid plans are quoted per agent."
category: ai-security-tools
subcategory: "AI Agent Security"
topics: [ai agents, red teaming, guardrails]
entities: [vijil]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Vijil free?"
    a: "Yes. One agent on the hosted console is free with no expiry, and the Dome control engine is open source under Apache 2.0. The free tier runs one baseline evaluation a week and one Quick adaptive run a month."
  - q: "How much does Vijil cost?"
    a: "Paid prices are not published. Team is priced per agent, monthly or annual, and the in your network platform is an annual subscription. Both need a quote from Vijil."
  - q: "What does Vijil do?"
    a: "It discovers AI agents across your accounts, evaluates them with scored test harnesses and transcripts, and enforces runtime guards on inputs, model calls, tool calls and outputs."
  - q: "What is Vijil Dome?"
    a: "Dome is the runtime control engine. It runs in your own process, guards agent traffic, and is open source under Apache 2.0. Install it with pip install vijil-dome."
  - q: "Is the free tier self serve?"
    a: "Not yet. You ask and Vijil opens the account, usually the same day. The open source engine needs no account and can run in minutes."
  - q: "Does Vijil train on my data?"
    a: "Vijil says it does not train on customer data on any tier, free or paid. Hosted tiers still send evaluation traffic to its console, so read the privacy policy first."
  - q: "Can Vijil run in my own network?"
    a: "Yes. The in your network tier runs in your VPC, datacenter or a network with no egress, as an annual subscription with no agent count and no token bill."
  - q: "What are Discover, Diamond and Darwin?"
    a: "Discover inventories agents, Diamond evaluates and scores them, Dome enforces runtime guards, and Darwin is the improvement part still in development with design partners."
  - q: "What does the free tier not do?"
    a: "It covers one agent, holds recent history rather than a year, and does not export. Evaluating on every change and Standard or Deep runs are Team features."
  - q: "Who is Vijil best for?"
    a: "Teams that already run AI agents and need inventory, repeatable scores and runtime controls in one place, starting with one agent free before paying per agent."
vendor: Vijil
officialUrl: https://www.vijil.ai
pricing:
  free: true
  currency: USD
platforms: [web, macos, windows, linux]
factsCheckedOn: 2026-12-12
alternatives: [garak, promptfoo, guardrails-ai]
kind: tool
---

## Summary

Vijil is a trust platform for AI agents. It finds the agents running in your accounts, scores one agent against a baseline test harness, and enforces guards on inputs, model calls, tool calls and outputs. One agent on the hosted console is free, and the Dome control engine is open source under Apache 2.0.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Discovers, evaluates and guards AI agents |
| Vendor | Vijil |
| Free plan | Yes, one hosted agent, plus the open source Dome engine |
| Paid plans | Team priced per agent by quote, in your network by annual subscription |
| Main parts | Discover, Diamond, Dome and Darwin in development |
| Platforms | Web console, macOS, Windows, Linux |
| Official site | https://www.vijil.ai |
| Facts checked on | 12 December 2026 |

## What is Vijil?

Vijil is built in four parts. Discover inventories agents across GitHub organisations and cloud accounts, and the company says discovery is free at any scale. Diamond evaluates an agent and returns scored reports with harnesses you can run again after a change. Dome is the runtime control engine that guards inputs, language model calls, tool calls and outputs inside your own process. Darwin, the improvement part, is still in development with design partners.

You can run Vijil in three places. The open source engine runs on your own machine with no account. The hosted console at console.vijil.ai covers one agent free, then more agents on the Team tier priced per agent. The in your network tier runs the whole platform inside your VPC, your datacenter or a network with no egress, sold as an annual subscription with no agent count and no token bill.

Vijil is honest about the limits of the free tier. It governs one agent, runs one baseline evaluation a week and one Quick adaptive run a month, holds recent history and does not export. Signup is manual, usually opened the same day.

## Features

1. **Agent discovery.** Discover scans every GitHub organisation and cloud account you connect, as often as you like, to build an inventory of agents. Local installers cover macOS, Windows and Linux, plus a browser extension. Discovery is free at any scale on the hosted tiers.
2. **Scored evaluations.** Diamond scores an agent against the Vijil baseline harness and keeps the transcripts behind every failure. That turns a vague worry about agent behaviour into a list of cases you can read, fix and rerun after the next change.
3. **Adaptive test runs.** Beyond the weekly baseline, Vijil runs adaptive evaluations at Quick, Standard and Deep effort on the Team tier. The free tier includes one Quick adaptive run a month, so you can see the method before you pay for more.
4. **Runtime guards with Dome.** Dome guards inputs, language model calls, tool calls and outputs in your own process. It is open source under Apache 2.0 and installs with pip install vijil-dome. The console shows what the guards blocked and the latency they added.
5. **Free client tools.** The Diamond client installs free from PyPI with pip install vijil-sdk for evaluations, harnesses and reports. Vijil states plainly that the client is free to install but not open source. Only Dome and the Discover endpoint are open source today.
6. **Private deployment.** The in your network tier runs in your VPC, on your own hardware or in a network with no egress at all. Decision traces stay inside your network, every agent is enforced, and there is no per agent count and no token meter.

## Use cases

1. **Inventory shadow agents.** A platform team connects its GitHub organisations and cloud accounts and gets a count of agents nobody had listed. That inventory is the first step to governing tools that grew team by team without a central record.
2. **Score an agent before launch.** A product team points Vijil at a support agent and reads the baseline score with transcripts. Failures become tickets with evidence attached, instead of arguments about whether the agent feels safe enough to ship.
3. **Test after every change.** On the Team tier, each agent is evaluated on every change with Quick, Standard and Deep adaptive runs. A prompt edit or a model swap that breaks behaviour shows up in the next score, not in a customer complaint.
4. **Guard tool calls at runtime.** A developer adds Dome to an agent process so tool calls pass a guard before they run. Blocked calls are logged with latency, which helps the team tune rules without guessing about performance cost.
5. **Prove controls to auditors.** A security lead shows an auditor the inventory, the scores and the enforcement logs for each agent. Evidence from one console is easier to defend than screenshots gathered from five teams before a review.
6. **Keep data inside the network.** A regulated firm runs Vijil in its own VPC so evaluation traffic and decision traces never leave. The unmetered annual subscription suits a large agent population that would be costly to price per agent.
7. **Start free with one agent.** A small team asks for the free hosted account and scores the one agent it trusts most. Vijil itself suggests testing the agent you were sure about, because a surprise there is the most useful result.
8. **Run the engine locally.** An engineer installs the open source Dome engine in ten minutes and tests guards in a local process. No account and no permission are needed, so the first experiment costs nothing but time.

## Best for

1. **Teams shipping AI agents.** If agents already touch customers, data or internal systems, Vijil gives one place to find them, score them and enforce guards. The free tier covers a first agent properly rather than as a short trial.
2. **Security and platform teams.** Discovery at any scale, scored evaluations and enforcement logs speak the language of security reviews. The in your network option answers the data question before it becomes a blocker in procurement.
3. **Developers who want open source first.** Dome is Apache 2.0 and installs from PyPI, so a developer can read the code, fork it and test guards locally. That lowers the risk of adopting a control you cannot inspect.
4. **Regulated organisations.** VPC and air gapped deployment, no training on customer data, and decision traces kept in your network fit firms that cannot send agent traffic to a vendor console, whatever the feature list says.

## How to use Vijil

1. **Ask for the free account.** Request the hosted free tier on the Vijil site. Signup is not self serve yet, and Vijil says it usually opens accounts the same day. No credit card is needed for the free agent.
2. **Connect discovery.** Link your GitHub organisations and cloud accounts so Discover can inventory your agents. Discovery is free at any scale, so connect the whole estate rather than one corner of it.
3. **Score your first agent.** Run the baseline evaluation on one agent and read the transcripts behind each failure. Pick the agent you trust most first, because a failure there teaches you the most about your real risk.
4. **Add Dome guards.** Install vijil-dome in the agent process and turn on guards for inputs, model calls, tool calls and outputs. Watch the console for blocked items and the latency each guard adds.
5. **Decide the next tier.** If one agent is not enough, move to Team pricing per agent for evaluation on every change. If traffic cannot leave your network, ask for the annual in your network subscription instead.

## How to get the best results

1. **Start with the trusted agent.** Testing the agent you expect to fail confirms what you know. Testing the one you were sure about finds the failure that would have reached users, which is the result worth paying to repeat.
2. **Read transcripts, not just scores.** A score tells you where you stand. The transcript tells you why. Fix the cases you can read, then rerun the same harness so the improvement is measured, not assumed.
3. **Evaluate on every change.** Agents drift when prompts, models or tools change. Tie evaluation to your release process on the Team tier so a behaviour change is caught by a test, not by a user report.
4. **Tune guards with latency data.** Dome reports what it blocked and how long checks took. Use both numbers when you set rules, so safety work does not quietly slow every response your users wait for.
5. **Keep the inventory current.** New agents appear whenever a team experiments. Rescan your organisations and accounts often, because governance that covers last quarter's agents misses the ones running today.

## Prompts to try

These four prompts are ready to paste into your team notes or your AI assistant. Replace the bracketed parts with your own details.

1. **Plan an agent inventory.** "List the places AI agents could be running in a company with [number] GitHub organisations and [cloud] accounts, and write a one page plan to inventory them all." Good before you connect discovery.
2. **Turn failures into tickets.** "Here are evaluation transcripts where our agent failed: [paste]. Group them by cause and write one fix ticket per group with acceptance tests." Good after a baseline run.
3. **Write guard rules.** "Our agent can call these tools: [list]. Write guard rules for inputs, tool calls and outputs, and mark which calls must always need human approval." Good before you enable Dome.
4. **Brief leadership.** "Summarise these agent evaluation results for executives in 200 words: what we found, what we fixed, what risk remains." Good for a security review meeting.

## Pros and cons

**Pros:** a real free tier for one agent with no expiry, discovery free at any scale, an open source runtime engine under Apache 2.0, scored evaluations with transcripts, and a private deployment option with no token meter. The pricing page states limits plainly, including what is not open source.

**Cons:** the free tier covers one agent, one baseline a week and one Quick run a month, holds recent history and does not export. Signup is manual, not self serve. Paid prices are not published, so Team and in your network costs need a quote. Darwin is still in development.

## Pricing

Vijil publishes the shape of its pricing but not the paid numbers. Prices and limits checked 12 December 2026 on the official pricing page.

- **Open source, nothing, forever.** The Dome control engine under Apache 2.0, installed with pip install vijil-dome, bounded only by your hardware.
- **Hosted free, nothing.** One agent on console.vijil.ai, one baseline evaluation a week, one Quick adaptive run a month, discovery at any scale. No expiry, no credit card. Accounts are opened by Vijil, usually the same day.
- **Hosted Team, per agent by quote.** The agents you choose, monthly or annual, evaluated on every change with Quick, Standard and Deep adaptive runs. Never per evaluation and never per token.
- **In your network, annual subscription by quote.** The platform in your VPC, datacenter or air gapped network, with no agent count and no token bill.

Because paid figures are quoted, budget holders should ask for the per agent price and the annual platform price in writing before comparing Vijil with tools that publish a rate card.

## Responsible use

Agent evaluations send prompts and transcripts to the hosted console on the free and Team tiers. Do not point Vijil at an agent that handles secrets or personal data until you have read its privacy policy and trust centre, and consider the in your network tier for sensitive work. Vijil says it does not train on customer data on any tier.

A passing score is not a guarantee. Evaluations sample behaviour, and agents can still fail on inputs nobody tested. Keep human approval on tool calls that spend money, delete data or contact customers, whatever the score says.

## Vijil vs alternatives

**Garak** is an open source scanner for language model weaknesses. It is a strong free starting point for probing a model, but it is a testing tool you run yourself, without Vijil's hosted inventory, scoring console or runtime enforcement.

**Promptfoo** is popular for evaluating prompts and model outputs in development workflows. It suits teams that want tests in their own pipeline. Vijil goes further into agent discovery and runtime guards across a whole estate.

**Guardrails AI** focuses on validating model inputs and outputs in code. It is a good fit for output checks inside an application. Vijil covers the wider problem of finding agents, scoring them and enforcing controls in one platform.

### Compare at a glance

| Feature | Vijil | Garak | Promptfoo | Guardrails AI |
| --- | --- | --- | --- | --- |
| Free plan | Yes, one hosted agent | Yes, open source | Yes, open source | Yes, open source |
| Paid plans | Per agent by quote | None published | Team plans published | Cloud plans published |
| Agent discovery | Yes, free at any scale | No | No | No |
| Runtime guards | Yes, Dome engine | No | Limited | Yes, validators |
| Best for | Governing agents end to end | Probing model weaknesses | Prompt and output tests | Input and output checks |

Prices and plan details checked 12 December 2026. Check the official site before you pay, because prices and limits change.

## Watch: Vijil in action

No verified video length was available when this page was checked, so no video is embedded here. See the product on the official site instead: [https://www.vijil.ai](https://www.vijil.ai)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers cover the free plan, pricing, setup, limits, safety and the main alternatives.

## Source

Facts and pricing checked 12 December 2026 on the official Vijil pricing page, which lists the open source engine, the free hosted tier for one agent, Team pricing per agent and the annual in your network subscription. Re-check before you buy: https://www.vijil.ai/pricing/
