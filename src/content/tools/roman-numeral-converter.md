---
id: TLS-0443
title: Roman Numeral Converter
slug: roman-numeral-converter
description: "Convert numbers to Roman numerals and Roman numerals back to numbers in your browser. Type a value from 1 to 3999, or a Roman numeral, to see the answer."
category: all-mathematics-tools
subcategory: ""
topics: [roman numerals, converter, numbers, math, history]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: roman-numeral-converter
faq:
  - q: "What does the Roman Numeral Converter do?"
    a: "It converts both ways between ordinary numbers and Roman numerals. Pick a direction, type the value, and the tool shows the answer at once."
  - q: "What is 2024 in Roman numerals?"
    a: "It is MMXXIV. M is 1000, so MM is 2000, XX is 20, and IV is 4, which adds up to 2024."
  - q: "What is MMXXIV as a number?"
    a: "It is 2024. You add the values of the letters, with IV meaning 4 because a smaller letter before a larger one is subtracted."
  - q: "What is the largest number I can convert?"
    a: "3999, which is MMMCMXCIX. Roman numerals in this system have no symbol for zero and no way to write numbers above 3999."
  - q: "Does my input leave my browser?"
    a: "No. The work happens in your browser on your own device, and nothing is sent anywhere. The text you type stays with you."
---

Roman numerals use letters to write numbers, with I for 1, V for 5, X for 10, L for 50, C for 100, D for 500 and M for 1000. This tool converts both ways in your browser, from a number to a Roman numeral and from a Roman numeral back to a number, and shows the thousands, hundreds, tens and ones as bars. You can copy or save the result, and nothing is sent anywhere.

## Try next

- {{link:TLS-0411}}
- {{link:TLS-0412}}

## How to use

Pick the direction, number to Roman numeral or Roman numeral to number, then type the value in the box. The answer appears at once, with bars below it. Press Try an example to see 2024 as MMXXIV. Press Copy result to copy the result, or Download result to save it as a text file. Press Clear to start again, or press Escape on your keyboard to clear. If the value is empty, below 1, above 3999, or uses letters that are not valid Roman numerals, the tool shows a plain message.

## The logic

To write a number in Roman numerals, the tool takes the largest Roman value that fits, writes its letters, subtracts it, and repeats until nothing is left. Pairs like IV for 4, IX for 9, XL for 40, XC for 90, CD for 400 and CM for 900 handle the cases where a smaller letter sits before a larger one. To read a Roman numeral, the tool adds the letter values, but subtracts a letter when a smaller one comes before a larger one.

## Worked example

Type 2024 with the direction set to number to Roman numeral. The answer is MMXXIV, because 2000 is MM, 20 is XX and 4 is IV. Type 9 next, and the answer is IX, because 9 is one less than 10. Type 44 and the answer is XLIV, because 40 is XL and 4 is IV. Type 1999 and the answer is MCMXCIX, because 1000 is M, 900 is CM, 90 is XC and 9 is IX.

## What the result means

The result line shows the value you typed and its converted form. The bars show the thousands, hundreds, tens and ones that make up the number, so you can see how the Roman letters map to each place. If the tool shows a plain message instead, the input was not a valid number from 1 to 3999 or not a valid Roman numeral.
