---
id: PRM-0099
title: A template for asking the model to ask clarifying questions first
slug: a-template-for-asking-the-model-to-ask-clarifying-questions-first
description: "Make the AI ask its questions first, before it starts, so it works with the facts it needs instead of guessing and giving a wrong answer."
category: prompt-engineering-templates
topics: [prompt-engineering, clarifying-questions, templates]
entities: [chatgpt, claude, gemini]
priority: P1
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
promptText: "Before you start, ask me the questions you need. My task is [task]. Ask up to [number] short questions, one per line, about the details that change the answer. Keep each question short, clear and easy to answer. Do not start the task yet and do not guess. Wait for my answers, then do the task. Reply with the questions only."
worksWith: [chatgpt, claude, gemini]
variables: [task, number]
faq:
  - q: "What do I put in place of [task]?"
    a: "Write what you want done, for example 'plan a birthday party for 20 people'. The task tells the AI what to ask about."
  - q: "Can I use this prompt with a free AI chat tool?"
    a: "Yes. It works with the free plans of ChatGPT, Claude and Gemini. Paste the template with your task and send it."
  - q: "How many questions should I allow?"
    a: "Allow 3 to 5 questions. Fewer can miss a key detail, and more than five makes the chat long before the work starts."
---

## Summary

This template makes the AI ask first and work second. You give the task and how many questions it may ask. The AI asks short questions about the details that change the answer, then waits for your replies. It suits plans, parties and any task where a wrong guess would spoil the result.

## The prompt

```
Before you start, ask me the questions you need.
My task is [task].
Ask up to [number] short questions, one per line,
about the details that change the answer.
Keep each question short, clear and easy to answer.
Do not start the task yet and do not guess.
Wait for my answers, then do the task.
Reply with the questions only.
```

## When to use

- The task depends on details only you know.
- A guess would waste time or give a wrong result.
- You want the AI to check before it starts.
- The task is big and the details change the plan.

## How to adapt

Replace [task] with what you want, for example "plan a birthday party for 20 people". Replace [number] with how many questions it may ask, for example 3.

## Example in

```
Before you start, ask me the questions you need.
My task is plan a birthday party for 20 people.
Ask up to 3 short questions, one per line,
about the details that change the answer.
Keep each question short, clear and easy to answer.
Do not start the task yet and do not guess.
Wait for my answers, then do the task.
Reply with the questions only.
```

## Example out

1. Where will the party be, at home or outside? 2. What is the budget for food and drinks? 3. Are there any food allergies I should know about? These three questions cover the details that change the plan the most: the place sets the size, the budget sets the food, and allergies set the menu. Once you answer them, the AI can plan the party without guessing, and the result will fit your real situation.

## Why it works

Questions come before the work, so the model starts with the facts it needs. Short questions are easy to answer fast. The wait rule stops the model from guessing while you reply. Three to five questions cover the details that change the answer most.

## Variations

**A single question version.** Ask for one question only, about the most important missing detail. This works when the task is small and you want to start fast.

**A questions with options version.** Ask the model to give two or three choices after each question. This works when you are unsure what the answer should be.

## When it fails

The model can ask questions you already answered in the task. Write the task with the facts you know, and the questions will focus on what is missing. If it asks too many questions, lower the number to three and say the questions must be about new details only.

## Works with

Works with ChatGPT, Claude and Gemini.
