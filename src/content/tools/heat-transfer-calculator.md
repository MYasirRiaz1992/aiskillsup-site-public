---
id: TLS-0864
title: Heat Transfer Calculator
slug: heat-transfer-calculator
description: "Work out heat transfer from the heat transfer coefficient, area and temperature difference, in watts, for walls and exchangers."
category: calculator-tools
topics: [heat transfer, physics, thermal, calculator]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: heat-transfer-calculator
faq:
  - q: "What is the heat transfer coefficient?"
    a: "It is a number that says how easily heat passes through a surface. A bare metal wall has a high number, while an insulated wall has a low one."
  - q: "What is a kelvin?"
    a: "A kelvin is a unit of temperature. A difference of 1 kelvin is the same as a difference of 1 degree Celsius. Only the difference matters here."
  - q: "How do I find the coefficient for a wall?"
    a: "Use the value from the wall maker or a building table. A single brick wall is about 2, while an insulated wall is about 0.3 watts per square metre kelvin."
  - q: "Does the tool work for radiators?"
    a: "Yes, with the right coefficient. A radiator maker lists its heat output at a set temperature difference, and you can work out the coefficient from that."
  - q: "What units does the tool use?"
    a: "Watts per square metre kelvin for the coefficient, square metres for area, kelvin for the temperature difference and watts for the heat transfer."
---

Work out heat transfer. Type the heat transfer coefficient, the area and the temperature difference, and the tool shows the heat transfer in watts.

## Try next

- {{link:TLS-0842}}
- {{link:TLS-0767}}

## How to use

Type the heat transfer coefficient in watts per square metre kelvin, the area in square metres and the temperature difference in kelvin. Press Work out heat transfer. The tool shows the inputs and the heat transfer. Press Try an example to work out the example for a coefficient of 10, an area of 5 square metres and a difference of 20 kelvin. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The tool multiplies the heat transfer coefficient by the area and the temperature difference. A coefficient of 10 watts per square metre kelvin, an area of 5 square metres and a temperature difference of 20 kelvin give heat transfer of 1000 watts.

## Worked example

Take a coefficient of 10, an area of 5 square metres and a temperature difference of 20 kelvin. Multiply 10 by 5 to get 50, then multiply by 20 to get heat transfer of 1000 watts.

## What the result means

The result tells you how much heat passes through the surface each second. A bigger area, a bigger temperature gap or a better conductor all raise the heat flow. Insulation lowers the coefficient and cuts the loss.
