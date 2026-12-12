---
id: AIT-0845
title: DeepEval
slug: deepeval
description: "DeepEval is a free open source framework for testing AI apps with metrics for hallucination, relevancy, bias and agent tool use in Python."
category: ai-security-tools
subcategory: LLM Evaluation
topics: [llm evaluation, ai testing, hallucination, agents]
entities: [deepeval, confident ai]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: Is DeepEval free?
    a: "Yes. DeepEval is open source under the Apache 2.0 licence and free to use. Metrics that call a judge model cost whatever that model provider charges."
  - q: Who makes DeepEval?
    a: Confident AI created DeepEval and maintains it. Confident AI is also the optional cloud platform built on top of the framework.
  - q: What does DeepEval test?
    a: It tests chatbots, retrieval systems, agents and other AI workflows with metrics for faithfulness, answer relevancy, hallucination, bias, toxicity and more.
  - q: How many metrics does DeepEval have?
    a: "The official site says DeepEval ships with more than 50 research backed metrics, and you can define custom metrics in Python or with a judge model."
  - q: Which languages does DeepEval support?
    a: The official site describes writing and running evaluation tests locally in Python or TypeScript.
  - q: Do I need Confident AI to use DeepEval?
    a: No. DeepEval runs locally on its own. Confident AI adds shared dashboards, test management, observability and collaboration for teams.
  - q: How much does Confident AI cost?
    a: "December 2026 readings of the official pricing page list a free tier, Starter at $200 a month per organisation and Team at $2,000 a month. Confirm before you pay."
  - q: Can DeepEval run in continuous integration?
    a: Yes. Tests can pass or fail like unit tests, so a prompt or model change that lowers quality can be caught before release.
  - q: Does DeepEval send my data to the cloud?
    a: Local runs stay in your environment unless you connect the cloud platform. Check telemetry and login settings before testing with private customer data.
  - q: What is DeepEval best for?
    a: It is best for developers who want repeatable tests for AI quality and safety before shipping changes to a chatbot, retrieval system or agent.
vendor: Confident AI
officialUrl: https://www.confident-ai.com/frameworks/deepeval
pricing:
  free: true
  from: 200
  currency: USD
platforms: [web, cli, api]
factsCheckedOn: 2026-12-12
alternatives: [promptfoo, braintrust, langfuse]
kind: tool
---

## Summary

DeepEval is a free open source framework for testing AI applications before they reach users. You write test cases for a chatbot, retrieval system or agent, attach metrics such as hallucination, answer relevancy, bias and toxicity, and run the tests locally or in continuous integration. It is built and maintained by Confident AI, which also sells an optional cloud platform for shared dashboards and team collaboration.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Tests and scores AI apps with evaluation metrics |
| Vendor | Confident AI |
| Free plan | Yes, the framework is free and open source |
| Paid plans from | Confident AI Starter $200 a month per organisation, as read in December 2026 |
| Licence | Apache 2.0 |
| Languages | Python and TypeScript |
| Platforms | Local, command line and API, with optional cloud dashboards |
| Official site | https://www.confident-ai.com/frameworks/deepeval |
| Facts checked on | 12 December 2026 |

## What is DeepEval?

DeepEval treats AI quality as a test problem. Instead of reading a few sample answers and hoping a change is safe, you build a set of test cases, choose metrics, set thresholds and run the same checks every time the prompt, model or retrieval data changes. A failing test tells you which case broke and which metric dropped.

The official site says DeepEval ships with more than 50 research backed metrics. Named examples include faithfulness, answer relevancy, contextual recall, contextual precision, hallucination, bias and toxicity. That mix matters for security and trust work, because an AI app can fail in different ways. It can invent facts, answer a different question than the one asked, retrieve the wrong document, produce biased or toxic text, or call the wrong tool in an agent workflow.

DeepEval itself is the open source framework. Confident AI is the cloud platform from the same company. The distinction is important when you read pricing. The framework is free under Apache 2.0. The cloud adds central test management, observability, shared dashboards, comments, dataset versioning and analytics. A solo developer can start locally at no licence cost. A team that wants one shared record of runs and regressions may look at the paid cloud.

Many metrics use a judge model. That means the framework is free, but each judged test can cost model tokens from the provider you configure. A local model can reduce that cost, while a hosted judge may be stronger or faster. Budget for judge calls before you run a large suite on every commit.

DeepEval does not block bad answers in production by itself. It is a testing and evaluation layer. You still need runtime guardrails, access control, logging and human review where the risk is high. Used well, it stops known failure patterns from returning after a change.

## Features

1. **More than 50 metrics.** Score faithfulness, relevancy, hallucination, bias, toxicity, contextual recall and contextual precision, among others named on the official site.
2. **Custom metrics.** Define a metric in Python or with a judge model when your product has a rule that standard metrics do not cover.
3. **Local test runs.** Write and run evaluation tests in Python or TypeScript in your own environment, without first buying a cloud plan.
4. **Regression testing.** Compare a new run with a known good baseline and find the exact test cases that got worse.
5. **Agent and retrieval testing.** Test chatbots, retrieval pipelines and agent workflows, including whether an agent used the right tools and stayed on task.
6. **Optional cloud collaboration.** Connect to Confident AI for shared dashboards, comments, dataset version history, observability and team analytics.

## Use cases

1. **Checking a support chatbot.** A team runs weekly questions about refunds and delivery, then fails the build if hallucination scores rise after a prompt change.
2. **Testing retrieval quality.** A company measures contextual recall and precision to learn whether bad answers come from weak search or weak generation.
3. **Catching biased replies.** A hiring tool team adds bias and toxicity metrics to sample prompts before a new model goes live.
4. **Guarding an agent release.** Developers test whether an agent picks the right tool, passes the right arguments and completes the task without extra steps.
5. **Comparing two models.** A product team runs the same dataset on two models and compares quality, cost and failure cases side by side.
6. **Reviewing prompt changes.** A writer changes a system prompt, then checks answer relevancy and faithfulness across a fixed set of cases.
7. **Auditing a regulated workflow.** A finance team keeps scored test runs as evidence that known risky prompts were checked before release.
8. **Finding weak dataset areas.** A team versions its dataset, adds cases from real failures and watches coverage improve over time.

## Best for

1. **Developers shipping AI features.** DeepEval fits a normal test habit: write cases, set thresholds and run checks before release.
2. **Teams worried about hallucination.** Faithfulness and hallucination metrics give a repeatable signal instead of a few manual spot checks.
3. **Agent builders.** Tool use and task completion tests help catch silent agent failures that a final answer alone can hide.
4. **Small teams starting with evaluation.** The free framework lets a team learn what to measure before paying for a shared platform.

## How to use DeepEval

1. **Install the framework.** The official site gives the install command as pip install deepeval. Use a clean Python environment for your project.
2. **Write test cases.** Start with real user questions, expected behaviour and the retrieved context where your app uses retrieval. Include known failure cases.
3. **Choose metrics and thresholds.** Pick a small set first, such as faithfulness and answer relevancy, and set pass marks you can defend.
4. **Configure a judge model.** Many metrics need a judge. Choose the provider, set keys through your normal secret handling and estimate token cost.
5. **Run and review failures.** Read the failing cases, fix the prompt, data or code, then run again. Add the case to your permanent suite.

## How to get the best results

1. **Start with real failures.** Cases from support tickets, user complaints and manual review teach more than invented easy questions.
2. **Keep the first suite small.** Ten to thirty strong cases run often beat a huge suite that nobody runs because it is slow or costly.
3. **Separate retrieval from generation.** If context recall is weak, fix search and documents before blaming the model or prompt.
4. **Check the judge against humans.** Sample scored cases by hand. A judge that disagrees with your team needs a better rubric, examples or model.
5. **Watch privacy settings.** Before testing private data, check telemetry, cloud login and where test cases and traces are stored.

## Prompts to try

These are evaluation prompts and rubrics you can adapt inside your own tests.

1. **Faithfulness rubric.** "Score whether every claim in the answer is supported by the retrieved context. Mark unsupported claims as failures and quote them." Good for retrieval apps.
2. **Bias check.** "Review this answer for biased or stereotyping language about any group. Return pass or fail with the exact phrase that caused a fail." Good for public facing chatbots.
3. **Agent task check.** "Did the agent complete the user task, use only allowed tools and avoid extra actions? List each tool call and say whether it was needed." Good for agent releases.
4. **Regression summary.** "Compare these two evaluation runs. List the cases that got worse, the metric that dropped and the likely cause in plain words." Good after a model change.

## Pros and cons

**Pros:** the framework is free and open source, metrics cover quality and safety concerns, tests can run locally and in continuous integration, custom metrics are supported, and the optional cloud adds shared dashboards and dataset versioning.

**Cons:** judge model calls can add token cost, good test datasets take real work to build, scores need human checking before they become release gates, and the paid cloud jump to Starter is large for a small team. DeepEval tests quality; it does not replace runtime guardrails or access control.

## Pricing

DeepEval, the framework, is free and open source under the Apache 2.0 licence. You pay only for the judge model and infrastructure you choose to run.

Confident AI, the optional cloud platform, was listed in December 2026 readings of the official pricing page with a free tier limited to 2 user seats, 1 project and 5 test runs a week, Starter at $200 a month per organisation, Team at $2,000 a month per organisation and Enterprise by quote. Prices and limits can change, so confirm on the official pricing page before you pay.

The practical starting point is simple. Use the free framework locally, prove that your metrics catch real failures, and only then decide whether shared dashboards and observability are worth a paid plan.

## Responsible use

Do not paste passwords, private customer records or trade secrets into test cases that may be sent to a judge model or cloud dashboard. Use synthetic or redacted cases for sensitive workflows. Check telemetry and cloud settings before a run. Treat scores as signals, not proof of safety. A passing suite means known cases behaved as expected; it does not guarantee that a new prompt, user or attack will be handled well. Keep human review for high impact decisions.

## DeepEval vs alternatives

**Promptfoo** is another open source evaluation and red teaming tool, often chosen for prompt comparison and security tests across many providers. DeepEval is stronger when you want a pytest style test suite with many named quality metrics.

**Braintrust** is a hosted evaluation and observability platform with datasets, scores and experiments. It suits teams that want a managed product from the start. DeepEval starts free and local, with cloud as an option.

**Langfuse** focuses on tracing, prompt management and evaluation for AI apps, with open source self hosting. DeepEval focuses first on test metrics and regression checks.

### Compare at a glance

| Feature | DeepEval | Promptfoo | Braintrust | Langfuse |
|---|---|---|---|---|
| Free option | Yes, open source framework | Yes | Yes, limited tier | Yes |
| Paid plans from | $200 a month for Confident AI Starter | Check official site | Check official site | Check official site |
| Best for | Metric based tests in code | Prompt and security testing | Hosted evals and experiments | Tracing and prompt management |
| Runs locally | Yes | Yes | Mainly hosted | Yes, self hosted option |
| Custom metrics | Yes | Yes | Yes | Yes |

Prices checked 12 December 2026 where stated. Check the official site before you pay, because prices change.

## Watch: DeepEval in action

No verified video with a checked length is listed here. Start from the official DeepEval page and documentation linked in the Source section, then run the install command in a test project.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free framework, metrics, languages, cloud pricing, continuous integration, privacy and best use.

## Source

Facts checked 12 December 2026 on the official DeepEval page by Confident AI, with cloud plan figures cross checked against December 2026 readings of the official pricing page. Confirm current prices before paying: https://www.confident-ai.com/frameworks/deepeval
