---
id: TLS-0872
title: Moment of Inertia Calculator
slug: moment-of-inertia-calculator
description: "Work out the area moment of inertia of a rectangle from its width and height, to size beams and check how much they bend."
category: calculator-tools
topics: [moment of inertia, physics, beams, calculator]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: moment-of-inertia-calculator
faq:
  - q: "What is the area moment of inertia?"
    a: "It is a number that shows how a shape resists bending. It depends on the size and shape of the cross section, and it is measured in metres to the power 4."
  - q: "Why does height matter more than width?"
    a: "Height is cubed in the formula, so doubling the height makes the beam eight times stiffer, while doubling the width only doubles it."
  - q: "What shapes does the tool work for?"
    a: "Rectangles only. Circles, I-beams and other shapes use different formulas."
  - q: "What units does the tool use?"
    a: "Metres for width and height. The answer is in metres to the power 4."
  - q: "How is it used in beam design?"
    a: "Engineers use it with the beam length and the load to work out how much the beam bends. A bigger inertia means less bending."
---

Work out the area moment of inertia of a rectangle. Type the width and the height in metres, and the tool shows the inertia in metres to the power 4.

## Try next

- {{link:TLS-0844}}
- {{link:TLS-0845}}

## How to use

Type the width in metres and the height in metres. Press Work out moment of inertia. The tool shows the width, the height and the inertia. Press Try an example to work out the example for a width of 0.1 metres and a height of 0.2 metres. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The tool multiplies the width by the height cubed and divides by 12. A width of 0.1 metres and a height of 0.2 metres give a moment of inertia of about 6.67 times 10 to the power minus 5 metres to the power 4.

## Worked example

Take a width of 0.1 metres and a height of 0.2 metres. Cube 0.2 to get 0.008, multiply by 0.1 to get 0.0008, then divide by 12 to get about 0.0000667 metres to the power 4.

## What the result means

The result tells you how much a beam resists bending. A bigger inertia means a stiffer beam. Height matters most, since it is cubed, so a tall thin beam bends far less than a short wide one.
