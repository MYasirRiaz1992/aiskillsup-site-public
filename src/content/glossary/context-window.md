---
id: GLS-0078
title: Context Window
slug: context-window
description: "A context window is how much text an AI model can read at once. Learn why the limit matters, how it is counted, and see a simple example."
category: ai
topics: [context-window, ai, token]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Context Window
shortDefinition: "The amount of text an AI model can read and remember at one time."
related: [token, large-language-model, prompt, inference]
faq:
  - q: "What happens when text is longer than the context window?"
    a: "The model cannot see the whole text. The oldest part is dropped, or the tool refuses the request. You must shorten the text or split it into parts."
  - q: "Is a bigger context window always better?"
    a: "Bigger lets the model read more at once, but it can cost more and be slower. A huge window does not help if the extra text is not relevant."
---

## What it means

A context window is the amount of text an AI model can read and remember at one time. It is measured in tokens, which are small chunks of text. A model with a 100,000 token window can read about 75,000 English words in one go.

Everything the model needs must fit inside this window: your question, the chat history, and any document you paste in. When the text is too long, the oldest part falls out of the window, and the model forgets it.

The size of the window decides what a model can do. A small window is fine for short chats. A large window lets the model read a whole book, a long report, or many files at once before it answers.

## Example

A student pastes a 20 page essay into an AI chat and asks for a summary. The essay is about 8,000 tokens, and the model has a 200,000 token window, so the whole essay fits. The model reads it all and writes a short summary. With a tiny window, the model would only see the first pages.

## Common confusion

People mix the context window up with memory. The context window is the text a model can read in one single chat turn, and it forgets everything outside that window. Memory is different: some tools save notes about you across chats. A big context window does not mean the tool remembers you.

## Learn more

To learn how large language models work inside, take {{link:CRS-0022}}.

## Related terms

- {{link:GLS-0077}}
- {{link:GLS-0074}}
- {{link:GLS-0076}}
- {{link:GLS-0087}}
