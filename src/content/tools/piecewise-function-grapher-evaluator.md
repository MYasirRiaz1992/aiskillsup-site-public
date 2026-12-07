---
id: TLS-1348
title: Piecewise Function Grapher
slug: piecewise-function-grapher-evaluator
description: "Graph and evaluate a piecewise function with two pieces. Pick each piece, set the breakpoint, and see the graph and the value at any x."
category: all-mathematics-tools
topics: [piecewise functions, graphing, functions, algebra, evaluation]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: piecewise-function-grapher-evaluator
faq:
  - q: "What is a piecewise function?"
    a: "A piecewise function uses one rule for some x values and a different rule for the rest. The breakpoint is the x value where the rule changes."
  - q: "Which piece is used at the breakpoint itself?"
    a: "The second piece is used at the breakpoint, because its rule is for x greater than or equal to a. The first piece is only for x less than a."
  - q: "Can the graph have a jump?"
    a: "Yes. If the two pieces give different values at the breakpoint, the graph jumps there. If they give the same value, the graph joins up smoothly."
  - q: "What pieces can I choose?"
    a: "Each piece can be x, x squared, x plus 1, 2x, or a constant. If you pick Constant, type the constant value in the box for that piece."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the drawing runs in your browser only."
---

A piecewise function is one function made of two rules. One rule applies on one side of a breakpoint, and the other rule applies on the other side. A common example is a function that follows a straight line for negative x and a curve for x of zero or more. This tool draws the graph of both pieces, works out the value at any x you choose, and lists the values at whole number points so you can see the shape.

## Try next

- {{link:TLS-1317}}
- {{link:TLS-1300}}

## How to use

Pick the first piece for x less than a, and the second piece for x greater than or equal to a. Type the breakpoint a, then type the x value you want to check. If a piece is Constant, type its value in the matching constant box. Press Calculate answer to see the value and the graph. Press Try an example to test f(x) equals x for x less than 0 and x squared for x of 0 or more, at x equals 3, or press Clear to start again.

## The logic

The tool checks which side of the breakpoint your x value falls on. If x is less than a, it uses the first piece; if x is a or more, it uses the second piece. It then works out the value with that piece only. For the graph, it works out the value at x from negative 4 to 4 in whole steps, draws each piece as its own line, and marks your chosen point with a larger circle so you can see where it sits.

## Worked example

Take f(x) equals x for x less than 0 and x squared for x of 0 or more. For x equals negative 2, the first piece applies, so f(negative 2) equals negative 2. For x equals 3, the second piece applies, so f(3) equals 3 squared, which is 9. At the breakpoint itself, x equals 0, the second piece applies, so f(0) equals 0. The graph is a straight line on the left and a curve on the right, meeting at the origin.

## What the result means

The result tells you the value of the function at your x, and which piece gave it. The graph shows both pieces and your point, so you can see at a glance whether the function jumps at the breakpoint or joins up. A jump means the two pieces disagree at the breakpoint, which is normal for piecewise functions and often the point of the exercise.
