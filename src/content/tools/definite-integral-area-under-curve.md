---
id: TLS-1316
title: Definite Integral Calculator
slug: definite-integral-area-under-curve
description: "Work out a definite integral with Simpson's rule. Pick a function, set the limits, and see the area under the curve with a table of values."
category: all-mathematics-tools
topics: [calculus, integral, simpson, area, calculator]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: definite-integral-area-under-curve
faq:
  - q: "What is a definite integral?"
    a: "A definite integral is the area under a curve between two limits, a and b. It adds up the small slices of area under the curve from a to b into one number."
  - q: "What is Simpson's rule?"
    a: "Simpson's rule is a way to work out an integral by numbers instead of by hand. It splits the range into many thin slices, samples the function at the edge of each slice, and combines those values with weights of 1, 4 and 2 to estimate the area."
  - q: "Why does 1 divided by x need limits away from zero?"
    a: "The function 1 divided by x is not defined at x equals 0, and it grows without bound near zero, so the area cannot be worked out across zero. Both limits must be positive or both negative."
  - q: "Why must the lower limit be smaller than the upper limit?"
    a: "The integral is defined from a smaller value to a larger one. If a is larger than b, the direction of the range is reversed and the tool asks you to swap them."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

A definite integral measures the area under a curve between two limits, and it is one of the most useful ideas in calculus. It can tell you the total distance from a speed curve, the total amount from a rate, or simply how much space sits under a graph. This calculator works out that area with Simpson's rule, a numeric method that is accurate enough for everyday use, and it shows the function values along the way so you can see how the curve behaves.

## Try next

- {{link:TLS-0406}}
- {{link:TLS-0420}}

## How to use

Pick a function from the list: x squared, x cubed, sin x, e to the power x, 1 divided by x, or the square root of x. Then type the lower limit a and the upper limit b. The lower limit must be smaller than the upper limit. For 1 divided by x, both limits must be on the same side of zero. For the square root of x, the lower limit must not be negative. Press Calculate integral and read the answer under the buttons. The bars below the answer show the function values at 11 evenly spaced points. Press Try an example to test x squared from 0 to 1, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

Simpson's rule splits the range from a to b into 1000 even slices. It takes the function value at the start and the end, then adds the values at the inner points with a weight of 4 for odd points and 2 for even points, and multiplies the whole sum by the slice width divided by 3. Using 1000 slices makes the estimate very close to the exact area for smooth functions. The tool checks the limits first, so a function that is not defined inside the range, such as 1 divided by x across zero, is stopped with a plain message.

## Worked example

Pick x squared, set a to 0 and b to 1, then press Calculate integral. The exact answer is one third, about 0.3333, because the antiderivative of x squared is x cubed divided by 3, and 1 cubed divided by 3 minus 0 is one third. Simpson's rule with 1000 slices gives the same value to four decimal places, about 0.3333.

## What the result means

The answer is the signed area under the curve between your two limits. If the curve sits above zero, the area is positive. If part of the curve dips below zero, that part counts as negative area and reduces the total. A larger answer means more area under the curve, either because the range is wider or because the function values are larger. The table of values helps you check that the curve behaves the way you expect between the limits.
