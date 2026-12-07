---
id: TLS-1301
title: Arc Length and Surface Area Calculator
slug: arc-length-surface-area-of-revolution
description: "Work out the arc length and surface area of revolution for y equals x, x squared, square root of x or sin x over any interval, by numerical integration."
category: all-mathematics-tools
topics: [arc-length, surface-area, calculus, integration, calculator]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: arc-length-surface-area-of-revolution
faq:
  - q: "What is arc length?"
    a: "Arc length is the length of a curve measured along the curve itself, from one end of the interval to the other. For a straight line it is the same as the straight distance, and for a bent curve it is longer."
  - q: "What is the surface area of revolution?"
    a: "When you spin a curve around the x axis, it sweeps out a surface. The surface area of revolution is the area of that surface, worked out from the height of the curve and its length."
  - q: "Why does the tool use numerical integration?"
    a: "Most arc length integrals have no neat exact answer, so the tool adds up many tiny slices with Simpson's rule, using 1000 steps. That gives an answer that is correct to several decimal places."
  - q: "Why does the square root need the interval to start at 0 or above?"
    a: "The square root of a negative number is not a real number, so the curve y equals the square root of x only exists for x from 0 upwards. The tool stops you from entering a start below 0."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

The length of a curve and the area of the surface it sweeps out when spun around the x axis are two classic calculus questions. Both come from integrals that are hard to work out by hand for most curves, so this calculator does the work with numerical integration. Pick a function, y equals x, x squared, square root of x or sin x, choose an interval, and the tool gives you the arc length and the surface area of revolution about the x axis.

## Try next

- {{link:TLS-0406}}
- {{link:TLS-0438}}

## How to use

Pick a function from the list, then type the start and the end of the interval in the two boxes. Press Calculate arc length and read the answer under the buttons. The answer gives the arc length and the surface area of revolution about the x axis. The bars below the answer compare the two numbers. Press Try an example to work out y equals x from 0 to 1, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

The arc length of y equals f of x from a to b is the integral of the square root of 1 plus the square of the slope, f prime of x. The surface area of revolution about the x axis is 2 pi times the integral of the height of the curve times the same square root. The tool works out both integrals with Simpson's rule and 1000 steps, which adds up the slices with weights 1, 4, 2, 4, 2 and so on, ending with 1. The slopes are 1 for y equals x, 2x for y equals x squared, 1 over 2 times the square root of x for y equals the square root of x, and cos x for y equals sin x. For the square root curve, the slope is not finite at x equals 0, so the tool changes the variable to u equals the square root of x, which turns the arc length into the integral of the square root of 4u squared plus 1, a smooth curve that Simpson's rule handles well, and the surface area into the integral of 2 pi times the square root of x plus one quarter.

## Worked example

Pick y equals x, enter a start of 0 and an end of 1, then press Calculate arc length. The tool shows an arc length of 1.4142 and a surface area of revolution of 4.4429. You can check the arc length: the slope of y equals x is 1 everywhere, so the length is the integral of the square root of 2 from 0 to 1, which is the square root of 2, about 1.4142. The surface area is 2 pi times the integral of x times the square root of 2 from 0 to 1, which is pi times the square root of 2, about 4.4429, and the tool matches both.

## What the result means

The arc length tells you how long the curve is along its own path, which is always at least as long as the straight distance between its ends. The surface area tells you how much surface the curve sweeps out when it spins around the x axis, which grows when the curve sits higher above the axis or when the curve is longer. If you widen the interval, both numbers grow. The result is a plain guide based on the numbers you typed, worked out by numerical integration to four decimal places.
