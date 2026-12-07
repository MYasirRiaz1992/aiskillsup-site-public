---
id: PRM-0017
title: Write an SQL query from a plain-language question
slug: write-an-sql-query-from-a-plain-language-question
description: "Ask a question in plain words and get a correct SQL query back for your table, with only the columns you have and the sort order you want."
category: coding-and-development
topics: [coding, sql, databases]
entities: [chatgpt, claude, github-copilot, cursor]
priority: P1
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
promptText: "Write an SQL query that answers this question: [question] The database has this table: [table] Use only the columns in the table. Return only the rows that answer the question, and sort the result by [sort order]. If the table is missing a column you need, say so instead of guessing. Write the query in clear SQL with each part on its own line. Reply with the query only, no extra explanation."
worksWith: [chatgpt, claude, github-copilot, cursor]
variables: [question, table, sort order]
faq:
  - q: "What do I put in place of [question]?"
    a: "Write what you want to know in plain words, for example Which customers spent more than 100 in the last month? Keep it to one question."
  - q: "Can I use this prompt with a free AI chat tool?"
    a: "Yes. It works with the free plans of ChatGPT, Claude, GitHub Copilot and Cursor. Paste the prompt with your code and send it."
  - q: "What if my table has many columns?"
    a: "List only the columns the question needs in [table]. The query will use only those columns, which keeps it simple and correct."
---

## Summary

This prompt writes an SQL query from a plain language question. You ask the question, describe the table and pick a sort order. The AI returns a clear query that uses only your columns. It suits beginners, analysts and anyone who works with data but hates SQL syntax.

## The prompt

```
Write an SQL query that answers this question: [question] The
database has this table: [table] Use only the columns in the
table. Return only the rows that answer the question, and sort
the result by [sort order]. If the table is missing a column you
need, say so instead of guessing. Write the query in clear SQL
with each part on its own line. Reply with the query only, no
extra explanation.
```

## When to use

- You know the question but not the SQL to answer it.
- You want a query that uses only your table columns.
- You need the result sorted in a clear order.
- You are learning SQL and want a correct example.

## How to adapt

Replace [question] with what you want to know, for example Which customers spent more than 100 in the last month? Replace [table] with the table name and its columns, for example customers (id, name, total_spent, last_order_date). Replace [sort order] with how the result should be sorted, for example total_spent from high to low.

## Example in

```
Write an SQL query that answers this question: Which customers spent
more than 100 in the last month?
The database has this table:
customers (id, name, total_spent, last_order_date)
Use only the columns in the table. Return only the rows that answer
the question, and sort the result by total_spent from high to low. If
the table is missing a column you need, say so instead of guessing.
Write the query in clear SQL with each part on its own line. Reply
with the query only, no extra explanation.
```

## Example out

Query: SELECT name, total_spent FROM customers WHERE last_order_date >= date('now', '-30 days') AND total_spent > 100 ORDER BY total_spent DESC. The query picks the name and total spent, keeps only customers who ordered in the last 30 days and spent more than 100, and sorts them from the biggest spender down. It uses only the columns in the table, and each part sits on its own line.

## Why it works

The question in plain words sets the goal, so the query has a clear job. Listing only your columns stops the model from guessing column names. The sort order shapes the result the way you want to read it. Saying what to do when a column is missing stops invented columns.

## Variations

**Query with a count.** Change the question to ask how many rows match, for example "How many customers spent more than 100?". Use this when you need a number, not a list.

**Query for a date range.** Add the line "limit the result to the last 7 days". Use this when you need recent rows only.

## When it fails

A question that needs a column you did not list gives a query that cannot run, because the model must use only your columns. If the query fails, add the missing column to [table]. A question with two parts also fails, so ask one question at a time.

## Works with

Works with ChatGPT, Claude, GitHub Copilot and Cursor.
