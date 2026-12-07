---
id: TLS-1506
title: Cubic Equation Solver
slug: cubic-equation-solver
description: "Solve a cubic equation and find its real roots. Enter the four coefficients and get each root, checked by putting it back into the equation."
category: all-mathematics-tools
topics: [cubic equation, algebra, roots, polynomial, maths]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: cubic-equation-solver
faq:
  - q: "What is a cubic equation?"
    a: "A cubic equation is an equation with x cubed as its highest power. It has the form a x cubed plus b x squared plus c x plus d equals 0."
  - q: "How many roots can a cubic equation have?"
    a: "A cubic equation can have one, two, or three real roots. This tool shows the real roots and checks each one."
  - q: "How does the tool check a root?"
    a: "The tool puts each root back into the equation. If the answer is zero, or very close to zero, the root is correct."
  - q: "What if a is zero?"
    a: "If a is zero, the equation is not cubic, so the tool asks you to enter a value for a that is not zero."
  - q: "What does the chart show?"
    a: "The chart shows each root as a bar on a scale, so you can see where the roots sit and how far apart they are."
---

A cubic equation has x cubed as its highest power, and solving it by hand takes many steps. This free cubic equation solver finds the real roots for you. Enter the four coefficients and get each root, with a check that proves the root is correct.

## Try next

- {{link:TLS-1390}}
- {{link:TLS-1446}}

## How to use

Type the four coefficients a, b, c, and d for the equation a x cubed plus b x squared plus c x plus d equals 0. The value of a must not be zero. Press Solve equation and the tool shows each real root to four decimal places, with a check number next to it. A chart below the result shows the roots on a scale. Press Try an example to solve x cubed minus 6x squared plus 11x minus 6 equals 0. Press Clear to start again, Copy result to copy the answer, or Download result to save it as a text file.

## The logic

The tool first shifts the equation to remove the x squared term, which leaves a simpler form with only x cubed, x, and a constant. From that form it works out a discriminant, a single number that tells it which case applies. If the discriminant is positive, there is one real root, found with the Cardano formula using cube roots. If it is zero or negative, there are three real roots, found with the trigonometric form using cosines. Each root is then put back into the original equation, and the tool shows how close the answer is to zero.

## Worked example

Use the example: x cubed minus 6x squared plus 11x minus 6 equals 0, so a is 1, b is minus 6, c is 11, and d is minus 6. The tool finds three real roots: 1, 2, and 3. Put 1 back in: 1 minus 6 plus 11 minus 6 equals 0. Put 2 back in: 8 minus 24 plus 22 minus 6 equals 0. Put 3 back in: 27 minus 54 plus 33 minus 6 equals 0. Each check gives zero, so all three roots are correct.

## What the result means

Each root is a value of x that makes the equation equal zero. The check number next to a root should be zero, or very close to zero, which proves the root is right. If the tool finds only one real root, the other two roots are not real numbers, and the tool says so. Use the chart to see how far apart the roots are.
