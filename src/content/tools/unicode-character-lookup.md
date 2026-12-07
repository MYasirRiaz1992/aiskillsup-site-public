---
id: TLS-0156
title: Unicode Character Lookup
slug: unicode-character-lookup
description: "Look up common Unicode characters by name or code point. Search letters with marks, currency signs, arrows, maths signs and symbols in your browser."
category: web-development-tools
subcategory: ""
topics: [unicode, characters, symbols, reference, lookup]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: unicode-character-lookup
faq:
  - q: "What is a Unicode character?"
    a: "It is a single character, like a letter, a sign or a symbol, that has its own code point. The code point is the number that stands for that character in the Unicode system."
  - q: "What is a code point?"
    a: "A code point is the number given to a character, written like U+20AC. The euro sign has the code point U+20AC, and the copyright sign has U+00A9."
  - q: "How do I search the table?"
    a: "Type a word in the search box, like euro or arrow, or type a code point like U+00A9. The table shows only the rows that match what you typed."
  - q: "Is this table a full list of all Unicode characters?"
    a: "No. Unicode has more than 140,000 characters, so this table is a reference list of 48 common ones that people look up most often."
  - q: "Does the tool send my search anywhere?"
    a: "No. The table is a fixed list built into the tool, and your search runs in your browser only. Nothing you type leaves your device."
---

A character you need is often hard to type, and its code point is hard to remember. The euro sign, a letter with a mark, or an arrow may not be on your keyboard at all. This tool gives you a simple reference list of 48 common Unicode characters, each with its name, its code point and the character itself, so you can find it fast and copy it from the result.

## Try next

- {{link:TLS-0033}}
- {{link:TLS-0041}}

## How to use

Type a word in the search box, like euro, arrow or copyright, or type a code point like U+20AC. The table updates as you type and shows only the rows that match. Press Try an example to search for euro and see the euro sign. Press Copy result to copy the matching rows as plain text, or Download result to save them as a text file. Press Clear to empty the search box and see the full table again. The table is a reference list, so it is not loaded from anywhere and it works the same every time.

## The logic

The tool holds a fixed list of 48 characters in the code. Each entry has three parts: the character itself, its name in plain words, and its code point. When you type, the tool turns your search into lower case letters and keeps only the entries where the name, the code point or the character holds that text. If the search box is empty, the tool shows all 48 rows. The visual bars show how many rows match out of the 48 rows in the table.

## Worked example

Type euro in the search box. Only one row matches: the euro sign, with the name Euro Sign and the code point U+20AC. The count above the table reads 1 of 48 rows match, and the visual bar for matching rows is much shorter than the bar for all rows. Clear the box, then type arrow. Six rows match, one for each arrow in the list: right, left, up, down, left right, and rightwards double arrow.

## What the result means

Each row in the result is one character with its name and its code point. The name tells you what the character is, and the code point is the number you can use to write that character in code or in a document. If no rows match, the search word does not appear in this reference list, so try a shorter word or a different name for the same character.
