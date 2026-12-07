---
id: TLS-0829
title: Beam Deflection Calculator
slug: beam-deflection-calculator
description: "Work out how much a simply supported beam bends under a uniform load, from the load, span, elastic modulus and moment of inertia."
category: calculator-tools
topics: [beam, beam calculator, home, building, construction]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: beam-deflection-calculator
faq:
  - q: "What is beam deflection?"
    a: "It is how far the beam bends down under load. The largest bend is at the middle of the span for a uniform load."
  - q: "What is the elastic modulus?"
    a: "It is a number that shows how stiff a material is. Steel has an elastic modulus of about 200 gigapascals."
  - q: "What is the moment of inertia?"
    a: "It is a number that shows how the shape of the beam resists bending. It comes from the beam size and shape, in centimetres to the power 4."
  - q: "How much deflection is allowed?"
    a: "Many building codes allow a deflection of the span divided by 360 for floors. A structural engineer checks the exact limit for your case."
  - q: "Can I use this tool to pick a beam size?"
    a: "No. Picking a beam size needs a qualified structural engineer, who checks bending, shear, deflection and local building codes."
---

Work out how much a simply supported beam bends under a uniform load. Structural design must be done by a qualified structural engineer. This tool does not replace professional design or local building codes.

## Try next

- {{link:TLS-0809}}
- {{link:TLS-0815}}

## How to use

Type the uniform load in kilonewtons per metre, the span in metres, the elastic modulus in gigapascals and the moment of inertia in centimetres to the power 4. Press Work out beam deflection. The tool shows the deflection in millimetres. Press Try an example to work out the example for a load of 10 kilonewtons per metre, a span of 5 metres, an elastic modulus of 200 gigapascals and a moment of inertia of 10000 centimetres to the power 4. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The tool uses the rule for a simply supported beam under a uniform load. It multiplies 5 by the load and the span to the power 4, then divides by 384 times the elastic modulus times the moment of inertia. A load of 10 kilonewtons per metre, a span of 5 metres, an elastic modulus of 200 gigapascals and a moment of inertia of 10000 centimetres to the power 4 give a deflection of about 4.07 millimetres.

## Worked example

Take a load of 10 kilonewtons per metre, a span of 5 metres, an elastic modulus of 200 gigapascals and a moment of inertia of 10000 centimetres to the power 4. Change the units to newtons, pascals and metres to the power 4, then apply the rule 5 times load times span to the power 4 divided by 384 times E times I. The answer is about 0.00407 metres, which is 4.07 millimetres.

## What the result means

The result tells you how far the middle of the beam bends down under the load. Building codes limit how much a beam may bend, often to the span divided by 360. A structural engineer checks this limit and the beam strength. Do not size a beam from this tool alone.
