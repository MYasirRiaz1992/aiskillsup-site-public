---
id: TLS-1369
title: Taylor and Maclaurin Series Generator
slug: taylor-maclaurin-series-generator
description: "Generate the Taylor or Maclaurin series of a function term by term. See the coefficients, the pattern and the series up to any order."
category: all-mathematics-tools
topics: [taylor series, maclaurin series, power series, calculus, approximation]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: taylor-maclaurin-series-generator
faq:
  - q: "What is a Taylor series?"
    a: "A Taylor series writes a function as a sum of powers of x minus a, using the values of the function and its derivatives at the center a. Near the center, the sum is close to the function."
  - q: "What is a Maclaurin series?"
    a: "A Maclaurin series is a Taylor series with the center at zero. It writes the function as a sum of powers of x, starting with the value of the function at zero."
  - q: "How many terms should I use?"
    a: "More terms give a closer match, but only near the center. Four to six terms are enough to see the pattern and to get a good approximation close to the center."
  - q: "Why do some terms disappear?"
    a: "A term disappears when its coefficient is zero. In the Maclaurin series of sin x, every even term is zero, so only odd powers of x appear."
  - q: "Does the series work far from the center?"
    a: "Not always. Every series has a range where it converges to the function. Far outside that range, adding more terms can make the sum worse instead of better."
---

A Taylor series turns a function into a sum of powers, built from the values of the function and its derivatives at a chosen center. A Maclaurin series is the same idea with the center at zero. These series are useful because a long sum of simple powers can stand in for a hard function, and more terms give a closer match near the center. This generator builds the series term by term and shows each coefficient.

## Try next

- {{link:TLS-0406}}
- {{link:TLS-1317}}

## How to use

Choose a function from the list, then type the center a. Use 0 for a Maclaurin series. Type the number of terms, from 1 to 12, and press Calculate answer. Read the series with the coefficient of each term under the buttons. Press Try an example to see the Maclaurin series of e to the power x with 4 terms, or press Clear to start again.

## The logic

The term for n is the nth derivative of the function at the center, divided by n factorial, times x minus a to the power n. For e to the power x, every derivative is e to the power x, so at zero every derivative is 1 and the coefficients are 1 over n factorial. For sin x, the derivatives cycle through sin, cos, minus sin and minus cos, so at zero the even terms vanish and the odd terms alternate in sign. The factorial in the denominator makes the terms shrink fast near the center.

## Worked example

The Maclaurin series of e to the power x uses the center zero and 4 terms. The derivatives at zero are all 1, and the factorials are 1, 1, 2 and 6, so the coefficients are 1, 1, 1 over 2 and 1 over 6. The series starts 1 plus x plus x squared over 2 plus x cubed over 6. At x equals 0.5, these four terms give about 1.6458, while the true value of e to the power 0.5 is about 1.6487.

## What the result means

Each term adds a correction that makes the sum hug the function more closely near the center. The first term is the value of the function at the center, the next term adds the slope, and later terms add the bend and higher twists. Terms with a zero coefficient drop out, which is why the series of sin x has only odd powers and the series of cos x has only even powers. Near the center a few terms are enough, but far away the series may need many terms or may not match the function at all.
