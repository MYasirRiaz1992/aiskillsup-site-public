---
id: PRM-0058
title: Turn survey results into a short summary
slug: turn-survey-results-into-a-short-summary
description: "Paste survey results and get a short summary with the top three findings first, any surprise, and one action to take from the results."
category: data-analysis
topics: [data, surveys, summaries]
entities: [chatgpt, claude, gemini]
priority: P2
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
promptText: "Turn these survey results into a short summary: [survey results] The survey had [number] responses and asked about [survey topic]. Give the top 3 findings first, then note any result that surprised you, then suggest one action based on the results. Use plain words and keep the summary under [length] words. Reply with the summary only."
worksWith: [chatgpt, claude, gemini]
variables: [survey results, number, survey topic, length]
faq:
  - q: "What do I paste in place of [survey results]?"
    a: "Paste the results with short labels, for example 'easy to use: 80 percent, too slow: 15 percent'. The AI will rank the findings."
  - q: "Can I use this prompt with a free AI chat tool?"
    a: "Yes. It works with the free plans of ChatGPT, Claude and Gemini. Paste the prompt with your results and send it."
  - q: "How long should the summary be?"
    a: "Replace [length] with a number such as 150. A short summary stays readable, so start at 150 words and ask for more only if you need it."
---
## Summary

This prompt turns survey results into a short summary. You paste the results, say how many people answered and what the survey asked about. The AI gives the top three findings first, notes any surprise, and suggests one action based on the results, in plain words.

## The prompt

```
Turn these survey results into a short summary: [survey results] The
survey had [number] responses and asked about [survey topic]. Give the
top 3 findings first, then note any result that surprised you, then
suggest one action based on the results. Use plain words and keep the
summary under [length] words. Reply with the summary only.
```

## When to use

- You ran a survey and need to share what it found.
- You want the main findings without reading every answer.
- You need one clear action from the survey results.
- You want a summary your team can read in one minute.

## How to adapt

Replace [survey results] with the results and labels, for example 'easy to use: 80 percent, too slow: 15 percent'. Replace [number] with the response count, for example 60. Replace [survey topic] with the subject, for example 'our new website'. Replace [length] with the word limit, for example 150.

## Example in

```
Turn these survey results into a short summary: easy to use: 80 percent,
too slow: 15 percent, hard to find prices: 25 percent. The survey had 60
responses and asked about our new website. Give the top 3 findings
first, then note any result that surprised you, then suggest one action
based on the results. Use plain words and keep the summary under 150
words. Reply with the summary only.
```

## Example out

Top findings: most people find the website easy to use, at 80 percent. One in four people find prices hard to find, at 25 percent. Slow loading bothers 15 percent. Surprise: prices are harder to find than speed, even though speed got more attention in the design. Action: make prices easy to find on every page before you work on speed, because more people struggle with prices.

## Why it works

The prompt fixes the order: top three findings, then the surprise, then one action. That order keeps the summary short and ends on what to do, not on more numbers. The number of responses and the topic give the model the scale it needs to judge what counts as a finding.

## Variations

**Findings only.** Ask only for the top three findings with their percentages. Use this when the summary goes into a slide and the action will be decided in the meeting.

**By group version.** Ask for the findings split by one group, such as new users and old users. Use this when the overall average hides a split in the answers.

## When it fails

It fails when the results are pasted as raw answers with no counts, because the model must guess what "most people" means. It also fails when the topic is missing, because a finding about price reads the same as a finding about speed. Give the results as counts or percentages and name the topic.

## Works with

Works with ChatGPT, Claude and Gemini.
