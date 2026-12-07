---
id: GLS-0099
title: Few-Shot Prompting
slug: few-shot-prompting
description: "Few-shot prompting shows an AI a few examples before asking it to do the task. Learn why examples help and see a simple example."
category: ai
topics: [few-shot-prompting, ai, prompt]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Few-Shot Prompting
shortDefinition: "Showing an AI a few examples before asking it to do the same kind of task."
related: [prompt, zero-shot-prompting, chain-of-thought, system-prompt]
faq:
  - q: "How many examples should I give?"
    a: "Two to five is usually enough. More examples help for hard formats, but they use up the context window and cost more."
  - q: "Are few-shot examples better than a long instruction?"
    a: "Often yes. An example shows the exact style and format, which is clearer than describing it in words."
---

## What it means

Few-shot prompting means showing an AI a few examples before asking it to do the same kind of task. You give two or three input and output pairs, then your real question. The model copies the pattern from the examples.

Examples are powerful because they show the exact format, style, and level of detail you want. A long written rule can be unclear, but one good example makes the job obvious.

Few-shot prompting costs more than zero-shot, because the examples use up space in the context window. Use it when the task has a strict format, a special style, or a rule the model has not seen before.

## Example

A teacher wants quiz questions in a fixed style. She shows the AI two examples: "Q: What is the capital of France? A: Paris." and "Q: What is 7 plus 8? A: 15." Then she asks for a new question about the moon. The AI follows the same short style and writes: "Q: What planet is closest to the sun? A: Mercury.

## Common confusion

People mix few-shot prompting up with fine-tuning. Few-shot prompting only adds a few examples to your message, and the model itself does not change. Fine-tuning trains the model more and changes it. Few-shot is quick and free, while fine-tuning takes time and data.

## Learn more

To go further with prompt writing, take {{link:CRS-0021}}.

## Related terms

- {{link:GLS-0076}}
- {{link:GLS-0098}}
- {{link:GLS-0100}}
- {{link:GLS-0097}}
