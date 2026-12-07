---
id: TLS-0154
title: Bitwise Calculator
slug: bitwise-calculator
description: Work out AND, OR, XOR, NOT and shifts on two numbers, with each answer shown in binary and in decimal for easy checking while you learn.
category: web-development-tools
subcategory: ""
topics: [bitwise, binary, numbers, programming, maths]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: bitwise-calculator
faq:
  - q: "What does AND do?"
    a: "AND compares each bit of two numbers and keeps a 1 only where both numbers have a 1. For example, 12 AND 10 is 8, because only the 8 bit is 1 in both numbers."
  - q: "What is the difference between OR and XOR?"
    a: "OR keeps a 1 where either number has a 1. XOR keeps a 1 only where the two numbers differ, so a bit that is 1 in both numbers becomes 0."
  - q: "What does NOT do?"
    a: "NOT flips every bit of one number, so each 1 becomes 0 and each 0 becomes 1. NOT 12 is -13, because flipping the bits of 12 gives -13 in whole number form."
  - q: "What does a left shift do?"
    a: "A left shift moves all the bits to the left by the number of places you pick, which doubles the value for each place. Shifting 3 left by 2 gives 12."
  - q: "Does the tool send my numbers anywhere?"
    a: "No. The result is worked out in your browser only, and your numbers never leave your device."
---

Bitwise operations work on the single bits inside a number, and they are used in programming for flags, masks, colours and fast maths. Reading them by hand means writing out the binary digits and comparing them bit by bit. This tool does that work for you and shows the answer in binary and in decimal, so you can see exactly what happened to each bit.

## Try next

- {{link:TLS-0029}}
- {{link:TLS-0033}}

## How to use

Type the first number in decimal, pick AND, OR, XOR, NOT, left shift or right shift, then type the second number. NOT uses the first number only, and for shifts the second number is how many places to move. Press Calculate or press Enter to see the answer in binary and in decimal. The bars below compare the two numbers and the answer. Press Try an example to load 12 AND 10. Press Copy result to copy the answer, or Download result to save it as a text file. Press Clear to empty both boxes and start again.

## The logic

The tool checks each input first: it must be a whole number between -2147483648 and 2147483647. Each number is then looked at bit by bit. AND keeps a 1 only where both numbers have a 1. OR keeps a 1 where either number has a 1. XOR keeps a 1 only where the two bits differ. NOT flips every bit of the first number. A left shift moves the bits left by the shift amount, which doubles the value for each place, and a right shift moves them right, which halves it. The shift amount must be between 0 and 31.

## Worked example

Type 12 as the first number and 10 as the second, pick AND, and press Calculate. The answer is 8. In binary, 12 is 1100 and 10 is 1010, and only the 8 bit is 1 in both, so the answer is 1000, which is 8. Try OR next: 12 OR 10 is 14, because the 8, 4 and 2 bits are 1 in at least one number. Try XOR: 12 XOR 10 is 6, because only the 4 and 2 bits differ.

## What the result means

The result line shows the sum in decimal first, then the same sum in binary in brackets, so you can read it in the form you need. The binary part lets you check the bits yourself: for AND, a 1 in the answer means both inputs had a 1 there, and for XOR it means only one of them did. The bars compare the size of the two inputs with the size of the answer. If a shift gives a much larger or smaller answer than you expected, check the shift amount you typed.
