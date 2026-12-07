---
id: TLS-0187
title: Big O Notation Cheat Sheet
slug: big-o-notation-cheat-sheet
description: "Search a plain list of Big O notations with the name, a plain meaning and one example for each. Type to filter the table and learn the cost fast."
category: web-development-tools
subcategory: ""
topics: [big o, algorithms, complexity, reference, web]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: big-o-notation-cheat-sheet
faq:
  - q: "Is this table a reference list?"
    a: "Yes. The table is a fixed reference list of Big O notations with a name, a plain meaning and one example for each. It does not run any code."
  - q: "What does Big O tell me?"
    a: "It tells you how the work of a method grows when the input grows. A small Big O means the method stays fast on big inputs, and a big Big O means it slows down fast."
  - q: "What is the fastest notation in the list?"
    a: "O(1), constant time, is the fastest. It takes the same time no matter how big the input is, like reading one item by its place."
  - q: "How do I find a notation fast?"
    a: "Type a word in the search box, like constant or quadratic. The table shows only the notations that match your word."
  - q: "Can I save the list?"
    a: "Yes. Press Download result to save the notations you see as a text file, or Copy result to copy them to your clipboard."
---

Big O notation tells you how the work of a method grows when the input grows. This page gives you a plain reference list of Big O notations, each with a name, a short meaning and one example. Type a word to filter the table and learn the cost fast.

## Try next

- {{link:TLS-0096}}
- {{link:TLS-0098}}

## How to use

Type a word in the search box, like constant, linear, or quadratic. The table shows only the notations that match, and the count above the table tells you how many match. Press Try an example to search for constant and see the O(1) row. Press Copy result to copy the notations you see, or Download result to save them as a text file. Press Clear to show the full list again. The table is a reference list, and it does not run any code.

## The logic

The tool holds a fixed list of 11 Big O notations, each with a notation, a name, a plain meaning and one example. When you type, it checks the word against the notation, the name, the meaning and the example, without caring about upper or lower case. A notation stays in the table if your word appears in any of those four parts. If no notation matches, the tool says there are no matches for your word. The bars below the table show how many notations match out of the full list of 11.

## Worked example

Press Try an example. The search box fills with the word constant, and the table shows 1 notation that matches: O(1), constant time, which takes the same time no matter how big the input is, like reading one item from a list by its place. Clear the box, type quadratic, and the table shows O(n^2), which grows with the square of the input.

## What the result means

Each row gives you the notation, its name, what it means in plain words, and one example to show it in use. Use the meaning to judge a method before you use it on a big input. O(1) and O(log n) stay fast, O(n) grows in step with the input, and O(n squared) and above slow down fast as the input grows. If the table shows no matches, try a shorter or simpler word, like linear, cubic, or factorial.
