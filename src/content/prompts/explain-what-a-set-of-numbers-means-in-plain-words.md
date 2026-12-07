---
id: PRM-0054
title: Explain what a set of numbers means in plain words
slug: explain-what-a-set-of-numbers-means-in-plain-words
description: "Paste numbers and get them explained in plain words for your audience, with one simple comparison and one sentence on what matters most."
category: data-analysis
topics: [data, numbers, plain-english]
entities: [chatgpt, claude, gemini]
priority: P2
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
promptText: "Explain what these numbers mean in plain words: [numbers] The audience is [audience] and they need to understand [what they need to know]. Use short sentences, no jargon, and one simple comparison to make the scale clear. End with one sentence that says what matters most. Reply with the explanation only."
worksWith: [chatgpt, claude, gemini]
variables: [numbers, audience, what they need to know]
faq:
  - q: "What do I put in place of [numbers]?"
    a: "Paste the numbers with short labels, for example 'visitors: 1,200 in January, 3,600 in June'. Labels help the AI explain them."
  - q: "Can I use this prompt with a free AI chat tool?"
    a: "Yes. It works with the free plans of ChatGPT, Claude and Gemini. Paste the prompt with your numbers and send it."
  - q: "How do I say what the audience needs?"
    a: "Replace [what they need to know] with the point, for example 'whether the blog is growing'. The explanation will lead to that answer."
---
## Summary

This prompt explains a set of numbers in plain words. You paste the numbers, say who will read it and what they need to understand. The AI uses short sentences, no jargon and one simple comparison, and ends with one sentence on what matters most.

## The prompt

```
Explain what these numbers mean in plain words: [numbers] The audience
is [audience] and they need to understand [what they need to know]. Use
short sentences, no jargon, and one simple comparison to make the scale
clear. End with one sentence that says what matters most. Reply with the
explanation only.
```

## When to use

- You need to explain numbers to people who do not work with data.
- You are writing a report for a client or a manager.
- You want to turn a table of figures into a short story.
- You need to say what the numbers mean, not just list them.

## How to adapt

Replace [numbers] with the figures and short labels, for example 'visitors: 1,200 in January, 3,600 in June'. Replace [audience] with who reads it, for example 'my manager'. Replace [what they need to know] with the point, for example 'whether the blog is growing'.

## Example in

```
Explain what these numbers mean in plain words: visitors: 1,200 in
January, 3,600 in June. The audience is my manager and they need to
understand whether the blog is growing. Use short sentences, no jargon,
and one simple comparison to make the scale clear. End with one sentence
that says what matters most. Reply with the explanation only.
```

## Example out

The blog is growing fast. In January it had 1,200 visitors. By June it had 3,600 visitors. That is three times as many in six months, like a small shop that now serves three times the customers. The growth was steady, not a one month spike. What matters most is that more people keep finding the blog each month, so the work is paying off.

## Why it works

The prompt names the audience and what they need to know, so the model writes for a real reader. The ban on jargon and the one simple comparison turn a bare number into a picture the reader can hold. The last line forces the answer to end on what matters most, not on more numbers.

## Variations

**Shorter version for a message.** Ask for the explanation in three short sentences. Use this when the answer must fit in a chat message or a caption.

**For a child.** Ask for the explanation in words a ten year old would know. Use this when the audience has no background in the topic at all.

## When it fails

It fails when the numbers arrive without labels or units, because the model has to guess what they count. It also fails when "what they need to know" is left out, because the explanation drifts into facts nobody asked for. Label every number and name the one thing the reader must take away.

## Works with

Works with ChatGPT, Claude and Gemini.
