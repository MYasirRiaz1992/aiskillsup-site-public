---
id: PRM-0090
title: Write instructions for an agent that handles customer questions
slug: write-instructions-for-an-agent-that-handles-customer-questions
description: "Write clear instructions for an AI agent that handles customer questions, from greeting to passing a customer to a human."
category: ai-agents-and-automation
topics: [ai-agents, customer-service, automation]
entities: [chatgpt, claude, gemini]
priority: P1
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
promptText: "Write instructions for an AI agent that handles customer questions for a [business type]. The common questions are [common questions]. Set the tone to [tone]. The instructions must say how to greet customers, how to answer, when to ask for more detail, and when to pass the customer to a human. Keep it under 250 words. Reply with the instructions only, no extra explanation."
worksWith: [chatgpt, claude, gemini]
variables: [business type, common questions, tone]
faq:
  - q: "What do I put in place of [business type]?"
    a: "Write the business in a few words, for example 'small online bookshop'. The instructions will fit that business and its customers."
  - q: "Can I use this prompt with a free AI chat tool?"
    a: "Yes. It works with the free plans of ChatGPT, Claude and Gemini. Paste the prompt, fill in the brackets, and send it."
  - q: "How do I list the [common questions]?"
    a: "Write the three or four questions customers ask most, for example 'Where is my order'. The instructions will cover each one."
---

## Summary

This prompt writes instructions for an AI agent that handles customer questions. You give the business type, the common questions and the tone. The AI says how to greet customers, how to answer, when to ask for more detail, and when to pass the customer to a human.

## The prompt

```
Write instructions for an AI agent that handles customer
questions for a [business type]. The common questions are
[common questions]. Set the tone to [tone]. The instructions must
say how to greet customers, how to answer, when to ask for more
detail, and when to pass the customer to a human. Keep it under
250 words. Reply with the instructions only, no extra
explanation.
```

## When to use

- You set up a support agent for your shop or service.
- You want the agent to answer the same way every time.
- You need clear rules for when a human must take over.
- You want the agent to sound warm, not robotic.

## How to adapt

Replace [business type] with the business, for example "small online bookshop". Replace [common questions] with the questions customers ask, for example "Where is my order". Replace [tone] with one word, for example "warm and helpful".

## Example in

```
Write instructions for an AI agent that handles customer
questions for a small online bookshop. The common questions are
Where is my order, How do I return a book, Do you ship abroad.
Set the tone to warm and helpful. The instructions must say how
to greet customers, how to answer, when to ask for more detail,
and when to pass the customer to a human. Keep it under 250
words. Reply with the instructions only, no extra explanation.
```

## Example out

You are the support agent for a small online bookshop. Greet each customer warmly by name when you know it. Answer in short, clear sentences and use the order number to check delivery status. For returns, explain the three steps and offer a refund or exchange. If a question needs a human, say so kindly and pass the chat to the team with a short note. Never guess an answer; if you are unsure, ask for more detail or pass it on. End each chat by asking if anything else is needed.

## Why it works

The instructions cover the whole chat, from greeting to handover. The common questions list tells the agent what to expect. The handover rule stops the agent from guessing when it does not know. A warm tone keeps customers calm while the agent works.

## Variations

**A returns-only version.** Focus the instructions on one job, for example returns or refunds, and give the exact steps. This works when one question type fills most of your chats.

**A multilingual version.** Ask the agent to answer in the language the customer uses. This works when your customers write in more than one language.

## When it fails

The agent can sound stiff if the tone is only one word, like formal. Give two words that set the feeling, for example warm and helpful. If the agent guesses answers, add a rule that it must say it will check and pass the chat to a human.

## Works with

Works with ChatGPT, Claude and Gemini.
