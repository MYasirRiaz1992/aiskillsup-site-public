---
id: GLS-0097
title: System Prompt
slug: system-prompt
description: "A system prompt is the hidden instruction that sets how an AI behaves before you write. Learn what it controls and see a simple example."
category: ai
topics: [system-prompt, ai, prompt]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: System Prompt
shortDefinition: "A hidden instruction that sets how an AI behaves before the user writes anything."
related: [prompt, large-language-model, zero-shot-prompting, ai-agent]
faq:
  - q: "Can I see the system prompt of a chatbot?"
    a: "Usually not. It is set by the app maker and hidden from the user, so you only see its effect on the answers."
  - q: "What does a system prompt usually set?"
    a: "The role, the tone, the rules, and what the AI must never do, such as never giving medical advice or never revealing its instructions."
---

## What it means

A system prompt is a hidden instruction that sets how an AI behaves before the user writes anything. The app maker writes it, and the user never sees it. It sits above the user message and guides every answer.

A system prompt can set the role, such as "you are a friendly maths tutor". It can set the tone, the length, and the rules, such as never giving medical advice, never inventing prices, or always answering in simple English.

System prompts are how companies keep a chatbot on brand and safe. The user prompt asks for something, and the system prompt decides how the model is allowed to answer.

## Example

A shop sets the system prompt of its support chatbot to: "You are a polite helper for our shoe shop. Answer in short simple sentences. If you do not know the answer, say so and ask the user to email support." Every customer question is then answered in that style, with those rules.

## Common confusion

People mix a system prompt up with a normal prompt. A normal prompt is what you type in a chat. A system prompt is a hidden instruction set by the tool maker that tells the model its role and rules before you start. It shapes every answer, but you do not write it and usually cannot see it.

## Learn more

To go further with prompt writing, take {{link:CRS-0021}}.

## Related terms

- {{link:GLS-0076}}
- {{link:GLS-0074}}
- {{link:GLS-0098}}
- {{link:GLS-0084}}
