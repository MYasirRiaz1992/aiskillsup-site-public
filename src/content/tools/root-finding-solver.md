---
id: TLS-1358
title: Root Finding Solver (Bisection)
slug: root-finding-solver
description: "Find a root of an equation with the bisection method or Newton method. Enter an interval or a guess and read the root with the full iteration table shown."
category: all-mathematics-tools
topics: [root finding, bisection method, newton method, numerical methods, equations]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: root-finding-solver
faq:
  - q: "What is a root of an equation?"
    a: "It is a value of x that makes the function equal zero. For x squared minus 2 equals zero, the positive root is the square root of 2, about 1.4142."
  - q: "How does the bisection method work?"
    a: "It starts with an interval where the function changes sign, takes the midpoint, keeps the half where the sign still changes, and repeats until the interval is small enough."
  - q: "Why does bisection need a sign change?"
    a: "A sign change in the interval tells you that the curve crosses zero somewhere inside it. Without a sign change, there may be no root in the interval, or the method cannot tell which half to keep."
  - q: "How does the Newton method work?"
    a: "It starts from a guess, follows the tangent line at that point down to the x axis, and uses that crossing as the next guess. It repeats until the guess stops changing."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

Many equations cannot be solved with a simple formula, so you find the root step by step with a numerical method. The bisection method is slow but safe: it halves an interval again and again until the root is pinned down. The Newton method is usually faster, but it needs a good starting guess and a derivative. This solver runs both methods for three common functions and shows every step in the iteration table.

## Try next

- {{link:TLS-1339}}
- {{link:TLS-1300}}

## How to use

Choose a function: x squared minus 2, x cubed minus x minus 2, or cos(x) minus x. Choose a method: Bisection or Newton. For bisection, type the interval start a and the interval end b, and make sure the function has opposite signs at the two ends. For Newton, type a starting guess in the a box. Type a tolerance such as 0.0001, then press Calculate answer and read the answer under the buttons. Press Try an example to run bisection on x squared minus 2 between 1 and 2, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

Bisection needs a sign change in the interval: f(a) and f(b) must have opposite signs. Take the midpoint m. If f(m) is zero, m is the root. If f(a) and f(m) have opposite signs, the root is in the left half, so set b to m. Otherwise set a to m. Repeat until the interval width or the function value is smaller than the tolerance. Newton uses the tangent: the next guess is x minus f(x) over f prime(x). For x squared minus 2, the derivative is 2x. For x cubed minus x minus 2, it is 3x squared minus 1. For cos(x) minus x, it is minus sin(x) minus 1.

## Worked example

Run bisection on x squared minus 2 between 1 and 2. At 1 the value is minus 1, and at 2 the value is 2, so there is a sign change and a root lies inside. The midpoint is 1.5, with value 0.25, so the root is in the left half, between 1 and 1.5. The next midpoint is 1.25, with value minus 0.4375, so the root is between 1.25 and 1.5. Keep halving, and the midpoints close in on 1.4142, which is the square root of 2.

## What the result means

The answer is the value of x where the function is about zero, to the tolerance you set. The iteration table shows how each step got closer: for bisection the interval shrinks by half each time, and for Newton the guess usually jumps close in a few steps. If bisection reports that there is no sign change, widen the interval or pick new ends. If Newton stops or wanders, try a different starting guess closer to the root.
