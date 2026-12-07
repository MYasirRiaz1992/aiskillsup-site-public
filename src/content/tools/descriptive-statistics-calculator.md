---
id: TLS-1317
title: Descriptive Statistics Calculator
slug: descriptive-statistics-calculator
description: "Enter a list of numbers and get the count, mean, median, mode, range, quartiles, sample variance and sample standard deviation in one place."
category: all-mathematics-tools
topics: [statistics, mean, median, mode, standard-deviation]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: descriptive-statistics-calculator
faq:
  - q: "What does sample variance mean?"
    a: "Sample variance measures how far the numbers spread around the mean, and it divides by n minus 1 instead of n. This tool uses the sample version, because the numbers you enter are usually a sample from a larger set."
  - q: "What is the difference between the mean and the median?"
    a: "The mean adds all the numbers and divides by the count, while the median is the middle value when the numbers are sorted. The median is less affected by a few very large or very small numbers."
  - q: "What if no number repeats?"
    a: "Then there is no mode. The tool says so plainly instead of picking a number that is not really the most common value."
  - q: "What are quartiles?"
    a: "Quartiles split the sorted numbers into four equal parts. The first quartile is the middle of the lower half, and the third quartile is the middle of the upper half. Together with the median they show how the numbers are spread."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

A list of numbers on its own tells you very little, but a few summary numbers can describe the whole list at a glance. The mean tells you the centre, the median tells you the middle, the mode tells you the most common value, and the range and standard deviation tell you how spread out the numbers are. This calculator works out all of those summaries from one list, so you can understand your data without doing the arithmetic by hand.

## Try next

- {{link:TLS-0420}}
- {{link:TLS-0421}}

## How to use

Type your numbers in the box, separated by commas. You need at least two numbers. Press Calculate statistics and read the answer under the buttons. The answer lists the count, mean, median, mode, minimum, maximum, range, first and third quartiles, sample variance and sample standard deviation. The bars below the answer show your numbers sorted from smallest to largest. Press Try an example to test the numbers 1, 2, 3, 4, 5, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

First the tool sorts the numbers. The mean is the total divided by the count. The median is the middle sorted value, or the average of the two middle values when the count is even. The mode is the value that appears most often, and if no value repeats there is no mode. The range is the maximum minus the minimum. The first quartile is the median of the lower half of the sorted list, and the third quartile is the median of the upper half. The sample variance adds up the squared distance of each number from the mean and divides by the count minus 1, and the sample standard deviation is the square root of that variance.

## Worked example

Enter 1, 2, 3, 4, 5, then press Calculate statistics. The count is 5 and the mean is 3, because the numbers add to 15 and 15 divided by 5 is 3. The median is 3, because 3 sits in the middle of the sorted list. No number repeats, so there is no mode. The minimum is 1, the maximum is 5, and the range is 4. The first quartile is 1.5 and the third quartile is 4.5. The sample variance is 2.5, because the squared distances from the mean add to 10 and 10 divided by 4 is 2.5, so the sample standard deviation is about 1.5811.

## What the result means

The mean and median together tell you where the centre of the data sits, and when they are far apart the data is probably skewed to one side. The range and the standard deviation tell you how spread out the numbers are: a small standard deviation means the numbers cluster close to the mean, while a large one means they are widely spread. The quartiles show where the middle half of the data sits. Remember that this tool uses sample variance with n minus 1, so compare it only with other sample figures, not with population variance.
