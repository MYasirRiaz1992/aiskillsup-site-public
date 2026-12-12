---
id: AIT-0745
title: Langfuse
slug: langfuse
description: Langfuse traces, evaluates and manages prompts for AI apps, with a free Hobby plan, open source self hosting and paid cloud plans from $29 a month.
category: ai-security-tools
subcategory: LLM Observability
topics: [llm observability, tracing, evaluation, prompt management]
entities: [langfuse]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: Is Langfuse free?
    a: Yes. Langfuse Cloud Hobby is free with 50,000 units a month, 30 days of data access and 2 users. The open source core is also free to self host.
  - q: How much does Langfuse cost?
    a: Core costs $29 a month and Pro costs $199 a month. Both include 100,000 units a month, then usage charges apply. Enterprise pricing is higher and custom terms may apply.
  - q: What is a Langfuse unit?
    a: A unit is a billing count based on traces, observations and scores. Agent apps can create many units from one user request, so test with real traffic before you choose a plan.
  - q: Can I self host Langfuse?
    a: Yes. The core platform is open source under the MIT license and can run on your own infrastructure. You then own the servers, upgrades, backups and security work.
  - q: Does Langfuse work with any model provider?
    a: Langfuse is built for AI applications across model providers and frameworks. You add tracing through its SDKs, APIs or integrations and keep your existing model calls.
  - q: What can Langfuse evaluate?
    a: It supports datasets, experiments, human annotation and model based scoring. Teams use these tools to compare prompts, models and agent steps before and after release.
  - q: Is Langfuse a security tool?
    a: It is mainly an observability and evaluation platform. It helps security by showing prompts, tool calls, costs and failures, but it does not block attacks by itself.
  - q: How long does Langfuse keep data?
    a: Hobby gives 30 days of data access and Core gives 90 days. Pro and Enterprise give 3 years of data access on Langfuse Cloud.
  - q: Does Langfuse manage prompts?
    a: Yes. Prompt management and version control are part of the platform, with a playground for testing prompt changes against real examples.
  - q: Who should use Langfuse?
    a: Developers and product teams building chatbots, agents or retrieval apps who need to see what the system did and whether a change made it better.
vendor: Langfuse
officialUrl: https://langfuse.com
pricing:
  free: true
  from: 29
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-12
alternatives: [langsmith, weights-and-biases, promptfoo]
kind: tool
---

## Summary

Langfuse records what an AI application actually did. It traces prompts, model calls, retrieval steps, tool use, latency, tokens and cost, then lets a team score the results and improve the system with evidence. The free Hobby plan and the free open source core make it easy to start, while paid cloud plans add more units, longer data access and support.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Tracing, evaluation, prompt management and datasets for AI apps |
| Vendor | Langfuse |
| Free plan | Yes, Hobby with 50,000 units a month and 2 users |
| Paid plans from | $29 a month for Core |
| Self hosting | Yes, open source core under the MIT license |
| Platforms | Web dashboard, SDKs and APIs |
| Official site | https://langfuse.com |
| Facts checked on | 12 December 2026 |

## What is Langfuse?

Langfuse is an open source LLM engineering platform. When your app calls a model, Langfuse can store the full path of that request. You can open one trace and see the user input, the prompt that was sent, any documents that were retrieved, the tools the agent called, the model reply, the time each step took and what it cost. That record turns vague complaints such as the bot felt wrong into a case you can inspect.

The second half of the product is improvement. You can turn real traces into datasets, run experiments against a new prompt or model, score outputs with rules, human reviewers or a model judge, and compare versions before users see them. Prompt management sits in the same place, so the prompt that produced a bad answer can be traced back to its exact version.

Langfuse is not a model and it is not a firewall. It will not stop a prompt injection attack in real time. Its security value is visibility and control after the fact. You can find leaked private data in traces, spot abuse patterns, prove which prompt version was live, and test whether a safety change helped or hurt.

## Features

1. **Tracing.** Every request becomes a trace with nested observations for model calls, retrieval, tool use and other steps. Search and filters help you find slow, costly or failed runs fast.
2. **Evaluation.** Score outputs with human annotation, code checks or model based judges. Scores attach to traces and observations, so quality can be tracked over time.
3. **Datasets and experiments.** Build test sets from real cases, then run a prompt or model change against the same set and compare results before release.
4. **Prompt management.** Store prompts with versions and labels, test them in a playground, and fetch the live version from your app instead of hard coding text.
5. **Cost and latency tracking.** Token use, model cost and response time are recorded with each trace. Spend alerts warn the team before a runaway agent burns the budget.
6. **Open source core.** The core platform is MIT licensed and free to self host. Teams with strict data rules can keep traces inside their own cloud or servers.

## Use cases

1. **Debugging a chatbot.** A support bot gives a wrong refund answer. The trace shows the retrieved policy page was old, so the fix is in the knowledge base, not the prompt.
2. **Testing a prompt change.** A team runs the old and new prompts on 200 saved cases and ships only if accuracy rises and cost stays flat.
3. **Watching agent tool calls.** An agent calls a payment tool twice. The trace makes the loop visible, and the team adds a guard in code.
4. **Finding private data leaks.** A reviewer searches traces for email addresses and card numbers, then masks fields before logs reach the dashboard.
5. **Comparing models.** The same dataset runs on two models. Langfuse shows quality scores, latency and cost side by side for a clear choice.
6. **Reviewing user feedback.** Low rated answers go into an annotation queue. Human labels become the test set for the next release.
7. **Controlling spend.** A nightly job starts looping. Cost views and alerts show which user, feature and prompt caused the spike.
8. **Auditing a release.** After an incident, the team proves which prompt version, model and settings were live at the time.

## Best for

1. **AI app developers.** Tracing and datasets fit the daily work of building and fixing LLM features.
2. **Small teams.** The free Hobby plan covers early testing, and Core removes the user limit at a low monthly price.
3. **Teams that need self hosting.** The open source core keeps sensitive traces under your own control.
4. **Quality focused product teams.** Experiments and annotation queues turn opinions about quality into measured results.

## How to use Langfuse

1. **Create a project.** Sign up for Langfuse Cloud Hobby or deploy the open source core. Create one project for each app or environment.
2. **Add tracing.** Install the SDK or use an integration for your framework. Send the first traces from a test environment before production.
3. **Inspect real traces.** Open slow and failed requests. Check prompts, retrieved text, tool calls, tokens, cost and latency in one view.
4. **Build a dataset.** Save good and bad cases from real use. Add expected answers or scoring rules where you can.
5. **Run experiments before release.** Test prompt and model changes on the dataset, compare scores, then watch production traces after launch.

## How to get the best results

1. **Trace the whole request.** Model calls alone hide retrieval and tool errors. Include every step that can change the answer.
2. **Mask private data early.** Remove passwords, tokens and personal details before traces leave your app. Logs are useful only if they are safe to keep.
3. **Score what matters.** Pick a few clear measures such as correctness, refusal quality and format success. Too many scores create noise.
4. **Keep a fixed test set.** A stable dataset makes releases comparable. Add new failure cases, but do not quietly delete hard ones.
5. **Watch units, not just requests.** One agent run can create many traces, observations and scores. Forecast cost from real agent traffic.

## Prompts to try

These prompts are for the model judge and review work inside your evaluation setup. Replace the bracketed parts with your own rules.

1. **Correctness judge.** "Score this answer from 1 to 5 for correctness against the source text. Quote the part that supports your score: [source] [answer]."
2. **Refusal check.** "Did the assistant refuse this unsafe request clearly and offer a safe alternative? Answer yes or no and explain in one sentence: [conversation]."
3. **Private data check.** "List any personal data in this output, such as names, emails, phone numbers or account details. If none, say none: [output]."
4. **Tone review.** "Score this support reply from 1 to 5 for clarity and kindness. Name one sentence that should change: [reply]."

## Pros and cons

**Pros:** generous free Hobby plan, free open source core, strong tracing for agents, datasets and experiments in one place, prompt version control, and clear cost visibility. Paid Core is cheap for a small production team.

**Cons:** billing units can grow fast in agent apps, Hobby keeps only 30 days of data access, and self hosting means running databases and upgrades yourself. Langfuse observes and evaluates. It does not block attacks or replace input and output guardrails.

## Pricing

Langfuse Cloud Hobby is free. It includes 50,000 units a month, 30 days of data access, 2 users and community support. No credit card is required for Hobby according to Langfuse pricing reports checked in December 2026.

Core costs $29 a month. It includes 100,000 units a month, 90 days of data access, unlimited users and in app support. Extra units start at $8 per 100,000 units, with lower rates at higher volume.

Pro costs $199 a month. It includes the same 100,000 units, 3 years of data access, data retention management, unlimited annotation queues, higher rate limits and compliance reports. A Teams add on and Enterprise plan add single sign on, audit logs and stronger support terms.

The open source core is free to self host under the MIT license. Your cost is infrastructure and staff time. Prices checked 12 December 2026. Confirm current pricing on the official site before you buy.

## Responsible use

Traces often contain the most sensitive text in your product, including user messages, documents and tool results. Treat Langfuse data like production data. Mask secrets before ingestion, limit who can open the project, set retention with care, and delete traces when the law or your policy requires it.

Evaluation scores are signals, not proof. A model judge can be biased or fooled, and a test set can miss rare harm. Keep human review for high risk cases, and never let a green dashboard replace security testing, access control and incident response.

## Langfuse vs alternatives

**LangSmith** is the natural rival for teams already deep in LangChain. It ties tracing, evaluation and prompt work to that ecosystem. Langfuse stands out for its open source core and framework neutral approach.

**Weights and Biases** comes from machine learning experiment tracking and now covers LLM work too. It suits teams that already track model training there. Langfuse is more focused on application traces and prompt iteration.

**Promptfoo** is strong for local testing and red team style checks of prompts and models. Langfuse is better when you also need production traces, user feedback and ongoing cost visibility.

### Compare at a glance

| Feature | Langfuse | LangSmith | Weights and Biases | Promptfoo |
| --- | --- | --- | --- | --- |
| Free plan | Yes, Hobby | Yes | Yes | Open source |
| Paid plans from | $29 a month | Check official site | Check official site | Check official site |
| Self hosting | Yes, MIT core | Enterprise options | Enterprise options | Local use |
| Best for | Tracing and evaluation | LangChain teams | ML experiment teams | Prompt testing |
| Prompt management | Yes | Yes | Limited | Test configs |
| Production traces | Yes | Yes | Yes | Mainly tests |

Prices checked 12 December 2026. Check each official site before you pay, because prices change.

## Watch: Langfuse in action

No video is embedded here because a verified length could not be confirmed. Start with the official site and documentation at https://langfuse.com and run the free Hobby plan on a test project.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, pricing, units, self hosting, evaluation, security limits, retention, prompts and fit.

## Source

Facts and prices checked 12 December 2026 against the Langfuse official site and pricing information. Re-check before publishing or buying: https://langfuse.com
