---
id: TLS-0218
title: TOML to JSON Converter
slug: toml-to-json-converter
description: "Turn TOML text into JSON in your browser. It handles key value pairs, tables, arrays and plain values, and shows a clear error for bad input."
category: web-development-tools
subcategory: ""
topics: [toml, json, converter, developer, web]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: toml-to-json-converter
faq:
  - q: "What TOML can this tool read?"
    a: "It reads a simple subset: key value pairs, tables, arrays, words in quotes, numbers and true or false values. It does not read every part of full TOML, such as dates or tables written with double square brackets."
  - q: "What happens if my TOML is not valid?"
    a: "The tool shows a plain message that tells you to check the keys, the equals sign and the values. It does not crash and it does not show a broken result."
  - q: "What is a table in TOML?"
    a: "A table is a group of keys under a heading in square brackets, such as [owner]. In JSON it becomes an object with those keys inside it."
  - q: "What do the bars under the result show?"
    a: "They show how many keys the TOML has, how many tables it has and how many plain values it has. A bigger file has longer bars."
  - q: "Does my TOML leave my browser?"
    a: "No. Everything runs in your browser. Nothing is sent to a server and nothing is saved."
---

TOML is a plain text way to write settings and data, with keys, values and tables. This tool turns that text into JSON, which is the format many programs and web pages use. It handles a simple subset of TOML, not the full language, so very advanced TOML may not work. Everything runs in your browser and nothing is sent anywhere.

## Try next

- {{link:TLS-0027}}
- {{link:TLS-0057}}

## How to use

Paste your TOML into the box. The JSON appears at once, with each key and value on its own line. Press Try an example to see a sample with a title and an owner table. Press Copy result to copy the JSON, or Download result to save it as a text file. Press Clear to empty the box. Press Enter outside the box to run the conversion again, or Escape to clear it. If the TOML is not valid, the tool shows a plain message that tells you to check the keys, the equals sign and the values.

## The logic

The tool reads the TOML one line at a time. A line with a heading in square brackets, such as [owner], starts a new table, and every key after it belongs to that table until the next heading. A line with an equals sign gives a key and a value. A value can be a word in quotes, a whole number, a decimal number, true or false, or a list in square brackets. Lists can run over more than one line. Lines that start with a hash sign are comments and are skipped. This is a simple subset only. It does not handle dates, times, or tables written with double square brackets.

## Worked example

Press Try an example. The sample is:

```toml
title = "My Site"
[owner]
name = "Aisha"
age = 25
active = true
tags = ["blog", "tools"]
```

The JSON result is:

```json
{
  "title": "My Site",
  "owner": {
    "name": "Aisha",
    "age": 25,
    "active": true,
    "tags": [
      "blog",
      "tools"
    ]
  }
}
```

The counts are 6 keys, 1 table and 6 values, because the tags list holds 2 values and the owner table name counts as a key.

## What the result means

The JSON holds the same data as the TOML, only in a shape that programs and web pages can read. The key count tells you how many named fields the data has in total. The table count tells you how many groups those fields sit in. The value count tells you how many plain values sit at the ends of the fields, with each item in a list counted on its own. If the tool shows an error instead, check each line for a missing equals sign, a missing quote or a table heading without a closing bracket.
