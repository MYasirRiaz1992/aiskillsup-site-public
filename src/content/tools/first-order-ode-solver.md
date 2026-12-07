---
id: TLS-1324
title: First Order ODE Solver
slug: first-order-ode-solver
description: "Solve first order differential equations with closed form answers. Pick a preset equation, enter the starting value and find y at any x you choose."
category: all-mathematics-tools
topics: [differential equations, ode, first order, exponential, solver]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: first-order-ode-solver
faq:
  - q: "What is a first order differential equation?"
    a: "It is an equation that links y with its first derivative, y prime. It describes how fast y changes, and the solution is a function y of x that fits that rate of change."
  - q: "What does the starting value do?"
    a: "The starting value pins down one curve from a whole family of curves. Many functions share the same rate of change, but only one passes through the starting point y0 at x0."
  - q: "What is a closed form solution?"
    a: "A closed form solution is an exact formula for y, written with ordinary functions like the exponential. You can put any x into it and get y at once, without stepping along the curve."
  - q: "Which equations can I pick here?"
    a: "You can pick y prime equals k times y, y prime equals minus k times y, y prime equals x, y prime equals a constant a, or y prime equals x times y. Each one has an exact formula."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

A first order differential equation tells you how y changes, and its solution is the curve that follows that rule from a starting point. Some equations have exact formulas, so you can find y at any x in one step instead of walking along the curve. This solver covers five preset equations with exact formulas, shows the solution formula for the one you pick, and works out the value of y at the x you choose.

## Try next

- {{link:TLS-0438}}
- {{link:TLS-0421}}

## How to use

Pick a differential equation from the list, then type the value of k or a, the starting x value, the starting y value and the x value where you want y. Press Solve and read the answer under the buttons. The answer shows the solution formula and the value of y at your chosen x. The bars below the answer compare the starting y with the y at your chosen x. Press Try an example to test y prime equals y from y(0) equals 1 at x equals 1, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

For y prime equals k times y, the solution is y0 times e to the power k times x minus x0, because the rate of change is always in proportion to y itself. For y prime equals minus k times y, the sign flips, so the solution decays instead of growing. For y prime equals x, the solution adds half of x squared minus half of x0 squared to y0. For y prime equals a constant a, the solution is a straight line, y0 plus a times x minus x0. For y prime equals x times y, the solution is y0 times e to the power half of x squared minus half of x0 squared.

## Worked example

Pick y prime equals k times y, enter k as 1, x0 as 0, y0 as 1 and x as 1, then press Solve. The solution is y equals e to the power x, because y0 is 1 and k is 1. At x equals 1, y is e to the power 1, which is about 2.7183. The same formula gives y at any other x too: at x equals 2, y would be e to the power 2, which is about 7.3891.

## What the result means

The value of y at your chosen x is the exact point on the solution curve, and the formula shows the whole curve, not just that one point. If k is positive, the curve grows, and if k is negative, it falls, while the y prime equals x case grows like a parabola and the constant case grows like a straight line. A large gap between the starting y and the answer means the curve moved a lot over that range of x, which is normal when k is large or the x gap is wide.
