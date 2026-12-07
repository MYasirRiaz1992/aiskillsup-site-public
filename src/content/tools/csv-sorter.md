---
id: TLS-1452
title: CSV Sorter
slug: csv-sorter
description: "Sort CSV rows by any column, in your browser. Pick the column, the direction and the sort type, and keep the header row at the top if you want."
category: web-development-tools
topics: [csv, sort, spreadsheet, data, csv sorter]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: csv-sorter
faq:
  - q: "How do I pick the column to sort by?"
    a: "Enter the column number, starting at 1 for the first column. Column 1 sorts by the first value in each row, column 2 by the second, and so on."
  - q: "What does the header option do?"
    a: "When the box is ticked, the first row stays at the top as a header and only the rows under it are sorted. Untick it if your CSV has no header row."
  - q: "How does auto sort treat numbers?"
    a: "Auto sort treats a column as numbers when every value in it is a number, so 2 comes before 10. Text sort would put 10 before 2, because it compares letters."
  - q: "Can I sort from high to low?"
    a: "Yes. Pick Descending in the sort direction box, and the largest values or the last letters come first."
  - q: "Does this tool send my data anywhere?"
    a: "No. The sort runs in your browser only. Nothing you paste is sent anywhere."
---

A CSV file holds rows of data, and sorting those rows by one column is a common first step: names in order, dates in order, or scores from low to high. This sorter does that in your browser. You paste the CSV, pick the column, choose the direction and the sort type, and get the sorted CSV back, with the header row kept at the top when you ask for it.

## Try next

- {{link:TLS-0001}}
- {{link:TLS-0057}}

## How to use

Paste your CSV text in the box. Enter the column number, starting at 1 for the first column. Pick Ascending or Descending, and pick Auto, Text only or Numbers only for the sort type. Tick the header box if the first row is a header. Press Sort CSV and read the sorted text under the buttons. Press Try an example to sort a small table by name, or press Clear to start again. Press Copy result to copy the sorted CSV, or Download result to save it as a text file.

## The logic

The tool splits your text into rows, one per line, and splits each row into cells at the commas, while keeping quoted cells together. If the header box is ticked, the first row is set aside and never moves. The rest of the rows are compared by the chosen column: in auto mode, numbers compare as numbers when the column holds only numbers, and text compares letter by letter; in text mode all values compare as text; in number mode they compare as numbers. Ascending puts the smallest first, and descending flips the order. The sorted rows are then joined back into CSV text.

## Worked example

Take the rows b,2 and a,1 with no header, and sort by the first column in ascending order. The tool compares a and b, puts a first, and gives a,1 then b,2. Sort the same rows by the second column in descending order and the tool gives b,2 then a,1, because 2 is larger than 1. Try the built in example, which has the header name,age and the rows Sara,28 and Ali,30: sorting by column 1 ascending gives the header, then Ali,30, then Sara,28.

## What the result means

The result is your CSV with the rows in the new order. The header row, if you kept it, stays at the top and is not part of the sort. Each row still holds the same cells in the same order; only the order of the rows has changed. Copy it back into your spreadsheet or file, and check the first few rows to confirm the column you chose is now in order.
