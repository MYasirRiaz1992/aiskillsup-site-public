---
id: TLS-0437
title: System of Equations Solver
slug: system-of-equations-solver
description: "Solve two linear equations with two unknowns in your browser. Type the six numbers, see each step, and get x and y at once, with bars for both."
category: all-mathematics-tools
subcategory: ""
topics: [system of equations, algebra, simultaneous equations, math, equations]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: system-of-equations-solver
faq:
  - q: "What does the System of Equations Solver do?"
    a: "It solves two equations with two unknowns, x and y, at the same time. You type the six numbers, and the tool finds the one pair of x and y that fits both equations."
  - q: "What is the answer for x plus y equals 5 and x minus y equals 1?"
    a: "It is x equals 3 and y equals 2. Add the equations to get 2x equals 6, so x is 3, and 3 plus y equals 5, so y is 2."
  - q: "What happens if the two lines are parallel?"
    a: "There is no single answer when the lines are parallel, because they never meet. The tool shows a plain message and asks you to change one of the numbers."
  - q: "How can I check the answer?"
    a: "Put the values of x and y back into both equations. Each equation should balance, with the left side equal to the right side."
  - q: "Does my input leave my browser?"
    a: "No. The work happens in your browser on your own device, and nothing is sent anywhere. The numbers you type stay with you."
---

A system of equations is two equations with the same two unknowns, x and y. This tool solves both at once in your browser, shows each step, and draws bars for x and y. Nothing is sent anywhere.

## Try next

- {{link:TLS-0408}}
- {{link:TLS-0409}}

## How to use

Type the six numbers in the boxes, three for the first equation and three for the second. For example, the first equation is x plus y equals 5 and the second is x minus y equals 1. The answer appears at once, with the steps and bars below it. Press Try an example to see that pair. Press Copy result to copy the result, or Download result to save it as a text file. Press Clear to start again, or press Escape on your keyboard to clear. If a box is empty, or if it holds anything that is not a number, the tool shows a plain message.

## The logic

The tool uses the determinant, which is a1 times b2 minus a2 times b1. If the determinant is 0, the lines are parallel and there is no single answer. If it is not 0, the tool divides to find x and y. The rule for x is c1 times b2 minus c2 times b1, divided by the determinant. The rule for y is a1 times c2 minus a2 times c1, divided by the determinant.

## Worked example

Type the first equation as x plus y equals 5 and the second as x minus y equals 1. The determinant is 1 times -1 minus 1 times 1, which is -2. Then x is 3 and y is 2. Try 2x plus y equals 7 and x plus y equals 4 next. The determinant is 2 times 1 minus 1 times 1, which is 1, and the answer is x equals 3 and y equals 1.

## What the result means

The result line names x and y. The steps show the determinant and how each value was found. The bars show the size of x and y side by side, so you can compare them at a glance. Put the values back into both equations to check them, and each side should match.
