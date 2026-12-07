---
id: TLS-0791
title: Resonant Frequency Calculator
slug: resonant-frequency-calculator
description: "Work out the resonant frequency in hertz from inductance and capacitance, and see the frequency where a coil and a capacitor work together in step."
category: calculator-tools
topics: [resonant frequency, resonance, inductance, capacitance, coil, capacitor]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: resonant-frequency-calculator
faq:
  - q: "What is resonant frequency?"
    a: "Resonant frequency is the frequency where the inductive reactance of a coil equals the capacitive reactance of a capacitor in the same circuit. At that frequency the two reactances cancel each other out."
  - q: "How is resonant frequency worked out?"
    a: "Divide 1 by 2 times pi times the square root of inductance times capacitance. In symbols, f equals 1 divided by 2 times pi times the square root of L times C."
  - q: "What do 0.1 henries and 100 microfarads give?"
    a: "An inductance of 0.1 henries and a capacitance of 100 microfarads give a resonant frequency of about 50.33 hertz."
  - q: "What happens at resonance?"
    a: "At resonance the reactances cancel, so the circuit offers only its resistance to the current. A series circuit passes the most current at resonance, and a parallel circuit passes the least."
  - q: "Can I save the result?"
    a: "Yes. Press Download result after the calculation and the tool saves the inductance, capacitance and resonant frequency as a plain text file."
---

Work out the resonant frequency in hertz from inductance and capacitance. Type the inductance in henries and the capacitance in microfarads, and the tool shows the frequency where the coil and the capacitor cancel each other out.

## Try next

- {{link:TLS-0767}}
- {{link:TLS-0485}}

## How to use

Type the inductance in henries and the capacitance in microfarads. Press Work out resonant frequency. The tool shows the resonant frequency in hertz. Press Try an example to work out the example for an inductance of 0.1 henries and a capacitance of 100 microfarads. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The tool uses the rule f equals 1 divided by 2 times pi times the square root of L times C, where L is the inductance in henries and C is the capacitance in farads. Your capacitance is typed in microfarads, so the tool first changes it to farads by dividing by one million. The answer is in hertz.

## Worked example

Take an inductance of 0.1 henries and a capacitance of 100 microfarads. First change 100 microfarads to farads, which is 0.0001 farads. Multiply 0.1 times 0.0001 to get 0.00001, and take the square root to get about 0.003162. Then divide 1 by 2 times pi times 0.003162, which is about 50.33 hertz.

## What the result means

The result tells you the frequency where the coil and the capacitor work together in step. Radio tuners use this to pick one station, and filters use it to pass or block a chosen frequency. A bigger inductance or capacitance pushes the resonant frequency lower.
