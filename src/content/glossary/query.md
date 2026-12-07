---
id: GLS-0060
title: Query
slug: query
description: "A query is a question you ask a database to get back the rows you need. Learn how queries work, what SQL is, and see a simple example."
category: data
topics: [query, data, database]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Query
shortDefinition: "A question asked to a database that returns the rows that match it."
related: [database, schema, index, relational-database]
faq:
  - q: "What language do I write a query in?"
    a: "Most relational databases use SQL, a simple language for asking for rows, filtering them, and sorting the results."
  - q: "Can a query change data, or only read it?"
    a: "A query can do both. Some queries only read rows, while others insert, update or delete them."
---

## What it means

A query is a question you ask a database. It says which rows you want, which columns you want to see, and how the answer should be sorted. The database runs the query and sends back only the matching rows.

Most relational databases use SQL, a simple language for queries. A query can filter rows, join tables, count things, and sort the result. The same query always asks the same question, even as the data grows.

Queries can do more than read. Some queries add new rows, change values, or delete rows. Read queries are the most common, and they are also the safest place to start, because they never change the data.

## Example

A teacher wants the names of students who scored over 80 in maths. The query asks the grades table for rows where the subject is maths and the score is over 80, and it joins the students table to get the names. The database returns a short list of names and scores, and nothing else.

## Common confusion

People often think a query is the same as a question typed in plain words. A query is a precise instruction written in a query language, and the database only understands that exact form. People also mix up a query with a report. A query fetches the rows, while a report is the finished page or file that shows the answer.

## Learn more

To learn how to write queries and read their answers, take {{link:CRS-0032}}.

## Related terms

- {{link:GLS-0054}}
- {{link:GLS-0061}}
- {{link:GLS-0059}}
- {{link:GLS-0055}}
