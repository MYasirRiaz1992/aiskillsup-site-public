---
id: PRM-0091
title: Write a workflow prompt that breaks a big task into steps
slug: write-a-workflow-prompt-that-breaks-a-big-task-into-steps
description: "Write a workflow prompt that breaks a big task into ordered steps, with the output of each step and a final output format."
category: ai-agents-and-automation
topics: [ai-agents, workflows, automation]
entities: [chatgpt, claude, gemini]
priority: P1
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
promptText: "Write a workflow prompt that breaks this big task into steps: [big task] Split it into [number of steps] steps, in order, and say what the output of each step should look like. The final output format is [output format]. Keep each step to one or two short lines. Say what to do if one step fails or gives a poor result. Reply with the workflow prompt only, no extra explanation."
worksWith: [chatgpt, claude, gemini]
variables: [big task, number of steps, output format]
faq:
  - q: "What do I put in place of [big task]?"
    a: "Write the task in a few words, for example 'plan and launch a small online shop'. The workflow will split that task only."
  - q: "Can I use this prompt with a free AI chat tool?"
    a: "Yes. It works with the free plans of ChatGPT, Claude and Gemini. Paste the prompt, fill in the brackets, and send it."
  - q: "How do I write the [output format]?"
    a: "Write the final shape you want, for example 'a checklist with dates' or 'a table'. Every step will feed into that format."
---

## Summary

This prompt writes a workflow prompt that breaks a big task into steps. You give the big task, the number of steps and the final output format. The AI splits the task into ordered steps, says what the output of each step should look like, and keeps each step to one or two short lines.

## The prompt

```
Write a workflow prompt that breaks this big task into steps:
[big task] Split it into [number of steps] steps, in order, and
say what the output of each step should look like. The final
output format is [output format]. Keep each step to one or two
short lines. Say what to do if one step fails or gives a poor
result. Reply with the workflow prompt only, no extra
explanation.
```

## When to use

- A task is too big to do in one go.
- You want an agent to work through steps in order.
- You need the output of each step in a set shape.
- You want a plan you can reuse for similar tasks.

## How to adapt

Replace [big task] with the task, for example "plan and launch a small online shop". Replace [number of steps] with a number, for example 6. Replace [output format] with the final shape, for example "a checklist with dates".

## Example in

```
Write a workflow prompt that breaks this big task into steps:
plan and launch a small online shop. Split it into 6 steps, in
order, and say what the output of each step should look like. The
final output format is a checklist with dates. Keep each step to
one or two short lines. Say what to do if one step fails or gives
a poor result. Reply with the workflow prompt only, no extra
explanation.
```

## Example out

Step 1: pick the shop name and the products to sell, output a one line name and a list of ten products. Step 2: set prices and check the cost of each item, output a price table. Step 3: write short product descriptions, output one paragraph per product. Step 4: build the shop pages and test the checkout, output a test report. Step 5: plan the launch post and email, output the post text and the email text. Step 6: launch the shop and list the first orders, output a checklist with dates for each step.

## Why it works

A big task is hard to hold in one go. Steps break it into small pieces that are easy to check. Naming the output of each step stops the model from drifting. The failure rule gives the model a plan when one step goes wrong.

## Variations

**A checklist version.** Ask for the final output as a checklist with a box to tick for each step. This works when you will do the steps yourself and want to track them.

**A two-person version.** Split the steps between two roles, for example a writer and an editor, and name who does each step. This works when a team shares the task.

## When it fails

The steps can be too big when the task is vague, like grow my business. Split the task first into one clear goal, for example plan and launch a small online shop. If the steps overlap, ask the model to make each step use only the output of the step before it.

## Works with

Works with ChatGPT, Claude and Gemini.
