---
id: GLS-0059
title: Index
slug: index
description: "An index is a lookup list that helps a database find rows fast. Learn how an index works, when it helps, and why too many can slow a database down."
category: data
topics: [index, data, database]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Index
shortDefinition: "A lookup list that helps a database find rows quickly without reading the whole table."
related: [query, schema, database, primary-key]
faq:
  - q: "Does an index make every query faster?"
    a: "No. An index speeds up searches on the columns it covers, but it does not help queries that search other columns."
  - q: "Why not put an index on every column?"
    a: "Each index takes space and must be updated on every write, so too many indexes slow down inserts and updates."
---

## What it means

An index is a lookup list that a database keeps beside a table. It lists the values of one or more columns in order, with a pointer to each row. When a query searches for a value, the database uses the index to jump straight to the matching rows instead of reading the whole table.

Think of the index at the back of a book. To find a topic, you check the index and jump to the page, instead of reading the book from the start. A database index works the same way for rows.

Indexes are not free. Each index takes space, and every time a row is added, changed or deleted, the database must update each index on that table. Too many indexes slow down writes, so teams add an index only on columns that queries search often.

## Example

A shop database has one million orders. A query asks for all orders from last week. Without an index on the order date, the database reads every row. With an index on the date, it jumps to the rows from last week at once, and the answer comes back in a fraction of the time.

## Common confusion

People often think an index is part of the table itself, like a column. An index is a separate lookup list that points to rows, and the table stays as it is. People also think more indexes always make a database faster. Each index speeds up reads but slows down writes, because every change must update the index too.

## Learn more

To learn which columns to index and how to check if a query uses one, take {{link:CRS-0032}}.

## Related terms

- {{link:GLS-0060}}
- {{link:GLS-0061}}
- {{link:GLS-0054}}
- {{link:GLS-0057}}
