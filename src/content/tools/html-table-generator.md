---
id: TLS-0099
title: HTML Table Generator
slug: html-table-generator
description: Pick rows, columns, headers and a caption, and get clean HTML table code at once. It runs in your browser only, and nothing you type is sent anywhere.
category: web-development-tools
subcategory: ""
topics: [html, tables, code, web development]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: html-table-generator
faq:
  - q: "What does the HTML table generator do?"
    a: "It builds the HTML code for a table from the numbers you pick. You choose how many rows and columns the table has, whether it has a header row, and an optional caption, and the tool writes the table code for you."
  - q: "How many rows and columns can a table have?"
    a: "From 1 to 20 rows and from 1 to 20 columns. If you type a number outside that range, or leave a box empty, the tool shows a plain message that asks you to enter rows and columns from 1 to 20."
  - q: "What does the header row do?"
    a: "When the header box is ticked, the table gets a head section with a heading cell for each column, labelled Header 1, Header 2, and so on. When it is unticked, the table has only the body rows."
  - q: "What goes inside the cells?"
    a: "Each cell holds simple sample text, such as Row 1, Cell 1, so you can see the shape of the table at once. Replace that sample text with your own content after you paste the code into your page."
  - q: "Does the tool save or send what I type?"
    a: "No. The table code is built in your browser only. Nothing you type is sent anywhere or saved to a server."
---

Writing a table by hand means typing every row, every cell and every closing tag, and one missing tag breaks the whole table. This tool builds the full table code for you from a few simple choices, so you can paste a clean, correct table into your page in seconds.

## Try next

- {{link:TLS-0092}}
- {{link:TLS-0057}}

## How to use

Type the number of rows and columns you want, tick the header box if the table needs a header row, and type a caption if the table needs a short title. The table code appears in the box below at once, with no button to press. Press Copy result to copy the code, which you can paste into your page. Press Download result to save it as an HTML file. If a number is outside 1 to 20, or a box is empty, the tool shows a plain message instead of building a broken table. Your input stays on your own device the whole time, because the tool runs in your browser only and nothing is sent anywhere.

## The logic

The tool reads the rows and columns as whole numbers and checks that each one sits from 1 to 20. It then builds the table line by line. The table opens with a table tag. If you typed a caption, a caption line follows. If the header box is ticked, a head section follows with one row of heading cells, labelled Header 1, Header 2, and so on. The body section follows with one row per row you asked for, and each cell holds sample text that names its row and column, such as Row 1, Cell 1. The table closes with a closing table tag. The caption is cleaned of special characters first, so it can never break the table.

## Worked example

Set the rows to 2, the columns to 2, tick the header box, and leave the caption blank.

The tool gives back exactly this:

```
<table>
  <thead>
    <tr>
      <th>Header 1</th>
      <th>Header 2</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Row 1, Cell 1</td>
      <td>Row 1, Cell 2</td>
    </tr>
    <tr>
      <td>Row 2, Cell 1</td>
      <td>Row 2, Cell 2</td>
    </tr>
  </tbody>
</table>
```

The head section holds the two heading cells. The body section holds two rows, each with two cells, and every cell names its row and column. The counts show 2 rows and 2 columns, and the bars show those numbers.

## What the result means

A full table with a head section and a body section means the code is ready to paste into your page. If the head section is missing, the header box was unticked, so tick it and the head section appears. If the result is empty and a message asks for rows and columns from 1 to 20, one of the numbers is outside that range or a box is empty, so fix the numbers and try again. Replace the sample cell text with your own content after pasting, and the table will show your data.
