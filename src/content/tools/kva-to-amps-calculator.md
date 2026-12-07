---
id: TLS-0772
title: kVA to Amps Calculator
slug: kva-to-amps-calculator
description: "Work out current in amps from apparent power in kVA and voltage in volts with I equals kVA times 1000 divided by V, for a mains circuit."
category: calculator-tools
topics: [kva to amps, current, apparent power, voltage, electricity]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: kva-to-amps-calculator
faq:
  - q: "What is kVA?"
    a: "kVA means kilovolt amps. It is a unit of apparent power. One kVA equals 1000 volt amps. It shows the size of a load as seen by the supply."
  - q: "How is current worked out from kVA?"
    a: "First change kVA to volt amps by multiplying by 1000. Then divide by voltage. In symbols, I equals kVA times 1000 divided by V."
  - q: "What do 5 kVA at 230 volts give?"
    a: "An apparent power of 5 kVA at a voltage of 230 volts gives a current of about 21.74 amps, because 5000 divided by 230 is about 21.74."
  - q: "What numbers do I type?"
    a: "Type the apparent power in kVA and the voltage in volts. Both numbers must be above zero. The tool works out the current from those two numbers."
  - q: "Can I save the result?"
    a: "Yes. Press Download result after the calculation and the tool saves the apparent power, the voltage and the current as a plain text file."
---

Work out current in amps from apparent power in kVA and voltage in volts, using I equals kVA times 1000 divided by V. Type the apparent power in kVA and the voltage for a mains circuit or a simple load.

## Try next

- {{link:TLS-0767}}
- {{link:TLS-0478}}

## How to use

Type the apparent power in kVA and the voltage in volts. Press Work out kVA to amps. The tool shows the apparent power, the voltage and the current in amps. Press Try an example to work out the example for 5 kVA at 230 volts. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The tool first changes kVA to volt amps, because 1 kVA equals 1000 volt amps. Then it uses I equals apparent power divided by V. Current in amps equals apparent power in volt amps divided by voltage in volts. So it multiplies the kVA you type by 1000 and divides the answer by the voltage. If either number is missing or not above zero, the tool asks you to type a number above zero.

## Worked example

Take an apparent power of 5 kVA at a voltage of 230 volts. Change kVA to volt amps: 5 times 1000 is 5000 volt amps. Divide apparent power by voltage to get current: 5000 divided by 230 is about 21.74 amps. So the load draws about 21.74 amps.

## What the result means

The result tells you how much current a load draws when its size is given in kVA. Apparent power is the size of the load as seen by the supply, and it is used to size cables, fuses and transformers. If the current looks high for the cable you plan to use, use a thicker cable or a smaller load before you switch it on.
