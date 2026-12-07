---
id: PRM-0051
title: Analyse a spreadsheet and summarise the main findings
slug: analyse-a-spreadsheet-and-summarise-the-main-findings
description: "Paste spreadsheet data and get the main findings first, with trends, surprises and errors spotted, plus one clear next step to take."
category: data-analysis
topics: [data, spreadsheets, analysis]
entities: [chatgpt, claude, gemini]
priority: P2
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
promptText: "Analyse this spreadsheet and summarise the main findings: [spreadsheet data] Focus on [focus area]. Give the 3 most important findings first, then list any trends, surprises or errors you spot. Use plain words and short bullet points. End with one clear suggestion for what to do next. Reply with the summary only."
worksWith: [chatgpt, claude, gemini]
variables: [spreadsheet data, focus area]
faq:
  - q: "What do I paste in place of [spreadsheet data]?"
    a: "Paste the rows you want analysed, with the column names on the first line. Even a small table of 4 or 5 rows works."
  - q: "Can I use this prompt with a free AI chat tool?"
    a: "Yes. It works with the free plans of ChatGPT, Claude and Gemini. Paste the prompt with your data and send it."
  - q: "What should I put for [focus area]?"
    a: "Write what you care about, for example 'monthly sales' or 'customer age'. The AI will look at that part of the data first."
---
## Summary

This prompt turns spreadsheet data into a short summary of the main findings. You paste the data and say what to focus on. The AI gives the three most important findings first, then trends, surprises and errors, and ends with one clear suggestion for what to do next.

## The prompt

```
Analyse this spreadsheet and summarise the main findings: [spreadsheet
data] Focus on [focus area]. Give the 3 most important findings first,
then list any trends, surprises or errors you spot. Use plain words and
short bullet points. End with one clear suggestion for what to do next.
Reply with the summary only.
```

## When to use

- You have a spreadsheet and need to know what it really says.
- You want the main findings without reading every row.
- You need a short summary to share with your team.
- You want to spot errors or surprises in your data.

## How to adapt

Replace [spreadsheet data] with your rows, pasted with the column names on the first line. Replace [focus area] with what matters, for example 'monthly sales'.

## Example in

```
Analyse this spreadsheet and summarise the main findings: Month, Sales.
Jan, 120. Feb, 140. Mar, 110. Apr, 180. Focus on monthly sales. Give the
3 most important findings first, then list any trends, surprises or
errors you spot. Use plain words and short bullet points. End with one
clear suggestion for what to do next. Reply with the summary only.
```

## Example out

Main findings: April had the highest sales at 180, up from 110 in March. Sales rose in February, fell in March, then jumped sharply in April. Trends: the overall direction is up, with one dip in March. Surprises: the April jump of 70 is the largest change in the table. Errors: none spotted. Next step: check what changed in April and repeat it in May.

## Why it works

The prompt tells the model what to do first, the three most important findings, and what to do last, one suggestion. The focus area stops the model from wandering across the whole sheet. Plain words and short bullets force the answer to stay readable for someone who did not make the sheet.

## Variations

**Errors only.** Ask only for errors and odd values, and skip the findings. Use this when you trust the numbers but need a quick check before you share them.

**One paragraph version.** Ask for the whole summary as one short paragraph with no bullets. Use this when the summary must go into an email or a message.

## When it fails

It fails when the data is pasted without labels, because the model cannot tell which column is which. It also fails when the focus area is too broad, such as "everything", because the findings turn vague. Paste the data with its headings and name one focus area.

## Works with

Works with ChatGPT, Claude and Gemini.
