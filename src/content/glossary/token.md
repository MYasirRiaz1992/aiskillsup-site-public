---
id: GLS-0077
title: Token
slug: token
description: "A token is the small chunk of text an AI model reads and writes. Learn how tokens are counted, why they matter, and what they cost you."
category: ai
topics: [token, ai, large-language-model]
entities: []
priority: P1
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
faq:
  - q: "What is a token in AI?"
    a: "A token is a small piece of text, such as a word or part of a word, that an AI model reads and writes."
  - q: "Is a token the same as a word?"
    a: "Not exactly. Most words are one token, but long or rare words are split into two or more tokens, so a sentence usually has more tokens than words."
term: Token
shortDefinition: A small piece of text, often part of a word, that an AI model reads and writes.
related: [large-language-model, context-window, prompt]
---

## What it means

A token is the small unit an AI model works with. A model does not read whole words. It breaks text into tokens, and a token is often part of a word. For example, the word "unhappy" might become two tokens, "un" and "happy". Short common words are usually one token each.

Tokens matter for three reasons. First, every AI model has a limit on how many tokens it can handle at once, called the context window. Second, most AI services charge by the token, so longer chats cost more. Third, the token count decides how long the model's answer can be.

A rough guide in English is that 100 tokens are about 75 words. So a 1,500 word essay is around 2,000 tokens. Exact counts differ, because each model splits words in its own way.

## Example

A student pastes a 3,000 word article into an AI chat and asks for a summary. The article is about 4,000 tokens, and the question adds a few more. The model reads all of it, because it fits inside the context window, and writes a short summary back. The service counts the tokens in and the tokens out, and that is what the student pays for.

## Common confusion

People mix a token up with a word. A token is a chunk of text that a model reads, and it is often part of a word. In English, 100 tokens are about 75 words. So a long word can be two or more tokens, and a short word is usually one token.

## Learn more

To learn how models read text and why limits exist, take {{link:CRS-0019}}.

## Related terms

- {{link:GLS-0074}}
- {{link:GLS-0078}}
- {{link:GLS-0076}}
