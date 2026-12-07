---
id: TLS-0795
title: 555 Timer Calculator
slug: 555-timer-calculator
description: "Work out the frequency and duty cycle of a 555 timer in astable mode from two resistor values and a capacitor value, and plan a simple timing circuit."
category: calculator-tools
topics: [555 timer, timer, frequency, duty cycle, astable, capacitor]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: 555-timer-calculator
faq:
  - q: "What is a 555 timer in astable mode?"
    a: "A 555 timer in astable mode is a small chip wired so its output keeps switching on and off on its own. It makes a steady square wave that can drive a buzzer, a blinking light or a clock signal."
  - q: "How is the frequency worked out?"
    a: "Divide 1.44 by the product of R1 plus two times R2 and the capacitor value in farads. In symbols, f equals 1.44 divided by R1 plus 2 times R2 times C."
  - q: "What do 1000 ohms, 10000 ohms and 10 microfarads give?"
    a: "Resistors of 1000 ohms and 10000 ohms with a capacitor of 10 microfarads give a frequency of about 6.86 hertz, so the output switches about seven times each second."
  - q: "What is the duty cycle?"
    a: "The duty cycle is the share of each cycle that the output stays high. For the example values it is about 52 percent, so the output is high for just over half of each cycle."
  - q: "Can I save the result?"
    a: "Yes. Press Download result after the calculation and the tool saves both resistors, the capacitor value, the frequency, the duty cycle and the period as a plain text file."
---

Work out the frequency and duty cycle of a 555 timer in astable mode from two resistor values and a capacitor value. Type the resistors in ohms and the capacitor in microfarads, and the tool shows the frequency in hertz.

## Try next

- {{link:TLS-0787}}
- {{link:TLS-0791}}

## How to use

Type the first resistor in ohms, the second resistor in ohms and the capacitor in microfarads. Press Work out 555 timer. The tool shows the frequency in hertz, the duty cycle in percent and the period in seconds. Press Try an example to work out the example for resistors of 1000 ohms and 10000 ohms with a capacitor of 10 microfarads. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The tool uses the rule f equals 1.44 divided by R1 plus 2 times R2 times C, where R1 and R2 are the resistors in ohms and C is the capacitor in farads. The capacitor charges and discharges through the resistors, and the chip flips its output each time the capacitor voltage crosses a set level. The duty cycle is R1 plus R2 divided by R1 plus 2 times R2, times 100, and the period is 1 divided by the frequency.

## Worked example

Take a first resistor of 1000 ohms, a second resistor of 10000 ohms and a capacitor of 10 microfarads. Add 1000 to two times 10000 to get 21000, and multiply by 0.00001 farads to get 0.21. Divide 1.44 by 0.21 to get about 6.86, so the frequency is about 6.86 hertz. The duty cycle is 11000 divided by 21000, times 100, which is about 52.4 percent, and the period is about 0.146 seconds.

## What the result means

The result tells you how fast the 555 timer output switches, which sets how fast a light blinks or how high a buzzer sounds. A bigger resistor or a bigger capacitor gives a lower frequency, so change those values to tune the speed to what your circuit needs.
