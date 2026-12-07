---
id: TLS-1410
title: AI Quiz Generator
slug: ai-quiz-generator
description: "Turn your key facts into multiple choice quiz questions to test yourself, built with a simple template method in your browser, with no AI service."
category: ai-education-tools
topics: [quiz, study, revision, test, learning]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: ai-quiz-generator
faq:
  - q: "Does this tool use real AI?"
    a: "No. It is a template based quiz builder. It reads the facts you type, turns each one into a question, and takes the wrong options from your other facts. It does not call any AI service."
  - q: "How do I write my facts?"
    a: "Write one fact per line, in the form Term: definition. For example, write Photosynthesis: plants make food using sunlight. Each line needs a colon between the term and the definition."
  - q: "Why do I need at least 2 facts?"
    a: "Each question needs wrong options as well as the right answer, and the wrong options come from your other facts. With only 1 fact, there is nothing to use as a wrong option."
  - q: "How many options does each question have?"
    a: "Each question has up to 4 options: the right definition and up to 3 wrong ones taken from your other facts. The answer is shown under each question so you can check yourself."
  - q: "Does this tool keep or send my facts?"
    a: "No. Everything runs in your browser only. Your facts are never sent to a server, stored, or shared."
---

Testing yourself is one of the best ways to learn, and a quiz makes it easy. This tool turns the key facts you type into multiple choice questions, so you can check what you remember. It is a template based tool: it does not call any AI service, it does not write new facts, and it never sends your facts anywhere. It simply builds each question from one of your facts and takes the wrong options from your other facts.

## Try next

- {{link:TLS-0012}}
- {{link:TLS-0027}}

## How to use

Type your key facts into the big box, one fact per line, in the form Term: definition, for example Photosynthesis: plants make food using sunlight. Press Make quiz and read the questions under the buttons, each with 4 options and the answer shown below. Press Try an example to build a quiz from 4 facts about photosynthesis, or press Clear to start again. Press Copy result to copy the quiz, or Download result to save it as a text file. In the big box, Enter starts a new line and Ctrl plus Enter makes the quiz.

## The logic

The tool first splits your text into lines and reads each line at the first colon, taking the part before the colon as the term and the part after it as the definition. Lines without a colon are rejected with a plain message, and at least 2 facts are needed. For each fact, the tool makes one question that asks for the definition of that term. The options are the right definition plus up to 3 wrong options taken from the definitions of your other facts. The options are rotated so the right answer is not always in the same place, and the answer is shown under each question.

## Worked example

Press Try an example, which enters 4 facts: Photosynthesis: plants make food using sunlight, Mitochondria: the powerhouse of the cell, Chlorophyll: the green pigment in leaves that traps sunlight, and Glucose: the sugar plants make for energy. The tool makes 4 questions. The first question asks what photosynthesis is, and the correct answer, plants make food using sunlight, appears among the options, with the other 3 definitions as the wrong options. The answer is shown under the question, so you can check yourself at once.

## What the result means

Each question tests one fact you wrote, and the wrong options test whether you can tell the facts apart instead of just guessing. If you get a question wrong, that fact needs more revision: read it again, say it in your own words, and retake the quiz. The quiz only covers the facts you typed, so add more facts to cover more of the topic, and keep the definitions short and clear so the options stay easy to read.
