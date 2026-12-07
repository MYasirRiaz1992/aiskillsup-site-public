---
id: TLS-0421
title: Variance Calculator
slug: variance-calculator
description: "Work out the population variance of a list of numbers in your browser. See the mean and standard deviation too, with a bar shown for each value you type."
category: all-mathematics-tools
subcategory: ""
topics: [variance, statistics, mean, standard deviation, math]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: variance-calculator
faq:
  - q: "What does the Variance Calculator do?"
    a: "It works out how spread out a list of numbers is. It gives the population variance, the mean, and the standard deviation, and shows a bar for each number you type."
  - q: "Does it use population variance or sample variance?"
    a: "It uses population variance. That means it divides by n, the number of values, not by n minus 1."
  - q: "What is the variance of 2, 4, 4, 4, 5, 5, 7, 9?"
    a: "It is 4. The mean is 5, and the standard deviation is 2."
  - q: "What does a variance of 0 mean?"
    a: "It means every number in the list is the same, so there is no spread at all."
  - q: "Does my input leave my browser?"
    a: "No. The work happens in your browser on your own device, and nothing is sent anywhere. The numbers you type stay with you."
---

Variance tells you how spread out a list of numbers is. A small variance means the numbers sit close to the mean, and a large variance means they are spread far apart. This tool works out the population variance of your numbers in your browser, and shows the mean and the standard deviation too, with a bar for each value. Nothing is sent anywhere.

## Try next

- {{link:TLS-0419}}
- {{link:TLS-0406}}

## How to use

Type your numbers in the box, split by commas or spaces, for example 2, 4, 4, 4, 5, 5, 7, 9. The variance appears at once, with a bar for each number below it. Press Try an example to see the variance of 2, 4, 4, 4, 5, 5, 7, 9. Press Copy result to copy the result, or Download result to save it as a text file. Press Clear to start again, or press Escape on your keyboard to clear. If the box is empty, or if it holds anything that is not a number, the tool shows a plain message.

## The logic

First the tool adds up your numbers and divides by how many there are, which gives the mean. Then it takes each number, subtracts the mean, and squares the answer. It adds up all those squared gaps and divides by n, the number of values. That is the population variance. The standard deviation is the square root of the variance, so it is back in the same units as your numbers.

## Worked example

Type 2, 4, 4, 4, 5, 5, 7, 9. The mean is 5, because the numbers add up to 40 and there are 8 of them. The squared gaps add up to 32, and 32 divided by 8 is 4, so the population variance is 4. The standard deviation is the square root of 4, which is 2. Type 4, 4, 4 next, and the variance is 0, because every value is the same as the mean.

## What the result means

The result line names the population variance, the mean, and the standard deviation, and how many numbers you typed. The bars show each number, so you can see the spread from the shortest bar to the tallest. A small variance means the numbers cluster near the mean, and a large variance means they are spread wide. A variance of 0 means every number in the list is the same.
