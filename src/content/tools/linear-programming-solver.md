---
id: TLS-1336
title: Linear Programming Solver
slug: linear-programming-solver
description: "Maximize or minimize a goal with two variables under two limits. The tool lists every corner point of the allowed region and picks the best one."
category: all-mathematics-tools
topics: [linear programming, optimization, corner points, maximize, minimize]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: linear-programming-solver
faq:
  - q: "What is linear programming?"
    a: "Linear programming is a way to find the best value of a goal, such as the largest profit or the smallest cost, when the choices are limited by straight line limits."
  - q: "What is a corner point?"
    a: "A corner point is a point where two boundary lines of the allowed region cross. The best answer always sits at a corner point, so checking every corner finds the best value."
  - q: "Why must x and y be zero or more?"
    a: "In most real problems x and y are amounts, such as how many items to make, and an amount cannot be less than zero. This tool always keeps x and y at zero or above."
  - q: "What if no point meets all the limits?"
    a: "Then the allowed region is empty, and there is no answer. You need to loosen at least one limit before the tool can find a best value."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

Linear programming is the maths behind everyday decisions like how many of each product to make for the most profit, or how to mix two feeds for the lowest cost. You have a goal, such as 3x + 2y, and a few limits, such as x + y must be 4 or less. This solver lists every corner point of the allowed region, works out the goal at each corner, and picks the best one, so you can see why the answer is the best and not just take it on trust.

## Try next

- {{link:TLS-0406}}
- {{link:TLS-0420}}

## How to use

Choose Maximize or Minimize, then type c1 and c2 for the goal c1 times x plus c2 times y. Then type the two limits: a1, b1 and d1 for the first limit a1 times x plus b1 times y is d1 or less, and a2, b2 and d2 for the second. The tool also keeps x and y at zero or above. Press Find the best value and read the answer under the buttons, with the value at every corner point. Press Try an example to test maximizing 3x + 2y with x + y of 4 or less, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

The allowed region is the set of points that meet both limits and stay at zero or above for x and y. Its edges are straight lines, and the best value of a straight line goal always sits at a corner, where two edges cross. The tool works out every crossing of the lines x = 0, y = 0 and the two limit lines, keeps the crossings that meet all the limits, works out the goal at each one, and picks the largest for Maximize or the smallest for Minimize. If no crossing meets all the limits, the region is empty. If the goal can grow or fall without limit, the tool says there is no best answer.

## Worked example

Maximize 3x + 2y with the limits x + y of 4 or less and x + 2y of 6 or less, with x and y at zero or above. The corner points are (0, 0) with a value of 0, (4, 0) with a value of 12, (0, 3) with a value of 6, and (2, 2) with a value of 10. The largest value is 12 at (4, 0), so the answer is x = 4, y = 0, with a maximum value of 12.

## What the result means

The best value is the largest or smallest the goal can reach without breaking any limit. The corner point that gives it is the choice to make: for example, make 4 of the first item and none of the second. The other corner values show how much worse the other choices are. If the best value sits at (0, 0), the goal is best when you do nothing, which usually means the goal or the limits need a second look.
