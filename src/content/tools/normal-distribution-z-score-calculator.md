---
id: TLS-1343
title: Normal Distribution and Z-Score Calculator
slug: normal-distribution-z-score-calculator
description: "Turn a value into a z score, find the percentile for a z score, or find the value for a percentile, for a normal distribution with any mean and sd."
category: all-mathematics-tools
topics: [normal distribution, z score, percentile, standard deviation, statistics]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: normal-distribution-z-score-calculator
faq:
  - q: "What is a z score?"
    a: "A z score says how many standard deviations a value sits from the mean. A z score of 1 means the value is one standard deviation above the mean, and a z score of minus 1 means one below."
  - q: "What is a percentile?"
    a: "A percentile says what share of the values sit below a given value. The 84th percentile means about 84 percent of values are below it and 16 percent are above it."
  - q: "What is the mean of a normal distribution?"
    a: "The mean is the centre of the bell curve. Half the values sit below it and half above it, and the curve is symmetric around it."
  - q: "What is the standard deviation?"
    a: "The standard deviation measures the spread. About 68 percent of values sit within one standard deviation of the mean, and about 95 percent sit within two."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

The normal distribution is the bell curve that shows up in test scores, heights, measurement errors and many other sets of numbers. Once you know the mean and the standard deviation, you can place any value on that curve with a z score, and you can turn a z score into a percentile that says how many values sit below it. This calculator does all three jobs: value to z score, z score to percentile, and percentile back to a value, for any mean and standard deviation you type in.

## Try next

- {{link:TLS-1317}}
- {{link:TLS-1300}}

## How to use

Choose what to do: find the z score from a value, find the percentile from a z score, or find the value from a percentile. Type the mean and the standard deviation, which must be above zero. Then type the value x for a z score, the z score for a percentile, or a percentile from 0 to 100 for a value. Press Calculate answer and read the answer under the buttons. Press Try an example to test a value of 115 with a mean of 100 and a standard deviation of 15, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

A z score is the value minus the mean, divided by the standard deviation, so z equals x minus mean, all over sd. A z score of 0 sits at the mean, a positive z score sits above it, and a negative z score sits below it. The percentile comes from the area under the bell curve to the left of the z score, worked out with the normal curve formula. Going the other way, the tool turns a percentile into a z score with a standard inverse normal approximation, then turns that z score back into a value with value equals mean plus z times sd. Z scores are rounded to 4 decimal places and percentiles to 2 decimal places.

## Worked example

Take a value of 115, a mean of 100 and a standard deviation of 15. The z score is 115 minus 100, which is 15, divided by 15, which is 1. So the value sits one standard deviation above the mean. The area under the bell curve to the left of z equals 1 is about 0.8413, so the percentile is about 84.13. That means about 84 percent of values sit below 115 and about 16 percent sit above it. Going the other way, the 84.13th percentile with the same mean and standard deviation gives a z score of about 1, and a value of 100 plus 1 times 15, which is 115 again.

## What the result means

A z score tells you how unusual a value is, in units of standard deviation. A z score near 0 is ordinary, a z score of 1 or minus 1 is common, and a z score past 2 or minus 2 is rare. The percentile puts that in plain words: a percentile of 84 means the value beats about 84 percent of the group. A percentile of 50 is the mean itself. The value from a percentile answers the reverse question, such as what score marks the top 10 percent. All three answers describe the same bell curve, so they agree with each other when you go back and forth.
