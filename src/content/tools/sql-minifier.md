---
id: TLS-0164
title: SQL Minifier
slug: sql-minifier
description: "Remove comments and extra spaces from SQL to make it shorter. This is a simple minifier only and it does not check whether your SQL is valid."
category: web-development-tools
subcategory: ""
topics: [sql, minifier, database, code, web development]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: sql-minifier
faq:
  - q: "What does minify mean?"
    a: "It means to make the code shorter by taking out things that do not change what it does, like comments and extra spaces, so it takes less room."
  - q: "What does this tool remove?"
    a: "It removes line comments that start with two dashes, block comments between slash star and star slash, and extra spaces and line breaks."
  - q: "Does it check whether my SQL is valid?"
    a: "No. This is a simple minifier only. It does not check whether your SQL is correct, so test the result in your database before you use it."
  - q: "Will it change what my query does?"
    a: "It should not, because it only removes comments and extra spaces. But if a comment mark sits inside a text value, it could be removed by mistake, so check the result first."
  - q: "Does the tool send my SQL anywhere?"
    a: "No. The minifying happens in your browser and your SQL never leaves your own device."
---

Long SQL with comments and extra spaces is easy to read, but it takes up room when you need to store it or send it somewhere. This tool strips the comments and the extra spaces and gives you a short one line version of the same query. It is a simple minifier only, and it does not check whether your SQL is valid.

## Try next

- {{link:TLS-0094}}
- {{link:TLS-0096}}

## How to use

Paste your SQL in the box. The tool removes the comments and extra spaces as you type and shows the short version in the second box, with the old length, the new length and how many characters you saved. Press Try an example to see a short query with a comment made smaller. Press Copy result to copy the minified SQL, or Download result to save it as a text file. Press Clear to start again. The work happens in your browser and your SQL is never sent anywhere.

## The logic

The tool works in four steps. First it takes out block comments, which are the parts between slash star and star slash. Then it takes out line comments, which start with two dashes and run to the end of the line. Then it turns every run of spaces, tabs and line breaks into one single space and trims the ends. Last it takes out the space before a semicolon, a comma or a closing bracket, and the space after an opening bracket. The bars show the old length, the new length and how many characters were saved.

## Worked example

Press Try an example. The SQL is a SELECT with extra spaces, a comment that says get all users, and a WHERE line. The tool removes the comment and the extra spaces and gives back: SELECT * FROM users; WHERE id = 1; The result is much shorter but asks for the same rows.

## What the result means

The minified SQL is the same query with the comments and extra spaces taken out, so it should give the same answer in your database. The saved characters tell you how much shorter it got. If the saved number is small, your SQL was already tight. Because this is a simple minifier that does not check whether the SQL is valid, always run the result in your database once before you rely on it.
