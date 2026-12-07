---
id: TLS-1349
title: Polar to Cartesian Converter
slug: polar-to-cartesian-coordinate-converter
description: "Convert between polar and Cartesian coordinates. Type r and theta or x and y, pick degrees or radians, and see the point on a diagram."
category: all-mathematics-tools
topics: [polar coordinates, cartesian coordinates, trigonometry, conversion, angles]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: polar-to-cartesian-coordinate-converter
faq:
  - q: "What are polar coordinates?"
    a: "Polar coordinates give a point by its distance from the origin, r, and its angle from the positive x axis, theta. Cartesian coordinates give the same point by x and y."
  - q: "How do I convert polar to Cartesian?"
    a: "Use x equals r times cos(theta) and y equals r times sin(theta). Make sure the angle unit matches: degrees or radians."
  - q: "How do I convert Cartesian to polar?"
    a: "Use r equals the square root of x squared plus y squared, and theta equals atan2(y, x), which gives the correct angle in every quadrant."
  - q: "Why does the angle go from 0 to 360 degrees here?"
    a: "The tool reports theta in the range 0 to 360 degrees, so each point has one clear angle. An angle of 270 degrees is the same direction as negative 90 degrees."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

A point on a flat graph can be named in two ways. Cartesian coordinates name it by how far right and how far up it sits, as (x, y). Polar coordinates name it by how far it is from the origin, r, and the angle its line makes with the positive x axis, theta. Both names point to the same place. This tool converts in both directions, in degrees or radians, and draws the point with its radius line so you can see where it sits.

## Try next

- {{link:TLS-0407}}
- {{link:TLS-1339}}

## How to use

Choose the direction: Polar to Cartesian, or Cartesian to Polar. Choose the angle unit: Degrees or Radians. For polar to Cartesian, type r and theta. For Cartesian to polar, type x and y. Press Calculate answer to see the converted point. Press Try an example to convert polar (5, 53.13 degrees), or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

Polar to Cartesian uses x equals r times cos(theta) and y equals r times sin(theta). Cartesian to polar uses r equals the square root of x squared plus y squared, and theta from atan2(y, x), which picks the correct quadrant. If you type the angle in radians, the tool converts it to degrees for the diagram and the report, so the angle is always easy to read. The diagram draws the axes, the radius line from the origin to the point, and a circle of radius r.

## Worked example

Take polar (5, 53.13 degrees). The cosine of 53.13 degrees is about 0.6, so x equals 5 times 0.6, which is about 3. The sine of 53.13 degrees is about 0.8, so y equals 5 times 0.8, which is about 4. So polar (5, 53.13 degrees) converts to about Cartesian (3, 4). Going back, r equals the square root of 3 squared plus 4 squared, which is 5, and the angle is about 53.13 degrees.

## What the result means

The result is the same point written in the other coordinate system. The diagram shows the point, its distance r from the origin, and its angle, so you can check the numbers against the picture. A larger r means a point further from the origin. An angle near 0 degrees points right, near 90 degrees points up, near 180 degrees points left, and near 270 degrees points down.
