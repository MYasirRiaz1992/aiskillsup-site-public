---
id: TLS-0018
title: Remove Duplicate Lines
slug: remove-duplicate-lines
description: Remove repeated lines from any list or text in one click, keep the first copy of each line in order, and see how many lines were removed.
category: text-and-writing-utilities
subcategory: ""
topics: [writing, text, lines, cleaning]
entities: []
priority: P1
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
toolType: browser
toolFolder: remove-duplicate-lines
faq:
  - q: "Does the tool keep the first or the last copy of a line?"
    a: "It keeps the first copy and removes every later copy, so the order of your list never changes."
  - q: "What happens with blank lines?"
    a: "A blank line is a line like any other. If it appears twice, the second one is removed and the first one stays."
  - q: "What does the case option do?"
    a: "When it is ticked, Apple and apple count as the same line, and the first spelling you used is the one that stays."
  - q: "Does the tool save or send my text?"
    a: "No. The cleaning runs in your browser only, and your text never leaves your device."
---

Lists copied from a spreadsheet, an email or a log file often contain the same line two or three times. Going through them by hand is slow, and it is easy to miss one. This tool removes every repeated line and keeps the first copy of each line in its original place.

## How to use

Paste your lines in the first box, one line per line. Tick the box if Apple and apple should count as the same line. Press Remove duplicate lines and the clean list appears in the second box, with a short note telling you how many lines were removed. Press Copy result to copy the clean list. Blank lines are treated like any other line, so a blank line that appears twice is kept once.

## Formula or logic

The tool splits your text into lines and walks through them from top to bottom. It keeps a list of the lines it has already seen. When it meets a line for the first time, it keeps it. When it meets a line it has already seen, it drops it and adds one to the removed count. With the case option ticked, the tool compares lines in lower case, but it keeps the original spelling of the first copy.

## Worked example

Paste these four lines: apple, banana, apple, orange. Press Remove duplicate lines and the tool shows three lines: apple, banana, orange. The second apple is gone, and the note says one duplicate line was removed. The order of the lines never changes, so banana still comes before orange.


## What the result means

The bars compare how many lines you started with and how many are left, so you can see how much of the list was repeated. The note tells you exactly how many duplicate lines were removed, and the lines that stay keep their original order. If nothing was removed, every line in your list was already different from the rest.
