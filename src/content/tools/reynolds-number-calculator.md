---
id: TLS-0863
title: Reynolds Number Calculator
slug: reynolds-number-calculator
description: "Work out the Reynolds number from density, velocity, pipe diameter and viscosity, to tell laminar flow from turbulent flow."
category: calculator-tools
topics: [reynolds, physics, fluid, calculator]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: reynolds-number-calculator
faq:
  - q: "What is the Reynolds number?"
    a: "It is a number that compares the forces of motion to the forces of viscosity in a fluid. It predicts whether flow is smooth or chaotic."
  - q: "What is laminar flow?"
    a: "Laminar flow is smooth, with the fluid moving in straight layers. It happens at low speeds and in small pipes."
  - q: "What is turbulent flow?"
    a: "Turbulent flow is chaotic, with swirls and eddies. It happens at high speeds and in large pipes. Most pipe flows in homes are turbulent."
  - q: "What viscosity should I use for water?"
    a: "Water at room temperature has a viscosity of about 0.001 pascal seconds. Cold water is thicker and hot water is thinner."
  - q: "What units does the tool use?"
    a: "Kilograms per cubic metre for density, metres per second for velocity, metres for diameter and pascal seconds for viscosity. The Reynolds number has no unit."
---

Work out the Reynolds number. Type the density, velocity, pipe diameter and viscosity, and the tool shows the Reynolds number and whether the flow is laminar or turbulent.

## Try next

- {{link:TLS-0838}}
- {{link:TLS-0768}}

## How to use

Type the density in kilograms per cubic metre, the velocity in metres per second, the pipe diameter in metres and the viscosity in pascal seconds. Press Work out Reynolds number. The tool shows the inputs, the Reynolds number and the flow type. Press Try an example to work out the example for water at 2 metres per second in a 0.1 metre pipe. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The tool multiplies the density by the velocity and the diameter, then divides by the viscosity. Water with a density of 1000 kilograms per cubic metre, a velocity of 2 metres per second, a diameter of 0.1 metres and a viscosity of 0.001 pascal seconds gives a Reynolds number of 200000, which is turbulent flow.

## Worked example

Take water with a density of 1000, a velocity of 2 metres per second, a diameter of 0.1 metres and a viscosity of 0.001. Multiply 1000 by 2 and by 0.1 to get 200, then divide by 0.001 to get a Reynolds number of 200000. That is above 4000, so the flow is turbulent.

## What the result means

The result tells you how the fluid behaves in the pipe. Below about 2300 the flow is smooth and laminar. Above about 4000 it is chaotic and turbulent. Between the two, it is in transition. Turbulent flow mixes well but loses more pressure to friction.
