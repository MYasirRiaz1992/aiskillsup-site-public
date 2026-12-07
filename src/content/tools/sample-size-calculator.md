---
id: TLS-0463
title: Sample Size Calculator
slug: sample-size-calculator
description: "Work out how many people or items you need in a sample. Pick a confidence level, then type a margin of error and a standard deviation to see the number."
category: all-mathematics-tools
subcategory: ""
topics: [sample size, statistics, confidence level, margin of error, math]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: sample-size-calculator
faq:
  - q: "What does the Sample Size Calculator do?"
    a: "It works out how many people or items you need in a sample. You pick a confidence level and give a margin of error and a standard deviation."
  - q: "What sample size do I need for 95 percent confidence, a margin of error of 5 and a standard deviation of 15?"
    a: "You need about 35. The exact answer is 34.5744, and the tool rounds it up to 35, because you cannot survey part of a person."
  - q: "Why is the answer always rounded up?"
    a: "Because a sample size must be a whole number, and rounding down would make the margin of error bigger than the one you asked for."
  - q: "What happens if I want a smaller margin of error?"
    a: "The sample size grows. Halving the margin of error makes the sample about four times bigger, because the margin of error is squared in the formula."
  - q: "Does my input leave my browser?"
    a: "No. The work happens in your browser on your own device, and nothing is sent anywhere. The numbers you type stay with you."
---

Before you run a survey, you need to know how many people to ask. Too few and your result is shaky, too many and you waste time and money. This tool works out the sample size you need in your browser from your confidence level, your margin of error and your standard deviation, and it always rounds the answer up to a whole number. Nothing is sent anywhere.

## Try next

- {{link:TLS-0417}}
- {{link:TLS-0421}}

## How to use

Pick a confidence level of 90, 95 or 99 percent, then type the margin of error and the standard deviation in the boxes, for example 5 and 15. The sample size appears at once, with bars for the sample size, the margin of error and the standard deviation below it. Press Try an example to see the sample size for a 95 percent confidence level, a margin of error of 5 and a standard deviation of 15. Press Copy result to copy the result, or Download result to save it as a text file. Press Clear to start again, or press Escape on your keyboard to clear. Both numbers must be more than 0. If a box is empty, or if it holds anything that is not a number, the tool shows a plain message.

## The logic

First the tool picks a z value for your confidence level: 1.645 for 90 percent, 1.96 for 95 percent and 2.576 for 99 percent. Then it multiplies the z value by the standard deviation, divides by the margin of error, and squares the answer. That gives the sample size, and the tool rounds it up to the next whole number, because a sample must hold whole people or items.

## Worked example

Pick 95 percent, type 5 as the margin of error and 15 as the standard deviation. The z value for 95 percent is 1.96, so 1.96 times 15 divided by 5 is 5.88. Squaring 5.88 gives 34.5744, and rounding up gives 35, so the sample size is 35. Type 2.5 as the margin of error next, and the sample size jumps to about 139, because a smaller margin of error needs a much bigger sample.

## What the result means

The result line names the sample size for your confidence level, margin of error and standard deviation. That is the smallest number of people or items that keeps your margin of error at or below the one you asked for. The bars show the sample size next to the margin of error and the standard deviation, so you can see how the inputs shape the answer.
