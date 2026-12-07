---
id: TLS-0790
title: Impedance Calculator
slug: impedance-calculator
description: "Work out total impedance in ohms from resistance, inductive reactance and capacitive reactance, and see the full opposition to alternating current."
category: calculator-tools
topics: [impedance, resistance, inductive reactance, capacitive reactance, alternating current, electricity]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: impedance-calculator
faq:
  - q: "What is impedance?"
    a: "Impedance is the total opposition a circuit offers to alternating current. It combines resistance with inductive and capacitive reactance, and it is measured in ohms."
  - q: "How is impedance worked out?"
    a: "Take the square root of resistance squared plus the square of inductive reactance minus capacitive reactance. In symbols, Z equals the square root of R squared plus XL minus XC squared."
  - q: "What do 100 ohms, 50 ohms and 20 ohms give?"
    a: "A resistance of 100 ohms, an inductive reactance of 50 ohms and a capacitive reactance of 20 ohms give an impedance of about 104.4 ohms."
  - q: "What happens when inductive and capacitive reactance are equal?"
    a: "When XL equals XC they cancel each other out, so the impedance equals the resistance alone. The circuit is then at resonance."
  - q: "Can I save the result?"
    a: "Yes. Press Download result after the calculation and the tool saves the resistance, both reactances and the impedance as a plain text file."
---

Work out total impedance in ohms from resistance, inductive reactance and capacitive reactance. Type the three values in ohms, and the tool shows the full opposition the circuit offers to alternating current.

## Try next

- {{link:TLS-0767}}
- {{link:TLS-0478}}

## How to use

Type the resistance in ohms, the inductive reactance in ohms and the capacitive reactance in ohms. Press Work out impedance. The tool shows the total impedance in ohms. Press Try an example to work out the example for a resistance of 100 ohms, an inductive reactance of 50 ohms and a capacitive reactance of 20 ohms. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The tool uses the rule Z equals the square root of R squared plus XL minus XC squared, where R is the resistance, XL is the inductive reactance and XC is the capacitive reactance, all in ohms. Inductive and capacitive reactance pull in opposite directions, so the tool subtracts them before squaring. The answer is in ohms and it is never smaller than the resistance.

## Worked example

Take a resistance of 100 ohms, an inductive reactance of 50 ohms and a capacitive reactance of 20 ohms. First subtract: 50 minus 20 is 30. Square both parts: 100 squared is 10000 and 30 squared is 900. Add them to get 10900, then take the square root to get about 104.4 ohms.

## What the result means

The result tells you the total opposition to alternating current in the circuit. You can use it with Ohms law for alternating current, where voltage equals current times impedance, to find the current for a given voltage. A bigger impedance means less current flows for the same voltage.
