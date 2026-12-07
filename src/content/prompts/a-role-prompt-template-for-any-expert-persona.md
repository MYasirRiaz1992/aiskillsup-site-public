---
id: PRM-0094
title: A role prompt template for any expert persona
slug: a-role-prompt-template-for-any-expert-persona
description: "A reusable role template that turns the AI into any expert you need, with a clear task, audience and tone, ready to copy and fill in."
category: prompt-engineering-templates
topics: [prompt-engineering, role-prompts, templates]
entities: [chatgpt, claude, gemini]
priority: P1
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
promptText: "Act as [role]. Your task is [task] for [audience]. Use the knowledge and the tone of that role, explain your steps briefly, and give a clear answer that a [audience] can use at once. If you need more detail, ask one short question first. Keep the answer short, plain and easy to follow. Reply with the answer only, no extra explanation."
worksWith: [chatgpt, claude, gemini]
variables: [role, task, audience]
faq:
  - q: "What do I put in place of [role]?"
    a: "Name the expert you need, for example 'an experienced gardener' or 'a patient maths teacher'. Be specific so the tone and knowledge match."
  - q: "Can I use this prompt with a free AI chat tool?"
    a: "Yes. It works with the free plans of ChatGPT, Claude and Gemini. Paste the template with your role, task and audience and send it."
  - q: "How do I change the audience?"
    a: "Replace [audience] with who will use the answer, for example 'a beginner' or 'a small shop owner'. The words and detail will fit that reader."
---

## Summary

This template turns the AI into any expert you need. You name the role, the task and the audience. The AI answers with that expert knowledge and tone, explains its steps briefly, and gives an answer the reader can use at once. It suits learning, planning and any job where an expert view helps.

## The prompt

```
Act as [role].
Your task is [task] for [audience].
Use the knowledge and the tone of that role, explain your steps
briefly, and give a clear answer that a [audience] can use at once.
If you need more detail, ask one short question first.
Keep the answer short, plain and easy to follow.
Reply with the answer only, no extra explanation.
```

## When to use

- You want an answer from one clear expert point of view.
- You are learning a new topic and need simple expert words.
- You need advice that fits a set audience.
- You reuse the same expert role for many tasks.

## How to adapt

Replace [role] with the expert you need, for example "an experienced gardener". Replace [task] with what you want, for example "explain how to grow tomatoes in pots". Replace [audience] with who will use it, for example "a beginner".

## Example in

```
Act as an experienced gardener.
Your task is explain how to grow tomatoes in pots for a beginner.
Use the knowledge and the tone of that role, explain your steps
briefly, and give a clear answer that a beginner can use at once.
If you need more detail, ask one short question first.
Keep the answer short, plain and easy to follow.
Reply with the answer only, no extra explanation.
```

## Example out

As an experienced gardener, here is how to grow tomatoes in pots. First, pick a pot at least 30 cm wide with holes at the bottom. Fill it with rich soil and plant one young tomato plant deep, up to its first leaves. Put the pot in full sun and water it every morning. Add a stick for support as it grows. Feed it once a week and pick the fruit when it turns fully red. That is all a beginner needs for a first crop.

## Why it works

A role gives the model a clear voice and a set of facts to use. The audience line sets the level of the words. Asking one question first stops the model from guessing when a detail is missing. The short answer rule keeps the result easy to use.

## Variations

**A strict expert version.** Add a rule that the role must say when a question is outside its field. This works when wrong advice is costly, like health or money topics.

**A teacher version.** Ask the role to explain with one example and then ask you one question to test you. This works when you want to learn, not just get an answer.

## When it fails

The answer can sound like a generic expert when the role is too broad, like a teacher. Name a narrow role instead, for example a patient maths teacher for ten year olds. If the model asks too many questions, change the rule to ask at most one question, then answer.

## Works with

Works with ChatGPT, Claude and Gemini.
