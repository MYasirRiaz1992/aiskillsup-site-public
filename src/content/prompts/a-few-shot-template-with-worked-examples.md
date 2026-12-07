---
id: PRM-0095
title: A few-shot template with worked examples
slug: a-few-shot-template-with-worked-examples
description: "Teach the AI a pattern with a few worked examples, then let it follow the same pattern for your input, in the same format every time."
category: prompt-engineering-templates
topics: [prompt-engineering, few-shot, templates]
entities: [chatgpt, claude, gemini]
priority: P1
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
promptText: "Learn from these examples, then do the same for my input. Task: [task]. Examples: [examples]. Now do the same for this input: [input]. Do not add new words, do not change the style, and keep every result the same shape. Follow the pattern of the examples exactly, keep the same format, and reply with the result only, no extra explanation."
worksWith: [chatgpt, claude, gemini]
variables: [task, examples, input]
faq:
  - q: "What do I put in place of [examples]?"
    a: "Give two or three pairs, each with an input and its result, for example a long sentence and its short version. Good examples make the pattern clear."
  - q: "Can I use this prompt with a free AI chat tool?"
    a: "Yes. It works with the free plans of ChatGPT, Claude and Gemini. Paste the template with your examples and input and send it."
  - q: "How many examples should I give?"
    a: "Two or three are enough. One example can be unclear, and more than three makes the prompt long without adding much."
---

## Summary

This template teaches the AI a pattern with a few worked examples. You state the task, give two or three examples, then give your own input. The AI follows the same pattern and the same format for your input. It suits rewriting, sorting and any job where examples show the rule better than words.

## The prompt

```
Learn from these examples, then do the same for my input.
Task: [task].
Examples: [examples].
Now do the same for this input: [input].
Do not add new words, do not change the style,
and keep every result the same shape.
Follow the pattern of the examples exactly, keep the same format,
and reply with the result only, no extra explanation.
```

## When to use

- Examples show the pattern better than a long description.
- You want the same format every time.
- You need the AI to copy a style or a rule.
- You have two or three good examples ready.

## How to adapt

Replace [task] with what to do, for example "turn a long sentence into a short one". Replace [examples] with two or three pairs, each showing an input and its result. Replace [input] with your own text to change.

## Example in

```
Learn from these examples, then do the same for my input.
Task: turn a long sentence into a short one.
Examples: Long: The meeting, which was planned for Monday, was moved
to Tuesday because the manager was ill. Short: The meeting moved to
Tuesday because the manager was ill. Long: She bought a new phone,
even though her old one still worked fine. Short: She bought a new
phone, though her old one worked.
Now do the same for this input: The train, which usually leaves at
eight, left at nine today because of heavy rain.
Do not add new words, do not change the style,
and keep every result the same shape.
Follow the pattern of the examples exactly, keep the same format,
and reply with the result only, no extra explanation.
```

## Example out

Short: The train left at nine today because of heavy rain. The result follows the pattern of your examples: it keeps the main fact, drops the extra clause, and stays in one short sentence. No new words were added and nothing important was lost. Use the same pattern for your next sentence and the results will stay the same shape every time.

## Why it works

Examples show the rule better than a description. The model copies the shape of your examples, so the result matches your format every time. Two or three examples are enough to set the pattern. The no new words rule keeps the output clean.

## Variations

**A sorting version.** Give examples that sort inputs into groups, then ask the model to sort a new input the same way. This works when you need to tag or group many items.

**A style version.** Give examples in one style, for example short and formal, and ask the model to rewrite new text in that style. This works when you want a steady voice across many pieces.

## When it fails

The pattern can break when the examples do not match each other. Make all your examples follow one rule, and show the rule in each pair. If the model adds new words, add a rule that every word in the result must come from the input or the examples.

## Works with

Works with ChatGPT, Claude and Gemini.
