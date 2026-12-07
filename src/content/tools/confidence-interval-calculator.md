---
id: TLS-0462
title: Confidence Interval Calculator
slug: confidence-interval-calculator
description: "Work out a 90, 95 or 99 percent confidence interval from a sample mean, a standard deviation and a sample size, with the margin of error shown too."
category: all-mathematics-tools
subcategory: ""
topics: [confidence interval, statistics, mean, standard deviation, math]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: confidence-interval-calculator
faq:
  - q: "What does the Confidence Interval Calculator do?"
    a: "It works out a range of values that is likely to hold the true mean. You give a sample mean, a standard deviation, a sample size and a confidence level."
  - q: "What is the 95 percent confidence interval for a mean of 100, a standard deviation of 15 and a sample size of 25?"
    a: "It is about 94.12 to 105.88. The margin of error is 5.88."
  - q: "What does a 95 percent confidence interval mean?"
    a: "It means that if you took many samples in the same way, about 95 out of 100 of the intervals would hold the true mean."
  - q: "Why does a bigger sample give a smaller interval?"
    a: "Because a bigger sample gives a better picture of the whole group, so the margin of error shrinks and the interval gets narrower."
  - q: "Does my input leave my browser?"
    a: "No. The work happens in your browser on your own device, and nothing is sent anywhere. The numbers you type stay with you."
---

A sample mean is only an estimate, and a confidence interval shows how much trust you can put in it. It gives a range of values that is likely to hold the true mean of the whole group. This tool works out the interval in your browser from your sample mean, standard deviation and sample size, and shows the margin of error too. Nothing is sent anywhere.

## Try next

- {{link:TLS-0421}}
- {{link:TLS-0419}}

## How to use

Type the sample mean, the standard deviation and the sample size in the boxes, for example 100, 15 and 25, then pick a confidence level of 90, 95 or 99 percent. The interval appears at once, with bars for the lower bound, the mean and the upper bound below it. Press Try an example to see the 95 percent interval for a mean of 100, a standard deviation of 15 and a sample size of 25. Press Copy result to copy the result, or Download result to save it as a text file. Press Clear to start again, or press Escape on your keyboard to clear. The sample size must be more than 0, and the standard deviation cannot be less than 0. If a box is empty, or if it holds anything that is not a number, the tool shows a plain message.

## The logic

First the tool picks a z value for your confidence level: 1.645 for 90 percent, 1.96 for 95 percent and 2.576 for 99 percent. Then it works out the margin of error by multiplying the z value by the standard deviation and dividing by the square root of the sample size. The interval is the sample mean minus the margin of error up to the sample mean plus the margin of error.

## Worked example

Type 100 as the sample mean, 15 as the standard deviation and 25 as the sample size, and pick 95 percent. The z value for 95 percent is 1.96, and the square root of 25 is 5. The margin of error is 1.96 times 15 divided by 5, which is 5.88. So the interval is 100 minus 5.88 up to 100 plus 5.88, which is about 94.12 to 105.88. Pick 99 percent next and the interval gets wider, because the z value grows to 2.576.

## What the result means

The result line names the lower and upper bounds of the interval and the margin of error. The true mean is likely to sit somewhere inside that range, and a higher confidence level gives a wider range. The bars show the lower bound, the mean and the upper bound side by side, so you can see how wide the interval is at a glance.
