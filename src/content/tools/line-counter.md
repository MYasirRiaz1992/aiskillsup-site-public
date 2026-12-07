---
id: TLS-0005
title: Line Counter
slug: line-counter
description: Count the lines in your text in your browser, free and instant. Paste your words and see the line, non-empty line and word counts at once.
category: text-and-writing-utilities
subcategory: ""
topics: [writing, lines, counting, text, lists]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: line-counter
faq:
  - q: "How are lines counted?"
    a: "A line is a row of text that ends with a line break. The tool splits the text at every line break and counts the rows."
  - q: "What is a non-empty line?"
    a: "A non-empty line is a line that has at least one letter, number or mark on it. Blank lines are counted in the line total but not in the non-empty line total."
  - q: "Does a line that wraps on screen count as two lines?"
    a: "No. A line that wraps because the screen is narrow is still one line here. Only a real line break, made by pressing Enter, starts a new line."
  - q: "Does the tool save or send my text?"
    a: "No. The counts are worked out in your browser only, and your text never leaves your device."
  - q: "Can I copy the counts?"
    a: "Yes. Press Copy counts to copy a short line with the lines, non-empty lines and words, which you can paste into a form or a message."
---

Lists, poems, code and data often need a line count. A shopping list may have 12 items, a poem may need 14 lines, and a data file may need exactly 100 rows. Counting lines by hand is slow and easy to get wrong, so this tool counts your lines as you type and shows the result at once.

## Try next

- {{link:TLS-0001}}
- {{link:TLS-0002}}

## How to use

Click in the text box and type, or paste text you already have. The counts update with every keystroke, so there is no button to press. Lines, non-empty lines, words and characters all appear below the box. Put each item on its own line by pressing Enter after it. Press Clear text to empty the box and start again. Press Copy counts to copy a short line with the main counts, which you can paste into a form or a message. Your text stays on your own device the whole time, because the tool runs in your browser only.

## The logic

A line is a row of text that ends with a line break. The tool splits the text at every line break and counts the rows, so an empty box has 0 lines and a box with one line and no line break has 1 line. A non-empty line is a line that has at least one letter, number or mark on it, so blank lines are left out of that count. A word is a group of letters or numbers with spaces or line breaks around it, so the tool splits the text on white space and counts the pieces that are not empty. Characters is the full length of the text, including spaces, line breaks and punctuation.

## Worked example

Take a short list with one item on each line: Apples, Bananas, Cherries and Dates. Paste it into the box and the tool shows 4 lines, 4 non-empty lines, 4 words and 29 characters. The character count of 29 is the letters of the four words plus the 3 line breaks between them. Add a blank line in the middle of the list and the tool shows 5 lines but still 4 non-empty lines, because the blank line has nothing on it. Try your own list next, and check the line count before you send it.

## What the result means

The line count tells you how many rows your text has, which is what matters for lists, poems and data files. The non-empty line count tells you how many of those rows really hold something, so you can spot extra blank lines at a glance. If the two counts are far apart, your text has blank lines mixed in, and you can clean them up. The word count beside them shows how much is on each line on average.
