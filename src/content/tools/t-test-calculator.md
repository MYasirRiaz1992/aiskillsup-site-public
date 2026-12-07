---
id: TLS-1508
title: T Test Calculator
slug: t-test-calculator
description: "Run a one sample t test on your data. Enter your numbers and a population mean to get the mean, standard deviation, and t value."
category: all-mathematics-tools
topics: [t test, statistics, hypothesis test, mean, standard deviation]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: t-test-calculator
faq:
  - q: "What is a one sample t test?"
    a: "A one sample t test compares the mean of your data with a value you choose. It tells you how far your mean sits from that value in standard errors."
  - q: "How many numbers do I need?"
    a: "You need at least two numbers. With one number there is no spread to measure, so the test cannot run."
  - q: "What is the standard error?"
    a: "The standard error is the sample standard deviation divided by the square root of how many numbers you have. It measures how much the mean could move."
  - q: "What does a t value of 0 mean?"
    a: "A t value of 0 means your sample mean is exactly the same as the population mean you entered, so there is no gap at all."
  - q: "What does the chart show?"
    a: "The chart shows each number in your data as a bar, so you can see the spread of the data around the mean."
---

A t test tells you whether the mean of your data is far from a value you expect. This free t test calculator runs a one sample t test in seconds. Enter your numbers and a population mean, and get the mean, variance, standard deviation, standard error, and t value.

## Try next

- {{link:TLS-0027}}
- {{link:TLS-1446}}

## How to use

Type your numbers separated by commas, then type the population mean you want to test against. Press Run t test and the tool shows the sample size, mean, variance, standard deviation, standard error, and t value. A chart below the result shows each number as a bar. Press Try an example to test the numbers 2, 4, 6, 8, 10 against a population mean of 5. Press Clear to start again, Copy result to copy the answer, or Download result to save it as a text file.

## The logic

First the tool finds the sample mean by adding all the numbers and dividing by how many there are. Then it finds the sample variance by taking each number minus the mean, squaring that gap, adding the squares, and dividing by one less than the count. The standard deviation is the square root of the variance. The standard error is the standard deviation divided by the square root of the count. The t value is the sample mean minus the population mean, divided by the standard error.

## Worked example

Use the example: data 2, 4, 6, 8, 10 and a population mean of 5. The mean is 6, because 2 plus 4 plus 6 plus 8 plus 10 is 30, and 30 divided by 5 is 6. The gaps from the mean are minus 4, minus 2, 0, 2, and 4, and their squares add to 40, so the sample variance is 40 divided by 4, which is 10. The standard deviation is the square root of 10, which is 3.1623. The standard error is 3.1623 divided by the square root of 5, which is 1.4142. The t value is 6 minus 5 divided by 1.4142, which is 0.7071.

## What the result means

The t value tells you how many standard errors your sample mean sits from the population mean. A t value near 0 means the sample mean is close to the population mean. A large t value, positive or negative, means the sample mean is far from it. The chart shows the spread of your numbers, so you can see whether one number is pulling the mean away from the rest.
