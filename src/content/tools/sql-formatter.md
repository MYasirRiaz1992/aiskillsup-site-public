---
id: TLS-0163
title: SQL Formatter
slug: sql-formatter
description: Format a SQL query with uppercase keywords, clear line breaks and neat indentation, free in your browser, without changing what it does.
category: developer-and-web-utilities
topics: [sql, database, code, developer]
entities: []
priority: P1
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: sql-formatter
faq:
  - q: "What does this SQL formatter do?"
    a: "It uppercases SQL keywords, puts SELECT, FROM, WHERE and other clauses on their own lines, and indents the rest, so a long query is easy to read."
  - q: "Does formatting change what my query does?"
    a: "No. Formatting only changes spaces and line breaks. The words of the query stay the same, so the database runs it exactly as before."
  - q: "Does it work with UPDATE and INSERT statements?"
    a: "It works best with basic SELECT statements. It also breaks UPDATE, INSERT and DELETE statements at their main clauses, but very complex queries may still need a human check."
  - q: "What happens to text inside quotes?"
    a: "Text inside single quotes is left exactly as it is, so a name like Lahore or a value with spaces is not changed by the formatter."
  - q: "Does this tool send my query anywhere?"
    a: "No. The formatting runs in your browser only, and your query never leaves your device."
---

A SQL query written on one long line is hard to read, and a hard to read query is easy to get wrong. This formatter takes a basic SELECT statement, uppercases the keywords, and puts each clause on its own line with neat indentation. The result is the same query, only easier to read, check, and share with a teammate.

## Try next

- {{link:TLS-0093}}
- {{link:TLS-0097}}

## How to use

First, paste your SQL query into the box. Next, press Format SQL. The tool shows the formatted query under the buttons, with SELECT, FROM, WHERE, GROUP BY, ORDER BY and JOIN each starting a new line. The bars under the result compare the original size with the formatted size in characters, and the text line tells you how many lines the formatted query has. If the box is empty, the tool asks you to paste a query first. Press Try an example to see a formatted query, or press Clear to start again.

## How it works

The tool first protects any text inside single quotes, so values are never changed. Then it turns the white space into single spaces and uppercases the keywords, including two word keywords such as GROUP BY and ORDER BY. Next it breaks the line before each main clause, such as SELECT, FROM, WHERE and JOIN, and indents the lines that belong to a clause by two spaces. Finally it puts the quoted text back exactly as it was. The logic is simple on purpose, so it stays honest about what it does: it formats basic SELECT statements well and leaves the meaning of the query untouched.

## Worked example

Paste this query: select id, name, age from users where age > 18 and city = 'Lahore' order by name. The tool returns SELECT on its own line, then the column list indented, then FROM users, then WHERE age > 18 with the AND condition indented below it, then ORDER BY name. The keywords are all uppercase, each clause starts a new line, and the value 'Lahore' is unchanged. A query that was one long line becomes five short lines that you can read at a glance.

## What the result means

The formatted query is the same query you pasted, only laid out so each part is easy to find. If the formatted version has more lines than you expected, the query probably has more clauses than you remembered, so read it clause by clause. If a keyword stayed lowercase, it is not in the list of keywords this simple formatter knows, and the query still runs the same way. When the layout looks right, copy the result and paste it into your editor or your notes.
