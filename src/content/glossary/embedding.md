---
id: GLS-0081
title: Embedding
slug: embedding
description: "An embedding turns text into a list of numbers that shows what it means. Learn how embeddings power search and see a simple example."
category: ai
topics: [embedding, ai, vector-database]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Embedding
shortDefinition: "A list of numbers that represents the meaning of a piece of text so a computer can compare it."
related: [vector-database, rag, machine-learning, neural-network]
faq:
  - q: "Why turn text into numbers?"
    a: "Computers compare numbers far better than words. Numbers let the computer measure how close two meanings are, which plain text matching cannot do."
  - q: "Do two similar sentences have similar embeddings?"
    a: "Yes. Sentences with close meanings get close lists of numbers, even if they share no words. That is what makes embeddings useful for search."
---

## What it means

An embedding is a list of numbers that represents what a piece of text means. A model reads the text and turns it into this list. Texts with similar meanings get similar lists of numbers, even if they use different words.

This matters because computers are good at comparing numbers and bad at judging meaning from words alone. With embeddings, a computer can tell that "dog" and "puppy" are close, while "dog" and "car" are far apart.

Embeddings power search that understands meaning. Instead of matching exact words, the search finds pages whose meaning is close to the question. They also power recommendations, grouping of similar documents, and AI that answers from your own files.

## Example

A help centre stores an embedding for every help article. A user types "I forgot my password" and the search turns the question into an embedding too. It finds the article whose embedding is closest, which is the password reset guide, even though the user never typed the word "reset".

## Common confusion

People mix an embedding up with a keyword. A keyword is an exact word in a text. An embedding is a list of numbers that captures what a word or sentence means. Two texts can have the same meaning with different words, and their embeddings will still be close together, which keywords cannot do.

## Learn more

To learn how large language models work inside, take {{link:CRS-0022}}.

## Related terms

- {{link:GLS-0082}}
- {{link:GLS-0083}}
- {{link:GLS-0071}}
- {{link:GLS-0073}}
