---
id: GLS-0100
title: Chain of Thought
slug: chain-of-thought
description: "Chain of thought prompting asks an AI to show its steps before the answer. Learn why step by step reasoning helps and see an example."
category: ai
topics: [chain-of-thought, ai, prompt]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Chain of Thought
shortDefinition: "A prompting method that asks an AI to show its reasoning step by step before the answer."
related: [prompt, zero-shot-prompting, few-shot-prompting, inference]
faq:
  - q: "Why ask for steps instead of just the answer?"
    a: "Steps force the model to work through the problem in order, which cuts mistakes on maths, logic, and multi part questions."
  - q: "Does chain of thought always help?"
    a: "No. For simple facts and short answers it adds little. It helps most on hard problems with several steps."
---

## What it means

Chain of thought is a prompting method that asks an AI to show its reasoning step by step before giving the final answer. Instead of jumping to the answer, the model writes each step out loud.

This helps because language models write one word at a time, and each step becomes part of the text the model can build on. A maths problem that is hard to solve in one jump becomes easy when split into small steps.

Chain of thought is often triggered by adding "think step by step" to the prompt. It works best on maths, logic, and problems with several parts. For simple facts, it adds little.

## Example

A student asks an AI: "A shop sells 3 notebooks for 150 rupees. How much do 7 notebooks cost?" With chain of thought, the AI writes: "One notebook costs 150 divided by 3, which is 50 rupees. Seven notebooks cost 7 times 50, which is 350 rupees." The steps make the answer easy to check.

## Common confusion

People mix chain-of-thought prompting up with the model thinking like a person. The model does not think. Chain-of-thought prompting asks it to write out its steps before the final answer. The written steps help it stay on track, but the model is still predicting likely words at each step.

## Learn more

To go deeper with advanced prompting, take {{link:CRS-0023}}.

## Related terms

- {{link:GLS-0076}}
- {{link:GLS-0098}}
- {{link:GLS-0099}}
- {{link:GLS-0087}}
