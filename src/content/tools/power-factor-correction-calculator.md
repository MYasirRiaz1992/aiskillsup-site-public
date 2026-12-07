---
id: TLS-0778
title: Power Factor Correction Calculator
slug: power-factor-correction-calculator
description: "Work out how much reactive power a capacitor bank must supply to lift a load from one power factor to a higher power factor."
category: calculator-tools
topics: [power factor, reactive power, capacitor, electricity, electrical]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: power-factor-correction-calculator
faq:
  - q: "What is power factor?"
    a: "Power factor is a number from 0 to 1 that shows how well a load uses the power it draws. A power factor of 1 means the load uses all the power it draws as real power. A lower number means part of the power is reactive power that moves back and forth without doing useful work."
  - q: "What does power factor correction do?"
    a: "Power factor correction adds capacitors that supply reactive power close to the load. The supply then has to carry less reactive power, the current falls, and the power factor rises toward 1."
  - q: "What do 5000 watts at 0.7 corrected to 0.95 need?"
    a: "A load of 5000 watts at a power factor of 0.7 corrected to 0.95 needs about 3458 VAR of reactive power, which is about 3.46 kVAR. That is the size of the capacitor bank in this example."
  - q: "Can the target power factor be lower than the present one?"
    a: "No. The target power factor must be higher than the present power factor, because correction lifts the power factor up. Type a target that is higher than the present value."
  - q: "Is this tool a guide for mains work?"
    a: "No. Mains electrical work must be done by a qualified electrician. This tool does not replace professional advice or local wiring rules."
---

Work out how much reactive power a capacitor bank must supply to lift a load from one power factor to a higher power factor. Mains electrical work must be done by a qualified electrician. This tool does not replace professional advice or local wiring rules.

## Try next

- {{link:TLS-0767}}
- {{link:TLS-0478}}

## How to use

Type the real power in watts, the power factor now and the power factor you want to reach. Each power factor must be a number from 0 to 1, and the target must be higher than the present value. Press Work out power factor correction. The tool shows the reactive power to correct in VAR and in kVAR. Press Try an example to work out the example for a load of 5000 watts at 0.7 corrected to 0.95. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The tool uses the rule Qc equals P times the difference of two tangents. Each tangent comes from the angle whose cosine is the power factor. In plain words, it works out the reactive power the load draws now, works out the reactive power it would draw at the target power factor, and takes the difference. That difference is the reactive power the capacitor bank must supply.

## Worked example

Take a load of 5000 watts at a power factor of 0.7 and correct it to 0.95. The angle for 0.7 has a tangent of about 1.02, and the angle for 0.95 has a tangent of about 0.33. The difference is about 0.69. Multiply 5000 by 0.69 and you get about 3458 VAR, which is about 3.46 kVAR.

## What the result means

The result is the size of the capacitor bank in reactive power. A larger number means more correction is needed, which happens when the present power factor is low or the target is close to 1. If the number looks large for the load, check the power values you typed and ask a qualified electrician to check the capacitor size before you buy or fit anything.
