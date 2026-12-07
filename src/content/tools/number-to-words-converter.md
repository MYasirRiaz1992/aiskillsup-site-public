---
id: TLS-0038
title: Number to Words Converter
slug: number-to-words-converter
description: "Turn numbers into words in your browser, free and instant. Type any whole number up to 999 trillion and read it written out in full."
category: text-and-writing-utilities
subcategory: ""
topics: [numbers, words, converter, counting, spelling]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: number-to-words-converter
faq:
  - q: "What is the largest number the tool can spell?"
    a: "999,999,999,999,999, which is 999 trillion. Anything larger shows a plain message that says the number is too large."
  - q: "Can the tool spell negative numbers?"
    a: "Yes. Type a minus sign before the digits and the result starts with the word minus, so -7 becomes minus seven."
  - q: "Does the tool work with decimals?"
    a: "No. It works with whole numbers only. A decimal point shows a plain message that asks for a whole number."
  - q: "Can I type commas in the number?"
    a: "Yes. Commas are ignored, so 1,000,000 works the same as 1000000."
  - q: "Does the tool save or send my number?"
    a: "No. The words are worked out in your browser only, and your number never leaves your device."
---

Some forms, cheques and school exercises ask for a number written out in words. A number written in words is harder to change by adding a digit, which is why cheques and formal letters often use it. This tool turns any whole number into words, from zero up to 999 trillion, including negative numbers.

## Try next

- {{link:TLS-0001}}
- {{link:TLS-0002}}

## How to use

Click in the number box and type a whole number. You can type commas if you like, and the tool ignores them. The words appear below the box as you type. Press Copy result to copy the words, or Download result to save them as a text file. Press Clear to empty the box and start again. If you type letters, a decimal point or a number that is too large, the tool shows a plain message that says what is wrong.

## The logic

The tool works in groups of three digits. It reads the number from the right in groups of ones, thousands, millions, billions and trillions. Each group of three digits is turned into words on its own. For example, 123 is one hundred twenty three, and 1,234 is one thousand two hundred thirty four. The group names are added after each group, so 1,234,567 is one million two hundred thirty four thousand five hundred sixty seven. A minus sign at the start adds the word minus, and zero on its own is simply zero. The tool works for whole numbers from minus 999,999,999,999,999 to 999,999,999,999,999. Anything outside that range, or anything that is not a whole number, shows a plain error message.

## Worked example

Take the number 42. Type it into the box and the tool shows forty two. Four is the tens part and two is the ones part. Try a larger number next. Type 1000000000000 and the tool shows one trillion, because that number is one followed by twelve zeros. Try a negative number too. Type -7 and the tool shows minus seven.

## What the result means

The result is your number written out in full words, ready to copy into a cheque, a form or a letter. Read it back digit by digit against the number you typed to check it. If the tool shows an error, check that you typed only digits, with an optional minus sign at the start, and that the number is no larger than 999 trillion.
