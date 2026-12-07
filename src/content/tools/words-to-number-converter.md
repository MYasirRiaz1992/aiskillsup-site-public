---
id: TLS-1434
title: Words to Number Converter
slug: words-to-number-converter
description: "Turn number words into digits in your browser. Type one hundred twenty three and get 123, with thousands, millions, negatives and decimals."
category: converter-tools
topics: [numbers, words, converter, text, digits]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: words-to-number-converter
faq:
  - q: "What does this tool do?"
    a: "It turns number words written in English into digits. Type one hundred twenty three and it gives you 123."
  - q: "Does it work with large numbers?"
    a: "Yes. It understands hundred, thousand, million and billion, so one million two hundred thousand becomes 1200000."
  - q: "Does it work with negative numbers?"
    a: "Yes. Start with the word negative or minus, such as negative forty two, and the tool gives you -42."
  - q: "Does it work with decimals?"
    a: "Yes. Use the word point and then single digit words, such as one point five, which becomes 1.5."
  - q: "Does it work with hyphens, like forty-two?"
    a: "Yes. Hyphens between number words are treated as spaces, so forty-two gives the same answer as forty two."
---

Number words appear in cheques, legal text, school work and old books, and turning them into digits by hand is slow and easy to get wrong. This converter reads English number words and gives you the number in digits, from simple numbers like twenty three up to millions, with negatives and decimals too.

## Try next

- {{link:TLS-0012}}
- {{link:TLS-0057}}

## How to use

Type the number words in the box, for example one hundred twenty three, then press Convert to number and read the answer under the buttons. Press Try an example to convert one hundred twenty three, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

The tool reads the words from left to right and builds the number in parts. Words like one to nineteen and twenty to ninety add their value to the running total. The word hundred multiplies the running total by 100, and thousand, million and billion multiply it by their value and add it to the grand total. The word and is skipped, and a hyphen counts as a space. The word point starts the decimal part, where each word must be a single digit. Negative or minus at the start makes the answer negative.

## Worked example

Type one hundred twenty three and press Convert to number. The tool shows "one hundred twenty three" = 123. You can check the answer: one hundred is 100, twenty is 20, three is 3, and 100 plus 20 plus 3 is 123. A larger check is two thousand and five, which is 2005, because two thousand is 2000 and five is 5.

## What the result means

The result is the same number written in digits instead of words. Use it to check a number written on a cheque, to turn words in a document into figures for a spreadsheet, or to help with school work. If the tool shows an error, check the spelling of the words and use number words only, because words it does not know, like hello, cannot be turned into a number.
