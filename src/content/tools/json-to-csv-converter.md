---
id: TLS-0194
title: JSON to CSV Converter
slug: json-to-csv-converter
description: Paste a JSON array of objects and turn it into a CSV file with a header row, free in your browser, ready to open in a spreadsheet.
category: converter-tools
priority: P1
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: json-to-csv-converter
faq:
  - q: "What is CSV?"
    a: "CSV is a plain text format for tables. Each line is one row, and commas separate the values. Spreadsheets like Excel and Google Sheets can open CSV files."
  - q: "What shape must my JSON be?"
    a: "It must be an array of objects, where each object is one row and its keys are the column names. For example, an array with two objects that both have name and age gives two rows and two columns."
  - q: "What happens if one object is missing a key?"
    a: "The header still lists every key found in any object. An object that is missing a key gets an empty cell in that column, so every row stays lined up."
  - q: "What happens to a value that has a comma in it?"
    a: "The tool wraps that value in quotes, so the comma inside it does not split the row. A spreadsheet reads the quoted value as one cell."
  - q: "Does this tool send my JSON anywhere?"
    a: "No. The conversion runs in your browser only, and your JSON never leaves your device."
---

Apps often give you data as JSON, but spreadsheets want CSV. JSON to CSV turns a list of objects into a table you can open in Excel or Google Sheets. The keys become the header row at the top, and each object becomes one row under it, so you can sort, filter, and chart the data like any other spreadsheet.

## Try next

- {{link:TLS-0108}}
- {{link:TLS-0109}}

## How to use

First, paste a JSON array of objects in the box. Each object should have the same keys, because the keys become the column names. Next, press Convert to CSV. The CSV appears below, with the header row first and one row per object. The bars show how many keys and how many rows the data has, and the line under them says how many rows and columns you got. Press Copy result to copy the CSV, or Download result to save it as a text file you can open in a spreadsheet. Press Clear to start again, or Try an example to see a small conversion.

## How it works

The tool reads your JSON and checks that it is an array of objects. It collects every key it finds, in the order they first appear, and writes those keys as the header row. Then it goes through each object in order and writes one row, taking the value for each key in the header order. A missing key becomes an empty cell. A value that holds a comma, a quote, or a line break is wrapped in quotes, with quotes inside it doubled, so the row stays correct.

## Worked example

Paste [{"name":"Ali","age":20},{"name":"Sara","age":25}] and press Convert to CSV. The tool shows a header row of name,age, then a row Ali,20 and a row Sara,25. The summary line says 2 rows, 2 columns. Paste that CSV into a spreadsheet and you get a small table with a name column and an age column.

## What the result means

The header row lists the column names, and each row after it is one object from your JSON. The rows count tells you how many objects you converted, and the columns count tells you how many keys each object has. If a cell is empty, that object did not have that key. The CSV is plain text, so you can save it with a csv ending and open it in any spreadsheet.
