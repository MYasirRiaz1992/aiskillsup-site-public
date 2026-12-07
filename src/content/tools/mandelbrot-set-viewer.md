---
id: TLS-1514
title: Mandelbrot Set Viewer
slug: mandelbrot-set-viewer
description: "Draw the Mandelbrot set in your browser. Zoom into the famous fractal, test points, and see which points stay inside the set and which escape."
category: all-mathematics-tools
topics: [mandelbrot set, fractals, complex numbers, math art, escape time]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: mandelbrot-set-viewer
faq:
  - q: "What is the Mandelbrot set?"
    a: "The Mandelbrot set is a famous fractal made from a simple rule with complex numbers. A point is in the set if the rule keeps its numbers small forever, and out of the set if the numbers grow past 2."
  - q: "How do I use the tool?"
    a: "Type a center point, a zoom level, and max iterations, then press Draw the set. The tool draws the set on the canvas, with dark points inside the set and blue points outside it."
  - q: "What do the colors mean?"
    a: "Dark points stayed inside the set for all the iterations you set. Blue points escaped, and the shade of blue shows how fast they escaped, with lighter blue for faster escapes."
  - q: "What is the point (0, 0)?"
    a: "The point (0, 0) is inside the set. The rule keeps it at 0 forever, so it never escapes, no matter how many iterations you set."
  - q: "Why does zoom matter?"
    a: "Zoom lets you look closer at the edge of the set, where the most detailed patterns live. A higher zoom shows a smaller area with more detail."
---

The Mandelbrot set is one of the most famous pictures in math. It comes from a very simple rule, yet it draws a shape with endless detail at its edge. This free Mandelbrot set viewer draws the set in your browser, so you can zoom in and explore the fractal yourself, with no software to install.

## Try next

- {{link:TLS-0012}}
- {{link:TLS-1390}}

## How to use

Type the center point as X and Y, then a zoom level and max iterations, and press Draw the set. The canvas shows the set around your center point. Press Try an example to draw the classic view around (-0.5, 0). Press Clear to empty the canvas, Copy result to copy the summary, or Download result to save it as a text file.

## The logic

Each point on the canvas is a complex number, with X as the real part and Y as the imaginary part. Start with z at 0, then repeat the rule z becomes z squared plus the point. If the size of z grows past 2, the point escapes and is outside the set. If z stays small for all the max iterations, the point counts as inside the set. Points inside the set are drawn dark, and points outside are drawn blue, with the shade set by how fast they escaped.

## Worked example

Use the example: center (-0.5, 0), zoom 1, max iterations 100. The tool draws the full set, and 17 percent of the drawn points stayed inside the set. The point (0, 0) stays inside the set for all 100 iterations, because the rule keeps it at 0. The point (2, 0) escapes after 2 iterations, because the first step gives 2 and the second step gives 6, which is past 2.

## What the result means

The result tells you the center, zoom, and max iterations you used, the share of points that stayed inside the set, and the fate of the two test points (0, 0) and (2, 0). A higher share of inside points means your view covers more of the main body of the set. Zoom into the edge to see the fine detail where points escape at many different speeds.
