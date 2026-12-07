---
id: GLS-0098
title: Zero-Shot Prompting
slug: zero-shot-prompting
description: "Zero-shot prompting asks an AI to do a task with no examples at all. Learn when it works, when it fails, and see a simple example."
category: ai
topics: [zero-shot-prompting, ai, prompt]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Zero-Shot Prompting
shortDefinition: "Asking an AI to do a task with no examples, using only the instruction itself."
related: [prompt, few-shot-prompting, chain-of-thought, system-prompt]
faq:
  - q: "When does zero-shot prompting work well?"
    a: "For common tasks the model already knows, such as translating a sentence or sorting a short list. The instruction alone is enough."
  - q: "When does it fail?"
    a: "For rare tasks, special formats, or new rules the model has never seen. A few examples usually fix that."
---

## What it means

Zero-shot prompting means asking an AI to do a task with no examples at all. You give only the instruction, and the model must work out what to do from the instruction alone.

It works because large models have seen so many tasks in training that they already know how most jobs look. Ask for a translation, a summary, or a short poem, and the model can do it at once, with no examples.

Zero-shot prompting is fast and simple, but it can fail on unusual tasks, strict formats, or new rules. When the first answer is wrong, adding one or two examples often fixes it, which is called few-shot prompting.

## Example

A teacher asks an AI: "Sort these five fruits by sweetness: lemon, mango, apple, grape, banana." No examples are given. The model sorts them at once, because it already knows how sweet each fruit is. That is zero-shot prompting.

## Common confusion

People mix zero-shot prompting up with guessing. It is not guessing. Zero-shot means you ask the model to do a task without giving any examples first. The model uses what it learned in training to work out the answer, which works well for simple tasks and less well for unusual ones.

## Learn more

To go further with prompt writing, take {{link:CRS-0021}}.

## Related terms

- {{link:GLS-0076}}
- {{link:GLS-0099}}
- {{link:GLS-0100}}
- {{link:GLS-0097}}
