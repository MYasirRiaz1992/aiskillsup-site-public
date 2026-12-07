---
id: TLS-1319
title: Double and Triple Integral Solver
slug: double-triple-integral-solver
description: "Work out double and triple integrals over a rectangle or box with midpoint numeric integration and see the approximate answer clearly."
category: all-mathematics-tools
topics: [calculus, double-integral, triple-integral, integration, calculator]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: double-triple-integral-solver
faq:
  - q: "What is a double integral?"
    a: "A double integral adds up the values of a function over a flat region, in this tool a rectangle. It can give the volume under a surface or the total of a quantity spread over an area."
  - q: "What is a triple integral?"
    a: "A triple integral adds up the values of a function over a three dimensional region, in this tool a box. It can give the total mass of a solid or the volume of a region in space."
  - q: "What is midpoint numeric integration?"
    a: "The midpoint rule splits the region into many small cells, samples the function at the centre of each cell, and adds those values up, scaled by the size of each cell. More cells give a closer answer."
  - q: "Why is the answer called an approximation?"
    a: "The midpoint rule samples the function at a finite number of points instead of covering every point in the region, so the answer is very close but not exact. For the simple presets here, it is accurate to four decimal places or better."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

A single integral adds up values along a line, but many real problems spread over an area or through a solid. A double integral covers a rectangle, and a triple integral covers a box, and both are hard to work out by hand for most functions. This solver uses the midpoint rule, a numeric method that samples the function at the centre of many small cells, so you can get a good answer for the preset integrands without doing pages of algebra.

## Try next

- {{link:TLS-0438}}
- {{link:TLS-0420}}

## How to use

Pick double or triple integral, then pick an integrand from the list. For a double integral, the choices are 1, x, y, x times y, and x squared plus y squared. For a triple integral, the choices are 1, x, and x times y times z. Then type the x limits a and b and the y limits c and d, and for a triple integral also the z limits e and f. Each lower limit must be smaller than its upper limit. Press Calculate integral and read the answer under the buttons. The bars below the answer show sample values of the integrand across the region. Press Try an example to test the integrand 1 over the unit square, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

The midpoint rule splits the rectangle into a 50 by 50 grid of small cells, or the box into a 20 by 20 by 20 grid of small cells. It works out the integrand at the centre of each cell, adds all those values together, and multiplies by the area or volume of one cell. Sampling at the centre of each cell, rather than at a corner, makes the estimate much more accurate for smooth functions. The tool checks the limits and the integrand choice first, so a triple integrand cannot be used with a double integral by mistake.

## Worked example

Pick double integral with the integrand 1, set the x limits to 0 and 1 and the y limits to 0 and 1, then press Calculate integral. The integrand is 1 everywhere, so the integral is just the area of the unit square, which is 1. The midpoint rule gives 1 exactly. As a second check, pick the integrand x over the same unit square. The average value of x across the square is 0.5, and the area is 1, so the integral is 0.5, and the midpoint rule gives 0.5.

## What the result means

A double integral of 1 over a rectangle is the area of that rectangle, and a double integral of another function is the volume under that surface over the rectangle. A triple integral of 1 over a box is the volume of that box, and a triple integral of another function adds up that function through the whole box. A larger answer means either a bigger region or larger values of the integrand inside it. Remember that the answer is a numeric approximation, so it is very close to the exact value but may differ in the last decimal places.
