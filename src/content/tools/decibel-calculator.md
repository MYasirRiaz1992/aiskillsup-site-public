---
id: TLS-0803
title: Decibel Calculator
slug: decibel-calculator
description: "Work out the decibel level from a power and a reference power, and see how many times stronger one power is than the other."
category: calculator-tools
topics: [decibel, sound, power, ratio, logarithm, audio]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: decibel-calculator
faq:
  - q: "What is a decibel?"
    a: "A decibel is a unit that compares one power with a reference power on a log scale. It tells you how many times bigger or smaller one power is than the other, in a compact number."
  - q: "How are decibels worked out from power?"
    a: "Divide the power by the reference power, take the log base 10 of that ratio, then multiply by 10. In symbols, dB equals 10 times log base 10 of P divided by Pref."
  - q: "What do 100 watts and 10 watts give?"
    a: "A power of 100 watts against a reference of 10 watts gives 10 dB, because 100 divided by 10 is 10, and 10 times log base 10 of 10 is 10."
  - q: "What does a negative decibel number mean?"
    a: "A negative result means the power is smaller than the reference power. A result of 0 dB means the power and the reference power are equal."
  - q: "Can I save the result?"
    a: "Yes. Press Download result after the calculation and the tool saves the power, the reference power and the decibel level as a plain text file."
---

Work out the decibel level from a power and a reference power. Type the power in watts and the reference power in watts, and the tool shows how many decibels the power is above the reference.

## Try next

- {{link:TLS-0768}}
- {{link:TLS-0767}}

## How to use

Type the power in watts and the reference power in watts. Press Work out decibels. The tool shows the decibel level. Press Try an example to work out the example for a power of 100 watts against a reference of 10 watts. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The tool uses the rule dB equals 10 times log base 10 of P divided by Pref, where P is the power and Pref is the reference power. The log scale is used because power ratios can span a huge range, and the decibel scale keeps those ratios in small, easy numbers. Doubling the power adds about 3 dB, and multiplying the power by 10 adds exactly 10 dB.

## Worked example

Take a power of 100 watts and a reference power of 10 watts. Divide 100 by 10 to get 10. The log base 10 of 10 is 1, and 10 times 1 is 10, so the decibel level is 10 dB.

## What the result means

The result tells you how much stronger one power is than the reference, on the decibel scale. A result of 10 dB means the power is 10 times the reference. A result of 20 dB means it is 100 times the reference, and a result of 3 dB means it is about twice the reference.
