---
id: TLS-1342
title: Modulo Arithmetic and Congruence Solver
slug: modulo-arithmetic-linear-congruence
description: "Work out a mod m and solve linear congruences like ax equals b mod m. Get every solution in range, or a plain note when none exist."
category: all-mathematics-tools
topics: [modulo arithmetic, congruence, modular arithmetic, number theory, linear congruence]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: modulo-arithmetic-linear-congruence
faq:
  - q: "What does a mod m mean?"
    a: "It is the remainder when a is divided by m. For example, 17 mod 5 is 2, because 17 divided by 5 leaves a remainder of 2."
  - q: "What is a linear congruence?"
    a: "It is an equation of the form a times x equals b mod m. You are looking for whole numbers x that make both sides leave the same remainder when divided by m."
  - q: "When does a congruence have no solution?"
    a: "When the greatest common divisor of a and m does not divide b. For example, 2x equals 1 mod 4 has no solution, because the left side is always even mod 4 and 1 is odd."
  - q: "Can a congruence have more than one solution?"
    a: "Yes. When the greatest common divisor of a and m is above 1 and it divides b, there is one solution for each multiple of that divisor, all inside the range from 0 to m minus 1."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

Modulo arithmetic is the maths of remainders, and it sits behind clocks, calendars, codes and computer science. When you say 17 mod 5 is 2, you are saying that 17 leaves a remainder of 2 when divided by 5. A linear congruence asks a harder question: which numbers x make a times x leave the same remainder as b when divided by m. This tool works out a plain remainder and solves linear congruences, giving every solution in range or a plain note when none exist.

## Try next

- {{link:TLS-1335}}
- {{link:TLS-1317}}

## How to use

Choose what to do: work out a mod m, or solve a times x equals b mod m. Type a as a whole number, type the modulus m as a whole number above zero, and for solving also type b. Press Calculate answer and read the answer under the buttons. Press Try an example to work out 17 mod 5, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

A remainder is found by dividing and keeping what is left over, and this tool always gives a remainder between 0 and m minus 1, even for negative numbers. For a congruence a times x equals b mod m, the tool first finds g, the greatest common divisor of a and m. If g does not divide b, there is no solution, and the tool says so plainly. If g does divide b, the tool divides a, b and m by g, finds the inverse of the smaller a with the extended Euclidean method, and multiplies it by the smaller b to get the first solution. When g is 1, that is the only solution in range. When g is above 1, there are g solutions, spaced by the smaller m, all inside the range from 0 to m minus 1.

## Worked example

First, 17 mod 5. Five goes into 17 three times, which is 15, and 17 minus 15 leaves 2, so the answer is 2. Next, solve 3x equals 1 mod 7. The greatest common divisor of 3 and 7 is 1, so there is exactly one solution in the range from 0 to 6. The inverse of 3 mod 7 is 5, because 3 times 5 is 15, and 15 mod 7 is 1. Multiply the inverse by b, which is 1, and the first solution is 5. Check it: 3 times 5 is 15, and 15 mod 7 is 1, so x equals 5 is correct. A case with no solution is 2x equals 1 mod 4, because 2 and 4 share the factor 2, and 2 does not divide 1.

## What the result means

For a plain remainder, the answer is a number from 0 to m minus 1, and it tells you where a sits in the cycle of length m. For a congruence, the answer is the value or values of x that make the equation true mod m. One solution means the equation pins x down to a single spot in the range. Several solutions mean the equation is looser, and each listed value works, spaced evenly across the range. No solution means the equation can never hold, because the left side can only reach certain remainders and b is not one of them. You can check any listed solution by hand: multiply a by x, divide by m, and confirm the remainder equals b mod m.
