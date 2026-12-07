---
id: TLS-0476
title: Pressure Converter
slug: pressure-converter
description: Convert pressure between pascals, kilopascals, bars, atmospheres, psi and torr, with clear worked examples, free in your browser.
category: converter-tools
subcategory: ""
topics: [pressure, conversion, units, pascal, psi]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: pressure-converter
faq:
  - q: "How many pascals are in one atmosphere?"
    a: "One atmosphere is 101325 pascals, which is normal air pressure at sea level."
  - q: "How many pascals are in one bar?"
    a: "One bar is 100000 pascals, which is very close to one atmosphere."
  - q: "How many psi is one atmosphere?"
    a: "One atmosphere is about 14.696 psi, so a tyre at 30 psi is about 2.04 atmospheres."
  - q: "How many pascals are in one torr?"
    a: "One torr is 133.322 pascals, so 760 torr is about 101325 pascals."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the conversion runs in your browser only."
---

Tyre pressure, weather reports, boiler gauges and scuba tanks all talk about pressure, but they use different units. A weather chart may show pascals, a tyre gauge may show psi, a barometer may show bars, and a science book may show atmospheres, so the same pressure can look very different. This converter changes a pressure from one unit to another in one step, so you can compare readings and follow instructions in any unit.

## Try next

- {{link:TLS-0467}}
- {{link:TLS-0469}}

## How to use

Type the pressure in the first box. Then choose the unit you are starting from in the From list, and the unit you want in the To list. There are six units to pick from, covering the metric units and the units used on gauges. Press Convert and read the answer under the buttons. If the two units are the same, the answer is the same number. Press Swap units if you want to turn the conversion round without typing the number again. If the box is empty, the tool asks you to enter a value first.

## The logic

Every unit in the tool is stored as a fixed number of pascals. A pascal is 1 pascal, a kilopascal is 1000 pascals, and a bar is 100,000 pascals. An atmosphere is 101,325 pascals, a psi is 6894.757 pascals, and a torr is 133.322 pascals. To convert, the tool first changes your number into pascals, then changes those pascals into the unit you asked for. That is why the same number can be exact in one pair of units and rounded in another, and why the tool shows the answer to six decimal places at most.

## Worked example

Normal air pressure at sea level is 1 atmosphere. How many pascals is that, and how many psi? Enter 1, choose Atmosphere as the first unit and Pascal as the second, and press Convert. The tool shows 1 atmosphere is 101325 pascals. Now choose Psi as the second unit and press Convert again. The tool shows 1 atmosphere is about 14.695949 psi, which is about 14.696 psi. You can check the answer by hand, since 101325 divided by 6894.757 is 14.695949, which matches the tool.

## What the result means

The answer tells you the same pressure in a unit that fits the gauge or chart in front of you. If a tyre gauge reads psi and the car manual gives bars, the converted number lets you set the pressure correctly. Use the result to compare weather readings, check a boiler or a tank, or follow a recipe or a science result. If the answer looks far too big or too small, check that you picked the right units in the two lists.
