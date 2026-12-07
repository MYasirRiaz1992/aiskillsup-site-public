---
id: TLS-1308
title: "Box Plot and Histogram Generator"
slug: box-plot-histogram-generator-five
description: "Turn a list of numbers into a five number summary with a box plot and a five bin histogram, and see the spread at a glance, free in your browser."
category: all-mathematics-tools
topics: [box-plot, histogram, statistics, quartiles, median]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: box-plot-histogram-generator-five
faq:
  - q: "What is a five number summary?"
    a: "It is the min, the first quartile, the median, the third quartile, and the max. Those five numbers show the middle, the spread, and the ends of your data in one line."
  - q: "What is the first quartile and what is the third quartile?"
    a: "The first quartile is the value a quarter of the way through the sorted data, so about a quarter of the numbers sit below it. The third quartile is the value three quarters of the way through, so about a quarter of the numbers sit above it."
  - q: "How do I read a box plot?"
    a: "The box runs from the first quartile to the third quartile, the line inside the box is the median, and the whiskers reach out to the min and the max. A long box means a wide spread, and a median off centre means the data is lopsided."
  - q: "What does the histogram show?"
    a: "It splits the range from min to max into 5 equal bins and counts how many numbers fall in each bin. Tall bars show where the numbers bunch up, and short or empty bars show the gaps."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

A list of numbers is hard to read as it is, but five numbers tell most of the story: the smallest, the first quartile, the median, the third quartile, and the largest. This tool works out that five number summary from your numbers, draws a box plot so you can see the spread, and builds a histogram with 5 bins so you can see where the numbers bunch up.

## Try next

- {{link:TLS-0417}}
- {{link:TLS-0420}}

## How to use

Type your numbers in the box, separated by commas, such as 1, 2, 3, 4, 5, 6, 7, 8, 9. Press Calculate summary and read the answer under the buttons. Below the answer you get the box plot, with the box from the first quartile to the third quartile, a line for the median, and whiskers that reach the min and the max, and then the histogram bars for the 5 bins. Press Try an example to use the numbers 1 to 9, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

The tool sorts your numbers from smallest to largest. The min is the first number and the max is the last, and the median is the middle value. The quartiles use linear interpolation on the sorted list: the first quartile sits at position 0.25 times the count minus 1, the median at 0.5 times the count minus 1, and the third quartile at 0.75 times the count minus 1, and when a position falls between two numbers the tool takes the value part way between them. For the histogram, the tool splits the range from min to max into 5 equal bins and counts how many numbers fall in each bin, with the last bin taking the max as well.

## Worked example

Enter the numbers 1, 2, 3, 4, 5, 6, 7, 8, 9, then press Calculate summary. The tool shows min 1, first quartile 3, median 5, third quartile 7, and max 9. You can check the answer: the sorted list is already in order, the middle of 9 numbers is the fifth, which is 5, the first quartile sits at position 0.25 times 8, which is position 2, and the third number is 3, and the third quartile sits at position 0.75 times 8, which is position 6, and the seventh number is 7. The histogram has bins 1 to 2.6, 2.6 to 4.2, 4.2 to 5.8, 5.8 to 7.4 and 7.4 to 9, with counts 2, 2, 1, 2 and 2, which adds up to 9.

## What the result means

The median tells you the middle of your data, and the box from the first to the third quartile holds the middle half of your numbers, so a wide box means the middle half is spread out. If the median sits near one end of the box, your data is lopsided toward the other end. The whiskers show how far the ends reach, and the histogram shows the shape: even bars mean the numbers are spread evenly, a tall bar in the middle means they bunch in the centre, and a tall bar at one end means they pile up there.
