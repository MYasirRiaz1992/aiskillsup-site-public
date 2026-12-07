---
id: TLS-0793
title: Current Divider Calculator
slug: current-divider-calculator
description: "Work out how current splits between two resistors in parallel from the total current and both resistor values, and see the current through each branch."
category: calculator-tools
topics: [current divider, current, resistor, parallel circuit, electricity, amps]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: current-divider-calculator
faq:
  - q: "What is a current divider?"
    a: "A current divider is two resistors in parallel across a current source. The total current splits between the two branches, and each branch takes a share based on the resistor values."
  - q: "How is the current through the second resistor worked out?"
    a: "Multiply the total current by the first resistor, then divide by the sum of both resistors. In symbols, I2 equals It times R1 divided by R1 plus R2."
  - q: "What do 10 amps, 100 ohms and 100 ohms give?"
    a: "A total current of 10 amps with two equal resistors of 100 ohms gives 5 amps through each branch, because the current splits in half when the resistors match."
  - q: "Which branch takes more current?"
    a: "The branch with the smaller resistor takes more current. Current follows the path of least resistance, so a small resistor draws a bigger share of the total."
  - q: "Can I save the result?"
    a: "Yes. Press Download result after the calculation and the tool saves the total current, both resistors and the current through each branch as a plain text file."
---

Work out how current splits between two resistors in parallel from the total current and both resistor values. Type the total current in amps and the two resistors in ohms, and the tool shows the current through each branch.

## Try next

- {{link:TLS-0792}}
- {{link:TLS-0785}}

## How to use

Type the total current in amps, the first resistor in ohms and the second resistor in ohms. Press Work out current divider. The tool shows the current through the second resistor and the current through the first resistor, both in amps. Press Try an example to work out the example for a total current of 10 amps with two resistors of 100 ohms each. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The tool uses the rule I2 equals It times R1 divided by R1 plus R2, where It is the total current, R1 is the first resistor and R2 is the second resistor. The two resistors sit in parallel, so they share the same voltage, and the branch with the smaller resistor takes the bigger share of the current. The two branch currents always add up to the total current.

## Worked example

Take a total current of 10 amps with a first resistor of 100 ohms and a second resistor of 100 ohms. Multiply 10 by 100 to get 1000, and divide by 100 plus 100, which is 200. That gives 5, so the current through the second resistor is 5 amps. The first branch also takes 5 amps, and 5 plus 5 equals the total of 10 amps.

## What the result means

The result tells you how much current flows in each branch, which is handy when you check that a resistor or a wire is not carrying more than it can handle. If one branch takes far more than the other, check its resistor value and its power rating before you build the circuit.
