---
id: PRM-0033
title: Quiz me on a topic and explain my mistakes
slug: quiz-me-on-a-topic-and-explain-my-mistakes
description: "Take a quiz on any topic at your level, one question at a time, with simple explanations of your mistakes and a score at the end."
category: study-and-learning
topics: [learning, quizzes, study]
entities: [chatgpt, claude, gemini]
priority: P1
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
promptText: "Quiz me on [topic] at [level] level. Ask me [number of questions] questions, one at a time, and wait for my answer after each one. When I answer, tell me if I am right or wrong, explain my mistakes in simple words, and keep score. Start with the first question only."
worksWith: [chatgpt, claude, gemini]
variables: [topic, level, number of questions]
faq:
  - q: "What do I put in place of [topic]?"
    a: "Write the subject you want to be tested on, for example 'the water cycle' or 'basic French verbs'. A narrow topic gives a fairer quiz."
  - q: "Can I use this prompt with a free AI chat tool?"
    a: "Yes. It works with the free plans of ChatGPT, Claude and Gemini. Paste the prompt, fill in the brackets, and send it."
  - q: "How do I set the level of the quiz?"
    a: "Replace [level] with your level, for example 'school', 'beginner' or 'university'. The questions will match that level in words and difficulty."
---

## Summary

This prompt turns the AI into a quiz partner. You give the topic, the level and how many questions you want. It asks one question at a time, waits for your answer, tells you if you are right or wrong, and explains your mistakes in simple words. It suits students who learn by testing themselves.

## The prompt

```
Quiz me on [topic] at [level] level.
Ask me [number of questions] questions, one at a time,
and wait for my answer after each one.
When I answer, tell me if I am right or wrong,
explain my mistakes in simple words, and keep score.
Start with the first question only.
```

## When to use

- You want to test yourself before an exam.
- You learn best by answering questions, not reading notes.
- You want to find out which parts of a topic you still miss.
- You need a quick quiz on a small topic.

## How to adapt

Replace [topic] with what you want to be tested on, for example "the water cycle". Replace [level] with your level, for example "school". Replace [number of questions] with a small number, for example 5.

## Example in

```
Quiz me on the water cycle at school level.
Ask me 5 questions, one at a time,
and wait for my answer after each one.
When I answer, tell me if I am right or wrong,
explain my mistakes in simple words, and keep score.
Start with the first question only.
```

## Example out

Question 1 of 5. What is the name of the process when water from lakes and seas turns into vapour and rises into the air? Please answer, and I will tell you if you are right. If you say 'condensation', I will explain that condensation is the opposite step, when vapour cools and turns back into water drops. Evaporation is the right word here. Your score so far: 0 out of 0. Ready for your answer.

## Why it works

The prompt makes the model ask one question at a time and wait, so you must answer before you see the next one. That is how a real quiz works, and it stops you from reading ahead. Explaining mistakes in simple words turns a wrong answer into a lesson. Keeping score adds a small goal to each round.

## Variations

**Multiple choice version.** Ask for four choices with each question. Use it when you are starting a topic and open questions feel too hard.

**Speed round version.** Ask for 10 short questions with one word answers. Use it when you want a fast check of facts before a test.

## When it fails

The model may ask a question that is too hard or too easy for your level. Say your level clearly, such as school or university, and ask it to adjust. If it asks all questions at once, repeat the line about one at a time.

## Works with

Works with ChatGPT, Claude and Gemini.
