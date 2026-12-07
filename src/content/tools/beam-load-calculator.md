---
id: TLS-0828
title: Beam Load Calculator
slug: beam-load-calculator
description: "Work out the maximum bending moment and the support reaction of a simply supported beam under a uniform load, in kilonewton metres."
category: calculator-tools
topics: [beam, beam calculator, home, building, construction]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: beam-load-calculator
faq:
  - q: "What is a simply supported beam?"
    a: "It is a beam that rests on a support at each end and can bend in the middle. The largest bending moment is at the middle of the span."
  - q: "What is a uniform load?"
    a: "It is a load spread evenly along the whole beam, such as the weight of a floor. A point load in one place needs a different rule."
  - q: "What is the support reaction?"
    a: "It is the upward force at each support. For a uniform load it is half the total load on the beam."
  - q: "Can I use this tool to pick a beam size?"
    a: "No. Picking a beam size needs a qualified structural engineer, who checks bending, shear, deflection and local building codes."
  - q: "What units does the tool use?"
    a: "Kilonewtons per metre for the load, metres for the span, kilonewton metres for the moment and kilonewtons for the reaction."
---

Work out the maximum bending moment and the support reaction of a simply supported beam under a uniform load. Structural design must be done by a qualified structural engineer. This tool does not replace professional design or local building codes.

## Try next

- {{link:TLS-0809}}
- {{link:TLS-0814}}

## How to use

Type the uniform load in kilonewtons per metre and the span in metres. Press Work out beam load. The tool shows the maximum bending moment and the support reaction. Press Try an example to work out the example for a load of 10 kilonewtons per metre over a span of 5 metres. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The tool works out the maximum bending moment with the rule for a simply supported beam under a uniform load. It multiplies the load by the span squared and divides by 8. A load of 10 kilonewtons per metre over a span of 5 metres gives a maximum moment of 31.25 kilonewton metres. The support reaction is half the total load, which is 25 kilonewtons.

## Worked example

Take a load of 10 kilonewtons per metre over a span of 5 metres. Square 5 to get 25, multiply by 10 to get 250, and divide by 8 to get a maximum moment of 31.25 kilonewton metres. Multiply 10 by 5 and divide by 2 to get a support reaction of 25 kilonewtons.

## What the result means

The result tells you the largest bending moment in the middle of the beam and the load each support must carry. A structural engineer uses these numbers to pick a beam size and check it against building codes. Do not size a beam from this tool alone.
