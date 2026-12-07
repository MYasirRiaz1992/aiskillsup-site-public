---
id: TLS-0785
title: Resistors in Parallel Calculator
slug: resistors-in-parallel-calculator
description: "Work out the total resistance of two resistors joined side by side. Type both values in ohms and the tool gives the parallel total."
category: calculator-tools
topics: [resistors, parallel, resistance, ohms, electronics, circuit]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: resistors-in-parallel-calculator
faq:
  - q: "What happens when resistors are joined in parallel?"
    a: "When resistors are joined side by side in parallel, the current splits between them, and the total resistance is smaller than any single resistor."
  - q: "What do two 100 ohm resistors give in parallel?"
    a: "Two 100 ohm resistors in parallel give 50 ohms. Each resistor carries half the current, so the pair behaves like a 50 ohm resistor."
  - q: "How is the parallel total worked out?"
    a: "Add the reciprocals of the two values, then take the reciprocal of that sum. In symbols, 1 over R total equals 1 over R1 plus 1 over R2."
  - q: "Why would I join resistors in parallel?"
    a: "You join resistors in parallel to lower the total resistance, or to share the current and the heat between two parts instead of loading one part."
  - q: "Can I save the result?"
    a: "Yes. Press Download result after the calculation and the tool saves both resistors and the total as a plain text file."
---

Work out the total resistance of two resistors joined side by side. Type both values in ohms and the tool gives the parallel total.

## Try next

- {{link:TLS-0767}}
- {{link:TLS-0485}}

## How to use

Type the two resistance values in ohms, then press Work out parallel resistance. The tool shows each resistor and the total. Press Try an example to join two 100 ohm resistors. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

In parallel, each resistor gives the current its own path, so the pair lets more current through than either resistor alone. The total comes from the reciprocal rule: 1 over R total equals 1 over R1 plus 1 over R2. For two equal resistors, the total is half of one resistor.

## Worked example

Take two 100 ohm resistors joined side by side. The reciprocal of 100 is 0.01, and 0.01 plus 0.01 is 0.02. The reciprocal of 0.02 is 50, so the total parallel resistance is 50 ohms.

## What the result means

The result is the single resistance that behaves the same as the two resistors joined side by side. It is always smaller than the smallest resistor you typed, which is why parallel resistors are used to lower resistance or share current.
