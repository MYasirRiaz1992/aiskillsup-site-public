---
id: TLS-1364
title: Slope Field Generator
slug: slope-field-generator
description: "Draw a slope field for a first order differential equation. Pick an equation, see the short line segments on a grid, and check the slope at any point."
category: all-mathematics-tools
topics: [slope field, differential equations, derivatives, calculus, graphs]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: slope-field-generator
faq:
  - q: "What is a slope field?"
    a: "A slope field is a grid of short line segments, where each segment shows the slope of the solution curve at that point. Together the segments show the shape of all the solutions at once."
  - q: "What is dy/dx?"
    a: "dy/dx is the derivative of y with respect to x, which is the slope of the curve at a point. A differential equation like dy/dx = x tells you the slope at every point in terms of x and y."
  - q: "How do I read a slope field?"
    a: "Follow the direction of the short segments. A solution curve is a smooth curve that runs along the segments, touching each one in its direction. Steep segments mean the curve rises or falls fast there."
  - q: "Why is the slope not defined for dy/dx = -x / y when y is zero?"
    a: "Because the formula divides by y, and you cannot divide by zero. On the x axis, where y is zero, the slope is vertical, so the tool leaves those points blank."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the drawing runs in your browser only."
---

A differential equation tells you the slope of a curve at every point, but it does not hand you the curve itself. A slope field turns that rule into a picture: at each point of a grid you draw a short line segment with the slope the equation gives there, and the segments join up in your eye to show the shape of the solutions. This generator draws the slope field for four common equations, and it also works out the exact slope at any point you choose, so you can check a single value or see the whole picture.

## Try next

- {{link:TLS-1335}}
- {{link:TLS-1300}}

## How to use

Choose a differential equation: dy/dx = x, dy/dx = y, dy/dx = x + y, or dy/dx = -x / y. Type the x and y of the point you want to check, for example x = 2 and y = 1. Press Calculate answer and read the slope at your point under the buttons. The canvas below shows the slope field on a grid from -5 to 5, with your point marked. Press Try an example to test dy/dx = x at the point (2, 1), or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

For dy/dx = x, the slope at a point depends only on x, so every segment in one vertical column has the same slope. For dy/dx = y, the slope depends only on y, so every segment in one horizontal row matches. For dy/dx = x + y, the slope is the sum of the two coordinates. For dy/dx = -x / y, the slope is the negative of x divided by y, and it is not defined when y is zero. Each segment is drawn at the angle whose tangent is the slope, so a slope of 2 gives a steep rising segment and a slope of -1 gives a falling segment.

## Worked example

Take dy/dx = x and the point (2, 1). The slope is the x value, so it is 2. That means a solution curve passing through (2, 1) rises 2 units for each unit it moves right, so it is steep there. On the slope field you can see this: in the column where x is 2, every segment has the same steep rising slope, while in the column where x is 0 the segments are flat, and where x is negative they fall.

## What the result means

The slope number is the steepness of the solution curve at your point. A positive slope means the curve rises as x grows, a negative slope means it falls, and zero means it is flat there. The bigger the number, the steeper the curve. The slope field shows all of this at once: you can trace a path through the segments to sketch a solution curve by hand, and you can see where solutions rise, fall, or flatten out without solving the equation first.
