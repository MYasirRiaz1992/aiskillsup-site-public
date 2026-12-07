---
id: TLS-0151
title: Number Base Converter
slug: number-base-converter
description: Convert a number between binary, octal, decimal and hexadecimal, free in your browser, and see the value in all four bases at once.
category: developer-and-web-utilities
priority: P1
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: number-base-converter
faq:
  - q: "What are binary, octal, decimal and hexadecimal?"
    a: "They are four ways to write the same number. Decimal is the everyday base 10. Binary is base 2 and uses only 0 and 1. Octal is base 8 and uses digits 0 to 7. Hexadecimal is base 16 and uses digits 0 to 9 plus letters A to F."
  - q: "Why do computers use binary and hexadecimal?"
    a: "Computers store everything as on and off switches, which is binary. Hexadecimal is a short way to write binary, because one hex digit stands for exactly four binary digits."
  - q: "What is 255 in binary and hexadecimal?"
    a: "255 in decimal is 11111111 in binary, 377 in octal, and FF in hexadecimal. It is a common example because it is the largest number that fits in one byte."
  - q: "What happens if I type a letter in a binary number?"
    a: "The tool tells you the number is not valid in base 2, because binary only allows the digits 0 and 1. Pick the right base for your number, or fix the digits and try again."
  - q: "Does this tool send my numbers anywhere?"
    a: "No. The conversion runs in your browser only, and your numbers never leave your device."
---

The number 255 is one number, but it can be written in four ways: 11111111 in binary, 377 in octal, 255 in decimal and FF in hexadecimal. Programmers meet all four bases when they work with colours, file permissions, memory and hardware. This tool takes a number in one base and shows it in all four bases at once.

## Try next

- {{link:TLS-0060}}
- {{link:TLS-0062}}

## How to use

First, type your number in the box. Next, pick the base of your number from the list: binary for base 2, octal for base 8, decimal for base 10, or hexadecimal for base 16. Then press Convert and read the answer under the buttons. The visual card lists the same value in all four bases, each on its own labelled line. If you want to start again, press Clear. If a digit does not belong in the base you picked, the tool tells you in plain words to check it and try again.

## The formula

Each base counts in powers of that base. In decimal, the places are ones, tens and hundreds, which are powers of 10. In binary, the places are ones, twos, fours and eights, which are powers of 2. To convert, the tool reads your number in its base, works out its plain value, and then writes that value again in each of the other bases by splitting it into powers of 2, 8, 10 and 16.

## Worked example

Type 255, pick Decimal as the base, and press Convert. The tool shows 11111111 in binary, 377 in octal, 255 in decimal and FF in hexadecimal. Now type FF, pick Hexadecimal as the base, and press Convert. The tool shows the same four lines again, because FF in hexadecimal is the same value as 255 in decimal. Try 1010 in binary and the tool shows 12 in octal, 10 in decimal and A in hexadecimal.

## What the result means

The four lines are four ways to write the same value, so you can use whichever form your work needs. A colour code like FF is easier to read in hexadecimal, while a computer reads the same value as binary. If the tool says your number is not valid in the base you picked, one of the digits does not belong in that base, so fix the digits or pick the right base.
