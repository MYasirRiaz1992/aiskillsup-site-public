---
id: PRM-0092
title: Write a prompt that makes an AI check its own work
slug: write-a-prompt-that-makes-an-ai-check-its-own-work
description: "Make the AI read its own answer again, find its mistakes and fix them before you see it, so you get a checked answer you can trust."
category: ai-agents-and-automation
topics: [ai-agents, self-check, quality]
entities: [chatgpt, claude, gemini]
priority: P1
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
promptText: "Check your own work before you answer. First, write your answer to [task]. Then read it again and check it against these points: [checks]. Mark every mistake you find, fix it, and explain each fix in one short sentence. If a fact is unsure, say so and do not guess. Reply with the checked answer first, then a short list of the fixes you made."
worksWith: [chatgpt, claude, gemini]
variables: [task, checks]
faq:
  - q: "What do I put in place of [task]?"
    a: "Write what you want the AI to do, for example 'a short email to a client about a delayed delivery'. The clearer the task, the better the check."
  - q: "Can I use this prompt with a free AI chat tool?"
    a: "Yes. It works with the free plans of ChatGPT, Claude and Gemini. Paste the prompt with your task and checks and send it."
  - q: "What should I put for [checks]?"
    a: "List the points that matter most, for example 'correct dates, polite tone, clear next step'. Short checks give the clearest fixes."
---

## Summary

This prompt makes the AI check its own work before it answers you. You give the task and the points to check. The AI writes its answer, reads it again, marks every mistake, fixes it and explains each fix. It suits anyone who wants a checked answer they can trust, from students to office workers.

## The prompt

```
Check your own work before you answer.
First, write your answer to [task].
Then read it again and check it against these points: [checks].
Mark every mistake you find, fix it, and explain each fix
in one short sentence. If a fact is unsure, say so and do not guess.
Reply with the checked answer first, then a short list
of the fixes you made.
```

## When to use

- You need an answer you can trust without checking it yourself.
- The task has facts, dates or numbers that must be right.
- You are writing something formal, like a report or an email.
- You want the AI to show what it fixed, not hide its mistakes.

## How to adapt

Replace [task] with what you want done, for example "a short email to a client about a delayed delivery". Replace [checks] with the points that matter, for example "correct dates, polite tone, clear next step".

## Example in

```
Check your own work before you answer.
First, write your answer to a short email to a client
about a delayed delivery.
Then read it again and check it against these points:
correct dates, polite tone, clear next step.
Mark every mistake you find, fix it, and explain each fix
in one short sentence. If a fact is unsure, say so and do not guess.
Reply with the checked answer first, then a short list
of the fixes you made.
```

## Example out

Checked answer: Dear Mr. Khan, thank you for your order. Your delivery will arrive on Friday 12 December, two days later than planned, and we are sorry for the wait. Your order will reach you before noon, and you can track it with the link below. Fixes made: 1. Changed the date from 10 December to 12 December, the correct day. 2. Added the delivery time, before noon. 3. Made the tone more polite by adding an apology. All facts were checked against your order.

## Why it works

The model writes first and checks second, so the check has real text to work on. Your checks list tells it what matters most. Asking it to mark each fix makes the check visible, so you can see what changed. The no guessing rule stops it from hiding a weak fact.

## Variations

**A strict fact check.** Ask the model to check only facts and dates, and to mark each one with its source. This works when the text must be true, like a report or a news note.

**A tone check.** Ask the model to check only the tone and the length, and to rewrite any line that breaks them. This works when the facts are yours and only the words need polish.

## When it fails

The model can miss its own mistakes when the answer is long. Ask it to check one short part at a time instead of the whole text. If it claims a fact is true without a source, ask it to remove the fact and write NEED DETAIL in its place.

## Works with

Works with ChatGPT, Claude and Gemini.
