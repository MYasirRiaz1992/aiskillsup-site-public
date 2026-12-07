---
id: TLS-0602
title: Decision Matrix Calculator
slug: decision-matrix-calculator
description: "Score your options with a decision matrix. Rate each option against weighted criteria to find the best choice with clear numbers."
category: finance-and-everyday-calculators
topics: [decision matrix, decision making, scoring, options, planning]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: decision-matrix-calculator
faq:
  - q: "What is a decision matrix?"
    a: "A decision matrix is a table that scores each option against the same criteria. Each criteria has a weight, so the things that matter most count for more in the final score."
  - q: "How do I pick the weights?"
    a: "Give the most important criteria the biggest weight. Weights often add up to 1, for example 0.5, 0.3 and 0.2, but any positive numbers work as long as you use the same scale for all options."
  - q: "What scores should I use?"
    a: "Use one simple scale for every score, such as 1 to 5, where 5 is the best. Keep the scale the same across all options so the scores stay fair."
  - q: "What if two options tie?"
    a: "A tie means both options are equal on your criteria. Look at the scores one by one to see where they differ, or add another criteria that separates them."
  - q: "Can I download the result?"
    a: "Yes. Press Download result after you calculate and the tool saves the result as a plain text file you can keep or print."
---

Score your options with a decision matrix. Rate each option against weighted criteria to find the best choice with clear numbers, and see the weighted scores side by side in a bar chart.

## Try next

- {{link:TLS-0584}}
- {{link:TLS-0543}}

## How to use

Type your criteria one per line in the form name=weight, for example Cost=0.5. Then type your options one per line in the form name=score,score,score, with one score per criteria in the same order as the criteria, for example Option A=4,3,5. Press Calculate and the tool shows the weighted score for each option and names the best one. Press Try an example to check the tool with three criteria and three options. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The tool multiplies each score by the weight of its criteria and adds the results together. That sum is the weighted score for the option. The option with the highest weighted score is the best choice on the numbers you gave. The chart under the result shows one bar per option, so you can compare the weighted scores at a glance.

## Worked example

Use the example: criteria Cost=0.5, Quality=0.3 and Speed=0.2, and Option A scores 4, 3 and 5. Multiply 4 by 0.5 to get 2, 3 by 0.3 to get 0.9, and 5 by 0.2 to get 1. Add them together to get 3.9. Option A has a weighted score of 3.9, which beats Option B at 3.8 and Option C at 3.7, so Option A is the best choice.

## What the result means

The weighted score turns a hard choice into plain numbers. A high score means the option does well on the criteria that matter most to you. Check the scores behind the winner too: if it wins only because of one criteria, make sure that criteria really deserves its weight. If the scores are close, the choice is close, so trust your judgment as well as the numbers.
