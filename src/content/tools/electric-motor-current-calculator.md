---
id: TLS-0804
title: Electric Motor Current Calculator
slug: electric-motor-current-calculator
description: "Work out the current drawn by a single phase electric motor from its power, voltage, power factor and efficiency in amps."
category: calculator-tools
topics: [motor, current, electric motor, power factor, efficiency, electricity]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: electric-motor-current-calculator
faq:
  - q: "How is motor current worked out?"
    a: "Divide the motor power in watts by the supply voltage times the power factor times the efficiency. In symbols, I equals P divided by V times PF times efficiency."
  - q: "What do 5000 watts, 230 volts, 0.8 and 0.9 give?"
    a: "A motor of 5000 watts on 230 volts with a power factor of 0.8 and an efficiency of 0.9 draws about 30.19 amps, because 5000 divided by 230 times 0.8 times 0.9 is about 30.19."
  - q: "Why do power factor and efficiency raise the current?"
    a: "Power factor and efficiency are both below 1, so they shrink the useful power you get from each amp. A lower power factor or a lower efficiency means the motor draws more current for the same output power."
  - q: "Is this result safe to wire a motor with?"
    a: "No. Mains electrical work must be done by a qualified electrician. This tool does not replace professional advice or local wiring rules, and it does not cover starting current or cable sizing."
  - q: "Can I save the result?"
    a: "Yes. Press Download result after the calculation and the tool saves the power, voltage, power factor, efficiency and current as a plain text file."
---

Work out the current drawn by a single phase electric motor from its power, voltage, power factor and efficiency. Mains electrical work must be done by a qualified electrician. This tool does not replace professional advice or local wiring rules.

## Try next

- {{link:TLS-0768}}
- {{link:TLS-0775}}

## How to use

Type the motor power in watts, the supply voltage in volts, the power factor as a decimal from 0 to 1, and the efficiency as a decimal from 0 to 1. Press Work out motor current. The tool shows the motor current in amps. Press Try an example to work out the example for 5000 watts, 230 volts, a power factor of 0.8 and an efficiency of 0.9. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The tool uses the rule I equals P divided by V times PF times efficiency, where P is the motor power in watts, V is the supply voltage in volts, PF is the power factor and efficiency is the motor efficiency as a decimal. The power factor covers the part of the current that does no useful work, and the efficiency covers the power lost as heat and friction inside the motor. This is the single phase form of the rule.

## Worked example

Take a motor of 5000 watts on a supply of 230 volts with a power factor of 0.8 and an efficiency of 0.9. Multiply 230 by 0.8 by 0.9 to get 165.6, then divide 5000 by 165.6 to get about 30.19, so the motor current is about 30.19 amps.

## What the result means

The result tells you the steady current the motor draws while it runs at its rated power. Use it to plan the supply and to check that a circuit can carry the load, and always have a qualified electrician check the wiring, the protection and the starting current before any work is done.
