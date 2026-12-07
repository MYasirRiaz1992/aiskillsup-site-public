---
id: TLS-1313
title: "Conic Sections Analyzer: Foci and Vertices"
slug: conic-sections-analyzer-foci-vertices
description: "Work out the type, vertices, foci and eccentricity of an ellipse or a hyperbola from its a and b values, free in your browser."
category: all-mathematics-tools
topics: [conic, ellipse, hyperbola, foci, vertices]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: conic-sections-analyzer-foci-vertices
faq:
  - q: "What is a vertex of a conic?"
    a: "A vertex is a point where the curve is closest to the centre. An ellipse has four vertices, two on each axis, and a hyperbola that opens left and right has two vertices, at (a, 0) and (-a, 0)."
  - q: "What is a focus?"
    a: "A focus is a fixed point that shapes the curve. For an ellipse, the sum of the distances from any point on the curve to the two foci is always the same. For a hyperbola, the difference of those distances is always the same."
  - q: "What does eccentricity tell me?"
    a: "Eccentricity tells you how stretched the curve is. A circle has an eccentricity of 0, an ellipse has a value between 0 and 1, and a hyperbola has a value above 1."
  - q: "What happens if a equals b for an ellipse?"
    a: "Then the ellipse is a circle. The two foci meet at the centre (0, 0), the eccentricity is 0, and all four vertices sit at the same distance a from the centre."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

A conic section is the curve you get by cutting a cone, and the ellipse and the hyperbola are two of its main forms. The numbers a and b fix the size of the curve, and from them you can find the vertices, the points nearest the centre, the foci, the fixed points that shape the curve, and the eccentricity, which tells you how stretched it is. This tool works out the type, vertices, foci and eccentricity of an ellipse or a hyperbola from a and b.

## Try next

- {{link:TLS-0406}}
- {{link:TLS-0438}}

## How to use

Pick Ellipse or Hyperbola from the list, then type a in the first box and b in the second box. Press Analyse conic and read the answer under the buttons. The answer reads the type, the vertices, the foci and the eccentricity. The bars below the answer compare a, b, the distance to a focus and the eccentricity. Press Try an example to use an ellipse with a equal to 5 and b equal to 3, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

For an ellipse x squared over a squared plus y squared over b squared equals 1, the vertices are at (a, 0), (-a, 0), (0, b) and (0, -b). The distance from the centre to each focus is c, where c squared equals the larger of a squared and b squared minus the smaller one, and the foci sit on the longer axis. The eccentricity is c divided by the larger of a and b, and it lies between 0 and 1. When a equals b, c is 0, so the ellipse is a circle with both foci at the centre. For a hyperbola x squared over a squared minus y squared over b squared equals 1, the vertices are at (a, 0) and (-a, 0), c squared equals a squared plus b squared, the foci are at (c, 0) and (-c, 0), and the eccentricity is c divided by a, which is always above 1.

## Worked example

Pick Ellipse, enter a equal to 5 and b equal to 3, then press Analyse conic. The tool shows an ellipse with vertices at (5, 0), (-5, 0), (0, 3) and (0, -3), foci at (4, 0) and (-4, 0), and an eccentricity of 0.8. You can check the answer: c squared is 25 minus 9, which is 16, so c is 4, and the eccentricity is 4 divided by 5, which is 0.8, which matches the tool. The major axis runs along x, because a is larger than b, so the foci sit on the x axis.

## What the result means

The vertices show how far the curve reaches along each axis, and the foci show the two fixed points that define the shape. An eccentricity near 0 means the ellipse is close to a circle, while a value near 1 means it is long and thin. For a hyperbola, an eccentricity just above 1 means the branches open narrowly, while a larger value means they open widely. The result is a plain guide based on the numbers you typed, and it assumes the conic is centred at the origin with its axes along the x and y axes.
