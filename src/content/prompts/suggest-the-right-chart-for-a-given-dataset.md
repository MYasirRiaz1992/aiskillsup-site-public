---
id: PRM-0052
title: Suggest the right chart for a given dataset
slug: suggest-the-right-chart-for-a-given-dataset
description: "Describe your dataset and the question it must answer, and get the right chart type, what goes on each axis, and one chart to avoid."
category: data-analysis
topics: [data, charts, visualisation]
entities: [chatgpt, claude, gemini]
priority: P2
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
promptText: "Suggest the right chart for this dataset: [dataset description] The chart must answer this question: [question]. Tell me the chart type, why it fits, what goes on each axis, and one chart type I should avoid for this data. Keep the answer short and plain. Reply with the suggestion only."
worksWith: [chatgpt, claude, gemini]
variables: [dataset description, question]
faq:
  - q: "What do I put in place of [dataset description]?"
    a: "Describe the data in one or two sentences, for example 'monthly sales for 4 products over 12 months'. The AI will match a chart to it."
  - q: "Can I use this prompt with a free AI chat tool?"
    a: "Yes. It works with the free plans of ChatGPT, Claude and Gemini. Paste the prompt with your dataset and send it."
  - q: "Why does it ask what to avoid?"
    a: "Some charts hide the answer, like a pie chart for change over time. Knowing what to avoid stops you from picking a chart that misleads."
---
## Summary

This prompt picks the right chart for your dataset. You describe the data and the question the chart must answer. The AI tells you the chart type, why it fits, what goes on each axis, and one chart type to avoid, in short plain words.

## The prompt

```
Suggest the right chart for this dataset: [dataset description] The
chart must answer this question: [question]. Tell me the chart type, why
it fits, what goes on each axis, and one chart type I should avoid for
this data. Keep the answer short and plain. Reply with the suggestion
only.
```

## When to use

- You have data but do not know which chart shows it best.
- You are making a report or a slide and need a chart that fits.
- You want to avoid a chart that hides the real story.
- You need to explain a choice of chart to your team.

## How to adapt

Replace [dataset description] with the data, for example 'monthly sales for 4 products over 12 months'. Replace [question] with what the chart must answer, for example 'which product grew fastest over the year'.

## Example in

```
Suggest the right chart for this dataset: monthly sales for 4 products
over 12 months. The chart must answer this question: which product grew
fastest over the year. Tell me the chart type, why it fits, what goes on
each axis, and one chart type I should avoid for this data. Keep the
answer short and plain. Reply with the suggestion only.
```

## Example out

Use a line chart. It fits because it shows change over time for each product on one picture. Put months on the horizontal axis and sales on the vertical axis, with one line per product. The steepest line shows the fastest growth. Avoid a pie chart: it shows one moment in time, not growth over a year, so it would hide the answer.

## Why it works

The prompt asks for one chart, one reason, the axes, and one chart to avoid. That shape forces a real choice instead of a list of options. The question in the prompt ties the chart to the answer you need, not to the data alone.

## Variations

**Two chart options.** Ask for two charts that both answer the question, with a short note on when each one wins. Use this when you are not sure which chart your readers will grasp faster.

**For a slide.** Ask for a chart that fits one slide and can be read from the back of a room. Use this when the chart must work in a talk, not in a report.

## When it fails

It fails when the dataset description is just numbers with no labels, because the model cannot tell what the numbers mean. It also fails when the question is vague, such as "show the data", because any chart would fit. Describe the columns and write the question as one clear sentence.

## Works with

Works with ChatGPT, Claude and Gemini.
