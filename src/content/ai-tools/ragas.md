---
id: AIT-0846
title: Ragas
slug: ragas
description: "Ragas is a free open source framework for scoring retrieval and AI agent apps, with metrics for faithfulness, context recall and relevancy."
category: ai-security-tools
subcategory: LLM Evaluation
topics: [rag evaluation, llm evaluation, faithfulness, agents]
entities: [ragas, vibrantlabs]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: Is Ragas free?
    a: "Yes. Ragas is an open source evaluation framework. Many metrics call a judge model, so you pay that provider unless you use a local model or non model metrics."
  - q: What does Ragas evaluate?
    a: It evaluates retrieval systems, AI agents, workflows and prompts, with objective metrics and test data generation.
  - q: What is faithfulness in Ragas?
    a: Faithfulness checks whether the response is supported by the retrieved context, which helps catch invented claims in retrieval apps.
  - q: Which metrics does Ragas offer?
    a: "Named metrics include context precision, context recall, faithfulness, response relevancy, factual correctness and custom discrete or numerical metrics."
  - q: Does Ragas need reference answers?
    a: Some metrics use a reference answer and some do not. Faithfulness can check a response against retrieved context without a gold answer.
  - q: Which frameworks does Ragas work with?
    a: The official documentation names integrations with popular frameworks such as LangChain and LlamaIndex, and you can evaluate your own pipeline.
  - q: How do I install Ragas?
    a: The official documentation gives pip install ragas, and a quickstart command that creates a starter evaluation project.
  - q: Can Ragas generate test data?
    a: Yes. The official documentation describes test data generation capabilities for building evaluation datasets.
  - q: Does Ragas have a paid plan?
    a: No single paid starting price is stated here. The library is open source, and any hosted dashboard or service terms should be confirmed on the official site.
  - q: What is Ragas best for?
    a: It is best for teams that need to learn whether a bad answer came from weak retrieval, weak generation or both.
vendor: VibrantLabs
officialUrl: https://docs.ragas.io
pricing:
  free: true
  currency: USD
platforms: [web, cli, api]
factsCheckedOn: 2026-12-12
alternatives: [promptfoo, giskard, evidently-ai]
kind: tool
---

## Summary

Ragas is a free open source framework for scoring retrieval systems, AI agents and workflows. Its best known metrics separate two common failure types: the search step retrieved the wrong context, or the model wrote an answer that the retrieved context does not support. That split helps teams fix the right part of the system instead of changing prompts at random.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Scores retrieval, agent and workflow quality with evaluation metrics |
| Vendor | VibrantLabs |
| Free plan | Yes, open source library |
| Paid plans from | No single paid starting price stated; confirm any hosted terms on the official site |
| Licence | Open source, Apache 2.0 as reported in current listings |
| Main metrics | Faithfulness, context precision, context recall, response relevancy, factual correctness |
| Platforms | Python library, command line quickstart and integrations |
| Official site | https://docs.ragas.io |
| Facts checked on | 12 December 2026 |

## What is Ragas?

Ragas is an evaluation framework for AI applications. The official documentation describes it as an open source framework for large language model applications, including retrieval pipelines, AI agents and workflows. It provides objective metrics, test data generation and integrations with frameworks such as LangChain and LlamaIndex.

Retrieval apps fail in a particular way. A user asks a question, the system searches documents, then a model writes an answer from the retrieved passages. If the answer is wrong, the cause may be poor documents, poor search ranking, missing context, a weak prompt or a model that ignores the context and invents detail. A single thumbs down from a user does not tell you which step failed. Ragas metrics are designed to split that problem apart.

Faithfulness checks whether claims in the response are supported by the retrieved context. Context precision and context recall look at whether the retrieved passages were relevant and complete. Response relevancy checks whether the answer addresses the question. Factual correctness compares the response with a reference where one exists. Together, these scores show whether to improve documents, chunking, search, prompts or model choice.

Ragas also supports custom metrics. The current documentation shows discrete metrics for pass or fail judgements and numerical metrics for scored judgements, with a reason returned beside the score. That is useful for product rules, such as whether a support answer mentioned the correct refund window or avoided a banned claim.

The library is free, but evaluation is not always free to run. Many metrics call a judge model, and a suite with hundreds of samples and several metrics can mean thousands of model calls. Non model metrics and local judge models can lower cost, but they may be weaker. Plan the size of the suite and the judge choice before you put Ragas in a frequent pipeline.

Ragas measures quality. It does not block unsafe output at runtime, control who can see documents or replace access rules in your retrieval system. For security work, pair it with document permissions, runtime guardrails and human review.

## Features

1. **Faithfulness scoring.** Check whether an answer is supported by retrieved context, which helps catch invented claims.
2. **Context precision and recall.** Measure whether search returned relevant passages and whether important context was missed.
3. **Response relevancy.** Score whether the answer actually addresses the user question instead of drifting to a nearby topic.
4. **Factual correctness.** Compare a response with a reference answer where a trusted reference exists.
5. **Custom metrics.** Define discrete or numerical metrics with your own prompt, allowed values and reason output.
6. **Test data generation and quickstart.** Generate test data and scaffold a starter evaluation project from the command line.

## Use cases

1. **Debugging a document chatbot.** A team learns that context recall is low, so it fixes chunking and search before changing the model.
2. **Checking invented claims.** A legal research tool scores faithfulness to find answers that cite passages which do not support the claim.
3. **Comparing search settings.** Developers run the same questions with two retrievers and compare context precision and recall.
4. **Testing a prompt change.** A support team checks response relevancy and faithfulness after rewriting the system prompt.
5. **Evaluating an agent workflow.** A team scores final answers and intermediate steps across a fixed set of tasks.
6. **Building a test dataset.** A small team generates draft test questions from its documents, then reviews them by hand.
7. **Auditing answer quality.** A healthcare content team samples answers each week and tracks factual correctness against approved references.
8. **Choosing a judge model.** Developers compare cost and agreement with human labels before running a large suite.

## Best for

1. **Retrieval app teams.** Ragas is built for the exact question of whether search or generation caused a bad answer.
2. **Developers who want open source tooling.** The library runs in your own Python environment and fits normal experiment habits.
3. **Teams with document risk.** Faithfulness scores help find answers that sound confident but are not supported by sources.
4. **Small teams learning evaluation.** The quickstart and named metrics give a clear first suite without a platform purchase.

## How to use Ragas

1. **Install Ragas.** The official documentation gives pip install ragas. Use a clean Python environment.
2. **Create a starter project.** Run the quickstart command from the documentation, or add Ragas to your existing evaluation script.
3. **Prepare samples.** Each sample needs the user input, response and retrieved contexts. Add a reference answer where you have a trusted one.
4. **Choose metrics and a judge.** Start with faithfulness, context recall and response relevancy. Configure the judge model and estimate cost.
5. **Run, read reasons and fix one cause.** Look at low scoring samples, decide whether retrieval or generation failed, fix that step and run again.

## How to get the best results

1. **Keep the retrieved context.** Without the exact passages the model saw, faithfulness and context scores cannot explain the answer.
2. **Use real questions.** Questions from users, support tickets and failed searches expose gaps that invented easy questions miss.
3. **Review generated test data.** Generated questions are a draft. A person should remove wrong, duplicate or unfair cases.
4. **Check judge agreement.** Hand label a small sample and compare. If the judge disagrees often, change the rubric, examples or judge model.
5. **Control run cost.** Start with a small suite, cache where you can and add samples only where they teach you something new.

## Prompts to try

These are metric prompts and review prompts you can adapt.

1. **Faithfulness rubric.** "Check each claim in the response against the retrieved context. Return fail if any claim is unsupported, and quote the unsupported claim." Good for retrieval apps.
2. **Context gap review.** "The answer was wrong. Say whether the retrieved context contained the needed fact, partly contained it or missed it completely." Good for search debugging.
3. **Support rule metric.** "Return pass only if the answer states the refund window, asks for the order number and does not promise a refund." Good for product rules.
4. **Failure summary.** "Group these low scoring samples by cause: missing context, irrelevant context, unsupported claim or off topic answer. Count each group." Good after a run.

## Pros and cons

**Pros:** the library is free and open source, metrics separate retrieval failure from generation failure, faithfulness works without a gold answer, custom metrics are supported, and integrations cover common AI frameworks.

**Cons:** judge model calls can cost real money at scale, scores depend on judge quality, dataset building still needs human review, and version changes can break old tutorial code. Ragas is a measurement library, not a runtime guardrail or a document permission system.

## Pricing

Ragas is open source and free to use as a library. No single paid starting price is stated here, because the core product is the library and any hosted dashboard or service terms should be confirmed on the official site.

Your real running cost is the judge model, embeddings and infrastructure you choose. A small suite with a cheap judge can cost very little. A large suite run on every commit can cost much more. Non model metrics, where they fit, cost nothing to run beyond your own compute.

## Responsible use

Do not send private documents, customer records or secrets to a judge model or hosted dashboard unless your data rules allow it. Use redacted or synthetic samples for sensitive workflows. Check telemetry settings in the version you install. Treat scores as evidence to investigate, not as proof that an answer is safe or correct. Keep document access control in the retrieval system itself, because evaluation after the fact cannot undo a leak.

## Ragas vs alternatives

**Promptfoo** is strong for prompt comparison, provider testing and red teaming. Ragas is more focused on retrieval quality and the split between context and answer.

**Giskard** focuses on testing and scanning AI models and apps for issues such as hallucination, bias and robustness. Ragas gives a narrower, deeper set of retrieval metrics.

**Evidently AI** covers evaluation and monitoring for language model outputs, retrieval, drift and classic machine learning. Ragas is the lighter library choice when retrieval scoring is the main job.

### Compare at a glance

| Feature | Ragas | Promptfoo | Giskard | Evidently AI |
|---|---|---|---|---|
| Free option | Yes, open source | Yes | Yes | Yes |
| Paid plans from | No single price stated | Check official site | Check official site | Check official site |
| Best for | Retrieval quality scoring | Prompt and security tests | AI issue scanning | Evaluation and monitoring |
| Faithfulness metric | Yes | With custom checks | Yes | Yes |
| Test data generation | Yes | Yes | Yes | Limited |

Prices checked 12 December 2026 where stated. Check the official site before you pay, because prices change.

## Watch: Ragas in action

No verified video with a checked length is listed here. Start from the official documentation and quickstart linked in the Source section.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering free use, faithfulness, metrics, reference answers, integrations, installation, test data and best use.

## Source

Facts checked 12 December 2026 on the official Ragas documentation. Confirm current hosted terms, if any, on the official site: https://docs.ragas.io
