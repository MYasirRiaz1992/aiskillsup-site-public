---
id: TLS-1315
title: Critical Points and Extrema Finder
slug: critical-points-extrema-finder-curve
description: "Find the critical points of a cubic curve and classify each one as a local maximum or minimum using the first and second derivatives."
category: all-mathematics-tools
topics: [calculus, critical-points, extrema, cubic, derivatives]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: critical-points-extrema-finder-curve
faq:
  - q: "What is a critical point?"
    a: "A critical point is a place where the derivative of a function is zero, so the curve flattens out for a moment. For a cubic curve, these are the points where the curve can turn around and form a peak or a valley."
  - q: "How do you know if a critical point is a maximum or a minimum?"
    a: "Use the second derivative at that point. If the second derivative is positive, the curve bends upward there and the point is a local minimum. If it is negative, the curve bends downward and the point is a local maximum."
  - q: "Can a cubic have no critical points?"
    a: "Yes. If the derivative has no real roots, the curve keeps rising or keeps falling and never turns around, so there are no critical points to find."
  - q: "Why must coefficient a not be zero?"
    a: "If a is zero, the function is no longer a cubic, it becomes a quadratic or simpler curve, and the method for a cubic no longer applies."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

When a curve rises and falls, the places where it turns around are its critical points, and they tell you where the peaks and valleys sit. For a cubic curve, those turning points come from the derivative, which is a quadratic, and the second derivative tells you whether each point is a local maximum or a local minimum. This tool finds those points for any cubic you type in, so you can see the shape of the curve without plotting it by hand.

## Try next

- {{link:TLS-0406}}
- {{link:TLS-0438}}

## How to use

Type the four coefficients a, b, c and d for the cubic a times x cubed plus b times x squared plus c times x plus d. Coefficient a must not be zero. Press Find critical points and read the answer under the buttons. The answer lists each critical point with its x value, its type, and the value of the function there. The bars below the answer compare the function values at the critical points. Press Try an example to test the curve x cubed minus 3x, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

The derivative of the cubic is 3a times x squared plus 2b times x plus c. Setting the derivative to zero gives a quadratic equation, and the tool solves it with the quadratic formula. If the discriminant is negative, there are no real roots and no critical points. If it is zero, there is one repeated critical point. If it is positive, there are two different critical points. Each point is then classified with the second derivative, 6a times x plus 2b: a positive value means a local minimum, a negative value means a local maximum, and zero means the point is neither.

## Worked example

Enter a as 1, b as 0, c as -3 and d as 0, which gives the function x cubed minus 3x, then press Find critical points. The derivative is 3 times x squared minus 3, and setting it to zero gives x squared equals 1, so the critical points are x equals -1 and x equals 1. The second derivative is 6x, which is -6 at x equals -1 and 6 at x equals 1. So x equals -1 is a local maximum with f(x) equals 2, and x equals 1 is a local minimum with f(x) equals -2.

## What the result means

A local maximum is a peak: the curve rises up to that point and then falls away. A local minimum is a valley: the curve falls down to that point and then rises again. The function values at the critical points tell you how high the peak is and how low the valley is. If the tool reports no critical points, the cubic is strictly rising or strictly falling across its whole range, so it has no peaks or valleys at all.
