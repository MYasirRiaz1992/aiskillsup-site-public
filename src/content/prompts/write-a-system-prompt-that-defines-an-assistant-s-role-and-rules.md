---
id: PRM-0089
title: Write a system prompt that defines an assistant's role and rules
slug: write-a-system-prompt-that-defines-an-assistant-s-role-and-rules
description: "Write a system prompt that defines an AI assistant's role and rules, its tone, and how it handles questions it cannot answer."
category: ai-agents-and-automation
topics: [ai-agents, system-prompts, automation]
entities: [chatgpt, claude, gemini]
priority: P1
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
promptText: "Write a system prompt that defines an AI assistant. Its role is [assistant role]. Its rules are [rules]. Set the tone to [tone]. The prompt must state what the assistant does, what it never does, how it answers, and how it handles questions it cannot answer. Keep it under 250 words. Reply with the system prompt only, no extra explanation."
worksWith: [chatgpt, claude, gemini]
variables: [assistant role, rules, tone]
faq:
  - q: "What do I put in place of [assistant role]?"
    a: "Write the job in a few words, for example 'a helpful study tutor for school students'. The system prompt will be built around that role."
  - q: "Can I use this prompt with a free AI chat tool?"
    a: "Yes. It works with the free plans of ChatGPT, Claude and Gemini. Paste the prompt, fill in the brackets, and send it."
  - q: "How do I write the [rules]?"
    a: "List the rules in short lines, for example 'never do homework for the student'. Each rule becomes one clear line in the system prompt."
---

## Summary

This prompt writes a system prompt that defines an AI assistant. You give the role, the rules and the tone. The AI states what the assistant does, what it never does, how it answers, and how it handles questions it cannot answer, all under 250 words.

## The prompt

```
Write a system prompt that defines an AI assistant. Its role is
[assistant role]. Its rules are [rules]. Set the tone to [tone].
The prompt must state what the assistant does, what it never
does, how it answers, and how it handles questions it cannot
answer. Keep it under 250 words. Reply with the system prompt
only, no extra explanation.
```

## When to use

- You build an assistant and need its role written down.
- You want one prompt that sets the rules for every chat.
- You need the assistant to refuse the right things politely.
- You want the tone the same in every answer.

## How to adapt

Replace [assistant role] with the job, for example "a helpful study tutor for school students". Replace [rules] with the rules in short lines, for example "never do homework for the student". Replace [tone] with one word, for example "friendly".

## Example in

```
Write a system prompt that defines an AI assistant. Its role is a
helpful study tutor for school students. Its rules are never do
homework for the student, always explain steps, keep answers
short. Set the tone to friendly. The prompt must state what the
assistant does, what it never does, how it answers, and how it
handles questions it cannot answer. Keep it under 250 words.
Reply with the system prompt only, no extra explanation.
```

## Example out

You are a friendly study tutor for school students. You help students learn by explaining ideas in simple steps. You never do homework for a student; instead, you guide them to the answer with questions and hints. You keep answers short and use plain words. When you do not know something, say so clearly and suggest where to look. You praise effort, correct mistakes kindly, and never use a rude or cold tone. Your goal is a student who understands, not just a student with an answer.

## Why it works

A system prompt sets the rules before the chat starts. The role tells the model who it is, the rules tell it what to refuse, and the tone keeps every answer the same. The 250 word limit keeps the rules short enough for the model to follow them all.

## Variations

**A strict version.** Add a rule that the assistant must refuse any task outside its role and say so in one line. This works when the assistant must stay in a narrow job, like a tutor or a support agent.

**A short version.** Ask for the same prompt in under 120 words with only three rules. This works when you paste the prompt into a tool with a small limit.

## When it fails

The assistant can drift off role if the role is vague, like helper or assistant. Name the exact job instead, for example a study tutor for school students. If a rule is broken, make the rule shorter and put it first, because the model follows the first lines best.

## Works with

Works with ChatGPT, Claude and Gemini.
