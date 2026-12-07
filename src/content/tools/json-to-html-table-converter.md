---
id: TLS-0213
title: JSON to HTML Table Converter
slug: json-to-html-table-converter
description: "Paste a JSON array of objects and get clean HTML table code you can copy into any web page, with one column for each key in your data."
category: web-development-tools
subcategory: ""
topics: [json, html, table, converter, web]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: json-to-html-table-converter
faq:
  - q: "What kind of JSON does this tool accept?"
    a: "It accepts a JSON array of objects, where each object is one row. A single object also works and is treated as one row."
  - q: "Where do the column names come from?"
    a: "Each key in your objects becomes one column heading. Keys are collected in the order they first appear, and a key that shows up later still gets its own column."
  - q: "Is the output a live table or code?"
    a: "It is code, shown as plain text. You copy the table code and paste it into your own page. The tool never renders the table on this page."
  - q: "What happens with bad JSON?"
    a: "The tool shows a plain error message that asks you to check the brackets and quotes. It never crashes or shows a blank page."
  - q: "Are values with angle brackets safe?"
    a: "Yes. Characters like less than and greater than are escaped, so a value can never break out of its table cell and change your page."
---

When you have data in JSON and you want to show it on a web page, a table is the natural shape. This tool turns a JSON array of objects into clean HTML table code, with one column for each key and one row for each object, ready to paste into any page.

## Try next

- {{link:TLS-0012}}
- {{link:TLS-0027}}

## How to use

Paste your JSON array of objects into the box. The table code appears at once in the result area. Press Try an example to see a small table built from two people. Press Copy result to copy the code, or Download result to save it as a text file. Press Clear to empty both boxes. If the JSON is not valid, the tool shows a plain error message instead of table code.

## The logic

The tool reads your JSON and takes the keys from your objects as the column names, in the order they first appear. Then it walks through each object and writes one table row, putting the value for each column into its own cell. Values that are missing become empty cells. Text values are escaped, so angle brackets and quotes in your data stay as plain text inside the cells and cannot break the table.

## Worked example

Press Try an example. The input is this JSON:

```
[{"name":"Ana","age":30},{"name":"Bo","age":25}]
```

The result is this table code:

```
<table>
<thead>
<tr><th>name</th><th>age</th></tr>
</thead>
<tbody>
<tr><td>Ana</td><td>30</td></tr>
<tr><td>Bo</td><td>25</td></tr>
</tbody>
</table>
```

## What the result means

The result is plain text code for a table with a head row and a body. The head row holds one heading per key, and each body row holds one object from your JSON. Paste the whole block into your page and the browser will draw the table. If a column is missing from some rows, those cells are empty, which tells you those objects did not have that key.
