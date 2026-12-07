---
id: TLS-0444
title: Scientific Notation Converter
slug: scientific-notation-converter
description: "Convert decimal numbers to scientific notation and back again in your browser. Type a decimal number, or a mantissa and an exponent, to see both forms."
category: all-mathematics-tools
subcategory: ""
topics: [scientific notation, converter, exponents, powers of ten, math]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: scientific-notation-converter
faq:
  - q: "What does the Scientific Notation Converter do?"
    a: "It converts both ways between a decimal number and scientific notation. Type a decimal number, or type a mantissa and an exponent, and the tool shows the other form."
  - q: "What is 12300 in scientific notation?"
    a: "It is 1.23 x 10^4. The mantissa is 1.23 and the exponent is 4, because 1.23 times 10 to the power of 4 is 12300."
  - q: "What is 0.0045 in scientific notation?"
    a: "It is 4.5 x 10^-3. The mantissa is 4.5 and the exponent is -3, because 4.5 times 10 to the power of -3 is 0.0045."
  - q: "What is 1.23 x 10^4 as a decimal number?"
    a: "It is 12300. You move the decimal point 4 places to the right, which turns 1.23 into 12300."
  - q: "Does my input leave my browser?"
    a: "No. The work happens in your browser on your own device, and nothing is sent anywhere. The numbers you type stay with you."
---

Scientific notation writes a number as a mantissa times a power of 10, like 1.23 x 10^4 for 12300. It is a short way to write very large or very small numbers. This tool converts both ways in your browser, from a decimal number to scientific notation and from scientific notation back to a decimal number, and shows the parts as bars. You can copy or save the result, and nothing is sent anywhere.

## Try next

- {{link:TLS-0413}}
- {{link:TLS-0414}}

## How to use

Type a decimal number in the first box, and the mantissa and exponent fill in by themselves. Or type a mantissa and an exponent in the lower boxes, and the decimal number fills in by itself. The result appears at once, with bars below it. Press Try an example to see 12300 as 1.23 x 10^4. Press Copy result to copy the result, or Download result to save it as a text file. Press Clear to start again, or press Escape on your keyboard to clear. If a box is empty, or if it holds anything that is not a number, the tool shows a plain message.

## The logic

To write a number in scientific notation, the tool moves the decimal point until only one non-zero digit sits before it, and counts the places moved. Moving right gives a positive exponent, and moving left gives a negative exponent. To go back, the tool multiplies the mantissa by 10 to the power of the exponent, which moves the decimal point back by that many places.

## Worked example

Type 12300. The decimal point moves 4 places to the left, so the answer is 1.23 x 10^4. Type 0.0045 next. The decimal point moves 3 places to the right, so the answer is 4.5 x 10^-3. Type a mantissa of 1.23 and an exponent of 4 in the lower boxes, and the decimal form is 12300, because the point moves 4 places to the right.

## What the result means

The result line shows the decimal number and its scientific form side by side. The bars compare the decimal value, the mantissa and the exponent, so you can see how the parts relate. A positive exponent means a large number, a negative exponent means a small number, and an exponent of 0 means the mantissa is the number itself.
