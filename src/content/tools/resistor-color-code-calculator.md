---
id: TLS-0783
title: Resistor Colour Code Calculator
slug: resistor-color-code-calculator
description: "Read a resistor from its colour bands. Pick the four band colours and the tool works out the resistance in ohms and the tolerance in plain numbers."
category: calculator-tools
topics: [resistor, colour code, resistance, ohms, tolerance, electronics]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: resistor-color-code-calculator
faq:
  - q: "What is a resistor colour code?"
    a: "A resistor colour code is a set of coloured bands printed on a resistor. The first two bands give the digits, the third band gives the multiplier, and the fourth band gives the tolerance."
  - q: "What do the colours mean?"
    a: "Black is 0, brown is 1, red is 2, orange is 3, yellow is 4, green is 5, blue is 6, violet is 7, grey is 8 and white is 9. Gold and silver are used only for the multiplier and the tolerance."
  - q: "What do brown, black, red and gold give?"
    a: "Brown, black, red and gold give 1000 ohms, which is 1 k ohm, with a tolerance of 5 percent. Brown is 1, black is 0, red multiplies by 100, and gold means 5 percent tolerance."
  - q: "What is tolerance?"
    a: "Tolerance tells you how far the real resistance can sit from the printed value. A 1000 ohm resistor with 5 percent tolerance can measure from 950 ohms to 1050 ohms."
  - q: "Can I save the result?"
    a: "Yes. Press Download result after the calculation and the tool saves the bands, the resistance and the tolerance as a plain text file."
---

Read a resistor from its colour bands. Pick the four band colours and the tool works out the resistance in ohms and the tolerance in plain numbers.

## Try next

- {{link:TLS-0767}}
- {{link:TLS-0485}}

## How to use

Pick the colour of each of the four bands from the lists, then press Work out resistance. The tool shows the bands you picked, the resistance in ohms and the tolerance in percent. Press Try an example to read a brown, black, red and gold resistor. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The first band gives the first digit and the second band gives the second digit. The third band is the multiplier, which tells you how many zeros to add. Multiply the two digit number by the multiplier to get the resistance in ohms. The fourth band gives the tolerance in percent, which tells you how far the real value can sit from the printed value.

## Worked example

Take a resistor with brown, black, red and gold bands. Brown is 1 and black is 0, so the digits give 10. Red is a multiplier of 100, so 10 times 100 is 1000 ohms, which is 1 k ohm. Gold means a tolerance of 5 percent, so the real resistance can sit from 950 ohms to 1050 ohms.

## What the result means

The result tells you the resistance of a resistor without a meter, just by reading its bands. Use it to pick the right resistor for a circuit, and check the tolerance when the exact value matters, for example in a timing circuit or a sensor circuit.
