---
id: AIT-0921
title: Opik
slug: opik
description: "Opik by Comet traces and evaluates LLM apps and agents. Open source under Apache 2.0, with free cloud and paid plans from $19 a month."
category: ai-security-tools
subcategory: LLM Evaluation
topics: [llm evaluation, observability, tracing, ai agents, prompt management]
entities: [opik, comet]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: Is Opik free?
    a: "Yes. You can host the open source version yourself for free, or use Free Cloud with up to 10 team members, 25,000 spans a month and 60 days of data retention."
  - q: Is Opik open source?
    a: "Yes. Opik is licensed under Apache 2.0. The server, web app and core tracing and evaluation features can be hosted by you without a commercial licence."
  - q: How much does Opik cost?
    a: "Open Source and Free Cloud cost $0. Pro Cloud costs $19 a month with 100,000 spans included. Enterprise pricing is custom. Prices were checked on 12 December 2026."
  - q: What is a span in Opik?
    a: "A span is one tracked operation in your app. It can be a model call, a tool call or another tracked function. One span can contain many tokens."
  - q: What does Opik trace?
    a: "Opik traces model calls, tool calls, retrieval steps and agent actions. You can see the full path of a run, with inputs, outputs, timing, tokens and cost where available."
  - q: Can Opik evaluate LLM answers?
    a: "Yes. You can build datasets, run experiments and score answers with built in metrics, custom metrics, code checks and LLM as judge metrics."
  - q: Does Opik work with my framework?
    a: "Opik is not tied to one framework. It offers Python and TypeScript SDKs, a REST API, OpenTelemetry support and integrations with many model providers and agent frameworks."
  - q: Can I host Opik myself?
    a: "Yes. Comet documents hosting with Docker Compose for local use and Kubernetes with Helm for larger deployments. You run and maintain the infrastructure yourself."
  - q: Does Opik manage prompts?
    a: "Yes. The prompt library stores prompts, tracks versions and lets you test and compare prompt versions over a dataset before you ship a change."
  - q: Is Opik right for a small team?
    a: "Often yes. Free Cloud covers up to 10 team members, and the open source version removes cloud span limits. Larger teams may need Pro Cloud or Enterprise for volume, retention and access controls."
vendor: Comet
officialUrl: https://www.comet.com/site/products/opik/
pricing:
  free: true
  from: 19
  currency: USD
platforms: [web, api]
factsCheckedOn: 2026-12-12
alternatives: [langfuse, braintrust, deepeval]
kind: tool
---

## Summary

Opik is an open source platform by Comet for tracing, evaluating and monitoring LLM apps and AI agents. It shows what your app did at each step and helps you score answers and compare versions. Host the full platform yourself for free under Apache 2.0, or use Comet cloud with a free plan and paid plans from $19 a month.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Tracing, evaluation, prompt management and production monitoring for LLM apps and agents |
| Vendor | Comet |
| Licence | Apache 2.0 for the open source platform |
| Free plan | Yes. Free Cloud has up to 10 team members, 25,000 spans a month and 60 days of retention |
| Paid plans from | $19 a month for Pro Cloud |
| Hosting | Comet cloud, or host it yourself with Docker Compose or Kubernetes |
| SDKs | Python and TypeScript, plus a REST API and OpenTelemetry support |
| Official site | https://www.comet.com/site/products/opik/ |
| Facts checked on | 12 December 2026 |

## What is Opik?

Opik is built for teams that ship software powered by large language models. A normal app log can tell you that a request failed. It often cannot tell you which prompt was sent, which documents were retrieved, which tool the agent called, or why the final answer was weak. Opik records that path as a trace. Each step is a span, such as a model call, a retrieval step or a tool call.

That record makes debugging practical. You can open one bad answer and walk through the steps that produced it. You can see inputs, outputs, timing, token use and errors. You can add feedback scores from users or reviewers. Over time, traces show where quality drops, where cost grows and which change helped or hurt.

Opik also covers evaluation. You can collect example inputs and expected answers in datasets. You can run experiments when you change a prompt, a model or your app code. Scores can come from built in metrics, custom metrics, code checks and LLM as judge metrics. Comet lists more than 30 built in evaluation metrics. Test suites add pass or fail checks for agent behaviour before a release.

Prompts can be stored in a library with version history and tested against the same dataset. In production, online evaluation rules can score live traces and help you spot problems early. Opik is not a model. It is the measurement layer around your app, and its value depends on the quality of your traces, datasets and scoring rules.

## Features

1. **Agent and app tracing.** Opik records model calls, tool calls, retrieval steps and agent actions in one trace tree. Sessions group multi turn conversations.
2. **Evaluation datasets and experiments.** Build datasets from production traces or synthetic examples. Experiments compare prompts, models and settings with scores you choose.
3. **Metrics and test suites.** Built in metrics, custom metrics and LLM as judge checks cover hallucination checks, moderation and retrieval quality. Test suites use assertions for regression tests.
4. **Prompt library and playground.** Prompts are stored outside your code with version history. You can test and compare versions before you ship.
5. **Production monitoring and guardrails.** Dashboards and online evaluation rules score live traffic. For deployments you host, Comet lists guardrails for personal data, topic checks and custom rules.
6. **Integrations and APIs.** Python and TypeScript SDKs, a REST API, OpenTelemetry support and integrations with more than 40 frameworks, providers and gateways, according to Comet.

## Use cases

1. **Debugging a wrong answer.** A support team opens the trace for one bad reply and sees the retrieved documents, prompt and output. The fault is poor retrieval, not the model.
2. **Testing a retrieval app.** A team scores answer relevance and context quality on real questions each time search settings change.
3. **Checking an agent before release.** Test suite assertions check that the agent calls the right tool and refuses unsafe requests.
4. **Comparing two prompts.** Both versions run over the same dataset. The team compares scores, cost and latency, then ships the better one.
5. **Watching quality in production.** Online evaluation scores live traces. A sudden drop alerts the team before users report it at scale.
6. **Reviewing answers with experts.** Experts label traces in annotation queues. Their labels become feedback and new evaluation examples.
7. **Controlling token cost.** Token and cost tracking by trace finds one workflow that sends very long context, so the team can trim it.
8. **Keeping data in your own cloud.** A regulated team hosts Opik in its own infrastructure, so traces stay in its environment.

## Best for

1. **Teams building LLM apps and agents.** One platform from first trace to production monitoring.
2. **Teams that want open source control.** The full platform is Apache 2.0 and can be hosted by you.
3. **Small teams starting with evaluation.** Free Cloud gives room to learn before span volume costs money.
4. **Teams with privacy needs.** Hosting Opik yourself keeps trace data in your environment.

## How to use Opik

1. **Choose cloud or host it yourself.** Start with Free Cloud for speed, Docker Compose for a local trial, or Kubernetes with Helm for a larger deployment you control.
2. **Install and configure the SDK.** For Python, install the opik package and run the configure command. Connect it to your workspace or your own server.
3. **Add tracing to your app.** Wrap key functions with the track decorator, or use an integration for your framework or provider. Confirm traces appear in Opik.
4. **Build a dataset and score it.** Save important examples, including failures. Run an experiment with metrics that match your goals.
5. **Monitor and improve in a loop.** Review low scoring traces, fix the cause, and rerun the dataset. Add online evaluation and alerts in production.

## How to get the best results

1. **Start with real failures.** Include hard cases from real use. Easy examples make scores look good while hiding real problems.
2. **Score what users care about.** Pick a small set of metrics tied to product quality. Each score should lead to a clear action when it drops.
3. **Change one thing at a time.** Test a prompt, model or retrieval change on its own, so you know what caused the result.
4. **Read traces, not only averages.** Averages hide rare but serious failures. Open the worst traces and look for patterns.
5. **Plan span volume early.** Agents can create many spans per user turn. Estimate volume and retention before production.

## Prompts to try

Replace the bracketed parts with your own details.

1. **Judge answer quality.** "Score this answer from 1 to 5 for correctness and clarity. Explain each score in one sentence. Question: [question]. Expected answer: [expected]. Model answer: [answer]."
2. **Find the failure point.** "Read this trace summary and name the first step where the run went wrong. Give evidence and one fix to test. Trace: [trace summary]."
3. **Create test cases.** "Write 10 test cases for a support agent that answers refund questions. Include hard cases and one unsafe request. State what a good answer must include."
4. **Compare prompt versions.** "Compare prompt A and prompt B for summarisation. List strengths, risks and metrics for a dataset of 50 articles. Prompt A: [prompt]. Prompt B: [prompt]."

## Pros and cons

**Pros:** the full platform is open source under Apache 2.0, so you can host it yourself. Tracing, evaluation, prompts and monitoring sit in one place. Free Cloud suits small teams. SDKs, API access and many integrations make adoption flexible.

**Cons:** hosting it yourself means you maintain the infrastructure and upgrades. Free Cloud limits spans and retention. Role based access and single sign on are Enterprise features. Scores depend on your datasets and metrics, and LLM as judge checks can be wrong.

## Pricing

Prices were checked on 12 December 2026 on the Comet pricing page. Check the official site before you pay, because prices and limits can change.

Open Source costs $0. You download Opik from GitHub and run it yourself. Comet lists unlimited spans and retention, with the full feature set. Your real cost is infrastructure and staff time.

Free Cloud costs $0. It includes up to 10 team members, 25,000 spans a month and 60 days of retention, with tracing, test suites and the agent playground.

Pro Cloud costs $19 a month. It includes up to 50 team members and 100,000 spans a month, with 60 days of retention. Extra spans are listed at $5 per 100,000 spans. Extending retention to 400 days is listed at $29 per 100,000 spans.

Enterprise pricing is custom. It adds unlimited team members, custom usage, flexible deployments, single sign on, dedicated support and service level agreements. Comet lists SOC 2, ISO 27001, ISO 9001, HIPAA and GDPR compliance for Enterprise.

## Responsible use

Traces can contain personal data, customer records or secrets. Decide what you log before production. Mask secrets and personal data where you can, limit who can view traces, and set retention to match your legal and product needs.

Scores are signals, not proof. An LLM as judge can miss errors or reward fluent but wrong answers. Use human review for safety, health, legal and financial content. If you host Opik yourself, patch and back it up like any production service.

## Opik vs alternatives

**Langfuse** is another open source option for LLM tracing, prompt management and evaluation. Opik stands out for its Apache 2.0 full platform, test suites and agent focused tooling. Check the official Langfuse site for current plans and prices.

**Braintrust** focuses on evaluation and observability, with datasets, scoring and trace review. Opik may suit teams that want open source hosting plus tracing, prompts, tests and monitoring in one platform. Check the official Braintrust site for current plans and prices.

**DeepEval** is an evaluation framework developers use to test LLM outputs close to their test workflow. Opik goes wider, with tracing, dashboards, prompt management and production monitoring. Check the official DeepEval site for current plans and prices.

### Compare at a glance

| Feature | Opik | Langfuse | Braintrust | DeepEval |
| --- | --- | --- | --- | --- |
| Main focus | Tracing, evaluation, prompts and monitoring | Tracing, prompts and evaluation | Evaluation and observability | LLM evaluation framework |
| Open source | Yes, Apache 2.0 full platform | Check official site | Check official site | Check official site |
| Host it yourself | Yes, Docker Compose or Kubernetes | Check official site | Check official site | Check official site |
| Free plan | Yes, Free Cloud and open source | Check official site | Check official site | Check official site |
| Paid plans from | $19 a month | Check official site | Check official site | Check official site |
| Best for | Teams that want one open platform for agents | Teams comparing open tracing platforms | Teams focused on hosted evaluation | Developers who want tests in code |

Check each official site before you choose, because plans change.

## Watch: Opik in action

No video is listed here, because none was verified for this page. See the official site and documentation at https://www.comet.com/site/products/opik/ and run the quickstart with a small test app.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers on pricing, licence, tracing, evaluation and hosting.

## Source

Facts checked 12 December 2026 against https://www.comet.com/pricing and https://github.com/comet-ml/opik. Product page: https://www.comet.com/site/products/opik/.
