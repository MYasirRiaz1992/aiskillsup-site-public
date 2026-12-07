---
id: PRM-0056
title: Find patterns and outliers in a table of data
slug: find-patterns-and-outliers-in-a-table-of-data
description: "Paste a table and get the patterns listed with the numbers that prove them, plus any outliers and why each one stands out, in short bullets."
category: data-analysis
topics: [data, patterns, tables]
entities: [chatgpt, claude, gemini]
priority: P2
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
promptText: "Find patterns and outliers in this table of data: [table data] Look for [what to look for]. List each pattern you find with the numbers that prove it, then list any outliers and say why each one stands out. Use short bullet points and plain words. Reply with the findings only."
worksWith: [chatgpt, claude, gemini]
variables: [table data, what to look for]
faq:
  - q: "What do I paste in place of [table data]?"
    a: "Paste the table with the column names on the first line, for example 'Day, Sales: Mon, 40. Tue, 45.' A small table works fine."
  - q: "Can I use this prompt with a free AI chat tool?"
    a: "Yes. It works with the free plans of ChatGPT, Claude and Gemini. Paste the prompt with your table and send it."
  - q: "What should I put for [what to look for]?"
    a: "Write what you care about, for example 'daily sales patterns and unusual days'. The AI will look for that first."
---
## Summary

This prompt finds patterns and outliers in a table of data. You paste the table and say what to look for. The AI lists each pattern with the numbers that prove it, then lists any outliers and says why each one stands out, in short bullet points and plain words.

## The prompt

```
Find patterns and outliers in this table of data: [table data] Look for
[what to look for]. List each pattern you find with the numbers that
prove it, then list any outliers and say why each one stands out. Use
short bullet points and plain words. Reply with the findings only.
```

## When to use

- You have a table and want to know what is really happening in it.
- You need to spot unusual rows before you trust the data.
- You want the patterns with the numbers that prove them.
- You need a quick check of sales, scores or survey answers.

## How to adapt

Replace [table data] with the table, pasted with the column names on the first line. Replace [what to look for] with the focus, for example 'daily sales patterns and unusual days'.

## Example in

```
Find patterns and outliers in this table of data: Day, Sales. Mon, 40.
Tue, 45. Wed, 42. Thu, 44. Fri, 120. Look for daily sales patterns and
unusual days. List each pattern you find with the numbers that prove it,
then list any outliers and say why each one stands out. Use short bullet
points and plain words. Reply with the findings only.
```

## Example out

Patterns: sales stayed between 40 and 45 from Monday to Thursday, which shows a steady weekday level. Sales rose slowly through the week, from 40 on Monday to 44 on Thursday. Outliers: Friday had 120 sales, about three times the weekday level. Friday stands out because it breaks the pattern of the other four days. Check what happened on Friday, such as a sale or a holiday.

## Why it works

The prompt asks for two separate lists, patterns first and outliers second, with the numbers that prove each one. That split stops the model from calling a normal day an outlier. The "what to look for" line points the model at the kind of pattern you care about, such as a weekly rise or a sudden drop.

## Variations

**Outliers only.** Ask only for the outliers and the reason each one stands out. Use this when you already know the pattern and only need the odd days flagged.

**One sentence per pattern.** Ask for each pattern as one short sentence with its numbers. Use this when the findings must fit in a note or a message.

## When it fails

It fails when the table has no dates or labels, because the model cannot tell which row is which day. It also fails when the data set is too small, such as three rows, because there is no pattern to find. Give at least a week of labelled rows before you ask for patterns.

## Works with

Works with ChatGPT, Claude and Gemini.
