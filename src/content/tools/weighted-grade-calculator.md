---
id: TLS-0938
title: Weighted Grade Calculator
slug: weighted-grade-calculator
description: "Work out a weighted average grade from grades and their weights, to see your true mark when some tests count more than others."
category: calculator-tools
topics: [weighted grade, average, grades, calculator]
entities: []
priority: P3
status: published
datePublished: 2026-12-07
dateModified: 2026-12-07
author: muhammad-yasir-riaz
toolType: browser
toolFolder: weighted-grade-calculator
faq:
  - q: "What is a weighted grade?"
    a: "It is an average where each grade counts as much as its weight. A test worth 40 percent of the course pulls the average more than a quiz worth 10 percent."
  - q: "What if the weights do not add up to 100?"
    a: "That is fine. The tool divides by the total weight, so weights of 2 and 1 work the same as weights of 67 and 33."
  - q: "Must the count of grades match the count of weights?"
    a: "Yes. Each grade needs its own weight, so the tool shows an error if the counts differ."
  - q: "Can a weight be 0?"
    a: "No. A weight of 0 would mean the grade does not count at all, so leave that grade out instead."
  - q: "What units does the tool use?"
    a: "Percent for the grades. The weights have no unit. The answer is a percent."
---

Work out a weighted average grade. Type the grades and the weights, each separated by commas, and the tool shows the weighted grade.

## Try next

- {{link:TLS-0932}}
- {{link:TLS-0933}}

## How to use

Type the grades separated by commas and the weights separated by commas. The count of grades must match the count of weights. Press Work out weighted grade. The tool shows the counts and the weighted grade. Press Try an example to work out the example for grades of 90 and 80 with weights of 2 and 1. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The tool multiplies each grade by its weight, adds them up and divides by the total weight. Grades of 90 with weight 2 and 80 with weight 1 give a weighted grade of 86.67 percent.

## Worked example

Take grades of 90 and 80 with weights of 2 and 1. Multiply 90 by 2 to get 180, and 80 by 1 to get 80. Add them to get 260, then divide by the total weight of 3 to get 86.67 percent.

## What the result means

The result tells you your true average when some tests count more. A test with a bigger weight pulls the average more towards its grade.
