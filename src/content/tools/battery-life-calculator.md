---
id: TLS-0797
title: Battery Life Calculator
slug: battery-life-calculator
description: "Work out how long a battery lasts from its capacity in milliamp hours and the load current in milliamps, and plan how long your device keeps running."
category: calculator-tools
topics: [battery life, battery, capacity, load current, milliamp hours, hours]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: battery-life-calculator
faq:
  - q: "How is battery life worked out?"
    a: "Divide the battery capacity in milliamp hours by the load current in milliamps. The answer is in hours, because the milliamp units cancel and leave hours."
  - q: "What do 2000 milliamp hours and 100 milliamps give?"
    a: "A capacity of 2000 milliamp hours with a load of 100 milliamps gives a life of 20 hours, because 2000 divided by 100 is 20."
  - q: "Why does a real battery last less than the answer?"
    a: "A real battery loses some energy as heat, and its voltage drops as it drains, so a device may stop before the full capacity is used. Treat the answer as a best case estimate."
  - q: "Does a bigger load shorten battery life?"
    a: "Yes. Doubling the load current cuts the battery life in half, because the same capacity is used up twice as fast."
  - q: "Can I save the result?"
    a: "Yes. Press Download result after the calculation and the tool saves the capacity, the load current and the battery life as a plain text file."
---

Work out how long a battery lasts from its capacity in milliamp hours and the load current in milliamps. Type the two values and the tool shows the battery life in hours and in days.

## Try next

- {{link:TLS-0775}}
- {{link:TLS-0768}}

## How to use

Type the battery capacity in milliamp hours and the load current in milliamps. Press Work out battery life. The tool shows the battery life in hours and in days. Press Try an example to work out the example for a capacity of 2000 milliamp hours and a load of 100 milliamps. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The tool uses the rule life equals capacity divided by load, where the capacity is in milliamp hours and the load is in milliamps. The milliamp units cancel, so the answer comes out in hours. Divide the hours by 24 to get the life in days.

## Worked example

Take a capacity of 2000 milliamp hours and a load of 100 milliamps. Divide 2000 by 100 to get 20, so the battery life is 20 hours. Divide 20 by 24 to get about 0.83, so the life is about 0.83 days.

## What the result means

The result tells you how long a device can run before the battery is flat, which is handy when you pick a battery for a project or plan a trip away from a charger. Real batteries last a bit less than the answer, so leave some margin for cold weather and old cells.
