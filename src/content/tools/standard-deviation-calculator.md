---
id: TLS-0420
title: Standard Deviation Calculator
slug: standard-deviation-calculator
description: Find the population and sample standard deviation of any list of numbers, with the mean and variance shown beside a bar chart.
category: all-mathematics-tools
topics: [standard deviation, variance, statistics, calculator, mathematics]
entities: []
priority: P1
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: standard-deviation-calculator
faq:
  - q: "What does standard deviation tell me?"
    a: "It tells you how spread out the numbers are around the average. A small standard deviation means the numbers sit close to the average, and a large one means they are spread far apart."
  - q: "What is the difference between population and sample standard deviation?"
    a: "Use the population value when your list is the whole group you care about. Use the sample value when your list is only a part of a bigger group, because the sample formula adjusts for the numbers you did not see."
  - q: "Why do I need at least 2 numbers for the sample value?"
    a: "The sample formula divides by the count minus one. With only one number there is nothing to divide by, so the tool shows the population value only and says the sample value needs at least 2 numbers."
  - q: "What is variance?"
    a: "Variance is the average of the squared differences from the mean, and standard deviation is its square root. Variance is a step on the way to the answer, while standard deviation is in the same units as your numbers, so it is easier to read."
  - q: "Is my list sent anywhere?"
    a: "No. The calculation runs in your browser, and the numbers you enter never leave your device."
---

An average alone does not tell the whole story. Two classes can have the same average test score while one class has marks all close together and the other has marks spread from very low to very high. Standard deviation measures that spread, and this tool finds it for any list of numbers, with both the population and the sample value.

## Try next

- {{link:TLS-0407}}
- {{link:TLS-0406}}

## How to use

First, type your numbers in the box, separated by commas, spaces, or new lines. Then press Calculate standard deviation. The tool shows the mean, the population standard deviation, and the sample standard deviation, with a bar chart of your numbers and a line that reads Mean, followed by the mean and the standard deviation. Press Copy result to copy the result, or Download result to save it as a text file. Press Try an example to use the numbers 2, 4, 4, 4, 5, 5, 7, 9, or press Clear to start again.

## How it works

The tool first finds the mean by adding all the numbers and dividing by how many there are. Then it takes each number, subtracts the mean, and squares the result, which turns every difference into a positive number. The average of those squared differences is the population variance. The population standard deviation is the square root of that variance. The sample standard deviation uses the same steps but divides by the count minus one instead of the count, which gives a slightly larger value.

## Worked example

Use the numbers 2, 4, 4, 4, 5, 5, 7, 9. The sum is 40 and there are 8 numbers, so the mean is 5. The squared differences from 5 are 9, 1, 1, 1, 0, 0, 4, and 16, and their sum is 32. Dividing 32 by 8 gives a population variance of 4, so the population standard deviation is 2. Dividing 32 by 7 gives a sample variance of about 4.57, so the sample standard deviation is about 2.14.

## What the result means

A small standard deviation means your numbers cluster close to the mean, so the average describes the list well. A large standard deviation means the numbers vary a lot, so the average alone can mislead you and you should look at the spread too. When your list is the full group, read the population value, and when it is only a sample from a bigger group, read the sample value instead.
