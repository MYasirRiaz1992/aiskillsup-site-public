---
id: TLS-1368
title: Tangent and Normal Line Equation Finder
slug: tangent-normal-line-equation-finder
description: "Find the tangent line and the normal line to a curve at a chosen point. Get the slope, the point and both line equations."
category: all-mathematics-tools
topics: [tangent line, normal line, derivative, slope, calculus]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: tangent-normal-line-equation-finder
faq:
  - q: "What is a tangent line?"
    a: "A tangent line just touches a curve at one point and runs along it there. Its slope is the derivative of the function at that point."
  - q: "What is a normal line?"
    a: "A normal line crosses the curve at a right angle at the point of contact. Its slope is the negative reciprocal of the tangent slope."
  - q: "How do I find the point of contact?"
    a: "Put x0 into the function. For f of x equals x squared at x equals 2, f of 2 is 4, so the point of contact is (2, 4)."
  - q: "Why is the normal slope minus 1 over the tangent slope?"
    a: "Two lines are perpendicular when their slopes multiply to minus 1. So if the tangent slope is m, the normal slope must be minus 1 over m."
  - q: "What if the tangent slope is zero?"
    a: "Then the tangent line is flat and the normal line is vertical. The tool gives the normal as x equals x0 in that case."
---

A tangent line just touches a curve at one point and runs along it, while a normal line crosses the curve at a right angle at that same point. Both lines come from the derivative: the tangent slope is the value of the derivative at the point, and the normal slope is its negative reciprocal. This finder works out the point of contact, both slopes and both line equations for you.

## Try next

- {{link:TLS-1354}}
- {{link:TLS-1317}}

## How to use

Choose a function from the list, then type the x value where the lines should touch the curve. Press Calculate answer and read the point of contact, the tangent line and the normal line with the steps under the buttons. Press Try an example to test f of x equals x squared at x equals 2, or press Clear to start again.

## The logic

First find the point of contact by putting x0 into the function, so y0 equals f of x0. Then find the tangent slope by putting x0 into the derivative, so m equals f prime of x0. The tangent line is y minus y0 equals m times x minus x0, which rearranges to y equals mx plus b. The normal slope is minus 1 over m, because perpendicular slopes multiply to minus 1, and the normal line goes through the same point with that slope.

## Worked example

For f of x equals x squared at x equals 2, the point of contact is (2, 4) because 2 squared is 4. The derivative is 2x, so the tangent slope is 4. The tangent line through (2, 4) with slope 4 is y equals 4x minus 4. The normal slope is minus 1 over 4, which is minus 0.25, so the normal line through (2, 4) is y equals minus 0.25x plus 4.5.

## What the result means

The tangent line is the best straight line that matches the curve near the point, and its slope tells you how steeply the curve is rising or falling there. The normal line points straight out from the curve at that point, at a right angle to the tangent. Together they describe the local shape of the curve: a steep tangent means fast change, a flat tangent means the curve is turning, and the normal always points away from the curve at a right angle.
