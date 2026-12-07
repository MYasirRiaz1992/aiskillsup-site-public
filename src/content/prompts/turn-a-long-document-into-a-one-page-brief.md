---
id: PRM-0063
title: Turn a long document into a one-page brief
slug: turn-a-long-document-into-a-one-page-brief
description: "Paste a long document and get a one-page brief that keeps the main facts, drops the detail, and answers your key question in short bullets."
category: productivity-and-daily-work
topics: [productivity, documents, briefs]
entities: [chatgpt, claude, gemini]
priority: P2
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
promptText: "Turn this long document into a one-page brief: [document] The brief is for [audience] and must answer [key question]. Keep the main facts, drop the detail, and use short headings and bullet points. The brief must fit on one page, about [length] words. Reply with the brief only."
worksWith: [chatgpt, claude, gemini]
variables: [document, audience, key question, length]
faq:
  - q: "What do I paste in place of [document]?"
    a: "Paste the document text, or the main part of it if it is very long. The AI will keep the main facts and drop the detail."
  - q: "Can I use this prompt with a free AI chat tool?"
    a: "Yes. It works with the free plans of ChatGPT, Claude and Gemini. Paste the prompt with your document and send it."
  - q: "How do I say what the brief must answer?"
    a: "Replace [key question] with the question, for example 'should we launch in June or September'. The brief will lead to that answer."
---
## Summary

This prompt turns a long document into a one-page brief. You paste the document, say who it is for and what question it must answer. The AI keeps the main facts, drops the detail, and uses short headings and bullet points, about the length you ask for.

## The prompt

```
Turn this long document into a one-page brief: [document] The brief is
for [audience] and must answer [key question]. Keep the main facts, drop
the detail, and use short headings and bullet points. The brief must fit
on one page, about [length] words. Reply with the brief only.
```

## When to use

- You have a long report and need a short version to share.
- You want the main facts without reading twenty pages.
- You need a brief for a meeting or a decision.
- You want to check you understood a long document.

## How to adapt

Replace [document] with the text, pasted as it is. Replace [audience] with who reads it, for example 'my manager'. Replace [key question] with the question, for example 'should we launch in June or September'. Replace [length] with the word count, for example 300.

## Example in

```
Turn this long document into a one-page brief: The new website project
started in March. The design is done. Testing found 12 small bugs. The
team fixed 10 of them. The launch needs the last 2 bugs fixed and a
final check. June launch is possible if testing ends by May 20.
September launch is safe but late. The brief is for my manager and must
answer should we launch in June or September. Keep the main facts, drop
the detail, and use short headings and bullet points. The brief must fit
on one page, about 300 words. Reply with the brief only.
```

## Example out

Brief: new website launch. Status: design is done, testing found 12 small bugs, 10 are fixed. What is left: fix the last 2 bugs and run a final check. June launch: possible if testing ends by May 20. September launch: safe but late. Answer: launch in June if the last bugs are fixed by May 20, because the work is nearly done and waiting three months loses the summer. Risk: a late bug fix would push June into July.

## Why it works

The prompt names the audience and the one question the brief must answer, so the model knows what to keep and what to drop. Short headings and bullets fit a page better than paragraphs. The word limit forces the model to cut detail instead of shrinking the font.

## Variations

**Half page version.** Ask for a brief of about 150 words. Use this when the brief goes into an email or a chat message.

**For a stranger.** Ask for a brief written for someone who knows nothing about the topic. Use this when the reader has no background and needs the basics first.

## When it fails

It fails when the document is pasted without its main facts marked, because the model may drop the very facts the reader needs. It also fails when the key question is missing, because the brief has no centre and keeps everything. Name the one question first, then paste the document.

## Works with

Works with ChatGPT, Claude and Gemini.
