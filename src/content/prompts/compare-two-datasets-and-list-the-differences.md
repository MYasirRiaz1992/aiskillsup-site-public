---
id: PRM-0057
title: Compare two datasets and list the differences
slug: compare-two-datasets-and-list-the-differences
description: "Paste two datasets and get a short table of the main differences, what stayed the same, and which one looks better for your goal."
category: data-analysis
topics: [data, comparison, datasets]
entities: [chatgpt, claude, gemini]
priority: P2
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
promptText: "Compare these two datasets and list the differences. Dataset A: [dataset A] Dataset B: [dataset B] Focus on [focus area]. Give a short table of the main differences, then list what stayed the same, then say in one sentence which dataset looks better for [goal] and why. Reply with the comparison only."
worksWith: [chatgpt, claude, gemini]
variables: [dataset A, dataset B, focus area, goal]
faq:
  - q: "What do I paste in place of [dataset A]?"
    a: "Paste the first dataset with short labels, for example 'Store A, June: sales 500, customers 120'. Keep it short and clear."
  - q: "Can I use this prompt with a free AI chat tool?"
    a: "Yes. It works with the free plans of ChatGPT, Claude and Gemini. Paste the prompt with both datasets and send it."
  - q: "How do I say what to focus on?"
    a: "Replace [focus area] with the part that matters, for example 'sales and customer numbers'. The table will focus on that."
---
## Summary

This prompt compares two datasets and lists the differences. You paste both datasets and say what to focus on. The AI gives a short table of the main differences, lists what stayed the same, and says in one sentence which dataset looks better for your goal and why.

## The prompt

```
Compare these two datasets and list the differences. Dataset A: [dataset
A] Dataset B: [dataset B] Focus on [focus area]. Give a short table of
the main differences, then list what stayed the same, then say in one
sentence which dataset looks better for [goal] and why. Reply with the
comparison only.
```

## When to use

- You need to compare two months, two stores or two products.
- You want the differences in a table, not a long paragraph.
- You need to say which option performed better and why.
- You want to check what changed and what stayed the same.

## How to adapt

Replace [dataset A] with the first dataset, for example 'Store A, June: sales 500, customers 120'. Replace [dataset B] with the second dataset, for example 'Store B, June: sales 420, customers 150'. Replace [focus area] with the focus, for example 'sales and customer numbers'. Replace [goal] with what you want, for example 'more sales per customer'.

## Example in

```
Compare these two datasets and list the differences. Dataset A: Store A,
June: sales 500, customers 120. Dataset B: Store B, June: sales 420,
customers 150. Focus on sales and customer numbers. Give a short table
of the main differences, then list what stayed the same, then say in one
sentence which dataset looks better for more sales per customer and why.
Reply with the comparison only.
```

## Example out

Differences: Store A had higher sales at 500 against 420, but Store B had more customers at 150 against 120. Store A sold about 4.2 per customer, while Store B sold 2.8 per customer. Same: both stores sold in June and both had over 100 customers. Store A looks better for more sales per customer, because each customer there spent more on average.

## Why it works

The prompt gives the model both datasets side by side and one focus area, so the comparison has a centre. The table of differences, the list of what stayed the same, and the one sentence verdict give the answer a clear shape. The goal line stops the model from judging on the wrong measure.

## Variations

**Differences only.** Ask only for the table of differences and skip the verdict. Use this when you will make the call yourself and only need the facts laid out.

**Per row version.** Ask for the comparison row by row, with the winner of each row named. Use this when the datasets are long and a single verdict hides too much.

## When it fails

It fails when the two datasets use different units or different periods, because the numbers cannot be compared fairly. It also fails when the goal is missing, because "better" has no meaning without it. Check the units and the dates match, and name the goal in one line.

## Works with

Works with ChatGPT, Claude and Gemini.
