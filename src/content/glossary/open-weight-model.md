---
id: GLS-0102
title: Open-Weight Model
slug: open-weight-model
description: "An open-weight model is an AI model whose trained weights anyone can download and run. Learn how it differs from open source and see an example."
category: ai
topics: [open-weight-model, ai, large-language-model]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Open-Weight Model
shortDefinition: "An AI model whose trained weights are free to download and run on your own computer."
related: [large-language-model, parameter, training-data, open-source]
faq:
  - q: "Is an open-weight model the same as open source?"
    a: "No. Open source usually means the code and the training details are shared too. Open-weight only shares the trained weights, not always the data or the code."
  - q: "Why would I run a model on my own computer?"
    a: "To keep your data private, to work without the internet, or to avoid paying per use. You need a strong computer for big models."
---

## What it means

An open-weight model is an AI model whose trained weights are free to download and run on your own computer. The weights are the numbers the model learned during training, and they are what make the model work.

Open-weight is not the same as open source. Open source usually means the code, the training data, and the training method are shared too. With open-weight, only the weights are shared, and the training data often stays private.

Open-weight models let small teams build AI without paying a big company per use, and they let users keep their data on their own machines. Well known open-weight models include the Llama family and the DeepSeek models.

## Example

A small clinic wants an AI helper for patient letters, but patient data must never leave the building. The clinic downloads an open-weight model, runs it on its own server, and the helper writes draft letters without any data going to the internet.

## Common confusion

People mix open-weight models up with open-source models. Open-weight means anyone can download the model's trained weights and run it. Open-source means the training code and data are also shared. Many open-weight models do not share their training data, so they are not fully open source.

## Learn more

To learn how generative models work from the start, take {{link:CRS-0019}}.

## Related terms

- {{link:GLS-0074}}
- {{link:GLS-0085}}
- {{link:GLS-0086}}
- {{link:GLS-0046}}
