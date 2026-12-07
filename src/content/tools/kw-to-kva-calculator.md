---
id: TLS-0773
title: kW to kVA Calculator
slug: kw-to-kva-calculator
description: "Turn real power in kilowatts into apparent power in kVA using the power factor, and find the kVA rating your supply must carry."
category: calculator-tools
topics: [kilowatts, kva, power factor, apparent power, electricity]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: kw-to-kva-calculator
faq:
  - q: "What is the difference between kW and kVA?"
    a: "kW is real power, the power that does useful work. kVA is apparent power, the total power the supply must carry. When the power factor is below 1, kVA is higher than kW."
  - q: "How do I turn kW into kVA?"
    a: "Divide the real power in kW by the power factor. In symbols, kVA equals kW divided by power factor. A lower power factor gives a higher kVA for the same kW."
  - q: "What does 5 kW at a power factor of 0.8 give?"
    a: "It gives 6.25 kVA, because 5 divided by 0.8 is 6.25. The supply must carry 6.25 kVA even though the load uses only 5 kW of real power."
  - q: "What power factor should I type?"
    a: "Type the power factor of the load, a number from 0 to 1. Many motors run near 0.8. If you do not know it, check the rating plate on the equipment or the maker data sheet."
  - q: "Can I save the result?"
    a: "Yes. Press Download result after the calculation and the tool saves the real power, the power factor and the apparent power as a plain text file."
---

Turn real power in kilowatts into apparent power in kVA. Type the real power and the power factor and the tool works out the kVA the supply must carry.

## Try next

- {{link:TLS-0767}}
- {{link:TLS-0485}}

## How to use

Type the real power in kilowatts and the power factor, a number from 0 to 1. Press Work out kVA. The tool shows the real power, the power factor and the apparent power in kVA. Press Try an example to work out the example for 5 kW at a power factor of 0.8. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The tool uses the rule that apparent power equals real power divided by power factor. In symbols, kVA equals kW divided by power factor. The power factor shows how much of the apparent power becomes useful real power. When the power factor is 1, kW and kVA are the same. When it is below 1, kVA is higher than kW, because part of the power moves back and forth without doing useful work.

## Worked example

Take a load of 5 kW with a power factor of 0.8. Divide the real power by the power factor: 5 divided by 0.8 is 6.25. So the apparent power is 6.25 kVA. The supply, cables and generator must be sized for 6.25 kVA, not just 5 kW.

## What the result means

The result tells you how much apparent power your supply must carry for a given real load. If the kVA is much higher than the kW, the power factor is low and the supply works harder than the useful power suggests. In that case, check whether power factor correction, such as capacitors for a motor load, could help, and size cables, breakers and generators for the kVA figure, not the kW figure.
