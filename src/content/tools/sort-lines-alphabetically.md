---
id: TLS-0023
title: Sort Lines Alphabetically
slug: sort-lines-alphabetically
description: "Sort the lines of your text from A to Z, or Z to A, with a case insensitive sort that drops empty lines, free in your browser."
category: text-and-writing-utilities
subcategory: ""
topics: [text, lines, sorting, lists]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: sort-lines-alphabetically
faq:
  - q: "Does the sort care about upper and lower case?"
    a: "No. The sort ignores case, so apple sorts before Banana. If two lines differ only in case, the upper case one comes first."
  - q: "What happens to empty lines?"
    a: "They are left out of the result, because an empty line has nothing to sort. The visual shows the line count before and after, so you can see how many were dropped."
  - q: "Does the tool sort numbers too?"
    a: "Yes. A line that starts with a digit sorts with the other lines in the same way, by its characters from the start."
  - q: "Can I sort from Z to A?"
    a: "Yes. Choose Z to A in the order box, and the sorted list is flipped."
  - q: "Does the tool save or send my text?"
    a: "No. The work is done in your browser only, and your text never leaves your device."
---

A jumbled list is hard to scan. This tool sorts the lines of your text from A to Z, or from Z to A, so names, words or items fall into order and are easy to find.

## Try next

- {{link:TLS-0027}}
- {{link:TLS-0001}}

## How to use

Paste or type your text in the top box, with one item on each line. Choose A to Z or Z to A in the order box. The sorted lines appear in the box below, and the count under it shows how many lines were sorted. Press Copy result to copy the sorted list, or Download result to save it as a text file. Press Clear to empty both boxes and start again.

## The logic

The tool splits the text into lines and drops lines that are empty or hold only spaces, because an empty line has nothing to sort. Then it sorts the rest. The sort ignores upper and lower case, so apple comes before Banana, and Cherry comes after both. If two lines are the same apart from case, the upper case one comes first, so the order is steady. For Z to A, the sorted list is flipped. Lines are compared letter by letter from the start.

## Worked example

Take three lines: Banana, apple, Cherry. Paste them into the box with A to Z chosen, and the tool gives: apple, then a new line, Banana, then a new line, Cherry. The count is 3 lines. Choose Z to A instead, and the tool gives: Cherry, then a new line, Banana, then a new line, apple. Now try Banana, then a blank line, then apple, and the tool gives: apple, then a new line, Banana. The blank line is dropped, so 3 lines go in and 2 lines come out.

## What the result means

An ordered list is easy to scan and to check for duplicates, because the same items sit next to each other. The line count before and after shows how many empty lines were dropped. If a line looks out of place, check its first character, because the sort reads from the very start of the line, including any space in front of it.
