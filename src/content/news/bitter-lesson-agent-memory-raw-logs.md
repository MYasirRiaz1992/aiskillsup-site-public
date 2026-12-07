---
id: NWS-0026
title: "Raw Logs Beat Specialised Agent Memory Systems"
slug: bitter-lesson-agent-memory-raw-logs
description: "Hatchery found that letting an agent search its own raw event log beats specialised memory systems on most benchmarks, at a fraction of the cost."
category: ai-research-news
subcategory: ""
topics: [agent-memory, ai-agents, benchmarks, retrieval]
entities: [openai, anthropic, claude]
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
sourceName: Hatchery
sourceUrl: https://hatchery.build/blog/the-bitter-lesson-for-agent-memory
newsCategory: AI Research News
faq:
  - q: "What is the raw-log approach to agent memory?"
    a: "The agent runs SQL queries and full-text search over an immutable log of past events, with no encoding or consolidation."
  - q: "How well did raw logs do on DolphinBench?"
    a: "85.7% at $4.73, beating Graphon at 84.0% and $11.84, and Mem0 at 70.7% and $96.21."
  - q: "Does adding a dreaming step help?"
    a: "It helps smaller models but adds nothing on the strongest models, which reconstruct what they need from the raw log."
---


## Summary

Hatchery tested a deliberately simple agent memory system: no encoding, no consolidation, just an agent running SQL queries and full-text search over a raw, immutable event log. Across five benchmarks it beats or matches specialised memory systems, at a fraction of the cost, and its advantage grows with model intelligence.
## Key facts

| Item | Detail |
|---|---|
| What | Raw-log agent memory tested by Hatchery and Tardigrade |
| Method | Closed-loop SQL and FTS5 search over an immutable event log |
| Benchmarks | DolphinBench, LongMemEval V1 and V2, BEAM, Continual Learning Bench |
| Models | GPT-6.1 Sol, GPT-6.1 Terra, GPT-6 Luna, Opus 5.5, Sonnet 5.5, Haiku 5.5 |
| DolphinBench | 85.7% at $4.73, against Graphon at 84.0% and $11.84 |
| LongMemEval V1 | 94.6% on S, 92.2% on M |
| LongMemEval V2 | 79.8%, close behind AgentRunbook-C at 81.2% |
| Dreaming | Helps weaker models only |
## What happened

Hatchery and the Tardigrade team tested Richard Sutton's bitter lesson on agent memory: general methods that use more of a model's capability beat hand-crafted systems. Their test system does no encoding and no consolidation. The agent simply queries its own event log with SQL and FTS5 full-text search, using the Tardigrade log library.

They ran it on five benchmarks covering recall and transfer: DolphinBench, LongMemEval V1 and V2, BEAM and the Continual Learning Bench.

On DolphinBench, the raw-log approach scores 85.7% at $4.73, beating Graphon at 84.0% and $11.84, and Mem0 at 70.7% and $96.21. It also leads LongMemEval V1 (94.6% on S, 92.2% on M) and all four BEAM sizes up to 10M tokens. On LongMemEval V2 it scores 79.8%, close behind AgentRunbook-C at 81.2%.

Scores rise with model intelligence. On DolphinBench, moving from GPT-6 Luna to GPT-6.1 Terra and GPT-6.1 Sol lifts accuracy from 87.2% to 90.5% and 93.8%, beating bare 500K in-context learning at every tier for roughly a tenth of the cost. On BEAM-10M the gain is 13.8 points (53.2% to 67.0%).

They also tested a dreaming step, modelled on Anthropic's approach, where an agent reflects after each task and writes notes into a wiki. On the Continual Learning Bench, raw logs alone roughly double the stateless baseline (mean reward 0.422 to 0.768 on Opus 5.5, 0.282 to 0.727 on GPT-6.1 Terra). Dreaming helps smaller models but adds nothing on the strongest.
## What it means

Memory systems compress events into a store by guessing which facts a future query will need, and that guess throws information away. Searching the raw log defers compression until query time, when the model knows what it is looking for, and stronger models are better at that search. The cheapest memory system may also be the best one. Where latency matters, caching frequent facts still helps, and the authors propose a hierarchy of views over the log: a hot cache, an index and the event log itself.

> **Note:** These are the authors' own benchmark results, not independent verification.
## Frequently asked questions

### What is the raw-log approach to agent memory?

The agent runs SQL queries and full-text search over an immutable log of past events, with no encoding or consolidation step.

### How well did raw logs do on DolphinBench?

85.7% accuracy at $4.73, beating Graphon at 84.0% and $11.84, and Mem0 at 70.7% and $96.21.

### Does adding a dreaming step help?

It helps smaller models but adds nothing on the strongest models, which reconstruct what they need from the raw log.

## Source

Hatchery, "The bitter lesson for agent memory", as published on [Hatchery](https://hatchery.build/blog/the-bitter-lesson-for-agent-memory).
