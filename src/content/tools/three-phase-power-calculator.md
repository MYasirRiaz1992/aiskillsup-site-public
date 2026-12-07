---
id: TLS-0779
title: Three Phase Power Calculator
slug: three-phase-power-calculator
description: "Work out three phase power from line voltage, line current and power factor, with the square root of three in the formula and a worked example."
category: calculator-tools
topics: [three phase power, voltage, current, power factor, electricity, electrical]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: three-phase-power-calculator
faq:
  - q: "What is three phase power?"
    a: "Three phase power is the power in a three phase supply, where three voltages work together to feed a load such as a motor. It is higher than the power of one phase alone, because all three phases add their share."
  - q: "What is line voltage?"
    a: "Line voltage is the voltage measured between any two of the three live lines. In many places it is 400 volts. It is not the voltage between one line and neutral, which is lower."
  - q: "What do 400 volts, 10 amps and 0.8 give?"
    a: "A line voltage of 400 volts, a line current of 10 amps and a power factor of 0.8 give about 5543 watts of three phase power."
  - q: "What does the power factor do in this sum?"
    a: "The power factor is a number from 0 to 1 that shows how much of the power does useful work. A lower power factor gives less real power for the same voltage and current."
  - q: "Is this tool a guide for mains work?"
    a: "No. Mains electrical work must be done by a qualified electrician. This tool does not replace professional advice or local wiring rules."
---

Work out three phase power from line voltage, line current and power factor. Mains electrical work must be done by a qualified electrician. This tool does not replace professional advice or local wiring rules.

## Try next

- {{link:TLS-0767}}
- {{link:TLS-0485}}

## How to use

Type the line voltage in volts, the line current in amps and the power factor, which must be a number from 0 to 1. Press Work out three phase power. The tool shows the power in watts. Press Try an example to work out the example for 400 volts, 10 amps and a power factor of 0.8. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The tool uses the rule P equals the square root of three times V times I times PF. The square root of three, about 1.732, comes from the three phases working together. Multiply it by the line voltage, then by the line current, then by the power factor, and the answer is the real power in watts.

## Worked example

Take a line voltage of 400 volts, a line current of 10 amps and a power factor of 0.8. Multiply the square root of three, about 1.732, by 400 to get about 692.8. Multiply that by 10 to get about 6928. Multiply that by 0.8 to get about 5543 watts.

## What the result means

The result is the real power the three phase load uses, in watts. A higher voltage, a higher current or a higher power factor each push the power up. If the power looks high for the motor or the supply you plan to use, check that the supply and the cable can handle that much power before you connect the load.
