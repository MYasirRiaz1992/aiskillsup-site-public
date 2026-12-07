---
id: TLS-0781
title: Wire Size Calculator
slug: wire-size-calculator
description: "Work out the smallest copper cable size that keeps voltage drop inside your limit, from current, cable length and allowed drop in volts."
category: calculator-tools
topics: [wire size, cable size, voltage drop, copper, electricity, electrical]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: wire-size-calculator
faq:
  - q: "What does this tool work out?"
    a: "It works out the smallest copper cable size that keeps the voltage drop inside the limit you set, from the current, the cable length and the allowed drop in volts."
  - q: "What is the next standard size?"
    a: "Cables are sold in standard sizes, such as 1, 1.5, 2.5, 4, 6 and 10 square mm. The tool finds the smallest standard size that covers the area needed, then picks the next standard size up from it, so the cable has a margin above the bare minimum. If the smallest area is exactly a standard size, that size is the answer."
  - q: "What do 10 amps over 50 metres with 11.5 volts allowed need?"
    a: "A current of 10 amps over 50 metres with an allowed drop of 11.5 volts needs about 1.5 square mm, so the next standard size up is 2.5 square mm. The 11.5 volts is 5 percent of 230 volts."
  - q: "Why pick a larger size than the smallest area?"
    a: "A larger cable has less resistance, so it loses less voltage and runs cooler. The next standard size up gives a small margin above the bare minimum the sum asks for."
  - q: "Is this tool a guide for mains work?"
    a: "No. Mains electrical work must be done by a qualified electrician. This tool does not replace professional advice or local wiring rules. Local wiring rules may require a larger size."
---

Work out the smallest copper cable size that keeps voltage drop inside your limit, from current, cable length and allowed drop. Mains electrical work must be done by a qualified electrician. This tool does not replace professional advice or local wiring rules. Local wiring rules may require a larger size.

## Try next

- {{link:TLS-0767}}
- {{link:TLS-0485}}

## How to use

Type the current in amps, the cable length in metres for one way, and the allowed voltage drop in volts. A common limit is 11.5 volts, which is 5 percent of 230 volts. Press Work out wire size. The tool shows the smallest area needed and the next standard size up. Press Try an example to work out the example for 10 amps over 50 metres with 11.5 volts allowed. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The tool uses the rule smallest area equals 2 times current times 0.0172 times length divided by allowed drop. The number 0.0172 is the resistivity of copper in ohm square mm per metre, and the factor of 2 counts both the out and back path of the cable. It then finds the first size in the standard list 1, 1.5, 2.5, 4, 6, 10, 16, 25, 35 and 50 square mm that covers that smallest area, and picks the next standard size up from it, so the cable has a margin above the bare minimum. If the smallest area is exactly a standard size, that size is the answer.

## Worked example

Take a current of 10 amps, a length of 50 metres and an allowed drop of 11.5 volts. Multiply 2 by 10 to get 20, then by 0.0172 to get 0.344, then by 50 to get 17.2. Divide 17.2 by 11.5 to get about 1.5 square mm. The next standard size up from 1.5 square mm is 2.5 square mm.

## What the result means

The result tells you which standard cable size to use so the voltage drop stays inside your limit. If the tool picks a much larger size than you expected, the run is long, the current is high or the allowed drop is small. If the size needed is above 50 square mm, the tool asks you to speak to a qualified electrician, because the job is outside the range of this tool.
