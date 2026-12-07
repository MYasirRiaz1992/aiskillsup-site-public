---
id: TLS-0330
title: Grid Layout Calculator
slug: grid-layout-calculator
description: "Enter a container width, column count and gap to find the column width for a grid in your browser. See the width in pixels and a simple grid view."
category: image-and-design-utilities
subcategory: ""
topics: [grid, layout, columns, design]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: grid-layout-calculator
faq:
  - q: "What does the Grid Layout Calculator do?"
    a: "It finds the column width for a grid. You enter the container width, the number of columns and the gap, and the tool shows the width of one column in pixels."
  - q: "How is the column width worked out?"
    a: "The column width equals the container width minus the gap times the number of columns minus 1, all divided by the number of columns. The gaps take space, so they are taken off first."
  - q: "What is a good example to try first?"
    a: "Try a 1200 pixel container with 12 columns and a 24 pixel gap. The column width is 78 pixels, which is a common 12 column layout."
  - q: "Does the work happen in my browser?"
    a: "Yes. All the work happens in your browser on your own device, and nothing is sent anywhere."
  - q: "What happens if the total gap is wider than the container?"
    a: "The tool shows a plain message that the total gap must be less than the container width. Try a smaller gap, fewer columns, or a wider container."
---

A grid splits a page into even columns, but the gap between columns takes space too. This tool finds the true column width for your container, column count and gap. All the work happens in your browser, and nothing is sent anywhere.

## Try next

- {{link:TLS-0329}}
- {{link:TLS-0331}}

## How to use

Type a container width in pixels, for example 1200, a column count, for example 12, and a gap in pixels, for example 24. The result updates at once, with the column width in pixels and the total gap. The grid view below shows one block for each column. Press Try an example to see the 1200 pixel, 12 column, 24 pixel gap case. Press Copy result to copy the result, or Download result to save it as a text file. Press Clear to start again, or press Escape on your keyboard to clear.

## The logic

The tool uses the standard rule: column width equals the container width minus the gap times the number of columns minus 1, all divided by the number of columns. There is one fewer gap than columns, because gaps sit only between columns. The result is rounded to 2 decimal places. The total gap is the gap times the number of columns minus 1.

## Worked example

Press Try an example. The container is 1200 pixels, with 12 columns and a 24 pixel gap. There are 11 gaps, so the total gap is 11 times 24, which is 264 pixels. Take 264 from 1200 to get 936, then divide by 12 to get 78 pixels. The column width is 78 pixels. A second case is a 960 pixel container with 4 columns and a 20 pixel gap, which gives a column width of 225 pixels.

## What the result means

The column width is the width you can give each column in your grid, in pixels. Use it with the gap you entered to fill the container exactly: 12 columns of 78 pixels with 11 gaps of 24 pixels add up to 1200 pixels. If the result looks too narrow, use fewer columns or a smaller gap. If the tool shows a plain message instead, the total gap is wider than the container, so change one of the three numbers.
