---
id: TLS-0157
title: HTTP Status Codes Reference
slug: http-status-codes-reference
description: "Look up HTTP status codes from 100 to 504 in plain words. Search the code or its name to learn what the server reply means for your page."
category: web-development-tools
subcategory: ""
topics: [http, status codes, web, server, reference]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: http-status-codes-reference
faq:
  - q: "What is an HTTP status code?"
    a: "It is a three digit number a server sends back with every reply. The number tells the browser whether the request worked, moved, or failed."
  - q: "What does a code that starts with 2 mean?"
    a: "It means the request worked. The code 200 means OK, 201 means a new item was made, and 204 means the request worked with nothing to send back."
  - q: "What does a code that starts with 4 mean?"
    a: "It means the browser or the request was at fault. The code 404 means the page was not found, and 403 means you do not have permission to see it."
  - q: "What does a code that starts with 5 mean?"
    a: "It means something went wrong on the server. The code 500 means a server error, and 503 means the server is busy or down for a short time."
  - q: "Is this table a full list of all status codes?"
    a: "No. This table is a reference list of 23 common codes from 100 to 504. Rare codes are left out, so the list stays short and easy to search."
---

Every time a browser asks a server for a page, the server sends back a three digit status code with its reply. The code 200 means all is well, the code 404 means the page is not there, and the code 500 means the server had a problem. This tool gives you a simple reference list of 23 common codes, each with its name and its meaning in plain words, so you can learn what a code means without reading a long manual.

## Try next

- {{link:TLS-0066}}
- {{link:TLS-0067}}

## How to use

Type a code in the search box, like 404, or type a word, like not found or timeout. The table updates as you type and shows only the rows that match. Press Try an example to search for 404 and see its meaning. Press Copy result to copy the matching rows as plain text, or Download result to save them as a text file. Press Clear to empty the search box and see the full table again. The table is a reference list, so it is not loaded from anywhere and it works the same every time.

## The logic

The tool holds a fixed list of 23 status codes in the code. Each entry has three parts: the three digit code, its name, and its meaning in plain words. When you type, the tool turns your search into lower case letters and keeps only the entries where the code, the name or the meaning holds that text. If the search box is empty, the tool shows all 23 rows. The visual bars show how many rows match out of the 23 rows in the table.

## Worked example

Type 404 in the search box. Only one row matches: 404 Not Found, which means the server could not find the page at this address. The count above the table reads 1 of 23 rows match. Clear the box, then type timeout. Two rows match: 408 Request Timeout, which means the browser took too long to send the request, and 504 Gateway Timeout, which means a server in the middle waited too long for a reply.

## What the result means

Each row in the result is one status code with its name and its meaning. The first digit tells you the group: 1 means information, 2 means success, 3 means the page moved, 4 means the request was at fault, and 5 means the server was at fault. If a code you saw is not in the list, it is a rare code, and you can search the web for its exact number to learn more.
