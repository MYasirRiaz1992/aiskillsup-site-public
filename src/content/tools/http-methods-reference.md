---
id: TLS-0158
title: HTTP Methods Reference
slug: http-methods-reference
description: "Look up the nine HTTP methods in plain words. Learn what GET, POST, PUT, PATCH and DELETE do, and when each one is the right choice for a request."
category: web-development-tools
subcategory: ""
topics: [http, methods, web, server, reference]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: http-methods-reference
faq:
  - q: "What is an HTTP method?"
    a: "It is the word a browser sends with a request to tell the server what to do. GET asks to read a page, POST sends data to make a new item, and DELETE asks to remove an item."
  - q: "Which method should I use to read a page?"
    a: "Use GET. It only reads, and it never changes anything on the server, so it is safe to use again and again."
  - q: "What is the difference between PUT and PATCH?"
    a: "PUT replaces a whole item with the new data you send. PATCH changes only part of an item, and leaves the rest as it is."
  - q: "What is the difference between POST and PUT?"
    a: "POST sends data to make a new item, and the server picks where it goes. PUT sends data to a set address, to replace the item there or make it if it is not there."
  - q: "Is this table a full list of all methods?"
    a: "Yes, for the standard methods. The table is a reference list of the nine methods in the HTTP standard: GET, POST, PUT, PATCH, DELETE, HEAD, OPTIONS, CONNECT and TRACE."
---

When a browser talks to a server, it starts each request with a method, a short word that says what it wants. GET asks to read a page, POST sends data to make something new, and DELETE asks to remove an item. Using the wrong method can change data by mistake, so this tool gives you a simple reference list of the nine standard methods, each with its meaning in plain words.

## Try next

- {{link:TLS-0066}}
- {{link:TLS-0063}}

## How to use

Type a method in the search box, like post, or type a word, like send or remove. The table updates as you type and shows only the rows that match. Press Try an example to search for post and see its meaning. Press Copy result to copy the matching rows as plain text, or Download result to save them as a text file. Press Clear to empty the search box and see the full table again. The table is a reference list, so it is not loaded from anywhere and it works the same every time.

## The logic

The tool holds a fixed list of the nine HTTP methods in the code. Each entry has two parts: the method name and its meaning in plain words. When you type, the tool turns your search into lower case letters and keeps only the entries where the method name or the meaning holds that text. If the search box is empty, the tool shows all nine rows. The visual bars show how many rows match out of the nine rows in the table.

## Worked example

Type post in the search box. Only one row matches: POST, which means send data to the server, often to make a new item, like a new post or a new account. The count above the table reads 1 of 9 rows match. Clear the box, then type remove. One row matches: DELETE, which means ask the server to remove an item.

## What the result means

Each row in the result is one method with its meaning. GET and HEAD only read, so they never change anything. POST, PUT, PATCH and DELETE change data, so use them with care and only where the server expects them. OPTIONS, CONNECT and TRACE are for tests and for setting up a connection, not for everyday page loads.
