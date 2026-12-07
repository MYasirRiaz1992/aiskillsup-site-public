---
id: TLS-0402
title: Table of Contents Generator
slug: table-of-contents-generator
description: "Turn a list of headings into a numbered table of contents in your browser. Paste headings with hash marks for levels, then copy the list or save it."
category: text-and-writing-utilities
subcategory: ""
topics: [contents, headings, outline, document, numbering]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: table-of-contents-generator
faq:
  - q: "What does the Table of Contents Generator do?"
    a: "It turns a list of headings into a numbered table of contents. Level 1 headings get whole numbers, level 2 headings get numbers like 1.1, and level 3 headings get numbers like 1.1.1."
  - q: "How do I mark the heading levels?"
    a: "Put one heading on each line. Start a level 1 heading with #, a level 2 heading with ##, and a level 3 heading with ###, then a space and the heading text. A plain line counts as level 1."
  - q: "Does my text leave my browser?"
    a: "No. The list is built in your browser on your own device, and nothing you paste is sent anywhere."
  - q: "What happens to empty lines?"
    a: "Empty lines are skipped, so they never appear in the table of contents and they do not change the numbering."
  - q: "How do I use the finished list?"
    a: "Press Copy result to copy the numbered list, or Download result to save it as a text file. Then paste it at the start of your document."
---

A long document is easier to read when it starts with a table of contents. This tool builds one for you in your browser from a list of headings, numbers each heading in the style 1, 1.1 and 1.1.1, and lets you copy the list or save it as a text file. Nothing you paste leaves your browser.

## Try next

- {{link:TLS-0001}}
- {{link:TLS-0027}}

## How to use

Paste your headings in the box, one per line. Start a level 1 heading with #, for example # Intro. Start a level 2 heading with ##, for example ## Setup. Start a level 3 heading with ###, for example ### Details. A plain line with no hash marks counts as level 1. The numbered list updates at once below the box. Press Try an example to see four headings turned into a numbered list. Press Copy result to copy the list, or Download result to save it as a text file. Press Clear to start again, or press Escape on your keyboard to clear.

## The logic

The tool reads your lines from top to bottom and keeps three counters, one for each level. When it meets a level 1 heading, it adds one to the first counter and resets the other two to zero, so the next level 2 heading starts again at 1. When it meets a level 2 heading, it adds one to the second counter, and the number is the first counter, a full stop, and the second counter, for example 1.2. A level 3 heading works the same way with all three counters, for example 1.2.3. Empty lines are skipped and change nothing.

## Worked example

Paste these four lines: # Intro, ## Setup, ## Usage, # End. The tool builds this list: 1. Intro, 1.1 Setup, 1.2 Usage, 2. End. Intro is the first level 1 heading, so it gets 1. Setup and Usage are level 2 headings under it, so they get 1.1 and 1.2. End is the next level 1 heading, so it gets 2, and the level 2 counter resets.

## What the result means

Each line of the result is one heading with its number in front of it. A whole number like 2 means a main heading, a number like 1.2 means a heading inside heading 1, and a number like 1.2.3 means a heading inside heading 1.2. If a line is missing, check that it has text after the hash marks and a space. If the numbering looks wrong, check that each line starts with the right count of hash marks.
