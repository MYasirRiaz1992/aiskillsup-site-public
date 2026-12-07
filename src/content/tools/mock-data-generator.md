---
id: TLS-0178
title: Mock Data Generator
slug: mock-data-generator
description: "Make rows of made up data in your browser, with the columns and row count you pick, as JSON or CSV. The data is fake and is not a real person."
category: web-development-tools
subcategory: ""
topics: [mock data, fake data, JSON, CSV, testing]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: mock-data-generator
faq:
  - q: "What is mock data?"
    a: "Mock data is made up data that looks like real data but is not real. You use it to test a page, a form or a table without using any real person details."
  - q: "Is any of this data from a real person?"
    a: "No. Every name, email, age and city is picked from a short built in list of made up values. It is not a real person, and you must not use it to pretend to be someone."
  - q: "What is the difference between JSON and CSV?"
    a: "JSON is a list of rows in brackets that code can read easily. CSV is plain rows with commas between the values, which a spreadsheet can open. Pick the one your work needs."
  - q: "How many rows can I make?"
    a: "From 1 to 100 rows. If you type 0 or more than 100, the tool shows a plain error and makes nothing."
  - q: "Does the tool send my data anywhere?"
    a: "No. The rows are made in your browser and never sent anywhere. The tool does not save them either, so copy or download them before you leave the page."
---

When you build a table, a form or a page, you often need some rows of data to see how it looks. Real data is not safe to use for a test, and typing rows by hand takes time. This tool makes rows of made up data for you in the browser. You pick how many rows you want and which columns to include, and you get the result as JSON or CSV.

## Try next

- {{link:TLS-0012}}
- {{link:TLS-0027}}

## How to use

Type how many rows you want, from 1 to 100, then pick JSON or CSV as the output format. Tick the columns you want: name, email, age and city. Press Generate data and the rows appear below. Press Try an example to make 3 rows in JSON with all four columns. Press Copy result to copy the rows, or Download result to save them as a file. Press Clear to start again. The data is made up and is not a real person, and you must not use it to pretend to be someone.

## The logic

The tool picks each value from a short built in list. A name is a first name plus a last name from the lists, an email is made from that name with example.com at the end, an age is a whole number from 18 to 67, and a city is picked from a list of cities. In JSON the rows are a list of objects with one key per column. In CSV the first line is the column names joined by commas, and each row after that is the values joined by commas. The visual shows two bars: one for how many rows were made out of 100, and one for how many columns were picked out of 4.

## Worked example

Press Try an example. The tool makes 3 rows in JSON with all four columns. Each row has a name, an email, an age and a city. In our test with a fixed first pick, the first row was Ava Smith, with the email ava.smith@example.com, age 18, and city Karachi. Your own result will pick different names and cities, because the picks are random each time.

## What the result means

The result is a set of made up rows you can paste into your test page, your code or your spreadsheet. A JSON result is ready to use in code, and a CSV result is ready to open in a spreadsheet. If the result is empty or shows an error, check that the row count is from 1 to 100 and that at least one column is ticked. Remember that none of the values are real, so do not use them as if they belong to a real person.
