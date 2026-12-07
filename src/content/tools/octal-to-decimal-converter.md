---
id: TLS-1426
title: Octal to Decimal Converter
slug: octal-to-decimal-converter
description: "Convert an octal number to decimal in your browser for free, with a clear worked example and a plain check of each octal digit."
category: converter-tools
topics: [octal, decimal, converter, number system, base 8]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: octal-to-decimal-converter
faq:
  - q: "What is an octal number?"
    a: "Octal is base 8, so it uses only the digits 0 to 7. Each place is worth 8 times the place to its right."
  - q: "What does octal 17 equal in decimal?"
    a: "Octal 17 equals decimal 15, because 1 times 8 plus 7 is 15."
  - q: "What does octal 777 equal in decimal?"
    a: "Octal 777 equals decimal 511, because 7 times 64 plus 7 times 8 plus 7 is 511."
  - q: "Why does the tool reject the digit 8?"
    a: "The digits 8 and 9 do not exist in octal. An octal number can only use the digits 0 to 7."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the conversion runs in your browser only."
---

Octal is base 8, so it uses only the digits 0 to 7. This converter turns an octal number into its decimal value, digit by digit, so you can check the answer by hand as well as with the tool.

## Try next

- {{link:TLS-0057}}
- {{link:TLS-0012}}

## How to use

Type an octal number in the box, using only the digits 0 to 7. Press Convert to decimal and read the answer under the buttons. The answer reads the octal number and its decimal value. Press Try an example to convert octal 17, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

Octal is base 8. The rightmost digit is worth 1, the next digit is worth 8, the next is worth 64, and each place after that is worth 8 times the place before it. The decimal value is the sum of each digit times its place value. Any digit of 8 or 9 is not allowed, because octal uses only the digits 0 to 7.

## Worked example

Enter the octal number 17, then press Convert to decimal. The tool shows that octal 17 equals decimal 15. You can check the answer: 1 times 8 plus 7 times 1 is 8 plus 7, which is 15. A longer check is octal 777, which equals decimal 511, because 7 times 64 plus 7 times 8 plus 7 is 448 plus 56 plus 7, which is 511.

## What the result means

The decimal value tells you the size of the octal number in the base 10 system we use every day. If the tool shows an error, check that every digit is between 0 and 7, and remove any spaces or letters. Octal is used in computing for file permissions and for short number codes, so the decimal value helps you read those codes in plain numbers.
