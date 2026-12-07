---
id: TLS-0431
title: Prime Number Checker
slug: prime-number-checker
description: "Check if a number is prime in your browser. Type any whole number, see if it is prime, and find its smallest factor when it is not prime."
category: all-mathematics-tools
subcategory: ""
topics: [prime, prime numbers, factors, math, number theory]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: prime-number-checker
faq:
  - q: "What does the Prime Number Checker do?"
    a: "It checks if a whole number is prime. If the number is not prime, it shows the smallest factor, so you can see at once why it is not prime."
  - q: "Is 17 a prime number?"
    a: "Yes. 17 has no divisors other than 1 and 17, so it is prime."
  - q: "Is 18 a prime number?"
    a: "No. 18 is not prime because 2 divides it, so its smallest factor is 2."
  - q: "Is 1 a prime number?"
    a: "No. 1 is not prime, because a prime number must be above 1 and have exactly two divisors, 1 and itself."
  - q: "Does my input leave my browser?"
    a: "No. The work happens in your browser on your own device, and nothing is sent anywhere. The number you type stays with you."
---

A prime number is a whole number above 1 that has only two divisors, 1 and itself. This tool checks any whole number in your browser, tells you if it is prime, and shows the smallest factor when it is not. Nothing is sent anywhere.

## Try next

- {{link:TLS-0407}}
- {{link:TLS-0408}}

## How to use

Type a whole number in the box, for example 17. The answer appears at once, with bars that compare the number with its smallest factor. Press Try an example to check 17. Press Copy result to copy the result, or Download result to save it as a text file. Press Clear to start again, or press Escape on your keyboard to clear. If the box is empty, if the number is below 1, or if it is not a whole number, the tool shows a plain message.

## The logic

The tool tries to divide your number by 2, then by 3, then by 5, and so on, up to the square root of the number. If any of those numbers divides it with no remainder, that number is a factor, so the number is not prime, and the first one found is the smallest factor. If none divides it, the number is prime. The number 1 is a special case, and it is not prime.

## Worked example

Type 17. No number from 2 up to the square root of 17 divides it, so 17 is prime. Type 18 next. The number 2 divides 18, so 18 is not prime, and its smallest factor is 2. Type 2 and the answer is prime, because 2 has only 1 and itself as divisors. Type 1 and the answer is not prime, because a prime number must be above 1.

## What the result means

The result line says plainly if your number is prime or not. For a number that is not prime, it names the smallest factor, so you can see the division that proves it. The bars compare the number with its smallest factor. For a prime number, the two bars match, because the smallest factor besides 1 is the number itself.
