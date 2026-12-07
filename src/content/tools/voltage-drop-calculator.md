---
id: TLS-0780
title: Voltage Drop Calculator
slug: voltage-drop-calculator
description: "Work out the voltage drop along a copper cable from current, cable length and cable size, and see the drop as a share of a 230 volt supply."
category: calculator-tools
topics: [voltage drop, cable, copper, current, electricity, electrical]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: voltage-drop-calculator
faq:
  - q: "What is voltage drop?"
    a: "Voltage drop is the voltage lost along a cable because the cable has resistance. The voltage at the far end of the cable is lower than the voltage at the start by the amount of the drop."
  - q: "Why does cable length matter?"
    a: "A longer cable has more resistance, so it loses more voltage. Double the length and the drop doubles, if the current and the cable size stay the same."
  - q: "What do 10 amps over 50 metres in 2.5 square mm give?"
    a: "A current of 10 amps over 50 metres in a 2.5 square mm copper cable gives a voltage drop of about 6.88 volts. That is about 2.99 percent of a 230 volt supply."
  - q: "How do I lower the voltage drop?"
    a: "Use a larger cable size, shorten the cable run, or lower the current. A larger cable has less resistance, so it loses less voltage along its length."
  - q: "Is this tool a guide for mains work?"
    a: "No. Mains electrical work must be done by a qualified electrician. This tool does not replace professional advice or local wiring rules."
---

Work out the voltage drop along a copper cable from current, cable length and cable size, and see it as a share of a 230 volt supply. Mains electrical work must be done by a qualified electrician. This tool does not replace professional advice or local wiring rules.

## Try next

- {{link:TLS-0767}}
- {{link:TLS-0478}}

## How to use

Type the current in amps, the cable length in metres for one way, and the cable size in square mm. Press Work out voltage drop. The tool shows the drop in volts and as a percent of a 230 volt supply. Press Try an example to work out the example for 10 amps over 50 metres in 2.5 square mm cable. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The tool uses the rule drop equals 2 times current times 0.0172 times length divided by area. The number 0.0172 is the resistivity of copper in ohm square mm per metre. The factor of 2 counts both the out and back path of the cable. Divide the drop by 230 and multiply by 100 to get the drop as a percent of a 230 volt supply.

## Worked example

Take a current of 10 amps, a length of 50 metres and a cable size of 2.5 square mm. Multiply 2 by 10 to get 20, then by 0.0172 to get 0.344, then by 50 to get 17.2. Divide 17.2 by 2.5 to get 6.88 volts. Divide 6.88 by 230 and multiply by 100 to get about 2.99 percent.

## What the result means

The result shows how much voltage the load loses before the power even reaches it. A small drop, under about 5 percent, is usually fine for most loads. A large drop means the load gets less voltage than it needs, so it may run hot, run slow or fail to start. If the drop is too large, use a larger cable or shorten the run.
