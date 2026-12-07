---
id: GLS-0079
title: Hallucination
slug: hallucination
description: "A hallucination is when an AI gives a confident answer that is wrong. Learn why it happens, how to spot it, and how to check the facts."
category: ai
topics: [hallucination, ai, accuracy]
entities: []
priority: P1
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
faq:
  - q: "What is an AI hallucination?"
    a: "A hallucination is when an AI tool gives an answer that sounds right but is wrong or made up, because it predicts likely words instead of checking facts."
  - q: "How can I reduce hallucinations?"
    a: "Give the tool clear facts to work from, ask it to show its sources, and check important answers against a trusted source before you use them."
term: Hallucination
shortDefinition: A confident answer from an AI that sounds right but is wrong or made up.
related: [large-language-model, prompt, inference]
---

## What it means

A hallucination is when an AI gives an answer that sounds right but is wrong or made up. It may invent a fact, a quote, a link or a source that does not exist. The answer reads smoothly, so it is easy to believe.

Hallucinations happen because a language model writes by guessing the most likely next word. It does not check a book of facts as it writes. When it does not know something, it can still produce a likely sounding answer instead of saying it does not know.

Hallucinations are more likely when the question is about a rare topic, a recent event after the model's training, or a very specific fact such as a date or a number. They are less likely when the model can search the web or read a document you give it.

The fix is simple: check important facts. Ask for sources, compare the answer with a trusted page, and never copy numbers, quotes or links without checking them first.

## Example

A student asks an AI for three book recommendations about space travel. The AI lists two real books and one book that does not exist, with a made up author and year. The student searches for the third book, finds nothing, and drops it from the list. The two real books stay.

## Common confusion

People mix a hallucination up with a bug in the code. A bug is a mistake in how the program was written, and it can be fixed in the code. A hallucination comes from how a language model works: it predicts likely words, and sometimes the most likely words are wrong. Better prompts and source material reduce it, but no model is free of it.

## Learn more

To learn how to use AI honestly and check what it tells you, take {{link:CRS-0026}}.

## Related terms

- {{link:GLS-0074}}
- {{link:GLS-0076}}
- {{link:GLS-0087}}
