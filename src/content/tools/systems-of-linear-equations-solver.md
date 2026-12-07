---
id: TLS-1367
title: Systems of Linear Equations Solver
slug: systems-of-linear-equations-solver
description: "Solve a system of two linear equations in two unknowns by elimination. Get x and y with the full working shown step by step."
category: all-mathematics-tools
topics: [linear equations, systems of equations, elimination, simultaneous equations, algebra]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: systems-of-linear-equations-solver
faq:
  - q: "What is a system of linear equations?"
    a: "It is two equations with the same two unknowns, usually x and y. The solution is the pair of values that makes both equations true at the same time."
  - q: "How does elimination work?"
    a: "Elimination lines up one of the unknowns and removes it. Multiply the equations so the y terms match, subtract one from the other to get x, then put x back into an equation to get y."
  - q: "What if there is no solution?"
    a: "When the determinant is zero and the equations disagree, the two lines are parallel and never meet, so no pair of values can satisfy both equations."
  - q: "What if there are infinitely many solutions?"
    a: "When the determinant is zero and the two equations describe the same line, every point on that line is a solution, so there are infinitely many of them."
  - q: "How do I enter an equation like x minus y equals 1?"
    a: "Split it into a, b and c for ax plus by equals c. For x minus y equals 1, enter a as 1, b as minus 1 and c as 1."
---

A system of two linear equations asks for the one pair of values that satisfies both equations at once. On a graph, each equation is a straight line, and the solution is the point where the two lines cross. This solver uses elimination to find that point, and it shows the working step by step, including the cases where the lines are parallel or are the same line.

## Try next

- {{link:TLS-0438}}
- {{link:TLS-0407}}

## How to use

Type the six numbers for the two equations, each in the form ax plus by equals c. The first three boxes are the first equation, and the last three are the second. Press Calculate answer and read x and y with the steps under the buttons. Press Try an example to solve x plus y equals 5 and x minus y equals 1, or press Clear to start again.

## The logic

Elimination removes one unknown by lining up its coefficients. Multiply the first equation by b2 and the second by b1 so the y terms match, then subtract to leave an equation in x only. Solve for x, then put it back into either equation to get y. The determinant, a1 times b2 minus a2 times b1, decides the case: if it is not zero there is exactly one solution, if it is zero the lines are parallel or the same line.

## Worked example

Solve x plus y equals 5 and x minus y equals 1. Add the two equations and the y terms cancel, giving 2x equals 6, so x is 3. Put x equals 3 into the first equation to get 3 plus y equals 5, so y is 2. The check works: 3 minus 2 is 1, which matches the second equation. The two lines cross at the point (3, 2).

## What the result means

The values of x and y are the only pair that makes both equations true at the same time, and they are the coordinates of the point where the two lines cross. If the solver says there is no solution, the lines are parallel and never meet. If it says there are infinitely many solutions, the two equations describe the same line, so every point on it works. The determinant tells you which case you have before you solve.
