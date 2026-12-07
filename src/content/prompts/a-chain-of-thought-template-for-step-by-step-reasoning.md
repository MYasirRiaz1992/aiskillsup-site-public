---
id: PRM-0096
title: A chain-of-thought template for step-by-step reasoning
slug: a-chain-of-thought-template-for-step-by-step-reasoning
description: "A step-by-step reasoning template that makes the AI show its work, check each step, and give a clear final answer you can follow."
category: prompt-engineering-templates
topics: [prompt-engineering, reasoning, templates]
entities: [chatgpt, claude, gemini]
priority: P1
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
promptText: "Solve this step by step. Problem: [problem]. Work through it in [number] steps, show each step on its own line, and check the step before you move on. At the end, give the final answer clearly. Keep each step short and clear, and use simple words. If a step is unsure, say so and do not guess. Reply with the steps and the final answer only."
worksWith: [chatgpt, claude, gemini]
variables: [problem, number]
faq:
  - q: "What do I put in place of [problem]?"
    a: "Write the full problem, with all the numbers and facts, for example 'A shop sells 3 notebooks for 450 rupees. How much do 7 notebooks cost?'"
  - q: "Can I use this prompt with a free AI chat tool?"
    a: "Yes. It works with the free plans of ChatGPT, Claude and Gemini. Paste the template with your problem and send it."
  - q: "How many steps should I ask for?"
    a: "Ask for 3 to 5 steps for a normal problem. More steps help with hard problems, but too many make the answer long."
---

## Summary

This template makes the AI think out loud, one step at a time. You give the problem and the number of steps. The AI shows each step on its own line, checks it, and then gives a clear final answer. It suits maths, logic and any problem where you want to see how the answer was reached.

## The prompt

```
Solve this step by step.
Problem: [problem].
Work through it in [number] steps, show each step on its own line,
and check the step before you move on.
At the end, give the final answer clearly.
Keep each step short and clear, and use simple words.
If a step is unsure, say so and do not guess.
Reply with the steps and the final answer only.
```

## When to use

- A problem has more than one step.
- You want to see the working, not just the answer.
- A wrong step would spoil the whole result.
- You are learning and need to follow the method.

## How to adapt

Replace [problem] with the problem in full, for example "A shop sells 3 notebooks for 450 rupees. How much do 7 notebooks cost?" Replace [number] with how many steps you want, for example 4.

## Example in

```
Solve this step by step.
Problem: A shop sells 3 notebooks for 450 rupees.
How much do 7 notebooks cost?
Work through it in 4 steps, show each step on its own line,
and check the step before you move on.
At the end, give the final answer clearly.
Keep each step short and clear, and use simple words.
If a step is unsure, say so and do not guess.
Reply with the steps and the final answer only.
```

## Example out

Step 1: One notebook costs 450 divided by 3, which is 150 rupees. Step 2: Check: 150 times 3 is 450, so the price is right. Step 3: Seven notebooks cost 150 times 7, which is 1050 rupees. Step 4: Check: 1050 divided by 7 is 150, so the maths holds. Final answer: 7 notebooks cost 1050 rupees. Each step was checked before the next one began, so a mistake would have shown up early.

## Why it works

Showing each step makes the thinking visible. A mistake in step two is easy to spot before it spoils the final answer. The check rule forces the model to test each step as it goes. Short steps keep the working easy to follow.

## Variations

**A two way check.** Ask the model to solve the problem, then solve it a second way and compare the answers. This works when the answer must be right, like money or exam maths.

**A teach me version.** Ask the model to explain each step in one simple line, as if teaching a friend. This works when you want to learn the method, not just get the answer.

## When it fails

The model can still slip on a hard step and carry the error forward. Ask it to check each step with a simple test, for example multiplying back. If the steps are too long, lower the number of steps and ask for one line per step only.

## Works with

Works with ChatGPT, Claude and Gemini.
