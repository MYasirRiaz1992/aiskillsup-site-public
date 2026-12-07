---
id: GLS-0104
title: Bias in AI
slug: bias-in-ai
description: "Bias in AI is when a model treats some people unfairly because of its training data. Learn where bias comes from and how to reduce it."
category: ai
topics: [bias-in-ai, ai, training-data]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Bias in AI
shortDefinition: "Unfair treatment by an AI system that comes from biased training data or design choices."
related: [training-data, ai-alignment, machine-learning, artificial-intelligence]
faq:
  - q: "Where does bias in AI come from?"
    a: "Mostly from training data that leaves out some groups, repeats old unfair patterns, or labels people wrongly. Design choices can add bias too."
  - q: "Can bias in AI be fully removed?"
    a: "No. It can be measured and reduced with better data, tests on many groups, and human review, but no data set is perfect."
---

## What it means

Bias in AI means a model treats some people unfairly because of its training data or its design. It can favour one group and harm another, even when nobody meant it to.

Bias usually comes from the training data. If the data leaves out a group, repeats old unfair patterns, or labels people wrongly, the model learns those faults. For example, a hiring model trained on past hires from one group may rank other groups lower, even when they are equally skilled.

Teams reduce bias by using varied data, testing the model on many groups, and having humans review the results. Bias can be measured and reduced, but it can never be fully removed, because no data set is perfect.

## Example

A bank tests a loan model and finds it rejects far more applicants from one town than from others with the same income. The team checks the training data and finds the town was under-represented. They add more varied data and retest until the gap closes.

## Common confusion

People mix bias in AI up with a model being wrong on purpose. Bias is not deliberate. It comes from the training data: if the data overrepresents one group, the model learns that skew. The model is not choosing to be unfair; it is repeating patterns in the data it was given.

## Learn more

To learn how to use AI honestly and responsibly, take {{link:CRS-0026}}.

## Related terms

- {{link:GLS-0086}}
- {{link:GLS-0103}}
- {{link:GLS-0071}}
- {{link:GLS-0070}}
