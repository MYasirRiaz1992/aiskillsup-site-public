---
id: TLS-0794
title: LED Resistor Calculator
slug: led-resistor-calculator
description: "Work out the resistor value an LED needs from the supply voltage, the LED forward voltage and the LED current, and protect the LED from too much current."
category: calculator-tools
topics: [LED resistor, LED, resistor, forward voltage, supply voltage, circuit]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: led-resistor-calculator
faq:
  - q: "Why does an LED need a resistor?"
    a: "An LED lets too much current pass when it is wired straight to a supply, and that extra current can burn it out. A resistor in series limits the current to a safe level."
  - q: "How is the resistor value worked out?"
    a: "Subtract the LED forward voltage from the supply voltage, then divide by the LED current in amps. In symbols, R equals Vs minus Vf divided by I."
  - q: "What do 12 volts, 2 volts and 20 milliamps give?"
    a: "A supply of 12 volts with an LED forward voltage of 2 volts and a current of 20 milliamps gives a resistor of 500 ohms, because 10 volts divided by 0.02 amps equals 500."
  - q: "What happens if the resistor is too small?"
    a: "A resistor that is too small lets too much current pass, so the LED shines too bright, gets hot and can fail early. Use the value the tool gives or the next bigger standard value."
  - q: "Can I save the result?"
    a: "Yes. Press Download result after the calculation and the tool saves the supply voltage, the LED voltage, the LED current and the resistor value as a plain text file."
---

Work out the resistor value an LED needs from the supply voltage, the LED forward voltage and the LED current. Type the three values and the tool shows the resistor in ohms and the power it must handle.

## Try next

- {{link:TLS-0767}}
- {{link:TLS-0783}}

## How to use

Type the supply voltage in volts, the LED forward voltage in volts and the LED current in milliamps. Press Work out LED resistor. The tool shows the resistor value in ohms and the power in watts. Press Try an example to work out the example for a supply of 12 volts, an LED voltage of 2 volts and a current of 20 milliamps. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The tool uses the rule R equals Vs minus Vf divided by I, where Vs is the supply voltage, Vf is the LED forward voltage and I is the LED current in amps. The resistor drops the extra voltage that the LED does not need, and the current sets how bright the LED shines. The tool also works out the power as I times I times R, so you can pick a resistor with a safe power rating.

## Worked example

Take a supply of 12 volts, an LED forward voltage of 2 volts and a current of 20 milliamps. Subtract 2 from 12 to get 10 volts across the resistor. Divide 10 by 0.02 amps to get 500, so the resistor is 500 ohms. The power is 0.02 times 0.02 times 500, which is 0.2 watts, so a half watt resistor gives a safe margin.

## What the result means

The result tells you the resistor that keeps the LED current at the level you picked, so the LED shines at full brightness without burning out. If the shop has no 500 ohm resistor, use the next bigger standard value, such as 510 ohms, and the LED will shine almost as bright.
