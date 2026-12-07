---
id: TLS-0205
title: Excel to JSON Converter
slug: excel-to-json-converter
description: "Pick an Excel file and turn its first sheet into JSON in your browser. The first row becomes the keys, and the file never leaves your device."
category: web-development-tools
subcategory: ""
topics: [excel, json, spreadsheet, converter, web]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: excel-to-json-converter
faq:
  - q: "Which sheet does the tool read?"
    a: "It reads only the first sheet of the workbook. If your data is on a later sheet, move it to the first sheet and try again."
  - q: "How are the JSON keys chosen?"
    a: "The first row of the sheet becomes the keys. Each row below it becomes one object, with the values from that row."
  - q: "Does my file leave my browser?"
    a: "No. The file is read in your browser with the built in DecompressionStream API, and it is never sent to a server."
  - q: "What happens if I pick a file that is not a real Excel file?"
    a: "The tool shows a plain message that asks you to pick a real .xlsx file. It does not crash and it does not show a blank page."
  - q: "Are numbers kept as numbers in the JSON?"
    a: "Yes. A cell that holds a number becomes a JSON number, TRUE and FALSE become true and false, and other cells stay as text."
---

An Excel sheet is a table, and JSON is a handy way to carry a table into code. This tool reads the first sheet of an .xlsx file in your browser and turns it into a JSON array of objects, using the first row as the keys. The file never leaves your device.

## Try next

- {{link:TLS-0195}}
- {{link:TLS-0188}}

## How to use

Press the file button and pick an .xlsx file from your device. The tool reads the first sheet and shows the JSON text. Press Try an example to see a small sample file converted, with names, ages and cities. Press Copy result to copy the JSON text, or Download result to save it as a .json file. Press Clear to start over. If the file is not a valid .xlsx file, the tool shows a plain message instead of crashing.

## The logic

An .xlsx file is a ZIP archive, so the tool first reads the ZIP central directory to find the entries it needs. It takes xl/worksheets/sheet1.xml for the first sheet and xl/sharedStrings.xml when the file has one. Entries may be stored plain or deflated, and deflated entries are opened with the built in DecompressionStream API. The sheet XML is then read with plain string parsing: shared strings come from the shared strings table, inline strings come from the cell itself, numbers stay as they are, and true or false values become TRUE or FALSE. The first row gives the keys, and each row below it becomes one object. Plain numbers become JSON numbers, TRUE and FALSE become true and false, and the rest stay as text.

## Worked example

Press Try an example. The sample sheet has three rows: Name, Age, City, then Aisha, 28, Lahore, then Bilal, 31, Karachi. The result is a JSON array with two objects. The first object is Name Aisha, Age 28, City Lahore, and the second object is Name Bilal, Age 31, City Karachi. The ages are numbers, not text. The visual shows 3 rows and 3 columns.

## What the result means

The JSON array is the first sheet in a form your code can use at once, one object per row, with the first row as the keys. The row count includes the header row, so a sheet with two data rows shows 3 rows. If a key looks wrong, check the first row of your sheet, because that row sets the keys for every object. If a value has the wrong type, check the cell in Excel, because a number stored as text stays as text.
