---
id: TLS-1346
title: Parametric Equation Plotter
slug: parametric-equation-plotter-2d-graphing
description: "Plot parametric curves in 2D. Pick a preset curve or type your own x(t) and y(t), then see the curve drawn on a graph with a points table."
category: all-mathematics-tools
topics: [parametric equations, graphing, curves, trigonometry, plotting]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: parametric-equation-plotter-2d-graphing
faq:
  - q: "What is a parametric equation?"
    a: "A parametric equation gives x and y each as a function of a third value, t. As t changes, the pair x(t), y(t) traces a curve on the graph."
  - q: "What values of t can I use?"
    a: "Any start and end values, as long as the end is larger than the start. For a full circle, use t from 0 to about 6.2832, which is 2 times pi."
  - q: "Which functions can I type?"
    a: "You can type numbers, t, pi, e, plus, minus, times, divide, powers, brackets, and sin, cos, tan, sqrt, log, abs and exp."
  - q: "Why does x equals cos(t), y equals sin(t) make a circle?"
    a: "For any t, cos squared plus sin squared equals 1, so every point is at distance 1 from the origin. As t runs from 0 to 2 times pi, the points trace the full unit circle."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the drawing runs in your browser only."
---

A parametric curve is drawn by a moving point. Instead of y as a function of x, both x and y depend on a third value called t. As t grows, the point moves, and the path it leaves is the curve. A circle, an ellipse, a line and a parabola can all be written this way. This tool draws the curve on a graph and lists the points it passes through, so you can see how the curve is built step by step.

## Try next

- {{link:TLS-0406}}
- {{link:TLS-1317}}

## How to use

Choose a preset curve: Circle, Ellipse, Line or Parabola. Or choose Custom expressions and type your own x(t) and y(t), plus the start and end values of t. Press Calculate answer to draw the curve and see the points table. Press Try an example to plot the unit circle, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

The tool works out x(t) and y(t) for 25 values of t spread evenly from the start to the end, then joins those points on the graph. The graph has axes through the origin, and the points table lists t with the x and y values at each step. For a custom expression, a small hand written parser reads the formula, so it supports the common functions listed in the FAQ. No formula is sent anywhere; it is read and worked out in your browser.

## Worked example

Choose the Circle preset, x equals cos(t) and y equals sin(t), with t from 0 to 6.2832. At t equals 0, the point is (1, 0). At t equals about 1.5708, the point is (0, 1). At t equals about 3.1416, the point is (negative 1, 0). At t equals about 4.7124, the point is (0, negative 1). The points join up into a circle of radius 1 around the origin, which is the unit circle.

## What the result means

The result names the curve and lists sample points, and the graph shows the full shape. If the points close up into a loop, the curve is closed, like a circle or an ellipse. If the points run off in one direction, the curve is open, like a line or a parabola. The points table helps you check a single value of t by hand, and the graph helps you see the shape at a glance.
