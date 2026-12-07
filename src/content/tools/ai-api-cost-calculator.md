---
id: TLS-1252
title: AI API Cost Calculator
slug: ai-api-cost-calculator
description: "Work out what an AI API call costs before you send it. Type your tokens and the price per 1000 tokens, and get the cost in dollars."
category: prompts-library
topics: [api cost, tokens, ai prompts, calculator]
entities: []
priority: P3
status: published
datePublished: 2026-12-07
dateModified: 2026-12-07
author: muhammad-yasir-riaz
toolType: browser
toolFolder: ai-api-cost-calculator
faq:
  - q: "What is an API call?"
    a: "It is one request your code sends to an AI service, with a prompt and a reply. Each call costs money."
  - q: "Where do I find the price?"
    a: "The AI service lists its price per 1000 tokens on its pricing page. Copy the price from there."
  - q: "Does this tool call an AI service?"
    a: "No. It only works out numbers from the values you type. Your text stays in your browser."
  - q: "What if my price is per 1 million tokens?"
    a: "Divide that price by 1000 first, then type the result as the price per 1000 tokens."
  - q: "Why is the cost so small?"
    a: "One call with few tokens costs very little. The cost grows when you send long prompts or many calls."
---

Work out what an AI API call costs before you send it. Type your tokens and the price per 1000 tokens, and the tool shows the cost in dollars. This tool works out numbers only. It calls no AI service itself.

## Try next

- {{link:TLS-1250}}
- {{link:TLS-1055}}

## How to use

Type the tokens in your call, such as 1000. Type the price in dollars per 1000 tokens, such as 0.002. Press Work out my API cost. The tool shows the cost in dollars. Press Try an example to work out 1000 tokens at 0.002 dollars per 1000 tokens. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The tool divides your tokens by 1000 and multiplies by the price. 1000 tokens at 0.002 dollars per 1000 tokens gives a cost of 0.0020 dollars.

## Worked example

Take 1000 tokens at 0.002 dollars per 1000 tokens. Divide 1000 by 1000 to get 1, then multiply by 0.002 to get a cost of 0.0020 dollars.

## What the result means

The result is the cost of one API call in dollars. A small cost per call can still add up, so check the price before you send many calls.
