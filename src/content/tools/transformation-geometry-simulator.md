---
id: TLS-1370
title: Transformation Geometry Simulator
slug: transformation-geometry-simulator
description: "Move, flip, turn and resize a point on the coordinate plane. Try translation, reflection, rotation and scaling and see the new coordinates at once."
category: all-mathematics-tools
topics: [transformation geometry, translation, reflection, rotation, scaling]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: transformation-geometry-simulator
faq:
  - q: "What is a translation?"
    a: "A translation slides a point by a fixed amount in x and in y. The point (2, 3) moved by (1, minus 1) lands on (3, 2). The shape keeps its size and its direction."
  - q: "What does reflection over the x axis do?"
    a: "Reflection over the x axis flips a point across the horizontal axis. The x value stays the same and the y value changes sign, so (2, 3) becomes (2, minus 3)."
  - q: "How does a 90 degree rotation work?"
    a: "A 90 degree anticlockwise rotation about the origin sends (x, y) to (minus y, x). A 180 degree rotation sends (x, y) to (minus x, minus y)."
  - q: "What does scaling do to a point?"
    a: "Scaling multiplies both coordinates by the same factor k. With k equal to 2, the point (2, 3) becomes (4, 6). A factor larger than 1 moves the point away from the origin."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

A transformation moves a point on the coordinate plane in a clear and exact way. Translation slides it, reflection flips it across a line, rotation turns it about the origin, and scaling stretches it away from the origin or pulls it closer. This simulator takes one point and one transformation and gives the new coordinates at once, with a small plot that shows where the point started and where it ended.

## Try next

- {{link:TLS-1354}}
- {{link:TLS-0406}}

## How to use

Type the x and y coordinates of your starting point. Choose a transformation from the list. For a translation, also type dx and dy, the shifts in x and in y. For scaling, type the scale factor k. Press Calculate answer and read the new point under the buttons. Press Try an example to translate (2, 3) by (1, minus 1), or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

Translation adds the shift to each coordinate, so (x, y) becomes (x plus dx, y plus dy). Reflection over the x axis changes the sign of y only, so (x, y) becomes (x, minus y). Reflection over the y axis changes the sign of x only. Reflection over the origin changes the sign of both. A 90 degree anticlockwise rotation sends (x, y) to (minus y, x), and a 180 degree rotation sends it to (minus x, minus y). Scaling multiplies both coordinates by k, so (x, y) becomes (k times x, k times y).

## Worked example

Translate the point (2, 3) by (1, minus 1). Add 1 to the x value to get 3, and add minus 1 to the y value to get 2, so the new point is (3, 2). Reflect the same point (2, 3) over the x axis. The x value stays 2 and the y value changes sign, so the new point is (2, minus 3). Rotate (2, 3) by 90 degrees anticlockwise and it becomes (minus 3, 2). Scale (2, 3) by a factor of 2 and it becomes (4, 6).

## What the result means

The result is the exact position of the point after the move. If the new point matches what you worked out by hand, your rule is right. Translation keeps the distance between two points the same, reflection also keeps it the same, and rotation keeps it the same too. Scaling is different, because it changes distances by the factor k. The plot helps you see this at a glance, since the blue dot marks the start and the purple dot marks the end.
