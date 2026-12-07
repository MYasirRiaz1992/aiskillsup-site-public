---
id: TLS-0159
title: MIME Types Reference
slug: mime-types-reference
description: "Look up common MIME types and their file extensions in plain words. Find the right type for web pages, images, video, sound and documents."
category: web-development-tools
subcategory: ""
topics: [mime, file types, web, extensions, reference]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: mime-types-reference
faq:
  - q: "What is a MIME type?"
    a: "It is a short label that says what kind of data a file holds, like text/html for a web page or image/png for a picture. Servers send it with each file so the browser knows how to handle it."
  - q: "What is the difference between a MIME type and a file extension?"
    a: "The MIME type is the label the server sends, like image/jpeg. The extension is the ending of the file name, like .jpg. They often go together, but they are not the same thing."
  - q: "Which MIME type should I use for a JSON file?"
    a: "Use application/json. It tells the browser and the server that the file holds data in JSON form."
  - q: "Which MIME type should I use for an SVG picture?"
    a: "Use image/svg+xml. An SVG picture is drawn from shapes and lines, so it stays sharp at any size, and this type marks it as an image in XML form."
  - q: "Is this table a full list of all MIME types?"
    a: "No. This table is a reference list of 17 common types that people look up most often. Many more types exist for special file kinds."
---

A server tells the browser what kind of file it is sending by giving it a MIME type, a short label like text/html for a web page or image/png for a picture. If the type is wrong, the browser may show the file in the wrong way or offer to download it instead. This tool gives you a simple reference list of 17 common MIME types, each with its usual file extension and its meaning in plain words.

## Try next

- {{link:TLS-0063}}
- {{link:TLS-0092}}

## How to use

Type a word in the search box, like json, image or pdf, or type an extension, like png or mp3. The table updates as you type and shows only the rows that match. Press Try an example to search for json and see its type. Press Copy result to copy the matching rows as plain text, or Download result to save them as a text file. Press Clear to empty the search box and see the full table again. The table is a reference list, so it is not loaded from anywhere and it works the same every time.

## The logic

The tool holds a fixed list of 17 MIME types in the code. Each entry has three parts: the MIME type, its usual file extension, and its meaning in plain words. When you type, the tool turns your search into lower case letters and keeps only the entries where the type, the extension or the meaning holds that text. If the search box is empty, the tool shows all 17 rows. The visual bars show how many rows match out of the 17 rows in the table.

## Worked example

Type json in the search box. Only one row matches: application/json, with the extension .json, which means data in JSON form, used by many web apps and APIs. The count above the table reads 1 of 17 rows match. Clear the box, then type image. Five rows match: png, jpeg, gif, svg and webp, one for each picture type in the list.

## What the result means

Each row in the result is one MIME type with its usual file extension and its meaning. Use the type when you set up a server or write code that sends a file, and use the extension when you name the file. If a type you need is not in the list, it is a less common type, and you can look it up by its extension to find its exact name.
