---
id: TLS-1360
title: Sequence and Series Generator
slug: sequence-series-generator
description: "Make arithmetic and geometric sequences in seconds. Type the first term and the step, list the first n terms, and see the nth term and the sum."
category: all-mathematics-tools
topics: [sequences, arithmetic sequence, geometric sequence, series, nth term]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: sequence-series-generator
faq:
  - q: "What is the difference between an arithmetic and a geometric sequence?"
    a: "In an arithmetic sequence you add the same number each time, and that number is the common difference. In a geometric sequence you multiply by the same number each time, and that number is the common ratio."
  - q: "What is the nth term of a sequence?"
    a: "The nth term is the term in position n. In the sequence 2, 5, 8, 11, the 1st term is 2, the 2nd term is 5, and the 10th term is 29."
  - q: "What is a series?"
    a: "A series is the sum of the terms of a sequence. The sum of the first 4 terms of 2, 5, 8, 11 is 2 + 5 + 8 + 11, which is 26."
  - q: "How many terms can I list at once?"
    a: "You can list from 1 to 50 terms. That keeps the list short enough to read on a phone screen."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

A sequence is a list of numbers that follows a rule, and a series is the sum of those numbers. The two simplest rules are arithmetic and geometric. In an arithmetic sequence you add the same number each time, and in a geometric sequence you multiply by the same number each time. This generator lists the first n terms of either kind, gives you the nth term, and adds the terms up, so you can check homework, spot the pattern in a list of numbers, or test a formula.

## Try next

- {{link:TLS-1339}}
- {{link:TLS-0406}}

## How to use

Choose the sequence type, arithmetic or geometric. Type the first term, then type the common difference for an arithmetic sequence or the common ratio for a geometric sequence. Type how many terms you want, n, from 1 to 50. Press Calculate answer and read the list of terms, the nth term and the sum under the buttons. Press Try an example to test the arithmetic sequence that starts 2, 5, 8, 11, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

For an arithmetic sequence with first term a and common difference d, the term in position n is a + (n - 1) times d. The sum of the first n terms is n divided by 2, times the sum of the first term and the last term. For a geometric sequence with first term a and common ratio r, the term in position n is a times r to the power n - 1. The sum of the first n terms is a times (r to the power n minus 1) divided by (r minus 1), when r is not 1. When r is 1, every term equals a, so the sum is n times a.

## Worked example

Take the arithmetic sequence 2, 5, 8, 11. The first term is 2 and the common difference is 3, because 5 minus 2 is 3. The 10th term is 2 + 9 times 3, which is 2 + 27, which is 29. The sum of the first 10 terms is 10 divided by 2, times (2 + 29), which is 5 times 31, which is 155. Now take the geometric sequence 2, 6, 18. The first term is 2 and the common ratio is 3, because 6 divided by 2 is 3. The 5th term is 2 times 3 to the power 4, which is 2 times 81, which is 162.

## What the result means

The list of terms shows the sequence as it grows, so you can see the pattern at a glance. The nth term is the value in the last position you asked for, and it is the term most exam questions ask about. The sum is the total of all the listed terms, which is the series. If the terms grow fast, as they do in a geometric sequence with a ratio above 1, the sum grows fast too, and that is why the 5th term of 2, 6, 18 is already 162.
