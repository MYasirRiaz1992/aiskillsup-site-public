---
id: PRM-0062
title: Help me decide between two options with pros and cons
slug: help-me-decide-between-two-options-with-pros-and-cons
description: "Compare two options side by side with pros and cons, a score out of 10 for what matters most, and a clear recommendation with one reason."
category: productivity-and-daily-work
topics: [productivity, decisions, pros-cons]
entities: [chatgpt, claude, gemini]
priority: P2
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
promptText: "Help me decide between two options with pros and cons. Option A: [option A] Option B: [option B] What matters most to me is [priorities]. List the pros and cons of each option, give each one a score out of 10 for what matters most, and end with a clear recommendation and one reason for it. Reply with the comparison only."
worksWith: [chatgpt, claude, gemini]
variables: [option A, option B, priorities]
faq:
  - q: "What do I put in place of [option A]?"
    a: "Write the first choice in a few words, for example 'buy a new laptop'. The AI will list its pros and cons."
  - q: "Can I use this prompt with a free AI chat tool?"
    a: "Yes. It works with the free plans of ChatGPT, Claude and Gemini. Paste the prompt with your two options and send it."
  - q: "How do I say what matters most?"
    a: "Replace [priorities] with what counts, for example 'low cost and long battery life'. The scores will follow those priorities."
---
## Summary

This prompt helps you decide between two options. You give both options and say what matters most to you. The AI lists the pros and cons of each, gives each one a score out of ten for what matters most, and ends with a clear recommendation and one reason for it.

## The prompt

```
Help me decide between two options with pros and cons. Option A: [option
A] Option B: [option B] What matters most to me is [priorities]. List
the pros and cons of each option, give each one a score out of 10 for
what matters most, and end with a clear recommendation and one reason
for it. Reply with the comparison only.
```

## When to use

- You are stuck between two choices and need a clear view.
- You want to compare two products, jobs or plans side by side.
- You need to explain a decision to someone else.
- You want a simple score instead of a long debate.

## How to adapt

Replace [option A] with the first choice, for example 'buy a new laptop'. Replace [option B] with the second choice, for example 'repair the old laptop'. Replace [priorities] with what matters, for example 'low cost and long battery life'.

## Example in

```
Help me decide between two options with pros and cons. Option A: buy a
new laptop. Option B: repair the old laptop. What matters most to me is
low cost and long battery life. List the pros and cons of each option,
give each one a score out of 10 for what matters most, and end with a
clear recommendation and one reason for it. Reply with the comparison
only.
```

## Example out

Option A, buy a new laptop. Pros: new battery lasts all day, faster, under warranty. Cons: costs more, takes time to set up. Score: 8 out of 10. Option B, repair the old laptop. Pros: cheaper now, no set up needed. Cons: battery still weak, may break again soon. Score: 5 out of 10. Recommendation: buy a new laptop, because long battery life matters most and only a new battery gives it.

## Why it works

The prompt asks for pros and cons, then a score, then a recommendation. The score forces the model to weigh each option against your priorities instead of listing facts. The one reason at the end keeps the recommendation honest and easy to check.

## Variations

**No scores.** Ask for the pros and cons only, with no scores and no recommendation. Use this when you want to weigh the choice yourself and only need the facts laid out.

**Cost only.** Ask for the comparison to weigh cost alone. Use this when the budget is the one thing that decides the choice.

## When it fails

It fails when the priorities are missing or vague, such as "the best one", because the scores have nothing to measure against. It also fails when the options are described in one word each, because the model fills the gaps with guesses. Write the priorities as two or three clear words and describe each option in a full sentence.

## Works with

Works with ChatGPT, Claude and Gemini.
