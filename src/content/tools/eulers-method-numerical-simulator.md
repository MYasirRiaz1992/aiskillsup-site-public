---
id: TLS-1321
title: Euler's Method Simulator
slug: eulers-method-numerical-simulator
description: "Simulate Euler's method step by step for a first order differential equation. Enter the starting value, step size and number of steps to see the table."
category: all-mathematics-tools
topics: [euler method, differential equations, numerical methods, simulation, calculator]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: eulers-method-numerical-simulator
faq:
  - q: "What is Euler's method?"
    a: "Euler's method is a simple way to follow a solution curve step by step. From a known point, you use the slope at that point to guess the next point, then repeat the same step again."
  - q: "Why is the answer only an estimate?"
    a: "Euler's method follows the tangent line at each point, but the true curve bends away from that line. Smaller steps follow the bend more closely, so the estimate gets better as the step size gets smaller."
  - q: "What does the step size h do?"
    a: "The step size h is how far you move along x in each step. A small h gives more steps and a closer answer, while a large h gives fewer steps and a rougher answer."
  - q: "Which equations can I pick here?"
    a: "You can pick y prime equals y, y prime equals minus y, y prime equals x plus y, or y prime equals 2x. Each one is a common first order equation for practice."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the simulation runs in your browser only."
---

Many differential equations have no simple exact answer, so you follow the solution curve step by step instead. Euler's method does this in the simplest way possible: at each point it looks at the slope, moves a small step along that slope, and lands on the next point. This simulator runs that process for four preset equations and shows the full step table, so you can see how the estimate grows step by step and where it ends up.

## Try next

- {{link:TLS-0406}}
- {{link:TLS-0420}}

## How to use

Pick a differential equation from the list, then type the starting x value, the starting y value, the step size h and the number of steps. Press Run simulation and read the answer under the buttons. The answer lists every step with its x and y values, then gives the final value. The bars below the answer show the y value at each step. Press Try an example to test y prime equals y from y(0) equals 1 with step 0.1, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

At each step the tool works out the slope from the equation at the current x and y. The next y is the current y plus the step size h times that slope, and the next x is the current x plus h. Then the tool repeats the same rule from the new point. For y prime equals y, the slope is just the current y, so each step multiplies the y value by 1 plus h. For y prime equals 2x, the slope depends only on x, so each step adds 2 times the current x times h. The table keeps every step so you can check the working.

## Worked example

Pick y prime equals y, enter x0 as 0, y0 as 1, step size h as 0.1 and 1 step, then press Run simulation. At the start the slope is y, which is 1. The next y is 1 plus 0.1 times 1, which is 1.1, and the next x is 0 plus 0.1, which is 0.1. So after 1 step the estimate is y(0.1) is about 1.1. The exact answer is e to the power 0.1, which is about 1.1052, so the estimate is close but a little low, because the curve bends upward between the steps.

## What the result means

The final value is an estimate of y at the last x, and its accuracy depends on the step size. A small step size follows the true curve closely, while a large step size can drift far from it, mainly when the slope changes fast. The step table shows how the estimate moves, so if the y values jump by large amounts from one step to the next, the steps may be too big. Try the same problem again with a smaller h and compare the final values to see how much the answer moves.
