---
id: TLS-0165
title: Query String Parser
slug: query-string-parser
description: "Paste a URL query string and see each key and value in a clear table. Works with a full URL too, and shows a plain error for bad input."
category: web-development-tools
subcategory: ""
topics: [query string, url, parameters, web development, parsing]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: query-string-parser
faq:
  - q: "What is a query string?"
    a: "It is the part of a web address after the question mark. It holds keys and values joined by an equals sign, like name=Ana, with each pair joined to the next by an and sign."
  - q: "Can I paste a full URL?"
    a: "Yes. The tool finds the question mark in the address and reads only the part after it, so a full URL works the same as a bare query string."
  - q: "What if my input is not a query string?"
    a: "The tool shows a plain error instead of guessing. A valid query string needs at least one key=value pair, with a key before the equals sign."
  - q: "What do the bars show?"
    a: "Each bar shows one key and how long its value is, so you can see at a glance which values are the longest."
  - q: "Does the tool send my input anywhere?"
    a: "No. The parsing happens in your browser and your input never leaves your own device."
---

The part of a web address after the question mark is called the query string. It carries small pieces of data, like a search word or a page number, as keys and values. Reading it by eye is slow when it is long, so this tool splits it into a clear table with one key and one value on each row.

## Try next

- {{link:TLS-0063}}
- {{link:TLS-0157}}

## How to use

Paste a query string, or a full URL, in the box and press Parse, or press Enter. The tool shows a table with a Key column and a Value column, one row for each pair. Press Try an example to see a sample with three pairs. Press Copy result to copy the pairs as plain text, or Download result to save them as a text file. Press Clear to start again. If the input is empty or is not a query string, the tool shows a plain error instead of a wrong table. The parsing happens in your browser and your input is never sent anywhere.

## The logic

The tool takes the text after the first question mark, and drops anything after a hash mark, because that part is the page fragment, not the query. Then it splits what is left on the and sign to get the pairs, and splits each pair on the first equals sign to get the key and the value. It also decodes the values, so a code like %20 becomes a space and a plus sign becomes a space. A pair with no equals sign, or with an empty key, is not valid, so the tool shows an error. The bars show each key with the length of its value.

## Worked example

Press Try an example. The input is ?name=Ana&city=Lahore&age=30. The table shows three rows: name with Ana, city with Lahore, and age with 30. The longest value is Lahore, with 6 characters, so its bar is the longest.

## What the result means

Each row is one piece of data the address carried. The key tells you what the data is, and the value tells you what it holds. If a value is empty, the key was sent with no value, which is normal for flags like a dark mode switch. If the tool shows an error, check that every pair has an equals sign and a key before it, and that the input really is a query string.
