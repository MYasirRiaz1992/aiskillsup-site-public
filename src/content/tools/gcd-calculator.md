---
id: TLS-0433
title: GCD Calculator
slug: gcd-calculator
description: "Find the greatest common divisor of two whole numbers in your browser. Type two numbers and see their GCD at once, with a plain answer to copy or save."
category: all-mathematics-tools
subcategory: ""
topics: [gcd, greatest common divisor, factors, math, divisors]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: gcd-calculator
faq:
  - q: "What does the GCD Calculator do?"
    a: "It finds the greatest common divisor of two whole numbers, the largest number that divides both of them with no remainder."
  - q: "What is the GCD of 12 and 18?"
    a: "It is 6. Both 12 and 18 divide by 6 with no remainder, and no larger number divides both."
  - q: "What is the GCD of 7 and 13?"
    a: "It is 1. The numbers 7 and 13 share no divisor above 1, so they are coprime."
  - q: "What is the GCD of 24 and 36?"
    a: "It is 12. Both 24 and 36 divide by 12 with no remainder, and no larger number divides both."
  - q: "Does my input leave my browser?"
    a: "No. The work happens in your browser on your own device, and nothing is sent anywhere. The numbers you type stay with you."
---

The GCD is the greatest common divisor of two numbers, the largest number that divides both with no remainder. This tool finds it in your browser, shows it at once, and shows bars that compare the two numbers with their GCD. Nothing is sent anywhere.

## Try next

- {{link:TLS-0412}}
- {{link:TLS-0413}}

## How to use

Type the first number and the second number in the boxes, for example 12 and 18. The GCD appears at once, with a bar for each number and a bar for the GCD below it. Press Try an example to find the GCD of 12 and 18. Press Copy result to copy the result, or Download result to save it as a text file. Press Clear to start again, or press Escape on your keyboard to clear. If a box is empty, if a number is not a whole number, or if both numbers are 0, the tool shows a plain message.

## The logic

The tool uses the Euclidean method. It divides the larger number by the smaller number and keeps the remainder, then divides the smaller number by that remainder, and keeps going until the remainder is 0. The last number that divided with no remainder is the GCD. For 12 and 18, 18 divided by 12 leaves 6, and 12 divided by 6 leaves 0, so the GCD is 6.

## Worked example

Type 12 and 18. The GCD is 6, because 6 divides both with no remainder and no larger number does. Type 7 and 13 next. The GCD is 1, because they share no divisor above 1. Type 24 and 36 and the GCD is 12, because 12 divides both with no remainder and no larger number does.

## What the result means

The result line names the GCD of your two numbers. The bars show the two numbers and the GCD, so you can see how the GCD compares with them. A GCD of 1 means the numbers share no divisor above 1, and they are called coprime. A large GCD means the two numbers share a large common divisor.
