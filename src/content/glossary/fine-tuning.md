---
id: GLS-0080
title: Fine-Tuning
slug: fine-tuning
description: "Fine-tuning trains a ready made AI model a little more on your own examples. Learn when it helps, what it costs, and see a simple example."
category: ai
topics: [fine-tuning, ai, training-data]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Fine-Tuning
shortDefinition: "Training a ready made AI model further on your own examples so it fits one job better."
related: [training-data, large-language-model, parameter, machine-learning]
faq:
  - q: "Is fine-tuning the same as training from scratch?"
    a: "No. Training from scratch builds a model from nothing, which takes huge data and cost. Fine-tuning starts from a ready model and only teaches it a small extra skill."
  - q: "When is fine-tuning worth it?"
    a: "When one job repeats often and needs a fixed style or special words, such as support answers for one company. For a one off task, a good prompt is usually enough."
---

## What it means

Fine-tuning means taking a ready made AI model and training it a little more on your own examples, so it fits one job better. You do not build a new model. You adjust the one that already exists.

For example, a company can fine-tune a chat model on its own support chats, so the model learns the company tone, the product names, and the usual answers. After fine-tuning, the model answers in the company style without a long prompt each time.

Fine-tuning costs time and money, and it needs good examples. Bad examples teach bad habits. It also cannot teach the model brand new facts it never saw, and a fine-tuned model can still make mistakes.

## Example

A law firm fine-tunes a language model on its own old contracts, with names and dates removed. The model learns the firm style for clauses and headings. When a lawyer asks for a first draft of a simple contract, the model writes it in the firm style, and the lawyer checks and fixes it.

## Common confusion

People mix fine-tuning up with training a model from scratch. Training from scratch builds a model from zero, using huge amounts of data and weeks of computing. Fine-tuning starts with a model that already works and trains it a little more on your own examples. It is faster and cheaper, but it cannot teach the model a whole new skill.

## Learn more

To learn how large language models work inside, take {{link:CRS-0022}}.

## Related terms

- {{link:GLS-0086}}
- {{link:GLS-0074}}
- {{link:GLS-0085}}
- {{link:GLS-0071}}
