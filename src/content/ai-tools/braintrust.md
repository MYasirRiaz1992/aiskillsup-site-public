---
id: AIT-0770
title: Braintrust
slug: braintrust
description: "Braintrust traces and evaluates AI apps and agents, with a free Starter plan, datasets, scores and paid plans from $249 a month for teams."
category: ai-security-tools
subcategory: LLM Evaluation
topics: [llm evaluation, tracing, observability, ai agents]
entities: [braintrust]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: Is Braintrust free?
    a: Yes. The Starter plan is free with no credit card required. It includes 1 GB of processed data a month, 10,000 scores, 10 Braintrust credits and 14 day data retention.
  - q: How much does Braintrust cost?
    a: Pro costs $249 a month plus usage beyond the included allowances. Enterprise pricing is custom. Starter is free within its limits.
  - q: What does Braintrust do?
    a: It traces AI app and agent activity, runs evaluations on datasets, scores outputs and helps teams find recurring failures in production traces.
  - q: What is a Braintrust score?
    a: A score is a recorded judgement of an output, made by a model judge, by code or by a human reviewer. Scores are counted toward monthly usage.
  - q: What are Braintrust credits?
    a: Credits pay for features that use built in models, such as Loop, Patterns, Topics and playgrounds. One credit represents $1 of usage and credits reset each month.
  - q: What is Loop in Braintrust?
    a: Loop is the built in AI agent. Braintrust says it can run evaluations, generate test cases and iterate on prompts. It uses Braintrust credits.
  - q: Is Braintrust a security tool?
    a: It is mainly an evaluation and observability platform. It supports security work by exposing failures, unsafe outputs and odd agent behaviour, but it does not block attacks by itself.
  - q: How long does Braintrust keep data?
    a: Starter keeps data for 14 days. Pro includes 30 day retention, with longer retention billed by stored volume. Enterprise retention is custom.
  - q: Does Braintrust limit users or projects?
    a: The pricing page lists unlimited users, projects, playgrounds, experiments and datasets on Starter and Pro. Usage limits apply to data, scores and credits.
  - q: Who should use Braintrust?
    a: Teams building chatbots, agents or retrieval apps who need evidence about quality before release and visibility into failures after release.
vendor: Braintrust
officialUrl: https://www.braintrust.dev
pricing:
  free: true
  from: 249
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-12
alternatives: [langfuse, arize-ai, langsmith]
kind: tool
---

## Summary

Braintrust records what an AI application or agent actually did, then helps a team judge whether the result was good. It traces prompts, model calls, tool use and outputs, runs evaluations against datasets, and scores quality with model judges, code or human review. The free Starter plan is generous enough for a small project. Pro costs $249 a month and suits teams that evaluate every week.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Tracing, evaluation and failure analysis for AI apps and agents |
| Vendor | Braintrust |
| Free plan | Yes, Starter with 1 GB processed data and 10,000 scores a month |
| Paid plans from | $249 a month for Pro, plus usage beyond allowances |
| Users and projects | Unlimited on Starter and Pro |
| Data retention | 14 days on Starter, 30 days included on Pro |
| Official site | https://www.braintrust.dev |
| Facts checked on | 12 December 2026 |

## What is Braintrust?

Braintrust is an evaluation and observability platform for teams that build with large language models. A normal analytics tool tells you that users clicked a button. Braintrust goes deeper. It shows the full path of one AI request, including the prompt, the documents retrieved, the tools the agent called, the model response, the time taken and the cost. When an answer is wrong, you can open the trace and see where the work went off track instead of guessing.

The second half of the product is evaluation. You build datasets of real or synthetic cases, run a prompt or model change against them, and score the outputs. Scores can come from another model acting as a judge, from ordinary code checks, or from people reviewing traces by hand. That turns arguments about quality into numbers that a team can compare across versions.

Braintrust also adds two AI helpers of its own. Patterns looks across traces for recurring issues and suggests fixes backed by trace evidence. Loop is an agent that can run evaluations, generate test cases and iterate on prompts. Both use Braintrust credits, which are metered even when you bring your own model provider key.

This page places Braintrust with security tools because evaluation is part of AI safety work. Finding prompt injection failures, private data leakage, toxic output or an agent calling the wrong tool starts with seeing traces and scoring them. Braintrust does not block attacks at runtime by itself. Pair it with guardrails, access control and ordinary application security.

## Features

1. **Tracing.** Every request is recorded as a trace with prompts, responses, tool calls, latency and cost. You can search and filter traces to find the exact session a user complained about.
2. **Evaluations and datasets.** Build test sets from production traces or write your own cases. Run experiments when you change a prompt, model or retrieval setting and compare scores side by side.
3. **Scoring.** Use model judges, code based checks or human annotation. Starter includes 10,000 scores a month and Pro includes 50,000, with extra scores billed per thousand.
4. **Playgrounds.** Test prompt changes quickly against real examples before you ship them. Playgrounds are unlimited on Starter and Pro, though built in model use draws on credits.
5. **Patterns.** The platform searches traces for repeated failure shapes and points to the evidence. This helps when a problem is spread across hundreds of sessions and no single trace tells the story.
6. **Loop agent.** Loop can run evaluations, create test cases and suggest prompt revisions on its own. It is useful for routine quality work, with a human still approving what ships.

## Use cases

1. **Catching a bad prompt change.** A support team edits its system prompt, runs the evaluation set, and sees refund answers drop in score before customers see the change.
2. **Debugging an agent.** A research agent gives a confident but wrong summary. The trace shows it searched once, skipped the key source and summarised a weak page.
3. **Testing a new model.** A developer runs the same dataset on two models and compares quality scores, latency and cost in one experiment.
4. **Reviewing safety failures.** A trust team filters traces where the safety score failed and reads the worst cases to tune refusal behaviour.
5. **Watching retrieval quality.** A docs chatbot team scores whether answers stay grounded in retrieved pages, then fixes chunking where grounding fails.
6. **Turning complaints into tests.** Each user complaint becomes a dataset case, so the same failure is checked automatically on every future release.
7. **Controlling cost.** A product manager sorts traces by cost and finds one workflow burning tokens on long contexts that add no quality.
8. **Human review queues.** Experts label a sample of traces each week. Their scores calibrate the model judge and catch issues automation misses.

## Best for

1. **AI product teams.** Unlimited users and projects on the free plan make it easy for engineers, product managers and reviewers to work in one place.
2. **Agent builders.** Tool calls and multi step runs are exactly what traces expose. If your agent fails in strange ways, Braintrust shows the path it took.
3. **Quality focused startups.** The free Starter plan covers early evaluation work, and qualifying startups can apply for free Pro access for a period.
4. **Teams with compliance needs.** Pro adds role based access control, and Enterprise adds single sign on, custom retention and deployment options for regulated work.

## How to use Braintrust

1. **Create a free Starter account.** No credit card is required. Create a project for one AI feature rather than mixing every product into one stream.
2. **Send traces from your app.** Add the SDK or integration for your stack and log prompts, responses, tool calls and user feedback. Mask secrets before data leaves your system.
3. **Build a first dataset.** Start with 50 real cases that cover common requests, hard cases and known failures. Quality of cases matters more than volume at the start.
4. **Add scorers.** Combine simple code checks, such as valid format, with a model judge for tone or grounding, and human review for high risk answers.
5. **Run experiments before release.** Compare each prompt or model change against the dataset, then watch production traces and scores after release for drift.

## How to get the best results

1. **Score what users care about.** A generic helpfulness score hides real problems. Score the specific promises your product makes, such as correct refund policy or grounded citations.
2. **Keep datasets alive.** Add fresh failures every week and retire cases that no longer match the product. A stale dataset gives false confidence.
3. **Calibrate the model judge.** Compare judge scores with human labels on the same traces. If they disagree often, fix the judge prompt or use humans for that check.
4. **Watch usage meters.** Processed data, scores and credits are the cost drivers. Large traces and verbose tool outputs fill the data allowance faster than expected.
5. **Close the loop.** Every serious incident should end as a new dataset case and, where needed, a new scorer. That is how evaluation prevents repeats.

## Prompts to try

These four prompts suit the playground and judge setup. Replace the bracketed parts with your own details.

1. **Grounding judge.** "Score from 0 to 1 whether the answer is fully supported by the sources. List any claim with no source: [sources and answer]." Good for retrieval apps.
2. **Tone check.** "Rate this support reply for warmth and clarity from 0 to 1. Quote the sentence that hurts the score most: [reply]." Good for customer facing bots.
3. **Failure hunt.** "Read these 20 traces and group the failures into causes. Rank causes by how often they appear: [traces]." Good for weekly quality reviews.
4. **Test case writer.** "Write 10 hard test questions for a [product] assistant, including edge cases and one prompt injection attempt." Good for growing a dataset fast.

## Pros and cons

**Pros:** a real free plan with unlimited users and projects, deep traces for agents, flexible scoring with model judges, code and humans, and AI helpers that surface recurring failures. Pricing is public and usage based beyond allowances.

**Cons:** Pro at $249 a month is a steep jump for a small team. Credits, processed data and scores are three meters to watch, and Loop and Patterns consume credits even with your own provider key. Starter retention is only 14 days. It observes and evaluates, but it does not block harmful input or output at runtime.

## Pricing

Prices checked 12 December 2026 on the official pricing page.

- **Starter, $0 a month.** 10 Braintrust credits, 1 GB processed data and 10,000 scores a month. Unlimited users, projects, playgrounds, experiments and datasets. Fourteen day retention. No credit card required. Extra usage needs on demand billing enabled.
- **Pro, $249 a month.** 100 credits, 5 GB processed data and 50,000 scores a month, then usage charges. Thirty day retention included, longer retention billed by volume. Adds custom charts, environments, basic role based access control and priority support.
- **Enterprise, custom.** Custom limits and retention, single sign on, data processing and business associate agreements, uptime terms and deployment options including your own cloud.

Extra processed data costs $4 per GB on Starter and $3 per GB on Pro. Extra scores cost $2.50 per thousand on Starter and $1.50 per thousand on Pro. Extra credits cost $1 each.

## Responsible use

Traces contain user messages, documents and tool results, so treat Braintrust data like production data. Mask passwords, keys and private records before ingestion. Limit project access, set retention to match your policy, and delete data when the law requires it.

Scores are signals, not proof of safety. A model judge can be biased, and a dataset can miss rare harm. Keep human review for medical, legal, financial and safety critical outputs, and keep ordinary security testing in place.

## Braintrust vs alternatives

**Langfuse** is the closest rival, with tracing, evaluation and prompt management plus a free open source core you can self host. Braintrust stands out for its Loop agent, Patterns failure analysis and unlimited seats on the free plan.

**Arize AI** focuses on tracing and evaluating agents and models, with drift monitoring and alerts. It suits teams that also watch classical machine learning. Braintrust is more centred on datasets, experiments and prompt iteration.

**LangSmith** fits teams already building on LangChain, tying tracing and evaluation to that ecosystem. Braintrust is framework neutral and prices its free and Pro tiers in public.

### Compare at a glance

| Feature | Braintrust | Langfuse | Arize AI | LangSmith |
| --- | --- | --- | --- | --- |
| Free plan | Yes, Starter | Yes, Hobby | Yes | Yes |
| Paid plans from | $249 a month | Check official site | Check official site | Check official site |
| Self hosting | Enterprise options | Yes, open source core | Phoenix self hosted | Enterprise options |
| Best for | Evaluation and agent traces | Tracing and prompts | Agent and model monitoring | LangChain teams |
| AI helper | Loop and Patterns | Limited | Limited | Limited |
| Human review | Yes | Yes | Yes | Yes |

Prices checked 12 December 2026. Check each official site before you pay, because prices change.

## Watch: Braintrust in action

No video is embedded here because a verified length could not be confirmed. Start with the official site at https://www.braintrust.dev and run the free Starter plan on a test project.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, pricing, scores, credits, Loop, security limits, retention and fit.

## Source

Facts and prices checked 12 December 2026 against the Braintrust official pricing page. Re-check before publishing or buying: https://www.braintrust.dev/pricing
