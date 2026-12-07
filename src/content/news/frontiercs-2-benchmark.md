---
id: NWS-0032
title: "FrontierCS 2 Tests Agents on Real Research Work"
slug: frontiercs-2-benchmark
description: "Berkeley AI Research released FrontierCS 2, where agents rewrite a paper's key contribution and must beat their code. Claude Opus 5.5 leads at 28 of 48."
category: ai-research-news
subcategory: ""
topics: [frontiercs, benchmarks, ai-agents, research]
entities: [berkeley-ai-research]
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
sourceName: Berkeley AI Research
sourceUrl: https://bair.berkeley.edu/blog/2026/12/03/fcs2/
newsCategory: AI Research News
faq:
  - q: "What is FrontierCS 2?"
    a: "A benchmark of 48 open-ended research and development tasks in 13 areas of computer science, built from published papers."
  - q: "How does a task pass?"
    a: "The agent's version of a paper's key contribution must beat the authors' own code on every metric and every held-out workload."
  - q: "Why does the cost spread matter?"
    a: "The top models cost roughly $17 to $40 per run, while DeepSeek V4.1 Flash costs about $0.10 and still passes about one task in eight."
---

## Summary

Berkeley AI Research has released FrontierCS 2, a benchmark that tests AI agents on real research and development work. Agents must rewrite the key contribution of a published paper and beat the authors' own code. Claude Opus 5.5 leads with 28 of 48 tasks passed, but a third of the tasks were passed by no model at all.
## Key facts

| Item | Detail |
|---|---|
| What | FrontierCS 2, a benchmark of 48 open-ended research tasks |
| Areas | 13 areas of computer science |
| Method | A paper's key contribution is deleted; the agent must write it back |
| Pass rule | Beat the authors' code on every metric and every held-out workload |
| Time limit | Five hours per task |
| Models tested | 20 |
| Leader | Claude Opus 5.5, 28 of 48 tasks (58%) |
| Unsolved | 16 of 48 tasks passed by no run |
## What happened

FrontierCS 2 was announced on 3 December 2026 by Berkeley AI Research. It follows FrontierCS 1, which handed agents a problem statement and graded one program. The new version is stricter: each task is built from a published paper, and the paper's key contribution is deleted from its repository. The agent must write the missing code back, and it passes only if its version beats the authors' code on every metric and every held-out workload.

An agent gets five hours per task. A judge scores its patches on development workloads, and the final submission goes to a hidden suite.

The team evaluated 20 models. Claude Opus 5.5 passes the most tasks, 28 of 48, or 58%. Gemini 4 Carbon and Gemini 4 Argon follow with 26 each, Claude Sonnet 5.5 with 24, and GPT-6 Astra with 22.

On the FrontierCS Capabilities Index, which scores partial progress, the top is a dead heat: Claude Opus 5.5 at 51.3, Gemini 4 Carbon at 51.0 and Claude Sonnet 5.5 at 50.7.

Pass rate hides a wide spread in cost. The top cluster spends roughly $17 to $40 per run, while DeepSeek V4.1 Flash costs about $0.10 per run and still passes about one task in eight. All 48 tasks, evaluators and the judge are public, and more than 100 private tasks are held back for later.
## What it means

FrontierCS 2 grades work against the authors' actual code instead of a fixed test. Passing a task means producing research-grade code that beats a published result. The best agents now do that on more than half of the tasks, but a third remain unsolved by every model tried.

The cost spread matters as much as the ranking. A model that costs about ten cents per run and passes one task in eight may be the better choice for many jobs than one that costs hundreds of times more.

> **Note:** The cost figures in this post are estimates from the Berkeley AI Research blog, not measured billing totals.
## Frequently asked questions

### What is FrontierCS 2?

A benchmark of 48 open-ended research and development tasks in 13 areas of computer science, built from published papers.

### How does a task pass?

The agent's version of a paper's key contribution must beat the authors' own code on every metric and every held-out workload.

### Why does the cost spread matter?

The top models cost roughly $17 to $40 per run, while DeepSeek V4.1 Flash costs about $0.10 and still passes about one task in eight.

## Source

Berkeley AI Research, "FrontierCS 2", as published on [Berkeley AI Research](https://bair.berkeley.edu/blog/2026/12/03/fcs2/).
