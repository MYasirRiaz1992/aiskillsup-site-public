---
id: GLS-0092
title: Transformer
slug: transformer
description: "A transformer is the neural network design behind most modern AI, from chatbots to translation. Learn how attention works and see an example."
category: ai
topics: [transformer, ai, neural-network]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Transformer
shortDefinition: "The neural network design behind most modern AI, built on a method called attention."
related: [neural-network, large-language-model, deep-learning, token]
faq:
  - q: "What is attention in a transformer?"
    a: "Attention lets the model weigh which words in a sentence matter most for each other word, so it can follow meaning across long text."
  - q: "What uses transformers?"
    a: "Almost all modern language models, including ChatGPT, Claude and Gemini, plus many image and translation models."
---

## What it means

A transformer is the neural network design behind most modern AI. It was first described in a 2017 paper, and almost every large language model today, including ChatGPT, Claude and Gemini, is built on it.

Its key idea is called attention. When the model reads a word, attention lets it look at the other words in the sentence and decide which ones matter most for that word. This helps the model follow meaning across long sentences, where the important word may be far from the word it relates to.

Transformers handle whole sentences at once, which makes training fast on modern computers. They also scale well: bigger transformers trained on more text keep getting better, which is why they took over AI.

## Example

A translation tool uses a transformer to turn an English sentence into Urdu. When it reads the word "bank", attention checks the nearby words. If the sentence is about money, it picks the money meaning. If the sentence is about a river, it picks the river meaning.

## Common confusion

People mix the transformer up with a type of AI tool. The transformer is not a tool or a product. It is a design for building models, used by ChatGPT, Claude, Gemini, and many others. One design powers many different tools.

## Learn more

To learn how large language models work inside, take {{link:CRS-0022}}.

## Related terms

- {{link:GLS-0073}}
- {{link:GLS-0074}}
- {{link:GLS-0072}}
- {{link:GLS-0077}}
