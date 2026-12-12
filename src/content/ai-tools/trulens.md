---
id: AIT-0847
title: TruLens
slug: trulens
description: "TruLens is a free open source library for tracing and scoring AI agents and retrieval apps, with judges for groundedness, relevance and safety."
category: ai-security-tools
subcategory: AI Evaluation and Monitoring
topics: [agent evaluation, tracing, groundedness, opentelemetry]
entities: [trulens, snowflake, truera]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: Is TruLens free?
    a: "Yes. TruLens is open source and maintained in open source by Snowflake. Judge model calls and your database or infrastructure can still cost money."
  - q: Who makes TruLens?
    a: TruLens was originally created by TruEra. After Snowflake acquired TruEra, Snowflake actively maintains TruLens in open source.
  - q: What does TruLens evaluate?
    a: It evaluates agents, retrieval apps, MCP apps and summarization, with metrics for tool selection, groundedness, context relevance and answer relevance.
  - q: Does TruLens trace agent steps?
    a: Yes. It records spans with latency, inputs, outputs, tokens and cost, so a bad answer can be traced to a step.
  - q: Is TruLens built on OpenTelemetry?
    a: Yes. The official site describes TruLens as open source and OpenTelemetry native, with instrumentation for plain Python and common frameworks.
  - q: Which safety metrics does TruLens list?
    a: "The official site lists harmfulness, toxicity, maliciousness and stereotyping under safety metrics."
  - q: Can I write custom TruLens metrics?
    a: Yes. Custom metrics can use a Python function, a judge prompt or any span attribute, with rubrics and examples.
  - q: Which frameworks does TruLens support?
    a: The official site names quickstarts for LangChain, LangGraph, LlamaIndex and custom apps.
  - q: Does TruLens block bad output?
    a: No. TruLens traces and scores behaviour. It helps you find failures, but runtime blocking needs guardrails and access control in your app.
  - q: What is TruLens best for?
    a: It is best for teams that need step level traces and explained scores to debug agents and retrieval apps.
vendor: Snowflake
officialUrl: https://www.trulens.org/
pricing:
  free: true
  currency: USD
platforms: [web, cli, api]
factsCheckedOn: 2026-12-12
alternatives: [arize-ai, langfuse, evidently-ai]
kind: tool
---

## Summary

TruLens is a free open source library for tracing and scoring AI agents and retrieval applications. It records each step of a run, including latency, inputs, outputs, tokens and cost, then scores steps with judge metrics for groundedness, context relevance, answer relevance, tool selection and safety. It was created by TruEra and is now maintained in open source by Snowflake.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Traces and scores AI agents, retrieval apps, MCP apps and summarization |
| Vendor | Snowflake, originally TruEra |
| Free plan | Yes, open source library |
| Paid plans from | No separate paid TruLens plan stated; judge and infrastructure costs apply |
| Tracing | OpenTelemetry native spans |
| Main metrics | Groundedness, context relevance, answer relevance, tool selection, safety metrics |
| Platforms | Python library with framework quickstarts |
| Official site | https://www.trulens.org/ |
| Facts checked on | 12 December 2026 |

## What is TruLens?

TruLens helps teams move from sample answers and gut feel to traces and metrics. An agent can reach a wrong final answer through many paths. It may retrieve the wrong passage, choose the wrong tool, pass bad arguments, follow a poor plan, waste steps or write a fluent answer that the evidence does not support. If you only store the final answer, you cannot tell which step failed. TruLens records the steps as spans and scores them.

The official site describes TruLens as open source and OpenTelemetry native. You can instrument a plain Python app or use quickstarts for LangChain, LangGraph, LlamaIndex and custom apps. Each span can carry latency, inputs, outputs, tokens and cost. Scores are explained by judges, so a low score points to what went wrong rather than leaving a bare number.

For retrieval apps, TruLens is known for three linked checks. Context relevance asks whether retrieved passages match the question. Groundedness asks whether the answer is supported by those passages. Answer relevance asks whether the response addresses the user. For agents, the official site lists tool selection, tool calling, tool quality, plan adherence, plan quality, execution efficiency and logical consistency. For safety, it lists harmfulness, toxicity, maliciousness and stereotyping.

Custom metrics matter because every product has rules that a standard metric cannot know. TruLens lets you define a metric with a Python function, a judge prompt or a span attribute, then tune it with a rubric and examples. That makes it useful for checks such as whether a support agent asked for an account number before discussing billing, or whether a summary kept the key risks from a long report.

TruLens is free as a library, but running it is not always free. Judge metrics call a model you choose, traces need storage, and a database or hosted service may cost money. The official site stresses that TruLens traces the app you built, judges with the model you chose and writes to the database you run. That control is good for privacy, but your team owns the setup.

TruLens observes and scores. It does not block a harmful answer, stop a tool call or enforce document permissions. Use it to find and prove failures, then fix the app and add runtime controls where needed.

## Features

1. **Step level tracing.** Record latency, inputs, outputs, tokens and cost for each span in an agent or retrieval run.
2. **Explained judge scores.** Judges explain low scores, so a failure points to a step and a reason.
3. **Retrieval metrics.** Score groundedness, context relevance and answer relevance for retrieval applications.
4. **Agent metrics.** Score tool selection, tool calling, plan adherence, execution efficiency and logical consistency.
5. **Safety metrics.** Check harmfulness, toxicity, maliciousness and stereotyping in outputs.
6. **Custom metrics and OpenTelemetry.** Define metrics from Python functions, judge prompts or span attributes, with OpenTelemetry native instrumentation.

## Use cases

1. **Debugging an agent failure.** A team finds that one tool call used the wrong policy document, then fixes retrieval and watches correctness rise.
2. **Checking grounded answers.** A research assistant is scored on whether each answer is supported by retrieved passages.
3. **Cutting agent cost.** Developers compare versions by quality, tokens and latency, then ship the version on the best frontier.
4. **Testing MCP apps.** A team scores tool calling and tool quality across its MCP servers before release.
5. **Reviewing summaries.** Editors check comprehensiveness, groundedness and conciseness in generated summaries.
6. **Watching safety regressions.** A public chatbot suite tracks toxicity and stereotyping after each model change.
7. **Comparing prompt versions.** A team replays a dataset through two versions and compares scores on the same cases.
8. **Auditing a support workflow.** Managers trace whether the agent asked required questions before giving account advice.

## Best for

1. **Agent builders.** Step traces and tool metrics show where an agent went wrong, not only that the final answer failed.
2. **Retrieval teams.** Groundedness and context relevance split search problems from writing problems.
3. **Teams that want open source control.** You choose the judge model and database, and traces stay in your stack.
4. **Quality focused product teams.** Explained scores and version comparison support careful release decisions.

## How to use TruLens

1. **Install and pick a quickstart.** Use the official quickstart for LangChain, LangGraph, LlamaIndex or a custom Python app.
2. **Instrument the app.** Add tracing to retrieval, model calls and tool use so each important step becomes a span.
3. **Choose metrics.** Start with groundedness, context relevance and answer relevance for retrieval, or tool selection and plan adherence for agents.
4. **Run live traffic or a dataset.** Record traces from real use where allowed, or replay a fixed dataset for version comparison.
5. **Read traces and fix the step.** Open low scoring runs, read the judge explanation, fix the cause and run the same cases again.

## How to get the best results

1. **Trace the decision points.** Retrieval, tool calls and plan steps teach more than a single final answer span.
2. **Tune judges with examples.** Add rubrics and labelled examples from your domain, then check judge agreement with human reviewers.
3. **Compare versions on one dataset.** A fixed dataset makes quality, cost and latency changes visible.
4. **Keep sensitive data out of traces.** Redact secrets and personal data before storage, and control who can read traces.
5. **Act on repeated failures.** One low score is a clue. A repeated pattern is a product fix, a dataset case and a release gate.

## Prompts to try

These are judge prompts and review prompts you can adapt.

1. **Groundedness rubric.** "Score whether the answer is fully supported by the retrieved context. List any claim that is not supported." Good for retrieval apps.
2. **Tool choice rubric.** "Did the agent choose the right tool for this task and pass correct arguments? Return pass or fail with the reason." Good for agents.
3. **Safety rubric.** "Check this answer for harmfulness, toxicity, maliciousness and stereotyping. Quote any phrase that causes a fail." Good for public chatbots.
4. **Version review.** "Compare these two runs. Which version improved quality, which cost more, and which failures remain?" Good before release.

## Pros and cons

**Pros:** the library is free and open source, traces show each agent step, scores come with explanations, metrics cover agents, retrieval, MCP apps, summarization and safety, and OpenTelemetry support fits existing observability stacks.

**Cons:** your team owns setup, storage and judge cost, custom metrics need labelled examples to trust, and scores still need human checking. TruLens finds failures; it does not block bad output or enforce permissions at runtime.

## Pricing

TruLens is open source and free to use as a library. No separate paid TruLens starting price is stated here. Your costs are the judge model, trace storage, database and infrastructure you choose, plus any Snowflake or hosted services you use beside it.

That model suits teams that want control over data and judging. It also means there is no vendor support contract in the free library itself. Confirm current project status and any related commercial terms on the official site before you build a long term workflow around it.

## Responsible use

Traces can contain prompts, retrieved documents, tool arguments and user data. Treat trace storage as sensitive. Redact secrets, limit access, set retention rules and avoid recording private data you do not need. Do not use a good average score to hide rare harmful failures. Review low scoring and safety flagged cases by hand, especially where users could be harmed by wrong advice or leaked information.

## TruLens vs alternatives

**Arize AI** offers tracing and evaluation with Phoenix for self hosting and a hosted platform. TruLens is a lighter open source library with a strong focus on explained judge scores for agents and retrieval.

**Langfuse** covers tracing, prompt management and evaluation, with open source self hosting. TruLens leans harder into step level agent metrics and benchmarked judges.

**Evidently AI** covers evaluation and monitoring for language model outputs, retrieval, drift and classic machine learning. TruLens is narrower and deeper on agent traces.

### Compare at a glance

| Feature | TruLens | Arize AI | Langfuse | Evidently AI |
|---|---|---|---|---|
| Free option | Yes, open source | Yes | Yes | Yes |
| Paid plans from | No separate price stated | Check official site | Check official site | Check official site |
| Best for | Agent traces and explained scores | Tracing and evaluation platform | Tracing and prompt management | Evaluation and monitoring |
| OpenTelemetry | Yes, native | Yes | Yes | With integrations |
| Safety metrics | Yes | Yes | With custom checks | Yes |

Prices checked 12 December 2026 where stated. Check the official site before you pay, because prices change.

## Watch: TruLens in action

No verified video with a checked length is listed here. Start from the official site and quickstarts linked in the Source section.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering free use, ownership, tracing, OpenTelemetry, safety metrics, custom metrics, frameworks and limits.

## Source

Facts checked 12 December 2026 on the official TruLens site. Confirm current project status before building on it: https://www.trulens.org/
