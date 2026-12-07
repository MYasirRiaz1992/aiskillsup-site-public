---
id: GLS-0087
title: Inference
slug: inference
description: "Inference is when a trained AI model uses what it learned to answer a new question. Learn how it differs from training and see a simple example."
category: ai
topics: [inference, ai, large-language-model]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Inference
shortDefinition: "The step where a trained AI model uses what it learned to answer a new question."
related: [training-data, large-language-model, parameter, hallucination]
faq:
  - q: "Is inference the same as training?"
    a: "No. Training teaches the model by changing its parameters. Inference only uses the trained model to answer new questions, and it does not change the model."
  - q: "Why is inference cheaper than training?"
    a: "Training runs through huge amounts of data many times. Inference handles one question at a time, so it needs far less computing power."
---

## What it means

Inference is the step where a trained AI model uses what it learned to answer a new question. Training builds the model. Inference runs it.

When you type a question into a chatbot, the model does inference. It reads your words, works through its network, and writes an answer. It does not learn from your question, and its parameters do not change.

Inference is what most people meet. Training a large model can take weeks on thousands of computers, but inference takes seconds on one machine. That is why a trained model can serve millions of users at a low cost.

## Example

A weather app trained its rain model last month. Today a farmer opens the app and asks if it will rain tomorrow. The model does inference: it reads the latest weather data, runs it through the trained network, and answers that rain is likely after 4 pm.

## Common confusion

People mix inference up with training. Training is when a model learns from data, and it happens once before the model is released. Inference is when a trained model answers a question or makes a prediction. Training is slow and costly, while inference is fast and happens every time you use the tool.

## Learn more

To learn how large language models work inside, take {{link:CRS-0022}}.

## Related terms

- {{link:GLS-0086}}
- {{link:GLS-0074}}
- {{link:GLS-0085}}
- {{link:GLS-0079}}
