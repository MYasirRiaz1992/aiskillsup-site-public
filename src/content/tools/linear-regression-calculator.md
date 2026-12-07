---
id: TLS-0465
title: Linear Regression Calculator
slug: linear-regression-calculator
description: "Find the line of best fit for two lists of numbers. See the slope, the intercept and the line equation, with the meaning in plain words."
category: all-mathematics-tools
subcategory: ""
topics: [linear regression, statistics, slope, intercept, math]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: linear-regression-calculator
faq:
  - q: "What does the Linear Regression Calculator do?"
    a: "It finds the straight line that fits your points best. It gives the slope, the intercept and the line equation, so you can predict y from x."
  - q: "What is the line for the points (1, 2), (2, 4) and (3, 6)?"
    a: "The slope is 2 and the intercept is 0, so the line is y equals 2x. Every point sits exactly on the line."
  - q: "What does the slope tell me?"
    a: "It tells you how much y changes when x grows by 1. A slope of 2 means y grows by 2 for each step of 1 in x."
  - q: "What does the intercept tell me?"
    a: "It tells you the value of y when x is 0, which is where the line crosses the y axis."
  - q: "Does my input leave my browser?"
    a: "No. The work happens in your browser on your own device, and nothing is sent anywhere. The numbers you type stay with you."
---

Linear regression draws the straight line that fits a set of points best, so you can see the trend and predict new values. If study hours and test scores rise together, the line shows how much the score tends to rise for each extra hour. This tool works out the slope, the intercept and the line equation in your browser. Nothing is sent anywhere.

## Try next

- {{link:TLS-0421}}
- {{link:TLS-0406}}

## How to use

Type the x list in the first box and the y list in the second box, split by commas or spaces, for example 1, 2, 3 and 2, 4, 6. Both lists must hold the same number of values, and at least 2 pairs. The slope, intercept and line equation appear at once, with a bar for each y value below it. Press Try an example to see the line for the points (1, 2), (2, 4) and (3, 6). Press Copy result to copy the result, or Download result to save it as a text file. Press Clear to start again, or press Escape on your keyboard to clear. If a box is empty, or if it holds anything that is not a number, the tool shows a plain message.

## The logic

First the tool works out the mean of x and the mean of y. The slope is the sum of each x gap times its y gap, divided by the sum of the squared x gaps. The intercept is the mean of y minus the slope times the mean of x. That gives the line y equals slope times x plus intercept, which is the line that sits closest to all the points.

## Worked example

Type 1, 2, 3 as the x list and 2, 4, 6 as the y list. The mean of x is 2 and the mean of y is 4. The x gaps times the y gaps add up to 4, and the squared x gaps add up to 2, so the slope is 4 divided by 2, which is 2. The intercept is 4 minus 2 times 2, which is 0. So the line is y equals 2x, and the point x equals 4 would give y equals 8. Type 1, 2, 3 and 6, 4, 2 next, and the slope is minus 2 with an intercept of 8.

## What the result means

The result line names the slope, the intercept and the line equation. The slope says how much y changes for each step of 1 in x, and the intercept says where the line crosses the y axis. The bars show each y value, so you can see the trend across the points. Use the line to predict new values, but stay near the range of your data, because a straight line may not hold far outside it.
