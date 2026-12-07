---
id: PRM-0053
title: Write a formula to clean messy data
slug: write-a-formula-to-clean-messy-data
description: "Describe messy data and the problem, and get a spreadsheet formula that cleans it, with a plain explanation of what each part does."
category: data-analysis
topics: [data, formulas, spreadsheets]
entities: [chatgpt, claude, gemini]
priority: P2
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
promptText: "Write a spreadsheet formula to clean this messy data: [messy data] The problem is [problem]. The data is in [cell range] and the clean result should look like [example result]. Give the formula, then explain in one short paragraph what each part does. Use plain words and no jargon. Reply with the formula and the explanation only."
worksWith: [chatgpt, claude, gemini]
variables: [messy data, problem, cell range, example result]
faq:
  - q: "What do I put in place of [messy data]?"
    a: "Paste a few example rows exactly as they look, for example 'ALI AHMED, ali@email.com, 0300 1234567'. The AI will see the mess."
  - q: "Can I use this prompt with a free AI chat tool?"
    a: "Yes. It works with the free plans of ChatGPT, Claude and Gemini. Paste the prompt with your data and send it."
  - q: "How do I say where the data is?"
    a: "Replace [cell range] with the cells, for example 'A2:A50'. The formula will then work when you paste it into your sheet."
---
## Summary

This prompt writes a spreadsheet formula that cleans messy data. You paste example rows, say what is wrong, and show what the clean result should look like. The AI gives the formula and explains each part in plain words, with no jargon.

## The prompt

```
Write a spreadsheet formula to clean this messy data: [messy data] The
problem is [problem]. The data is in [cell range] and the clean result
should look like [example result]. Give the formula, then explain in one
short paragraph what each part does. Use plain words and no jargon.
Reply with the formula and the explanation only.
```

## When to use

- Your data has extra spaces, wrong capitals or mixed formats.
- You need to clean a column before you can use it.
- You want a formula you can reuse on new rows.
- You do not know the formula and want it explained plainly.

## How to adapt

Replace [messy data] with a few example rows, pasted as they are. Replace [problem] with what is wrong, for example 'names are in all capitals and have extra spaces'. Replace [cell range] with the cells, for example 'A2:A50'. Replace [example result] with how one clean row should look, for example 'Ali Ahmed'.

## Example in

```
Write a spreadsheet formula to clean this messy data: ALI AHMED,
ali@email.com, 0300 1234567. The problem is names are in all capitals
and have extra spaces. The data is in A2:A50 and the clean result should
look like Ali Ahmed. Give the formula, then explain in one short
paragraph what each part does. Use plain words and no jargon. Reply with
the formula and the explanation only.
```

## Example out

Formula: =PROPER(TRIM(A2)). The TRIM part removes extra spaces from the start, the end and between words, so '  ALI   AHMED ' becomes 'ALI AHMED'. The PROPER part then changes the first letter of each word to a capital and the rest to small letters, so 'ALI AHMED' becomes 'Ali Ahmed'. Copy the formula down the column to clean every row.

## Why it works

The prompt gives the model the messy data, the exact problem, the cell range, and what the clean result should look like. With the target shape in front of it, the model can pick a formula that fits. The short plain explanation means you can check the formula instead of trusting it blind.

## Variations

**Formula only.** Ask for the formula alone, with no explanation. Use this when you already know the functions and just need the code.

**Step by step version.** Ask for a formula that works in stages across helper columns. Use this when one formula gets too long to read or fix.

## When it fails

It fails when the problem is described in words only, such as "the names are messy", without a sample of the mess. It also fails when the example result is missing, because the model guesses the target shape. Paste a few real rows and show one clean result.

## Works with

Works with ChatGPT, Claude and Gemini.
