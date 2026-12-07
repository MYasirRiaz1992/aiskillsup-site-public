---
id: TLS-0796
title: Op-Amp Gain Calculator
slug: op-amp-gain-calculator
description: "Work out the gain of a non inverting op amp from the feedback resistor and the input resistor, and see how much the circuit amplifies the input signal."
category: calculator-tools
topics: [op amp gain, op amp, gain, feedback resistor, amplifier, circuit]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: op-amp-gain-calculator
faq:
  - q: "What is op amp gain?"
    a: "Op amp gain is the number by which an op amp circuit multiplies the input voltage. A gain of 11 turns an input of 1 volt into an output of 11 volts, as long as the supply allows it."
  - q: "How is the gain worked out?"
    a: "Divide the feedback resistor by the input resistor and add 1. In symbols, gain equals 1 plus Rf divided by R1, where Rf is the feedback resistor and R1 is the input resistor."
  - q: "What do 10000 ohms and 1000 ohms give?"
    a: "A feedback resistor of 10000 ohms and an input resistor of 1000 ohms give a gain of 11, because 10000 divided by 1000 is 10 and 10 plus 1 is 11."
  - q: "What is the inverting gain?"
    a: "The inverting gain is Rf divided by R1 without the extra 1, so the same resistors give an inverting gain of 10. The minus sign only tells you the output is flipped, not that it is smaller."
  - q: "Can I save the result?"
    a: "Yes. Press Download result after the calculation and the tool saves both resistor values and the gain as a plain text file."
---

Work out the gain of a non inverting op amp from the feedback resistor and the input resistor. Type the two resistor values in ohms, and the tool shows the gain as a plain number.

## Try next

- {{link:TLS-0767}}
- {{link:TLS-0790}}

## How to use

Type the feedback resistor in ohms and the input resistor in ohms. Press Work out op amp gain. The tool shows the non inverting gain and the inverting gain magnitude. Press Try an example to work out the example for a feedback resistor of 10000 ohms and an input resistor of 1000 ohms. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The tool uses the rule gain equals 1 plus Rf divided by R1, where Rf is the feedback resistor and R1 is the input resistor. The op amp keeps its two inputs at the same voltage, and the resistors set how much of the output feeds back to the input. The inverting gain is simply Rf divided by R1, and its output is flipped in sign.

## Worked example

Take a feedback resistor of 10000 ohms and an input resistor of 1000 ohms. Divide 10000 by 1000 to get 10, and add 1 to get 11, so the non inverting gain is 11. An input of 1 volt gives an output of 11 volts, and the inverting gain with the same resistors is 10.

## What the result means

The result tells you how much the circuit amplifies a small signal, which is handy when you match a sensor output to the range of a meter or a chip input. Keep in mind that the output cannot go past the supply voltage, so a big gain with a big input will clip at the supply rails.
