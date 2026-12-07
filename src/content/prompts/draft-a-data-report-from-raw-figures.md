---
id: PRM-0055
title: Draft a data report from raw figures
slug: draft-a-data-report-from-raw-figures
description: "Paste raw figures and get a short report with a one sentence summary, a small table of key numbers, three findings and one recommendation."
category: data-analysis
topics: [data, reports, figures]
entities: [chatgpt, claude, gemini]
priority: P2
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
promptText: "Draft a short data report from these raw figures: [figures] The report is for [audience] and covers [period]. Start with a one sentence summary, then give the key numbers in a short table, then list 3 findings in plain words. End with one recommendation. Keep the whole report under [length] words. Reply with the report only."
worksWith: [chatgpt, claude, gemini]
variables: [figures, audience, period, length]
faq:
  - q: "What do I put in place of [figures]?"
    a: "Paste the figures with short labels, for example 'orders: 210, returns: 12, revenue: 45,000'. The AI will build the report from them."
  - q: "Can I use this prompt with a free AI chat tool?"
    a: "Yes. It works with the free plans of ChatGPT, Claude and Gemini. Paste the prompt with your figures and send it."
  - q: "How long should the report be?"
    a: "Replace [length] with a number such as 200. A short report stays readable, so start at 200 words and ask for more only if you need it."
---
## Summary

This prompt turns raw figures into a short data report. You paste the figures, say who it is for and what period it covers. The AI starts with a one sentence summary, gives the key numbers in a small table, lists three findings in plain words, and ends with one recommendation.

## The prompt

```
Draft a short data report from these raw figures: [figures] The report
is for [audience] and covers [period]. Start with a one sentence
summary, then give the key numbers in a short table, then list 3
findings in plain words. End with one recommendation. Keep the whole
report under [length] words. Reply with the report only.
```

## When to use

- You have raw figures and need a report to share.
- You need a weekly or monthly report in a set shape.
- You want the key numbers and the findings in one place.
- You need a report your manager can read in two minutes.

## How to adapt

Replace [figures] with the figures and labels, for example 'orders: 210, returns: 12, revenue: 45,000'. Replace [audience] with who reads it, for example 'my manager'. Replace [period] with the time it covers, for example 'June 2026'. Replace [length] with the word limit, for example 200.

## Example in

```
Draft a short data report from these raw figures: orders: 210, returns:
12, revenue: 45,000. The report is for my manager and covers June 2026.
Start with a one sentence summary, then give the key numbers in a short
table, then list 3 findings in plain words. End with one recommendation.
Keep the whole report under 200 words. Reply with the report only.
```

## Example out

Summary: June was a strong month, with 210 orders and 45,000 in revenue. Key numbers: orders 210, returns 12, revenue 45,000. Findings: orders rose compared with a normal month. Returns stayed low at 12 out of 210 orders, about 6 in 100. Revenue per order was steady. Recommendation: keep the same prices and offers in July, and watch returns to make sure they stay low.

## Why it works

The prompt fixes the shape of the report before the writing starts: one sentence summary, a small table, three findings, one recommendation. That shape keeps the report short and stops the model from padding it. The word limit and the audience line keep the tone right for the reader.

## Variations

**Table only.** Ask for the key numbers as a table with no findings. Use this when the reader knows the data and only needs the numbers in one place.

**Longer report.** Raise the word limit and ask for five findings instead of three. Use this when the report covers a full quarter and one page is not enough.

## When it fails

It fails when the figures are pasted without dates or labels, because the report cannot say what changed or when. It also fails when the audience is missing, because the tone may fit a manager or a customer but not both. Label the figures with the period they cover and name the reader.

## Works with

Works with ChatGPT, Claude and Gemini.
