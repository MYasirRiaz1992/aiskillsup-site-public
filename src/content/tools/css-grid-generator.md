---
id: TLS-0109
title: CSS Grid Generator
slug: css-grid-generator
description: Build a CSS grid layout in seconds. Set the columns, rows and gap, watch the grid grow in the live preview, then copy the ready CSS for your site.
category: developer-and-web-utilities
subcategory: ""
topics: [web, css, grid, layout]
entities: []
priority: P1
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
toolType: browser
toolFolder: css-grid-generator
faq:
  - q: "What does 1fr mean?"
    a: "1fr means one equal share of the free space. Three columns of 1fr each take one third of the width each."
  - q: "What is the difference between grid and flexbox?"
    a: "Grid lays out boxes in rows and columns at once, while flexbox lines them up in one direction, a row or a column."
  - q: "How do I place an item in a certain cell?"
    a: "By default the browser places children in order, left to right and top to bottom. You can also set grid column and grid row on a child to place it exactly."
  - q: "Does the tool save anything?"
    a: "No. The CSS is built in your browser only, and nothing leaves your device."
---

CSS grid lays out boxes in rows and columns, like a table that you control with a few lines of CSS. It is the best way to build a photo gallery, a card list or a page with a sidebar. This tool builds the grid CSS for you and shows the grid growing in a live preview as you change the numbers.

## How to use

Set the number of columns from 1 to 6, the number of rows from 1 to 4, and the gap in pixels for the space between cells. Press Generate grid CSS and the preview fills with numbered cells in your grid, with the ready CSS in the box below. Press Copy CSS to copy it for your container. Put one child element in the container for each cell, and the browser places them in order, left to right and top to bottom.

## Formula or logic

The container needs display grid first. Grid template columns sets the columns, using repeat with the number of columns and 1fr, which means each column takes one equal share of the width. Grid template rows does the same for the rows. Gap sets the space between every pair of cells. The preview applies the same values and adds one numbered cell for each space in the grid, so 3 columns by 2 rows shows 6 cells.

## Worked example

Set 3 columns, 2 rows and a gap of 16 pixels. Press Generate and the preview shows 6 numbered cells in 3 columns and 2 rows, with 16 pixels between them. The CSS reads: display grid, grid template columns repeat 3, 1fr, grid template rows repeat 2, 1fr, gap 16 pixels. Paste those lines on your container and its children fill the same grid.

## What the result means

The result is the CSS that builds the grid you see in the preview. More columns fit more items in each row, and a bigger gap gives each cell more breathing room. If the grid feels crowded, lower the column count or raise the gap. Copy the CSS and paste it on your container.

