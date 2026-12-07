---
id: TLS-0789
title: Capacitive Reactance Calculator
slug: capacitive-reactance-calculator
description: "Work out capacitive reactance in ohms from frequency and capacitance, and see how a capacitor holds back alternating current at any frequency."
category: calculator-tools
topics: [capacitive reactance, capacitance, frequency, capacitor, alternating current, electricity]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: capacitive-reactance-calculator
faq:
  - q: "What is capacitive reactance?"
    a: "Capacitive reactance is the opposition a capacitor offers to alternating current. It is measured in ohms and it falls when the frequency or the capacitance grows."
  - q: "How is capacitive reactance worked out?"
    a: "Divide 1 by 2 times pi times the frequency in hertz times the capacitance in farads. In symbols, XC equals 1 divided by 2 times pi times f times C."
  - q: "What do 50 hertz and 100 microfarads give?"
    a: "A frequency of 50 hertz and a capacitance of 100 microfarads give a capacitive reactance of about 31.83 ohms."
  - q: "Why does reactance fall with frequency?"
    a: "A capacitor passes current by charging and discharging, and it can do that more easily when the current changes faster, so higher frequency means lower reactance. At very low frequency a capacitor blocks almost all current."
  - q: "Can I save the result?"
    a: "Yes. Press Download result after the calculation and the tool saves the frequency, capacitance and reactance as a plain text file."
---

Work out capacitive reactance in ohms from frequency and capacitance. Type the frequency in hertz and the capacitance in microfarads, and the tool shows how much a capacitor holds back alternating current.

## Try next

- {{link:TLS-0767}}
- {{link:TLS-0485}}

## How to use

Type the frequency in hertz and the capacitance in microfarads. Press Work out capacitive reactance. The tool shows the reactance in ohms. Press Try an example to work out the example for a frequency of 50 hertz and a capacitance of 100 microfarads. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The tool uses the rule XC equals 1 divided by 2 times pi times f times C, where f is the frequency in hertz and C is the capacitance in farads. Your capacitance is typed in microfarads, so the tool first changes it to farads by dividing by one million. The answer is in ohms.

## Worked example

Take a frequency of 50 hertz and a capacitance of 100 microfarads. First change 100 microfarads to farads, which is 0.0001 farads. Then divide 1 by 2 times pi times 50 times 0.0001. That is about 31.83, so the capacitive reactance is about 31.83 ohms.

## What the result means

The result tells you how much a capacitor resists alternating current at the frequency you typed. A bigger reactance means the capacitor lets less current through for the same voltage. This matters when you pick a capacitor for a filter, a coupling stage or a power supply, because the same capacitor behaves very differently at low and high frequency.
