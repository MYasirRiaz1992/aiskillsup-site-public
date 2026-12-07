---
id: TLS-1347
title: Partial Derivative Calculator
slug: partial-derivative-engine
description: "Find partial derivatives of a function of x and y. Use an exact preset or type a general expression and get numeric partial derivatives at a point."
category: all-mathematics-tools
topics: [partial derivatives, calculus, derivatives, multivariable, functions]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: partial-derivative-engine
faq:
  - q: "What is a partial derivative?"
    a: "A partial derivative is the rate of change of a function in one direction only. For df/dx, you treat y as a constant and differentiate with respect to x."
  - q: "Which answers are exact and which are numeric?"
    a: "The six preset functions give exact answers, written as formulas. A general expression you type gives a numeric answer at a point, worked out by central difference, which is an approximation."
  - q: "How does the numeric answer work?"
    a: "It takes the value of the function a tiny step above and below the point, subtracts them, and divides by twice the step. The step used here is 0.0001."
  - q: "Why is the derivative of x squared times y with respect to x equal to 2xy?"
    a: "Treat y as a constant. The derivative of x squared is 2x, and y stays as a factor, so the answer is 2x times y, which is 2xy."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

A function of two variables, f(x, y), changes when x changes and also when y changes. A partial derivative measures one of those changes at a time. The partial derivative with respect to x tells you how fast the function grows when you move in the x direction while y stays fixed. The partial derivative with respect to y does the same in the y direction. This tool gives exact answers for its preset functions, and numeric answers at a point for a general expression you type.

## Try next

- {{link:TLS-1335}}
- {{link:TLS-0407}}

## How to use

Choose Preset function for an exact answer, or General expression for a numeric answer at a point. For a preset, pick the function from the list. For a general expression, type it in x and y, using plus, minus, times, divide, powers, brackets, sin, cos, tan, sqrt, log, abs and exp. Then type the x and y values of the point. Press Calculate answer to see both partial derivatives. Press Try an example to test f(x, y) equals x squared times y plus y squared at (1, 2), or press Clear to start again.

## The logic

For a preset, the tool uses the known exact derivative formulas. For a general expression, it uses central difference: df/dx is about f(x plus h, y) minus f(x minus h, y), divided by 2h, with h equal to 0.0001, and df/dy works the same way in the y direction. A small hand written parser reads the expression in your browser, and the page states plainly which answers are exact and which are numeric approximations.

## Worked example

Take f(x, y) equals x squared times y plus y squared. For the partial derivative with respect to x, treat y as a constant: the derivative of x squared times y is 2xy, and y squared does not depend on x, so it drops out. So df/dx equals 2xy. For the partial derivative with respect to y, x squared is a constant factor, so its derivative is x squared, and the derivative of y squared is 2y. So df/dy equals x squared plus 2y. At the point (1, 2), df/dx equals 4 and df/dy equals 5.

## What the result means

The result gives two numbers or formulas. df/dx is the slope of the function in the x direction at your point, and df/dy is the slope in the y direction. A positive value means the function grows as that variable grows; a negative value means it falls. A value of zero means the function is flat in that direction at that point. For presets, the formulas are exact; for a general expression, the numbers are close approximations, good to about 4 decimal places for smooth functions.
