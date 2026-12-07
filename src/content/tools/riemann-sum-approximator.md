---
id: TLS-1356
title: Riemann Sum Approximator
slug: riemann-sum-approximator
description: "Approximate a definite integral with left, right, midpoint and trapezoidal Riemann sums. Compare each sum with the exact integral and see the error."
category: all-mathematics-tools
topics: [riemann sum, definite integral, calculus, approximation, trapezoidal rule]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: riemann-sum-approximator
faq:
  - q: "What is a Riemann sum?"
    a: "It is a way to approximate the area under a curve by splitting the interval into rectangles, working out the area of each rectangle, and adding them up."
  - q: "What is the difference between left, right and midpoint sums?"
    a: "The left sum uses the height at the left end of each rectangle, the right sum uses the height at the right end, and the midpoint sum uses the height at the middle of each rectangle."
  - q: "What is the trapezoidal sum?"
    a: "It joins the ends of each strip with a straight line, so each strip is a trapezium instead of a rectangle. It is often more accurate than the left or right sum with the same number of strips."
  - q: "Does a larger n always give a better answer?"
    a: "Yes, in general. More rectangles mean narrower strips, so the rectangles follow the curve more closely and the error gets smaller."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

A definite integral gives the exact area under a curve, but the exact answer is not always easy to find by hand. A Riemann sum gives a close estimate by splitting the interval into rectangles and adding their areas. This tool works out left, right, midpoint and trapezoidal sums for four common functions, and it shows the exact integral next to the estimate, so you can see how close the estimate is.

## Try next

- {{link:TLS-0407}}
- {{link:TLS-1317}}

## How to use

Choose a function: x squared, x cubed, sin(x) or 1 over x. Choose a method: Left sum, Right sum, Midpoint sum or Trapezoidal sum. Type the lower limit a, the upper limit b and the number of rectangles n, then press Calculate answer and read the answer under the buttons. Press Try an example to test the left sum of x squared from 0 to 1 with 4 rectangles, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

Split the interval from a to b into n equal parts, each of width dx equals b minus a over n. For the left sum, use the function value at the left end of each part. For the right sum, use the value at the right end. For the midpoint sum, use the value at the middle of each part. For the trapezoidal sum, take the average of the two end values for each part. Multiply each height by dx and add them up. The exact integrals are known: the integral of x squared is x cubed over 3, of x cubed is x to the power 4 over 4, of sin(x) is minus cos(x), and of 1 over x is the natural log of x.

## Worked example

Take the left Riemann sum of x squared from 0 to 1 with 4 rectangles. The width is 0.25, and the left heights are 0 squared, 0.25 squared, 0.5 squared and 0.75 squared, which are 0, 0.0625, 0.25 and 0.5625. Add them to get 0.875, then multiply by 0.25 to get 0.21875. The exact integral is 1 over 3, about 0.3333, so the left sum is below the true value here because the curve rises and the left heights are too low.

## What the result means

The answer is the estimated area under the curve from a to b, with the exact integral and the error shown next to it. A positive error means the sum is above the exact value, and a negative error means it is below. For a rising curve, the left sum is too low and the right sum is too high. The midpoint and trapezoidal sums are usually closer, and raising n brings every method closer to the exact value.
