---
id: PRM-0077
title: Generate quiz questions at three difficulty levels
slug: generate-quiz-questions-at-three-difficulty-levels
description: "Generate quiz questions on any topic at three levels, easy, medium and hard, each with the answer and a short explanation."
category: teaching-and-education
topics: [teaching, quizzes, assessment]
entities: [chatgpt, claude, gemini]
priority: P2
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
promptText: "Generate [number of questions] quiz questions on [topic] for [age group] students. Split them into three levels: easy, medium and hard. Give the correct answer after each question and add one short line that explains why it is correct. Keep the questions clear and fair. Mark the easy questions with E, the medium ones with M, and the hard ones with H. Reply with the quiz only, no extra explanation."
worksWith: [chatgpt, claude, gemini]
variables: [number of questions, topic, age group]
faq:
  - q: "What do I put in place of [number of questions]?"
    a: "Write a number that splits into three equal levels, for example 9 or 12. Three questions per level keeps the quiz balanced."
  - q: "Can I use this prompt with a free AI chat tool?"
    a: "Yes. It works with the free plans of ChatGPT, Claude and Gemini. Paste the prompt, fill in the brackets, and send it."
  - q: "How do I write the [age group]?"
    a: "Write the ages plainly, for example '11 to 12 year old'. The questions will match what those students can handle."
---

## Summary

This prompt builds a quiz on any topic at three difficulty levels. You give the number of questions, the topic and the age group. The AI splits them into easy, medium and hard, gives the correct answer after each question, and adds one short line that explains why it is correct.

## The prompt

```
Generate [number of questions] quiz questions on [topic] for
[age group] students. Split them into three levels: easy, medium
and hard. Give the correct answer after each question and add one
short line that explains why it is correct. Keep the questions
clear and fair. Mark the easy questions with E, the medium ones
with M, and the hard ones with H. Reply with the quiz only, no
extra explanation.
```

## When to use

- You need a quiz for a class and have the topic.
- You want questions for mixed ability students.
- You want the answers and reasons ready to mark.
- You need a quick test after a lesson.

## How to adapt

Replace [number of questions] with a number that splits into three, for example 9. Replace [topic] with the subject, for example "the solar system". Replace [age group] with the ages, for example "11 to 12 year old".

## Example in

```
Generate 9 quiz questions on the solar system for 11 to 12 year
old students. Split them into three levels: easy, medium and
hard. Give the correct answer after each question and add one
short line that explains why it is correct. Keep the questions
clear and fair. Mark the easy questions with E, the medium ones
with M, and the hard ones with H. Reply with the quiz only, no
extra explanation.
```

## Example out

Easy: Which planet is closest to the Sun? Mercury, because it orbits nearest to the Sun. Easy: What do we call the star at the centre of our solar system? The Sun, because all the planets orbit around it. Medium: Why does Mars look red? Its soil holds iron oxide, which is rusty red. Hard: Which planet has the shortest day? Jupiter, because it spins once in under 10 hours. Ask the rest in class and mark them together.

## Why it works

Three levels let one quiz serve a mixed class, so weak and strong students both get fair questions. The answer after each question means the teacher can mark without looking anything up. The short reason why each answer is correct turns marking into teaching. The E, M and H marks make the levels clear at a glance.

## Variations

**Multiple choice version.** Ask for four options after each question, with one correct answer. Use it when you need a quiz that students can mark fast.

**Homework version.** Ask for the answers on a separate page at the end, not after each question. Use it when students take the quiz home and you do not want the answers in front of them.

## When it fails

The prompt fails when the topic is too broad, because the questions then jump between unrelated facts. It also fails when the number does not split into three, because one level ends up with more questions than the others. In both cases, narrow the topic first and pick a number like 9 or 12.

## Works with

Works with ChatGPT, Claude and Gemini.
