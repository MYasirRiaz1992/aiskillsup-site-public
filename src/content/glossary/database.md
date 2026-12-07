---
id: GLS-0054
title: Database
slug: database
description: "A database is an organised store of data that a program can search and change. Learn what a database is, how it works, and see a simple example."
category: data
topics: [database, data, sql]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Database
shortDefinition: "An organised store of data that a program can search, read and change."
related: [relational-database, nosql, schema, query]
faq:
  - q: "What is the difference between a database and a spreadsheet?"
    a: "A database is built for many users and large amounts of data, with rules that keep the data correct. A spreadsheet is a single file that is best for small tables and quick maths."
  - q: "Do I need to learn SQL to use a database?"
    a: "Most databases use SQL, so learning the basics of SQL is the fastest way to read and change data in a database."
---

## What it means

A database is an organised store of data. It holds facts in a planned shape, so a program can find a fact, add a new one, change one, or delete one without breaking the rest.

A database is more than a file of text. It checks the data as it comes in, so a number cannot land in a date field and a required fact cannot be left blank. It also lets many people use the same data at once, and it keeps a record of who changed what.

Almost every app you use sits on a database. A shop keeps products, orders and customers in a database. A school keeps students, classes and grades in one. A bank keeps accounts and payments in one. When you log in, search, or buy something, the app asks the database and shows you the answer.

## Example

A school keeps a database with one table for students and one table for classes. When a teacher marks a student present, the app writes one row in the attendance table. At the end of term, the office asks the database for every grade of one student, and it prints the report card in seconds.

## Common confusion

People often mix up a database with a spreadsheet. A spreadsheet is one file that holds a small table for one person at a time, while a database is a shared store with rules, built for many users and large amounts of data. People also mix up a database with the software that runs it, such as MySQL or PostgreSQL. The software is the tool, and the database is the organised data itself.

## Learn more

To learn the language used to read and change data in a database, take {{link:CRS-0032}}.

## Related terms

- {{link:GLS-0055}}
- {{link:GLS-0056}}
- {{link:GLS-0061}}
- {{link:GLS-0060}}
