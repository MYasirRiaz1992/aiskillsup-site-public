---
id: PRM-0014
title: Review code and suggest improvements
slug: review-code-and-suggest-improvements
description: "Send any code for review and get a list of problems plus an improved version, with every change small and explained in plain words."
category: coding-and-development
topics: [coding, review, quality]
entities: [chatgpt, claude, github-copilot, cursor]
priority: P1
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
promptText: "Review this code and suggest improvements: [code] The code is written in [language] and its purpose is [purpose]. Check for bugs, unclear names, repeated code and slow parts. List each problem in one line, then give the improved code in full. Keep changes small and explain each one in plain words. Reply with the review and the improved code only, no extra explanation."
worksWith: [chatgpt, claude, github-copilot, cursor]
variables: [code, language, purpose]
faq:
  - q: "What do I paste in place of [code]?"
    a: "Paste the code you want reviewed, exactly as it is written. One function or a short file at a time gives the sharpest review."
  - q: "Can I use this prompt with a free AI chat tool?"
    a: "Yes. It works with the free plans of ChatGPT, Claude, GitHub Copilot and Cursor. Paste the prompt with your code and send it."
  - q: "Should I paste a whole file or one function?"
    a: "Start with one function or a short file. Short code gives a sharper review, and you can review the next part after that."
---

## Summary

This prompt reviews code and suggests improvements. You paste the code, name the language and say what it is for. The AI checks for bugs, unclear names, repeated code and slow parts, then gives an improved version. It suits developers who want cleaner, safer code.

## The prompt

```
Review this code and suggest improvements: [code] The code is
written in [language] and its purpose is [purpose]. Check for
bugs, unclear names, repeated code and slow parts. List each
problem in one line, then give the improved code in full. Keep
changes small and explain each one in plain words. Reply with the
review and the improved code only, no extra explanation.
```

## When to use

- Your code works but looks messy and hard to read.
- You want a second view on names, repeats and slow parts.
- You are about to share code with a team.
- You want small, safe changes instead of a full rewrite.

## How to adapt

Replace [code] with the code you want reviewed, pasted as it is. Replace [language] with the language it is written in, for example Python. Replace [purpose] with what the code is for, for example find the average of a list of numbers.

## Example in

```
Review this code and suggest improvements:
def f(x):
    t = 0
    for i in x:
        t = t + i
    return t / len(x)
The code is written in Python and its purpose is find the average of
a list of numbers. Check for bugs, unclear names, repeated code and
slow parts. List each problem in one line, then give the improved code
in full. Keep changes small and explain each one in plain words. Reply
with the review and the improved code only, no extra explanation.
```

## Example out

Problems: 1. The name f says nothing about what the function does. 2. The variable t is unclear, and the loop builds the total by hand. 3. The code crashes on an empty list. Improved code: def average(numbers): if not numbers: return 0; return sum(numbers) / len(numbers). The new name says what it does, sum does the adding, and the empty list check stops the crash.

## Why it works

The prompt lists what to check, bugs, names, repeats and slow parts, so the review has a clear scope. One line per problem keeps the list easy to scan. Small changes are safer than a rewrite, so the code stays familiar. Plain words keep the review open to any reader.

## Variations

**Review for speed only.** Change the check list to "check only for slow parts". Use this when the code works but runs too slowly.

**Review for a beginner.** Add the line "explain each problem as if I am new to coding". Use this when you want to learn from the review.

## When it fails

A long file gives a shallow review, because the model cannot hold every line in mind. If the review misses obvious problems, send one function at a time. A purpose that is vague also fails, so say what the code must do in one clear line.

## Works with

Works with ChatGPT, Claude, GitHub Copilot and Cursor.
