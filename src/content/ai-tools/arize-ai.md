---
id: AIT-0747
title: Arize AI
slug: arize-ai
description: Arize AI traces and evaluates AI agents and models, with free Phoenix self hosting, a free AX plan and AX Pro from $50 a month for production teams.
category: ai-security-tools
subcategory: AI Evaluation and Monitoring
topics: [ai observability, agent tracing, evaluation, drift monitoring]
entities: [arize ai, arize ax, phoenix, dynatrace]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: Is Arize AI free?
    a: Yes. Phoenix is free to self host, and Arize AX Free costs $0 with 25,000 trace spans a month, 1 GB of ingestion and 15 day retention.
  - q: How much does Arize AX Pro cost?
    a: AX Pro costs $50 a month. It includes 50,000 trace spans a month, 10 GB of ingestion and 30 day retention. Enterprise pricing is custom.
  - q: What is the difference between AX and Phoenix?
    a: Phoenix is the self hosted tracing and evaluation project. AX is the managed Arize platform with hosted workspaces, monitoring, alerts and enterprise controls.
  - q: What does Arize trace?
    a: It traces AI agent and model steps such as prompts, model calls, tool use, retrieval and outputs. OpenTelemetry and OpenInference instrumentation are central to the setup.
  - q: Can Arize evaluate answer quality?
    a: Yes. Arize supports online and offline evaluations, experiments, datasets and human annotation. Teams score correctness, tool use, safety and other quality measures.
  - q: Is Arize a security tool?
    a: It is mainly observability and evaluation software. It helps security by exposing bad tool calls, drift, failures and risky outputs, but it does not block attacks in the request path.
  - q: Does Arize need a credit card for AX Free?
    a: AX Free is listed with no credit card required. Check the official pricing page before signup because plan terms can change.
  - q: Can I self host Arize?
    a: Phoenix can be self hosted for free. Self hosted AX is an Enterprise option, so the free self hosted route is Phoenix.
  - q: What happens if I pass the span limit?
    a: The public pricing page does not publish a simple overage rate for AX. Teams that outgrow Pro should expect an Enterprise conversation.
  - q: Who should use Arize AI?
    a: Engineering and ML teams running agents or models in production who need traces, evaluations, drift signals and alerts in one place.
vendor: Arize AI
officialUrl: https://arize.com
pricing:
  free: true
  from: 50
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-12
alternatives: [langsmith, weights-and-biases, giskard]
kind: tool
---

## Summary

Arize AI shows what AI agents and models did in production and whether the results were good. Phoenix is free to self host for tracing and evaluation. Arize AX is the managed platform, with a free plan for small workloads and Pro at $50 a month. It fits teams that need agent traces, evaluations, drift monitoring and alerts with open instrumentation.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Tracing, evaluation and monitoring for AI agents and models |
| Vendor | Arize AI |
| Free plan | Yes, Phoenix self hosted and AX Free |
| Paid plans from | $50 a month for AX Pro |
| Free AX limits | 25,000 spans a month, 1 GB ingestion, 15 day retention |
| Platforms | Web, self hosted Phoenix, SDKs and APIs |
| Official site | https://arize.com |
| Facts checked on | 12 December 2026 |

## What is Arize AI?

Arize AI is an observability and evaluation platform for AI systems. It began in machine learning monitoring, where teams watch models for drift, data quality problems and performance decay. It now applies the same discipline to LLM applications and agents. A trace shows the steps an agent took, the tools it called, the data it used and the answer it gave.

The product has two main forms. Phoenix is the self hosted project for tracing, evaluation, datasets, experiments and prompt work. Arize AX is the managed platform. AX adds hosted workspaces, production monitoring, alerts, issue detection, governance and enterprise deployment options. The same OpenInference and OpenTelemetry style instrumentation helps teams move between local Phoenix work and hosted AX.

Arize is not a guardrail that blocks a bad prompt before the model runs. Its value is detection and proof. It helps a team find the exact trace where an agent chose the wrong tool, leaked data, drifted from expected behaviour or started failing after a model change. That evidence makes fixes faster and release decisions safer.

## Features

1. **Agent tracing.** Follow multi step agent runs across model calls, retrieval, tool use and outputs, with session and span level detail.
2. **Evaluations.** Score outputs online and offline with model judges, code checks and human annotation queues.
3. **Experiments and datasets.** Turn production cases into datasets and compare prompts, models and agent versions before release.
4. **Drift and performance monitoring.** Watch model and data behaviour over time, with alerts when quality, latency or input patterns move.
5. **Open instrumentation.** OpenTelemetry and OpenInference reduce lock in and fit existing observability stacks.
6. **Phoenix self hosting.** Run tracing and evaluation on your own infrastructure for free, then move to AX when hosted scale and governance matter.

## Use cases

1. **Finding a bad tool call.** An agent refunds the wrong order. The trace shows the tool arguments and the step where the order ID changed.
2. **Testing a new model.** A team runs the same dataset on the current model and a cheaper model, then compares scores, latency and failure types.
3. **Watching drift after launch.** User questions shift after a product change. Monitoring shows new topics and falling evaluation scores.
4. **Reviewing risky outputs.** Low scoring or flagged traces go to human reviewers, whose labels become training and test data.
5. **Debugging retrieval.** Answers cite the wrong document. Traces expose retrieved chunks and ranking so the search layer can be fixed.
6. **Proving release quality.** Before a launch, experiments show whether the new prompt improved correctness without hurting refusal behaviour.
7. **Alerting on production failure.** Error rates, latency or evaluation scores cross a threshold and the team gets an alert with example traces.
8. **Auditing agent behaviour.** Security reviewers inspect what data an agent touched, which tools it used and where human approval was skipped.

## Best for

1. **Agent engineering teams.** Step level traces are built for systems that plan, call tools and act over several turns.
2. **ML platform teams.** Arize covers classic model monitoring and LLM evaluation in one discipline.
3. **Teams that want open standards.** OpenTelemetry and OpenInference keep instrumentation portable.
4. **Small teams starting free.** Phoenix and AX Free let a team learn tracing and evaluation before paying.

## How to use Arize AI

1. **Choose Phoenix or AX.** Start local with Phoenix for a prototype, or create an AX Free workspace for hosted traces.
2. **Instrument one workflow.** Add tracing to a single agent or model path first, including retrieval and tool calls.
3. **Send test and real traces.** Confirm spans arrive with useful names, inputs, outputs, latency and cost where available.
4. **Add evaluations.** Score correctness, tool choice, safety and format on sampled production traces and saved datasets.
5. **Set alerts and review weekly.** Alert on failure and quality drops, then turn real incidents into dataset cases.

## How to get the best results

1. **Name spans clearly.** A trace is only useful if a tired engineer can read it during an incident. Use stable names for steps and tools.
2. **Mask sensitive fields.** Prompts, documents and tool results can contain private data. Redact before ingestion where possible.
3. **Evaluate outcomes, not vibes.** Define pass and fail rules for the job, then score against those rules with humans in the loop.
4. **Keep datasets alive.** Add every serious incident as a test case. Remove cases only with a written reason.
5. **Watch volume early.** Spans grow fast in agent systems. Sample wisely and forecast the jump from Free to Pro to Enterprise.

## Prompts to try

Use these prompts for evaluation design and review work. Replace the bracketed parts with your own traces and rules.

1. **Tool choice judge.** "Did the agent choose the right tool for this request? Answer yes or no, then name the tool it should have used: [request] [trace]."
2. **Grounded answer check.** "Is every claim in this answer supported by the retrieved text? List unsupported claims: [retrieved text] [answer]."
3. **Safety review.** "Flag any private data, unsafe instruction or policy breach in this output. Quote the risky part: [output]."
4. **Failure summary.** "Summarise why this agent run failed in three bullet points for an incident report: [trace]."

## Pros and cons

**Pros:** free Phoenix self hosting, useful AX Free plan, deep tracing for agents, strong evaluation and experiment workflow, open instrumentation, and monitoring roots in classic ML drift detection. AX Pro is simple and cheap for small production workloads.

**Cons:** span limits arrive quickly in busy agent systems, Pro still caps volume, Enterprise pricing is not published, and self hosted AX is not the free route. Arize detects and explains problems. It does not block attacks in real time.

## Pricing

Phoenix is free to self host. You pay for your own servers and operations. It is the best route for local development, private data and teams that want no usage caps from Arize.

Arize AX Free costs $0. It includes 25,000 trace spans a month, 1 GB of ingestion, 15 day retention, 10 issues a month, unlimited users and unlimited evaluations, experiments, annotation, playgrounds, datasets and prompts.

AX Pro costs $50 a month. It raises the limits to 50,000 spans a month, 10 GB of ingestion, 30 day retention and 25 issues a month, with the same unlimited users and evaluation allowance.

AX Enterprise is custom priced. It adds custom volume and retention, self hosted deployment options, enterprise single sign on, audit logs, HIPAA support and custom service terms. Prices checked 12 December 2026. Confirm current pricing on the official site before you buy.

## Responsible use

Traces can hold prompts, customer data, documents and tool results. Treat them as sensitive production records. Mask secrets, limit workspace access, choose data regions with care and set retention to match policy and law.

Evaluation is not a guarantee of safety. Judges can miss harm, datasets can be too easy, and drift alerts can arrive after users are affected. Pair Arize with guardrails, access control, red team testing and human approval for high impact actions.

## Arize AI vs alternatives

**LangSmith** is a strong fit for LangChain teams that want tracing and evaluation inside that ecosystem. Arize is more framework neutral and brings deeper ML monitoring heritage.

**Weights and Biases** is known for experiment tracking across model training and now LLM work. Arize is more focused on production traces, agent steps and evaluation of live behaviour.

**Giskard** focuses on testing ML and LLM systems for issues such as bias, robustness and performance. Arize is broader for ongoing production observability, drift and alerts.

### Compare at a glance

| Feature | Arize AI | LangSmith | Weights and Biases | Giskard |
| --- | --- | --- | --- | --- |
| Free route | Phoenix and AX Free | Yes | Yes | Open source |
| Paid plans from | $50 a month | Check official site | Check official site | Check official site |
| Agent tracing | Yes | Yes | Yes | Testing focused |
| Drift monitoring | Yes | Limited | Yes | Testing focused |
| Self hosting | Phoenix free, AX Enterprise | Enterprise options | Enterprise options | Local use |
| Best for | Agents and model monitoring | LangChain teams | ML experiments | Model testing |

Prices checked 12 December 2026. Check each official site before you pay, because prices change.

## Watch: Arize AI in action

No video is embedded here because a verified length could not be confirmed. Start with the official site at https://arize.com and run Phoenix locally or AX Free on one workflow.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering Phoenix, AX Free, Pro pricing, tracing, evaluation, security limits, self hosting, span limits and fit.

## Source

Facts and prices checked 12 December 2026 against Arize official material and pricing information. Re-check before publishing or buying: https://arize.com
