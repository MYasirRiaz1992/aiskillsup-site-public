---
id: TLS-1390
title: Binary to Decimal Converter
slug: binary-to-decimal-converter
description: "Convert any binary number to decimal in your browser. Type 0s and 1s and see the decimal value at once, with each place value shown step by step."
category: converter-tools
topics: [binary, decimal, converter, number, base]
entities: [binary number, decimal number]
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: binary-to-decimal-converter
faq:
  - q: "What is a binary number?"
    a: "A binary number uses only the digits 0 and 1. Computers store and work with all data in binary, and each place in the number is a power of 2."
  - q: "How do I convert binary to decimal by hand?"
    a: "Give each bit its place value, starting with 1 on the right and doubling as you move left, then add the place values of the bits that are 1. For 1010, that is 8 plus 2, which is 10."
  - q: "What happens if I type a digit other than 0 or 1?"
    a: "The tool shows an error, because a binary number can only contain 0 and 1. Remove the other digit and try again."
  - q: "How long can the binary number be?"
    a: "The tool takes up to 53 bits, which is more than enough for everyday use and for school work."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the conversion runs in your browser only."
---

Binary numbers use only 0 and 1, and they sit behind everything a computer does. Each place in a binary number is worth twice the place to its right, so reading a binary number means adding up the place values of the bits that are 1. This converter turns any binary number into its decimal value at once, and it shows the place values so you can see how the answer is built.

## Try next

- {{link:TLS-0012}}
- {{link:TLS-0406}}

## How to use

Type a binary number made of 0s and 1s in the box, then press Convert to decimal and read the answer under the buttons. The answer shows the decimal value and the sum of the place values. The bars below the answer show how much each bit adds to the total. Press Try an example to convert 1010, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

Each bit has a place value that is a power of 2. The rightmost bit is worth 1, the next is worth 2, then 4, then 8, and so on, doubling each time you move left. A bit that is 1 adds its place value to the total, and a bit that is 0 adds nothing. The decimal value is the sum of the place values of all the bits that are 1. For 1010, the bits from the left are worth 8, 4, 2 and 1, the 1 bits are the 8 and the 2, and 8 plus 2 is 10.

## Worked example

Enter 1010 and press Convert to decimal. The tool shows binary 1010 equals decimal 10, because 8 plus 2 is 10. Enter 11111111 and press Convert to decimal. The tool shows binary 11111111 equals decimal 255, because 128 plus 64 plus 32 plus 16 plus 8 plus 4 plus 2 plus 1 is 255. You can check the first answer by hand: the places from the right are 1, 2, 4 and 8, the 1 bits sit at 8 and 2, and 8 plus 2 is 10.

## What the result means

The decimal value is the ordinary number that the binary number stands for, the same number you would write in daily life. A larger binary number with more bits gives a larger decimal value, and each extra bit on the left doubles the largest value the number can hold. If the tool shows an error, check that you typed only 0s and 1s, with no spaces or other digits.
