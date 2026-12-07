---
id: TLS-0209
title: CSV Column Extractor
slug: csv-column-extractor
description: "Pick the columns you want from pasted CSV by name or by number, keep only those columns in your browser, and copy the smaller table."
category: web-development-tools
subcategory: ""
topics: [csv, data, columns, spreadsheet, web]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: csv-column-extractor
faq:
  - q: "How do I pick columns by name?"
    a: "Type the heading names from the first row, separated by commas, like name,city. The match ignores upper and lower case."
  - q: "How do I pick columns by number?"
    a: "Type the column numbers, separated by commas, like 1,3. The first column is number 1, the second is number 2, and so on."
  - q: "Can I mix names and numbers?"
    a: "Yes. You can type name,3 in one go. The tool reads each item on its own and keeps the columns in the order you typed them."
  - q: "What happens if I pick a column that does not exist?"
    a: "The tool shows a plain message that names the missing column or says the number is out of range. It does not guess or show a blank result."
  - q: "What happens if I paste nothing?"
    a: "The tool shows a plain message that asks you to paste some CSV text first. It does not show a result for empty input."
---

A CSV file often has more columns than you need. This tool lets you keep only the columns you pick, by heading name or by column number, and it gives you a smaller table with the same rows in the same order.

## Try next

- {{link:TLS-0195}}
- {{link:TLS-0012}}

## How to use

Paste your CSV text into the first box. In the second box, type the columns to keep, separated by commas. Use heading names like name,city, or numbers like 1,3, or a mix of both. The result appears at once. Press Try an example to see a three column table reduced to two columns. Press Copy result to copy the smaller table, or Download result to save it as a text file. Press Clear to empty both boxes.

## The logic

The tool reads the first row as the list of headings. For each item you type, it works out which column it means. A plain number means the column in that position, counting from 1. A name means the column whose heading matches, ignoring upper and lower case. It keeps each column once, in the order you typed them, and it drops the rest. It trims extra spaces from each value, and values that hold a comma or a quote are written back inside double quotes.

## Worked example

Press Try an example. The input has three columns: name,age,city, with rows Sara,30,Lahore and Ali,25,Karachi. You pick name,city. The result keeps two columns and drops one, and the table becomes name,city, then Sara,Lahore, then Ali,Karachi. The bars show 2 columns kept and 1 column dropped.

## What the result means

The result is your table with only the columns you asked for. The bars tell you how many columns were kept and how many were dropped. If a column you wanted is missing, check the spelling of its heading or its number, because the tool only keeps exactly what you typed.
