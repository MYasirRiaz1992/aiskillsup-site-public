---
id: TLS-0152
title: Binary Calculator
slug: binary-calculator
description: Add, subtract, multiply and divide binary numbers in your browser, with each answer shown in binary and in decimal for easy checking.
category: web-development-tools
subcategory: ""
topics: [binary, numbers, maths, calculation, programming]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: binary-calculator
faq:
  - q: "What is a binary number?"
    a: "A binary number uses only the digits 0 and 1. Computers store and work with all data in binary, so each place in the number is worth twice the place before it."
  - q: "What is 1010 in decimal?"
    a: "1010 is 10 in decimal. The 1s sit in the 8 place and the 2 place, and 8 plus 2 is 10."
  - q: "Can the answer be negative?"
    a: "Yes. If you subtract a larger binary number from a smaller one, the answer is negative, and the tool shows a minus sign in front of the binary digits."
  - q: "What happens if I divide by zero?"
    a: "The tool shows a plain message that you cannot divide by zero. It never breaks or shows a strange value."
  - q: "Does the tool send my numbers anywhere?"
    a: "No. The sum is worked out in your browser only, and your numbers never leave your device."
---

Binary numbers use only 0 and 1, and they are how computers store every piece of data. Adding or multiplying them by hand takes care, because the place values double at each step. This tool does the work for you and shows the answer in binary and in decimal, so you can check your own working as you learn.

## Try next

- {{link:TLS-0029}}
- {{link:TLS-0030}}

## How to use

Type the first binary number using only 0 and 1, pick add, subtract, multiply or divide, then type the second binary number. Press Calculate or press Enter to see the answer in binary and in decimal. The bars below compare the two numbers and the answer. Press Try an example to load 1010 plus 1100. Press Copy result to copy the answer, or Download result to save it as a text file. Press Clear to empty both boxes and start again.

## The logic

The tool checks each input first: it must not be empty, and it may hold only the digits 0 and 1. Each binary number is turned into a decimal value, where the rightmost digit is worth 1, the next is worth 2, then 4, 8, and so on. The chosen operation is done on the decimal values. Division gives a whole number answer and drops any remainder, and dividing by zero shows a plain error. The decimal answer is then turned back into binary digits for display.

## Worked example

Type 1010 as the first number and 1100 as the second, pick Add, and press Calculate. The answer is 10110. In decimal, 1010 is 10 and 1100 is 12, and 10 plus 12 is 22, which is 10110 in binary. Try 1100 minus 1010 next: the answer is 10 in binary, which is 2 in decimal, because 12 minus 10 is 2.

## What the result means

The result line shows the full sum in binary first, then the same sum in decimal in brackets, so you can read it in the form you need. The bars compare the size of the two inputs with the size of the answer, which helps you spot a mistake at once: if you added two numbers and the answer bar is smaller than both inputs, check what you typed. A negative answer means the second number was larger than the first in a subtraction.
