---
id: TLS-0153
title: Hex Calculator
slug: hex-calculator
description: Add, subtract, multiply and divide hex numbers in your browser, with each answer shown in hex and in decimal for easy checking.
category: web-development-tools
subcategory: ""
topics: [hexadecimal, numbers, maths, calculation, programming]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: hex-calculator
faq:
  - q: "What is a hex number?"
    a: "A hex number uses base 16, with the digits 0 to 9 and the letters A to F. The letter A means 10, B means 11, and F means 15."
  - q: "Where are hex numbers used?"
    a: "Hex numbers are used for colours on the web, for memory addresses, and for short ways to write binary data, because one hex digit stands for four bits."
  - q: "What is A plus B in hex?"
    a: "A plus B is 15 in hex. In decimal, A is 10 and B is 11, and 10 plus 11 is 21, which is written as 15 in hex."
  - q: "Can the answer be negative?"
    a: "Yes. If you subtract a larger hex number from a smaller one, the answer is negative, and the tool shows a minus sign in front of the hex digits."
  - q: "Does the tool send my numbers anywhere?"
    a: "No. The sum is worked out in your browser only, and your numbers never leave your device."
---

Hex numbers, short for hexadecimal, use the digits 0 to 9 and the letters A to F. They show up in web colours, in memory addresses and in many programming tasks. Adding them by hand is easy to get wrong, because each place is worth 16 times the place before it. This tool does the work for you and shows the answer in hex and in decimal.

## Try next

- {{link:TLS-0031}}
- {{link:TLS-0032}}

## How to use

Type the first hex number using only 0 to 9 and A to F, pick add, subtract, multiply or divide, then type the second hex number. Press Calculate or press Enter to see the answer in hex and in decimal. The bars below compare the two numbers and the answer. Press Try an example to load A plus B. Press Copy result to copy the answer, or Download result to save it as a text file. Press Clear to empty both boxes and start again.

## The logic

The tool checks each input first: it must not be empty, and it may hold only the digits 0 to 9 and the letters A to F, in upper or lower case. Each hex number is turned into a decimal value, where the rightmost digit is worth 1, the next is worth 16, then 256, and so on. The chosen operation is done on the decimal values. Division gives a whole number answer and drops any remainder, and dividing by zero shows a plain error. The decimal answer is then turned back into hex digits for display.

## Worked example

Type A as the first number and B as the second, pick Add, and press Calculate. The answer is 15 in hex. In decimal, A is 10 and B is 11, and 10 plus 11 is 21, which is 15 in hex because 21 is one 16 plus five 1s. Try FF minus 1 next: the answer is FE in hex, which is 254 in decimal, because 255 minus 1 is 254.

## What the result means

The result line shows the full sum in hex first, then the same sum in decimal in brackets, so you can read it in the form you need. The bars compare the size of the two inputs with the size of the answer, which helps you spot a mistake at once: if you added two numbers and the answer bar is smaller than both inputs, check what you typed. A negative answer means the second number was larger than the first in a subtraction.
