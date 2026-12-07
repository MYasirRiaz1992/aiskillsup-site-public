---
id: TLS-0464
title: Correlation Coefficient Calculator
slug: correlation-coefficient-calculator
description: "Work out the correlation coefficient r between two lists of numbers. See how strongly the two lists move together, with the meaning in plain words."
category: all-mathematics-tools
subcategory: ""
topics: [correlation, statistics, coefficient, data, math]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: correlation-coefficient-calculator
faq:
  - q: "What does the Correlation Coefficient Calculator do?"
    a: "It works out r, the correlation coefficient, between two lists of numbers. It shows how strongly the two lists move together in a straight line."
  - q: "What is the correlation between (1, 2), (2, 4) and (3, 6)?"
    a: "It is 1. Every time x grows by 1, y grows by 2, so the points sit exactly on a rising straight line."
  - q: "What does r of 0 mean?"
    a: "It means there is no straight line link between the two lists. One list does not rise or fall with the other in a straight line."
  - q: "What does a negative r mean?"
    a: "It means the lists move in opposite directions. As one grows, the other falls. An r of minus 1 is a perfect falling straight line."
  - q: "Does my input leave my browser?"
    a: "No. The work happens in your browser on your own device, and nothing is sent anywhere. The numbers you type stay with you."
---

Correlation tells you whether two things move together. When study hours rise and test scores rise too, the two lists have a positive correlation. When one rises and the other falls, the correlation is negative. This tool works out the correlation coefficient r in your browser and says plainly what it means. Nothing is sent anywhere.

## Try next

- {{link:TLS-0421}}
- {{link:TLS-0419}}

## How to use

Type the x list in the first box and the y list in the second box, split by commas or spaces, for example 1, 2, 3 and 2, 4, 6. Both lists must hold the same number of values, and at least 2 pairs. The correlation appears at once, with a bar for each y value below it. Press Try an example to see the correlation between (1, 2), (2, 4) and (3, 6). Press Copy result to copy the result, or Download result to save it as a text file. Press Clear to start again, or press Escape on your keyboard to clear. If a box is empty, or if it holds anything that is not a number, the tool shows a plain message.

## The logic

First the tool works out the mean of each list. Then it takes each pair, finds how far x sits from its mean and how far y sits from its mean, and multiplies those two gaps. It adds up all those products, and divides by the square root of the sum of the squared x gaps times the sum of the squared y gaps. The answer r always sits between minus 1 and 1.

## Worked example

Type 1, 2, 3 as the x list and 2, 4, 6 as the y list. The mean of x is 2 and the mean of y is 4. The gaps multiply to 2, 0 and 2, which add up to 4. The squared x gaps add up to 2 and the squared y gaps add up to 8, and the square root of 2 times 8 is 4. So 4 divided by 4 is 1, and the correlation is 1. Type 1, 2, 3 and 6, 4, 2 next, and the correlation is minus 1, because y falls by 2 each time x grows by 1.

## What the result means

The result line names r and says in plain words how strong the link is and which way it runs. An r near 1 means a strong rising link, an r near minus 1 means a strong falling link, and an r near 0 means no straight line link. The bars show each y value, so you can see the pattern across the pairs. Remember that correlation shows a link, not a cause: two lists can move together without one causing the other.
