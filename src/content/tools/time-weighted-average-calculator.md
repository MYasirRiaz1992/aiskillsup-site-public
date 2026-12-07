---
id: TLS-0923
title: Time-Weighted Average Calculator
slug: time-weighted-average-calculator
description: "Work out the time weighted average concentration from two exposure periods, in ppm, to check chemical exposure against safe limits."
category: calculator-tools
topics: [time weighted average, chemical exposure, safety, calculator]
entities: []
priority: P3
status: published
datePublished: 2026-12-07
dateModified: 2026-12-07
author: muhammad-yasir-riaz
toolType: browser
toolFolder: time-weighted-average-calculator
faq:
  - q: "What is a time weighted average?"
    a: "It is the average concentration over a set time, usually a full shift. It lets you compare uneven exposure with a single safety limit."
  - q: "What is ppm?"
    a: "It means parts per million. It tells you how many parts of a chemical are in a million parts of air."
  - q: "Why use two periods instead of one?"
    a: "Workers often move between areas with different levels. Two periods let you add a high level time and a low level time into one fair average."
  - q: "What if the average is over the limit?"
    a: "The worker must spend less time in the high level area, or wear a respirator, or the work must change to cut the exposure."
  - q: "Does the tool measure the chemical?"
    a: "No. You need an air monitor to measure the concentration. The tool only works out the average from the numbers you type."
---

Work out the time weighted average concentration. Type the concentration and time for two periods, and the tool shows the average over the whole time.

## Try next

- {{link:TLS-0904}}
- {{link:TLS-0912}}

## How to use

Type the first concentration in ppm and the first period in hours, then the second concentration and the second period. Press Work out time weighted average. The tool shows both periods and the average. Press Try an example to work out the example for 100 ppm for 4 hours and 50 ppm for 4 hours. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The tool multiplies each concentration by its time, adds the two, and divides by the total time. 100 ppm for 4 hours and 50 ppm for 4 hours give a time weighted average of 75 ppm.

## Worked example

Take 100 ppm for 4 hours and 50 ppm for 4 hours. Multiply 100 by 4 to get 400, and 50 by 4 to get 200. Add them to get 600, then divide by 8 hours to get 75 ppm.

## What the result means

The result tells you the average exposure over the shift. Safety limits are often set as a time weighted average, so compare this number with the limit for the chemical.
