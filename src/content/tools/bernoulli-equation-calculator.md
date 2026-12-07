---
id: TLS-0861
title: Bernoulli Equation Calculator
slug: bernoulli-equation-calculator
description: "Work out pressure at a second point in a pipe from pressure and velocity at a first point, for water flow at the same height."
category: calculator-tools
topics: [bernoulli, physics, fluid, calculator]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: bernoulli-equation-calculator
faq:
  - q: "What is Bernoulli’s equation?"
    a: "It says that in steady flow, pressure plus kinetic energy per volume stays the same along a pipe at one height. When speed rises, pressure falls."
  - q: "Why does faster water have lower pressure?"
    a: "The total energy stays the same. More energy as motion means less energy as pressure. The water trades pressure for speed."
  - q: "Does the tool work for air?"
    a: "No. The tool uses the density of water, 1000 kilograms per cubic metre. Air is much lighter, so the numbers would be different."
  - q: "What if the two points are at different heights?"
    a: "The tool assumes the same height. A higher point has lower pressure from the weight of the water column, which this tool does not count."
  - q: "What units does the tool use?"
    a: "Pascals for pressure and metres per second for velocity. The density is fixed at 1000 kilograms per cubic metre for water."
---

Work out pressure at a second point in a pipe. Type the pressure and velocity at point 1 and the velocity at point 2, and the tool shows the pressure at point 2 for water at the same height.

## Try next

- {{link:TLS-0842}}
- {{link:TLS-0768}}

## How to use

Type the pressure at point 1 in pascals, the velocity at point 1 in metres per second and the velocity at point 2 in metres per second. Press Work out pressure. The tool shows the inputs and the pressure at point 2. Press Try an example to work out the example for 100000 pascals at 2 metres per second, rising to 4 metres per second. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The tool uses water with a density of 1000 kilograms per cubic metre at the same height. It adds half of the density times the difference of the velocity squares to the first pressure. A pressure of 100000 pascals with a velocity of 2 metres per second at the first point and a velocity of 4 metres per second at the second point gives a pressure of 94000 pascals at the second point.

## Worked example

Take a pressure of 100000 pascals, a velocity of 2 metres per second at point 1 and a velocity of 4 metres per second at point 2. Square the velocities to get 4 and 16. Half of 1000 times 4 minus 16 is minus 6000. Add that to 100000 to get 94000 pascals.

## What the result means

The result tells you that faster flow means lower pressure in a pipe at the same height. When water speeds up through a narrow part, its pressure drops. That is why a fast jet can lift a ball and hold it in the air.
