---
id: TLS-0206
title: JSON to Excel Converter
slug: json-to-excel-converter
description: "Paste JSON data and download a real Excel file built in your browser. It uses the standard xlsx format and opens in Excel and Google Sheets."
category: web-development-tools
subcategory: ""
topics: [json, excel, spreadsheet, converter, web]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: json-to-excel-converter
faq:
  - q: "Is the downloaded file a real Excel file?"
    a: "Yes. It is a real .xlsx file, built as a ZIP of XML files in your browser, and it opens in Excel, Google Sheets and LibreOffice."
  - q: "What shape of JSON does the tool take?"
    a: "It takes an array of objects, or a single object. Each object becomes one row, and the keys become the column headers."
  - q: "Does my data leave my browser?"
    a: "No. The file is built in your browser with plain JavaScript, and nothing is sent to a server."
  - q: "What happens if my JSON is not valid?"
    a: "The tool shows a plain message that the JSON is not valid. It does not crash and it does not make a broken file."
  - q: "What if some objects have different keys?"
    a: "The tool takes the keys from the first object, then adds any new key it finds in a later object, so no value is lost."
---

JSON is a common way to store rows of data, and Excel is a common way to look at them. This tool takes your JSON, an array of objects or a single object, and builds a real .xlsx file in your browser, with no library and no upload. It shows a small preview of the first rows and the row and column counts before you download.

## Try next

- {{link:TLS-0194}}
- {{link:TLS-0195}}

## How to use

Paste your JSON in the box. The preview and the row and column counts update at once. Press Try an example to see a small sample with names, ages and cities. Press Download result to save the .xlsx file, or Copy result to copy the preview text. Press Clear to empty the box. If your JSON is not valid, the tool shows a plain message that asks you to check it and try again.

## The logic

An .xlsx file is a ZIP archive of XML files, so the tool builds that ZIP by hand. It writes five entries: the content types file, the two relations files, the workbook file, and the sheet file. Each entry is stored without compression, and a CRC32 checksum is worked out in plain JavaScript for each one. The sheet uses inline strings, so each cell holds its own text and no shared strings file is needed. The JSON parser takes the keys from the first object, adds any new key found in a later object, and then writes one row per object, with true and false shown as TRUE and FALSE.

## Worked example

Press Try an example. The sample JSON is an array with two objects: the first has Name Aisha, Age 28 and City Lahore, and the second has Name Bilal, Age 31 and City Karachi. The preview shows the header row Name, Age, City, then the two data rows, and the visual shows 3 rows and 3 columns. Press Download result and the file opens in Excel with the same three rows.

## What the result means

The downloaded file is a standard .xlsx file, so it behaves like any Excel file you make by hand. The preview shows the first three rows, so you can check the data before you download. The row count includes the header row, so two objects give 3 rows. If a column is missing, check that the key is spelled the same way in every object, because keys that differ in spelling become separate columns.
