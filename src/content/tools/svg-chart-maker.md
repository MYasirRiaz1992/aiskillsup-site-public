---
id: TLS-1463
title: SVG Chart Maker
slug: svg-chart-maker
description: "Make a simple SVG bar chart from your own numbers, free in your browser. Type values, see the bars, then copy or download the chart as an SVG file."
category: image-and-design-utilities
topics: [svg chart, bar chart, data chart, chart maker, design]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: svg-chart-maker
faq:
  - q: "What is an SVG chart?"
    a: "An SVG chart is a chart drawn as a Scalable Vector Graphics file. It stays sharp at any size, and you can open it in a browser or an image editor."
  - q: "How do I enter my data?"
    a: "Type numbers in the first box, separated by commas, for example 10, 20, 30. Add labels in the second box if you want names under each bar."
  - q: "Can I use the chart on my own site?"
    a: "Yes. Press Download result to save the chart as an SVG file, then use that file where you need it."
  - q: "What if my numbers are very different in size?"
    a: "The tallest bar is drawn at full height and the other bars are scaled to match, so the chart still shows the size of each number next to the others."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the chart is built in your browser only, and no data leaves your computer."
---

A bar chart turns numbers into bars you can compare at a glance. This SVG Chart Maker builds a simple bar chart from numbers you type in, and it gives you the chart as an SVG file. SVG stands for Scalable Vector Graphics, which means the chart stays sharp when you make it bigger or smaller. It is a handy way to show sales, scores, survey answers or any small set of numbers.

## Try next

- {{link:TLS-0406}}
- {{link:TLS-0407}}

## How to use

Type your numbers in the first box, separated by commas. Add labels in the second box if you want a name under each bar, and type a chart title if you want one. Press Make chart and the chart appears on the page, with the SVG code under it. Press Try an example to see a chart made from 10, 20 and 30. Press Clear to start again. Press Copy result to copy the SVG code, or Download result to save the chart as an SVG file.

## The logic

The tool finds the largest number you entered and draws that bar at full height, which is 200 units. Each other bar is drawn in proportion to that largest number, so a number that is half as large gets a bar half as tall. The bars sit on a shared base line, with the number shown above each label. The chart is built in the browser as an SVG file, with one rectangle for each bar, so the file is small and easy to reuse.

## Worked example

Type 10, 20, 30 and press Make chart. The tallest bar is 30, so it gets the full height of 200. The bar for 20 is two thirds of that, so it is 133.33 tall, and the bar for 10 is one third, so it is 66.67 tall. The three heights are in proportion 1:2:3, which matches the numbers you typed. Add the labels Jan, Feb, Mar and the title Monthly sales to see a finished chart.

## What the result means

The result is a bar chart of your numbers, shown on the page and given as SVG code. Taller bars mean larger numbers, so you can see at a glance which number is largest and how the rest compare. The SVG file you download is the chart itself, ready to open in a browser or to use in a document or on a web page.
