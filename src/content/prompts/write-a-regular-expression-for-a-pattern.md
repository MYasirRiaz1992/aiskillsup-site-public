---
id: PRM-0018
title: Write a regular expression for a pattern
slug: write-a-regular-expression-for-a-pattern
description: "Describe a text pattern in plain words and get a regular expression for it, with each part explained and examples that match and do not match."
category: coding-and-development
topics: [coding, regex, patterns]
entities: [chatgpt, claude, github-copilot, cursor]
priority: P1
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
promptText: "Write a regular expression that matches this pattern: [pattern] Give the pattern for [tool or language] and explain each part in one short line. Then give 3 examples that match and 2 examples that do not match. Do not add extra rules beyond the pattern. Test the pattern in your head against the examples before you reply. Reply with the pattern, the explanation and the examples only, no extra explanation."
worksWith: [chatgpt, claude, github-copilot, cursor]
variables: [pattern, tool or language]
faq:
  - q: "What do I put in place of [pattern]?"
    a: "Describe the text pattern in plain words, for example a simple email address with letters, an at sign, and a dot. Do not write the regex yourself."
  - q: "Can I use this prompt with a free AI chat tool?"
    a: "Yes. It works with the free plans of ChatGPT, Claude, GitHub Copilot and Cursor. Paste the prompt with your code and send it."
  - q: "Can I use this for a phone number pattern?"
    a: "Yes. Describe the phone pattern in [pattern], for example a phone number with 11 digits starting with 03. The AI will build the pattern for it."
---

## Summary

This prompt writes a regular expression for a pattern you describe. You say what the text looks like and name the tool or language. The AI gives the pattern, explains each part, and shows examples that match and do not match. It suits developers who need patterns without memorising syntax.

## The prompt

```
Write a regular expression that matches this pattern: [pattern]
Give the pattern for [tool or language] and explain each part in
one short line. Then give 3 examples that match and 2 examples
that do not match. Do not add extra rules beyond the pattern.
Test the pattern in your head against the examples before you
reply. Reply with the pattern, the explanation and the examples
only, no extra explanation.
```

## When to use

- You need to check if text matches a pattern, such as an email.
- You want the pattern explained part by part.
- You need examples that match and examples that do not.
- You are learning regular expressions and want a simple start.

## How to adapt

Replace [pattern] with the text pattern in plain words, for example a simple email address with letters, an at sign, and a dot. Replace [tool or language] with where you will use it, for example Python.

## Example in

```
Write a regular expression that matches this pattern: a simple email
address with letters, an at sign, and a dot. Give the pattern for
Python and explain each part in one short line. Then give 3 examples
that match and 2 examples that do not match. Do not add extra rules
beyond the pattern. Test the pattern in your head against the examples
before you reply. Reply with the pattern, the explanation and the
examples only, no extra explanation.
```

## Example out

Pattern: ^[a-z]+@[a-z]+\.[a-z]+$ Each part: ^ means the start of the text, [a-z]+ means one or more small letters, @ is the at sign, \. is a real dot, and $ means the end of the text. Matches: ali@test.com, sara@mail.org, john@shop.net. Do not match: ali@test (no dot), ali@@test.com (two at signs). The pattern is simple and only allows small letters. It works in Python and most other tools.

## Why it works

Describing the pattern in plain words keeps you from writing the regex yourself. One line per part turns a hard string into small steps. Three matches and two non matches let you test the pattern at a glance. The rule against extra rules keeps the pattern tight.

## Variations

**Pattern for a date.** Describe a date pattern, for example "a date written as day, month and year with slashes". Use this when you need to check dates in text.

**Pattern that allows capitals.** Add the line "allow capital letters as well as small letters". Use this when your text mixes cases.

## When it fails

A pattern described in vague words gives a regex that matches too much or too little. If the examples do not fit, describe the pattern with one real example of the text. A very long pattern also fails, so split it into two shorter patterns.

## Works with

Works with ChatGPT, Claude, GitHub Copilot and Cursor.
