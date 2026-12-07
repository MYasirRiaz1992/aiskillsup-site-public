---
id: GLS-0083
title: RAG
slug: rag
description: "RAG lets an AI answer from your own documents by finding the right pages first. Learn how it works, why it helps, and see a simple example."
category: ai
topics: [rag, ai, large-language-model]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: RAG
shortDefinition: "A method that lets an AI answer from your own documents by finding the right pages before it writes."
related: [vector-database, embedding, large-language-model, hallucination]
faq:
  - q: "What does RAG stand for?"
    a: "RAG stands for Retrieval Augmented Generation. Retrieval means finding the right pages, and generation means writing the answer from them."
  - q: "Why use RAG instead of fine-tuning?"
    a: "RAG is cheaper and faster to set up, and it can use new documents at once. Fine-tuning is better when you need a fixed style or behaviour in every answer."
---

## What it means

RAG stands for Retrieval Augmented Generation. It is a method that lets an AI answer from your own documents instead of only from what it learned in training.

It works in two steps. First, the system searches your documents and finds the pages that match the question. Then it gives those pages to the AI, which writes the answer using them. The answer is grounded in your own material, so it is less likely to invent facts.

RAG is popular because it is fast to set up. You add a document, and the AI can use it at once, with no new training. It is used for support bots, company search, and study tools that answer from a textbook.

## Example

A student asks a study app about the causes of the French Revolution. The app uses RAG to find the three most relevant pages in the history textbook, then the AI writes a short answer based only on those pages. The student can open the pages and check every fact in the answer.

## Common confusion

People mix RAG up with fine-tuning. Fine-tuning changes the model itself by training it more. RAG leaves the model alone and gives it fresh documents to read at answer time. RAG is the right choice when facts change often, because you only update the documents.

## Learn more

To learn how large language models work inside, take {{link:CRS-0022}}.

## Related terms

- {{link:GLS-0082}}
- {{link:GLS-0081}}
- {{link:GLS-0074}}
- {{link:GLS-0079}}
