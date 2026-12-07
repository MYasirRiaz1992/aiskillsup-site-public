---
id: PRM-0039
title: Generate practice questions with answers
slug: generate-practice-questions-with-answers
description: "Get practice questions with answers on any topic at your level, mixed easy and hard, each with a short one line explanation."
category: study-and-learning
topics: [learning, practice, questions]
entities: [chatgpt, claude, gemini]
priority: P1
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
promptText: "Generate [number of questions] practice questions with answers on [topic] at [level] level. Mix easy and hard questions, give the answer right after each question, and add a one line explanation for each answer. Number the questions. Reply with the questions only, no extra explanation."
worksWith: [chatgpt, claude, gemini]
variables: [number of questions, topic, level]
faq:
  - q: "What do I put in place of [topic]?"
    a: "Write the subject you want to practise, for example 'fractions' or 'the French Revolution'. A narrow topic gives better questions."
  - q: "Can I use this prompt with a free AI chat tool?"
    a: "Yes. It works with the free plans of ChatGPT, Claude and Gemini. Paste the prompt, fill in the brackets, and send it."
  - q: "How do I set the level of the questions?"
    a: "Replace [level] with your level, for example 'year 6', 'beginner' or 'university'. The questions will match that level in words and difficulty."
---

## Summary

This prompt makes practice questions with answers on any topic. You give the topic, how many questions you want and your level. The questions mix easy and hard ones, each answer comes right after its question, and each answer has a one line explanation. It suits students who revise by doing questions.

## The prompt

```
Generate [number of questions] practice questions with answers
on [topic] at [level] level.
Mix easy and hard questions, give the answer right after each question,
and add a one line explanation for each answer. Number the questions.
Reply with the questions only, no extra explanation.
```

## When to use

- You want to practise a topic before a test.
- You need questions that match your level.
- You want the answer and the reason right after each question.
- You revise best by doing, not by reading.

## How to adapt

Replace [number of questions] with a small number, for example 5. Replace [topic] with what you want to practise, for example "fractions". Replace [level] with your level, for example "year 6".

## Example in

```
Generate 5 practice questions with answers
on fractions at year 6 level.
Mix easy and hard questions, give the answer right after each question,
and add a one line explanation for each answer. Number the questions.
Reply with the questions only, no extra explanation.
```

## Example out

Question 1: What is 1 half plus 1 quarter? Answer: 3 quarters. Explanation: change 1 half to 2 quarters, then add. Question 2: Which is bigger, 2 thirds or 3 quarters? Answer: 3 quarters. Explanation: 3 quarters is 0.75, and 2 thirds is about 0.67. Question 3: What is 1 fifth of 25? Answer: 5. Explanation: divide 25 by 5. Question 4: Write 7 tenths as a decimal. Answer: 0.7. Explanation: tenths go one place after the point.

## Why it works

The prompt asks for a mix of easy and hard questions, so the set tests both recall and thought. The answer right after each question means you can check yourself at once. A one line explanation for each answer shows the reason, not just the result. Numbered questions are easy to work through in order.

## Variations

**No answers version.** Ask for the questions only, with the answers in a separate list at the end. Use it when you want to test yourself without seeing the answers too soon.

**Word problems version.** Ask for questions set as short stories from daily life. Use it when you want to practise using the topic, not just recalling facts.

## When it fails

The questions can be too easy or too hard if the level is vague. Name your level clearly, such as year 6 or university. If the answers are wrong, check one or two against your textbook and ask the model to fix the rest.

## Works with

Works with ChatGPT, Claude and Gemini.
