---
id: TLS-1428
title: Hexadecimal to Octal Converter
slug: hexadecimal-to-octal-converter
description: "Convert hexadecimal numbers to octal numbers free in your browser. Type a hex value and get the matching octal value in seconds with a worked example."
category: converter-tools
topics: [hexadecimal, octal, number system, converter, base conversion]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: hexadecimal-to-octal-converter
faq:
  - q: "What is a hexadecimal number?"
    a: "A hexadecimal number is a number written in base 16. It uses the digits 0 to 9 and the letters A to F, where A means 10 and F means 15."
  - q: "What is an octal number?"
    a: "An octal number is a number written in base 8. It uses only the digits 0 to 7, and each place is worth 8 times the place to its right."
  - q: "Why does hex F equal octal 17?"
    a: "Hex F means 15. In octal, 15 is 1 times 8 plus 7, so it is written as 17. The two forms mean the same number."
  - q: "Should I type 0x before the hex number?"
    a: "No. Type only the hex digits and letters, for example 1FF. A 0x prefix will give an error."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the conversion runs in your browser only."
---

Hexadecimal and octal are two ways to write numbers that computers use. Hexadecimal uses the digits 0 to 9 and the letters A to F, and octal uses only the digits 0 to 7. This tool turns a hex number into the matching octal number, so you can move between the two systems without working it out by hand.

## Try next

- {{link:TLS-0027}}
- {{link:TLS-0057}}

## How to use

Type a hex number in the box. Use only the digits 0 to 9 and the letters A to F, with no spaces and no 0x at the start. Press Convert to octal and read the answer under the buttons. Press Try an example to convert hex 1FF, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

Hexadecimal is base 16 and octal is base 8. The tool first reads the hex digits as a base 16 number to get the plain decimal value. Each hex digit stands for four bits, and each octal digit stands for three bits. Then it writes that value in base 8, using only the digits 0 to 7. So hex F means 15, and 15 in octal is 1 times 8 plus 7, which is 17.

## Worked example

Enter hex 1FF and press Convert to octal. The tool shows octal 777. You can check the answer: 1 times 256 plus 15 times 16 plus 15 is 511, and 511 in octal is 7 times 64 plus 7 times 8 plus 7, which is 777. Try hex F as well. It means 15, and 15 in octal is 1 times 8 plus 7, which is 17.

## What the result means

The octal answer is the same number written in base 8, so it means exactly the same value as the hex number you typed. Octal is common in older systems and in file permissions, while hex is common in programming and in colour codes. If the tool shows an error, check that every character is a digit from 0 to 9 or a letter from A to F, and remove any 0x prefix.
