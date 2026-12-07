---
id: TLS-1357
title: Roman Numerals and Base Converter
slug: roman-numerals-base-converter
description: "Convert decimal numbers to Roman numerals and back, and change numbers between binary, octal, decimal and hexadecimal in one step."
category: all-mathematics-tools
topics: [roman numerals, base conversion, binary, hexadecimal, number systems]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: roman-numerals-base-converter
faq:
  - q: "What are Roman numerals?"
    a: "They are the number system used in ancient Rome, built from the letters I, V, X, L, C, D and M, which stand for 1, 5, 10, 50, 100, 500 and 1000."
  - q: "How do subtractive pairs work in Roman numerals?"
    a: "When a smaller letter comes before a larger one, you subtract it: IV is 4, IX is 9, XL is 40, XC is 90, CD is 400 and CM is 900."
  - q: "What is the largest number this tool converts to Roman numerals?"
    a: "3999, written as MMMCMXCIX. Roman numerals in the usual form do not go higher than that without extra marks."
  - q: "What is the difference between binary, octal and hexadecimal?"
    a: "They are number bases: binary is base 2 with digits 0 and 1, octal is base 8 with digits 0 to 7, decimal is base 10, and hexadecimal is base 16 with digits 0 to 9 and letters A to F."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

Roman numerals and number bases are two ways of writing the same number in a different form. Roman numerals use letters, so 2026 becomes MMXXVI. Number bases use place value with a different base, so the decimal number 255 becomes 11111111 in binary, 377 in octal and FF in hexadecimal. This tool converts between decimal and Roman numerals, and between the four common bases, and shows all four base forms at once.

## Try next

- {{link:TLS-1335}}
- {{link:TLS-0406}}

## How to use

Choose the conversion: Decimal to Roman, Roman to decimal, or Base conversion. For decimal to Roman, type a whole number from 1 to 3999. For Roman to decimal, type a Roman numeral such as MMXXVI. For base conversion, type the number, choose the base it is in, and choose the base you want. Press Calculate answer and read the answer under the buttons. Press Try an example to convert 2026 to Roman numerals, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

To write a decimal number in Roman numerals, take the largest Roman value that fits, write its letters, subtract that value, and repeat with what is left. The table runs from M at 1000 down to I at 1, with the subtractive pairs CM at 900, CD at 400, XC at 90, XL at 40, IX at 9 and IV at 4. To read a Roman numeral, add the letter values, but subtract a letter when a smaller value comes just before a larger one. For base conversion, read the digits in the starting base to get the decimal value, then divide by the target base again and again and read the remainders in reverse order.

## Worked example

Convert 2026 to Roman numerals. Take 2000 as MM, then 20 as XX, then 6 as VI, which gives MMXXVI. Convert 255 from decimal to binary. Divide by 2 again and again: the remainders are 1, 1, 1, 1, 1, 1, 1, 1, so the binary form is 11111111. The same number is 377 in octal and FF in hexadecimal.

## What the result means

The answer is the same number written in a different system. A Roman numeral answer uses only the letters I, V, X, L, C, D and M, and it is valid only from 1 to 3999. A base conversion answer shows the binary, octal, decimal and hexadecimal forms together, so you can check one form against another. If the tool reports an error, check that every digit fits the base you chose, for example a binary number can only contain 0 and 1.
