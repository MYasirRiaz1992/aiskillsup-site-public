---
id: TLS-1377
title: Volume of Solids of Revolution Solver
slug: volume-of-solids-of-revolution-solver
description: "Find the volume of a solid of revolution with the disk method, for common curves between two limits, with a clear numeric answer."
category: all-mathematics-tools
topics: [volume, solids of revolution, disk method, integrals, calculus]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: volume-of-solids-of-revolution-solver
faq:
  - q: "What is a solid of revolution?"
    a: "A solid of revolution is the solid you get by spinning a curve around an axis. Spinning the line y equals x around the x axis makes a cone, and spinning a semicircle makes a sphere."
  - q: "What is the disk method?"
    a: "The disk method slices the solid into thin disks along the axis. Each disk has radius y and area pi times y squared, and adding the disks gives the volume, which is pi times the integral of y squared."
  - q: "Which curves can this tool use?"
    a: "The curves x, x squared, x cubed, the square root of x, 2x and the constant 1, each revolved around the x axis between the two limits you choose."
  - q: "What units does the answer have?"
    a: "Cubic units, because volume is measured in cubes of the length unit. If x is in centimetres, the volume is in cubic centimetres."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

Spinning a curve around an axis makes a solid shape, and the disk method finds its volume by adding up thin slices. This solver works out the volume for common curves between two limits, so you can check a calculus problem without doing the integral by hand.

## Try next

- {{link:TLS-0407}}
- {{link:TLS-0406}}

## How to use

Choose the curve for y, type the lower limit a and the upper limit b, then press Calculate answer and read the answer under the buttons. Press Try an example to revolve y equals x from 0 to 1, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

Revolving y around the x axis from a to b gives a volume of pi times the integral from a to b of y squared dx. Each thin slice is a disk with radius y, so its area is pi times y squared, and the integral adds all the slices together. For y equals x from 0 to 1, the integral of x squared from 0 to 1 is one third, so the volume is pi divided by 3, about 1.0472. For y equals 1 from 0 to 1, the solid is a cylinder of radius 1 and height 1, so the volume is pi.

## Worked example

Revolve y equals x from 0 to 1 around the x axis. The curve makes a cone with height 1 and base radius 1. The volume is pi times the integral of x squared from 0 to 1. The integral is one third, so the volume is pi divided by 3, about 1.0472 cubic units. A cone with base radius r and height h has volume one third pi r squared h, and with r equals 1 and h equals 1 that gives the same answer.

## What the result means

The volume tells you how much space the solid takes up, in cubic units. A larger curve or a wider interval makes a larger volume, because the disks are wider or there are more of them. The answer is also given as a multiple of pi, so you can see the exact form as well as the decimal value. If the result looks too large or too small, check that the limits are in the right order and that you chose the curve you meant.
