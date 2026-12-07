---
id: PRM-0098
title: A template for constraining length, tone and format
slug: a-template-for-constraining-length-tone-and-format
description: "Set hard limits on length, tone and format in one template, so every answer comes back the right size, in the right voice and shape."
category: prompt-engineering-templates
topics: [prompt-engineering, constraints, templates]
entities: [chatgpt, claude, gemini]
priority: P1
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
promptText: "Do this task with these limits. Task: [task]. Length: no more than [length] words. Tone: [tone]. Format: [format]. Do not go over the length, keep the tone all the way through, and follow the format exactly. If a limit and the task clash, keep the limit and say so in one short line. Reply with the result only, no extra explanation."
worksWith: [chatgpt, claude, gemini]
variables: [task, length, tone, format]
faq:
  - q: "What do I put in place of [length]?"
    a: "Write a number of words, for example 50 or 100. Short limits force clear writing, so start small and raise the number if you need more."
  - q: "Can I use this prompt with a free AI chat tool?"
    a: "Yes. It works with the free plans of ChatGPT, Claude and Gemini. Paste the template with your task and limits and send it."
  - q: "How do I pick the tone?"
    a: "Replace [tone] with one word, for example friendly, formal or simple. The AI will keep that tone from the first word to the last."
---

## Summary

This template sets hard limits on length, tone and format in one place. You give the task and the three limits. The AI stays inside the word count, keeps the tone all the way through, and follows the format exactly. It suits posts, notes and any text that must fit a set size and voice.

## The prompt

```
Do this task with these limits.
Task: [task].
Length: no more than [length] words.
Tone: [tone].
Format: [format].
Do not go over the length, keep the tone all the way through,
and follow the format exactly.
If a limit and the task clash, keep the limit and say so
in one short line.
Reply with the result only, no extra explanation.
```

## When to use

- The text must fit a word limit.
- The tone must stay the same from start to end.
- The shape is fixed, like two paragraphs or a list.
- You reuse the same limits for many pieces of text.

## How to adapt

Replace [task] with what to do, for example "write a product note for a water bottle". Replace [length] with a number of words, for example 50. Replace [tone] with one word, for example friendly. Replace [format] with the shape, for example "two short paragraphs".

## Example in

```
Do this task with these limits.
Task: write a product note for a water bottle.
Length: no more than 50 words.
Tone: friendly.
Format: two short paragraphs.
Do not go over the length, keep the tone all the way through,
and follow the format exactly.
If a limit and the task clash, keep the limit and say so
in one short line.
Reply with the result only, no extra explanation.
```

## Example out

This bottle keeps your water cold for a full day, even in summer heat. It holds one litre, fits in a bag pocket, and never leaks. Made from strong steel, it is built to last for years of daily use. Take it to work, to the gym or on a walk, and enjoy cold water wherever you go. The note is 50 words long, friendly all the way through, and split into two short paragraphs exactly as asked.

## Why it works

The three limits are set in one place, so the model cannot forget one of them. A word count forces short, clear writing. The tone rule keeps the voice steady from the first word to the last. The format rule gives the text its shape before the model writes.

## Variations

**A strict length version.** Ask for a hard word count, not a limit, for example exactly 50 words. This works when the text must fit a box or a card.

**A tone only version.** Drop the length and format and set only the tone, with one example line in that tone. This works when you want a steady voice and the size does not matter.

## When it fails

The model can go over the word count when the task needs more words than the limit allows. Raise the limit a little or shorten the task. If the tone drifts halfway through, give the tone as a short phrase with an example, for example friendly, like talking to a neighbour.

## Works with

Works with ChatGPT, Claude and Gemini.
