---
id: GLS-0096
title: Temperature
slug: temperature
description: "Temperature is a setting that controls how random or safe an AI answer is. Learn what low and high values do and see a simple example."
category: ai
topics: [temperature, ai, large-language-model]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Temperature
shortDefinition: "A setting that controls how random or predictable an AI model answers are."
related: [large-language-model, prompt, inference, hallucination]
faq:
  - q: "What temperature should I use for facts?"
    a: "Use a low value, near 0. That makes the model pick the most likely words, so answers stay steady and safe."
  - q: "What temperature should I use for ideas?"
    a: "Use a higher value, such as 0.8 or 1.0. That lets the model try less likely words, so ideas become more varied."
---

## What it means

Temperature is a setting that controls how random an AI model answers are. It is a number, usually from 0 to 2. It does not change the model. It changes how the model picks its next word.

At a low temperature, near 0, the model almost always picks the most likely next word. The answers are steady, safe, and nearly the same each time. At a high temperature, near 1 or above, the model sometimes picks less likely words. The answers become more varied and creative, but also more likely to be wrong.

Use low temperature for facts, code, and summaries. Use higher temperature for brainstorming, stories, and new ideas, where variety matters more than exactness.

## Example

A writer asks an AI for ten names for a new shop. With temperature set to 0, the model gives plain safe names, nearly the same each time. With temperature set to 1, it gives odd and fresh names, and the writer picks one she likes.

## Common confusion

People mix temperature up with accuracy. Temperature does not make a model smarter or more correct. It only changes how much the model varies its word choices. Low temperature gives steady, predictable answers, while high temperature gives varied, creative answers, but with more risk of mistakes.

## Learn more

To learn how large language models work inside, take {{link:CRS-0022}}.

## Related terms

- {{link:GLS-0074}}
- {{link:GLS-0076}}
- {{link:GLS-0087}}
- {{link:GLS-0079}}
