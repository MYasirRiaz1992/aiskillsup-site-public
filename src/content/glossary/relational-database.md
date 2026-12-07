---
id: GLS-0055
title: Relational Database
slug: relational-database
description: "A relational database stores data in tables that link to each other by keys. Learn how tables, rows and keys work, and see a simple example."
category: data
topics: [relational-database, data, database]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Relational Database
shortDefinition: "A database that stores data in tables linked by shared keys."
related: [database, primary-key, foreign-key, schema]
faq:
  - q: "What is a table in a relational database?"
    a: "A table is a set of rows and columns about one thing, such as customers. Each row is one record, and each column is one fact about it."
  - q: "Why link tables instead of keeping one big table?"
    a: "Linked tables avoid repeating the same facts many times, so a change in one place updates everywhere and mistakes are less likely."
---

## What it means

A relational database stores data in tables. Each table holds one kind of thing, such as customers or orders. A table has rows and columns: each row is one record, and each column is one fact about it.

Tables link to each other by keys. A key is a column whose value points to a row in another table. An order row holds the customer number, so the database can join the order to the right customer without copying the customer facts into every order.

This design keeps facts in one place. If a customer moves house, the address changes in the customer table only, and every order linked to that customer shows the new address. The word relational comes from these links between tables, which are called relations.

## Example

A small shop has a customers table and an orders table. The orders table has a customer number column. To print an order with the customer name and address, the database joins the two tables on that number. The shop never copies the address into the order, so an address change is made once and shows everywhere.

## Common confusion

People often use relational database to mean any database. A relational database is one kind of database, the kind that stores data in linked tables, while a NoSQL database is also a database but does not use fixed tables. People also mix it up with a spreadsheet, which has rows and columns too. A spreadsheet is a single file, while a relational database is a shared system with rules that keep the data correct.

## Learn more

To learn how to ask questions of tables and link them together, take {{link:CRS-0032}}.

## Related terms

- {{link:GLS-0054}}
- {{link:GLS-0057}}
- {{link:GLS-0058}}
- {{link:GLS-0061}}
