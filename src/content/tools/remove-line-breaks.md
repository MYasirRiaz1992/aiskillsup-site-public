---
id: TLS-0020
title: Remove Line Breaks
slug: remove-line-breaks
description: "Turn multi line text into one flowing paragraph by replacing line breaks with spaces, free in your browser, with an option to keep paragraph breaks."
category: text-and-writing-utilities
subcategory: ""
topics: [text, lines, formatting, writing]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: remove-line-breaks
faq:
  - q: "What happens to a blank line between paragraphs?"
    a: "If the Keep paragraph breaks box is ticked, a blank line becomes a double space, so you can still see where a paragraph ended. If the box is unticked, a whole run of line breaks becomes a single space, so blank lines disappear."
  - q: "Does the tool change my words?"
    a: "No. It only replaces line breaks with spaces. Your words, punctuation and the spaces inside a line stay exactly as they were."
  - q: "What does the line breaks removed count mean?"
    a: "It is the number of line breaks the tool found and replaced in your text. A blank line counts as two line breaks, one at the end of the line above it and one for the blank line itself."
  - q: "Can I use text copied from a PDF?"
    a: "Yes. Text copied from a PDF often has a line break at the end of every line, and this tool joins those lines back into a normal paragraph."
  - q: "Does the tool save or send my text?"
    a: "No. The work is done in your browser only, and your text never leaves your device."
---

Text copied from a PDF, an email or a chat message often comes with a line break at the end of every line, which makes it hard to read and hard to paste into a form. This tool joins those broken lines back into one flowing paragraph, so you can copy the result and use it anywhere. You can choose to keep paragraph breaks as a double space, or to turn every line break into a single space.

## Try next

- {{link:TLS-0001}}
- {{link:TLS-0027}}

## How to use

Paste or type your text in the top box. Tick the Keep paragraph breaks box if you want a blank line to stay visible as a double space, or untick it to turn every line break into a single space. The result appears in the box below, and the count under it shows how many line breaks were removed. Press Copy result to copy the joined text, or Download result to save it as a text file. Press Clear to empty both boxes and start again.

## The logic

A line break is the hidden character at the end of a line. The tool first counts every line break in your text, including the ones that make a blank line. Then it replaces them with spaces. With the Keep paragraph breaks box ticked, two or more line breaks in a row become a double space, and a single line break becomes a single space. With the box unticked, a run of line breaks, however long, becomes a single space. Spaces at the very start or end of the result are trimmed, so the joined text never starts or ends with a stray space.

## Worked example

Take this text, with a blank line in the middle: Roses are red, then a new line, Violets are blue, then a blank line, Sugar is sweet, then a new line, And so are you. With the Keep paragraph breaks box ticked, the tool gives: Roses are red Violets are blue, then a double space, Sugar is sweet And so are you. It removed 4 line breaks, one after red, one after blue, and two for the blank line. With the box unticked, the same text gives the same words with only single spaces between them.

## What the result means

The joined text is ready to paste into a form, a document or a message, where a single flowing paragraph is what you need. The line breaks removed count tells you how broken up the pasted text was. If the count is high, the source text probably came from a PDF or a narrow column, and the joined version is much easier to read.
