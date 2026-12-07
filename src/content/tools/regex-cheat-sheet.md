---
id: TLS-0185
title: Regex Cheat Sheet
slug: regex-cheat-sheet
description: "Search a plain list of common regex patterns with a plain meaning and a small example for each one. Type to filter the table fast."
category: web-development-tools
subcategory: ""
topics: [regex, patterns, text, reference, web]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: regex-cheat-sheet
faq:
  - q: "Is this table a reference list?"
    a: "Yes. The table is a fixed reference list of common regex patterns with a plain meaning and a small example for each one. It does not test any text."
  - q: "How do I find a pattern fast?"
    a: "Type a word in the search box, like digit or start. The table shows only the patterns that match your word."
  - q: "What does the pattern for a digit look like?"
    a: "It is a backslash followed by the letter d. It matches one digit, 0 to 9, like the 5 in a phone number."
  - q: "What does the plus sign do in regex?"
    a: "It means one or more of the part before it. So the pattern ab with a plus after b matches ab, abb, abbb, and so on."
  - q: "Can I save the list?"
    a: "Yes. Press Download result to save the patterns you see as a text file, or Copy result to copy them to your clipboard."
---

Regex patterns are short codes that find text, but they are hard to remember. This page gives you a plain reference list of common regex patterns, each with a short meaning and a small example. Type a word to filter the table and find the pattern you need.

## Try next

- {{link:TLS-0064}}
- {{link:TLS-0066}}

## How to use

Type a word in the search box, like digit, start, or word. The table shows only the patterns that match, and the count above the table tells you how many match. Press Try an example to search for digit and see the digit pattern. Press Copy result to copy the patterns you see, or Download result to save them as a text file. Press Clear to show the full list again. The table is a reference list, and it does not test any text for you.

## The logic

The tool holds a fixed list of 16 regex patterns, each with a pattern, a plain meaning and one small example. When you type, it checks the word against the pattern, the meaning and the example, without caring about upper or lower case. A pattern stays in the table if your word appears in any of those three parts. If no pattern matches, the tool says there are no matches for your word. The bars below the table show how many patterns match out of the full list of 16.

## Worked example

Press Try an example. The search box fills with the word digit, and the table shows 1 pattern that matches: a backslash followed by d, which matches one digit, 0 to 9, like the 5 in the example. Clear the box, type start, and the table shows the caret sign, which matches the start of the text.

## What the result means

Each row gives you the pattern, what it does in plain words, and one small example to show it in use. Use the meaning to pick the right pattern before you write it in your own code. A small mark like a plus or a star changes how many times the part before it can appear, so read the meaning first. If the table shows no matches, try a shorter or simpler word, like letter, end, or group.
