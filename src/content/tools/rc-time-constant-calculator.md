---
id: TLS-0787
title: RC Time Constant Calculator
slug: rc-time-constant-calculator
description: "Work out how fast a resistor and capacitor circuit charges. Type the resistance in ohms and the capacitance in microfarads to get the time constant."
category: calculator-tools
topics: [rc circuit, time constant, resistance, capacitance, ohms, electronics]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: rc-time-constant-calculator
faq:
  - q: "What is the RC time constant?"
    a: "The RC time constant, called tau, is the time a resistor and capacitor circuit takes to charge to about 63 percent of the supply voltage. It equals resistance times capacitance."
  - q: "What do 1000 ohms and 100 microfarads give?"
    a: "A resistance of 1000 ohms and a capacitance of 100 microfarads give a time constant of 0.1 seconds, which is 100 milliseconds."
  - q: "How long does a capacitor take to fully charge?"
    a: "A capacitor is treated as fully charged after about five time constants. After one time constant it reaches about 63 percent, and after five it reaches about 99 percent."
  - q: "What makes the time constant larger?"
    a: "A larger resistor or a larger capacitor makes the time constant larger, so the circuit charges more slowly. A smaller resistor or capacitor makes it charge faster."
  - q: "Can I save the result?"
    a: "Yes. Press Download result after the calculation and the tool saves the resistance, the capacitance and the time constant as a plain text file."
---

Work out how fast a resistor and capacitor circuit charges. Type the resistance in ohms and the capacitance in microfarads to get the time constant.

## Try next

- {{link:TLS-0767}}
- {{link:TLS-0485}}

## How to use

Type the resistance in ohms and the capacitance in microfarads, then press Work out time constant. The tool shows the resistance, the capacitance and the time constant in seconds and milliseconds. Press Try an example to work with 1000 ohms and 100 microfarads. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The time constant tau equals resistance times capacitance, in symbols tau equals R times C. Resistance is in ohms and capacitance is in farads, so the tool first turns microfarads into farads by dividing by one million. A larger time constant means a slower charge.

## Worked example

Take a resistance of 1000 ohms and a capacitance of 100 microfarads. First turn 100 microfarads into farads: 100 divided by one million is 0.0001 farads. Then multiply: 1000 times 0.0001 is 0.1 seconds, which is 100 milliseconds.

## What the result means

The time constant tells you how fast the circuit reacts. After one time constant the capacitor reaches about 63 percent of the supply voltage, and after about five time constants it is treated as fully charged. Use it to plan timing circuits, filters and delays.
