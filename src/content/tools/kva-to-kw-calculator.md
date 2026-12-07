---
id: TLS-0774
title: kVA to kW Calculator
slug: kva-to-kw-calculator
description: "Turn apparent power in kVA into real power in kilowatts using the power factor, and find how much useful power a load really gets."
category: calculator-tools
topics: [kva, kilowatts, power factor, real power, electricity]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: kva-to-kw-calculator
faq:
  - q: "What is the difference between kVA and kW?"
    a: "kVA is apparent power, the total power the supply must carry. kW is real power, the power that does useful work. When the power factor is below 1, kW is lower than kVA."
  - q: "How do I turn kVA into kW?"
    a: "Multiply the apparent power in kVA by the power factor. In symbols, kW equals kVA times power factor. A lower power factor gives less real power for the same kVA."
  - q: "What does 6.25 kVA at a power factor of 0.8 give?"
    a: "It gives 5 kW, because 6.25 times 0.8 is 5. The load gets 5 kW of useful power from a supply that must carry 6.25 kVA."
  - q: "What power factor should I type?"
    a: "Type the power factor of the load, a number from 0 to 1. Many motors run near 0.8. If you do not know it, check the rating plate on the equipment or the maker data sheet."
  - q: "Can I save the result?"
    a: "Yes. Press Download result after the calculation and the tool saves the apparent power, the power factor and the real power as a plain text file."
---

Turn apparent power in kVA into real power in kilowatts. Type the apparent power and the power factor and the tool works out how much useful power the load really gets.

## Try next

- {{link:TLS-0767}}
- {{link:TLS-0478}}

## How to use

Type the apparent power in kVA and the power factor, a number from 0 to 1. Press Work out kW. The tool shows the apparent power, the power factor and the real power in kW. Press Try an example to work out the example for 6.25 kVA at a power factor of 0.8. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The tool uses the rule that real power equals apparent power times power factor. In symbols, kW equals kVA times power factor. The power factor shows how much of the apparent power becomes useful real power. When the power factor is 1, kW and kVA are the same. When it is below 1, kW is lower than kVA, because part of the power moves back and forth without doing useful work.

## Worked example

Take a supply of 6.25 kVA with a power factor of 0.8. Multiply the apparent power by the power factor: 6.25 times 0.8 is 5. So the real power is 5 kW. The load gets 5 kW of useful power, while the supply must carry 6.25 kVA.

## What the result means

The result tells you how much useful power you get from a given supply size. If the kW is much lower than the kVA, the power factor is low and a large part of the supply capacity does no useful work. In that case, check whether power factor correction could help, and check that the real power is enough for the load you plan to run.
