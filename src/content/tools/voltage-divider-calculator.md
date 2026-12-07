---
id: TLS-0792
title: Voltage Divider Calculator
slug: voltage-divider-calculator
description: "Work out the output voltage of a resistor divider from the input voltage and two resistor values, and see how the voltage splits across the resistors."
category: calculator-tools
topics: [voltage divider, voltage, resistor, output voltage, circuit, electricity]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: voltage-divider-calculator
faq:
  - q: "What is a voltage divider?"
    a: "A voltage divider is two resistors in series across a voltage source. The output is taken from the point between the two resistors, and it is a fraction of the input voltage."
  - q: "How is the output voltage worked out?"
    a: "Multiply the input voltage by the second resistor, then divide by the sum of both resistors. In symbols, Vout equals Vin times R2 divided by R1 plus R2."
  - q: "What do 12 volts, 1000 ohms and 1000 ohms give?"
    a: "An input of 12 volts with two equal resistors of 1000 ohms gives an output of 6 volts, because half the voltage drops across each resistor."
  - q: "Which resistor sets the output?"
    a: "The second resistor sets the share of the voltage that appears at the output. A bigger R2 gives a bigger output, and a bigger R1 gives a smaller output."
  - q: "Can I save the result?"
    a: "Yes. Press Download result after the calculation and the tool saves the input voltage, both resistors and the output voltage as a plain text file."
---

Work out the output voltage of a resistor divider from the input voltage and two resistor values. Type the input voltage in volts and the two resistors in ohms, and the tool shows the voltage at the point between the resistors.

## Try next

- {{link:TLS-0767}}
- {{link:TLS-0478}}

## How to use

Type the input voltage in volts, the first resistor in ohms and the second resistor in ohms. Press Work out voltage divider. The tool shows the output voltage in volts. Press Try an example to work out the example for an input of 12 volts with two resistors of 1000 ohms each. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The tool uses the rule Vout equals Vin times R2 divided by R1 plus R2, where Vin is the input voltage, R1 is the first resistor and R2 is the second resistor. The same current flows through both resistors, so the voltage splits in proportion to the resistor values. The answer is in volts and it is always smaller than the input voltage.

## Worked example

Take an input of 12 volts with a first resistor of 1000 ohms and a second resistor of 1000 ohms. Multiply 12 by 1000 to get 12000, and divide by 1000 plus 1000, which is 2000. That gives 6, so the output voltage is 6 volts.

## What the result means

The result tells you the voltage you get from the divider, which is handy when a sensor or a chip needs a lower voltage than your supply gives. Keep in mind that a divider is only exact when almost no current is drawn from the output, so use it for signals and references, not for powering a load.
