---
id: GLS-0061
title: Schema
slug: schema
description: "A schema is the plan of a database: its tables, columns and rules. Learn what a schema holds, why it matters, and see a simple example."
category: data
topics: [schema, data, database]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Schema
shortDefinition: "The plan of a database that lists its tables, columns and rules."
related: [database, relational-database, normalization, query]
faq:
  - q: "What happens if data does not fit the schema?"
    a: "The database refuses the data or stores it in a form the schema allows. The schema is the rule book the data must follow."
  - q: "Can a schema change after the database is built?"
    a: "Yes, but a change can break the apps that read the data, so teams plan schema changes with care."
---

## What it means

A schema is the plan of a database. It lists the tables, the columns in each table, the type of each column, and the rules the data must follow. It is the map of the whole database.

The schema tells everyone what the data means. It says that a customers table has a name column that holds text and an age column that holds a number. It says which column is the primary key and which columns link to other tables.

When data does not fit the schema, the database refuses it. This keeps bad data out. If the plan must change, the team updates the schema first, then the apps that read the data, so nothing breaks quietly.

## Example

A library database has a schema with three tables: books, members and loans. The books table has title, author and year. The loans table links a book to a member with a date. A new librarian reads the schema and knows at once how the data fits together.

## Common confusion

People often use schema to mean the database itself. The database is the stored data, while the schema is the plan that says which tables and columns the data lives in. People also mix up a schema with a drawing of it. A drawing can show the schema, but the schema itself is the set of rules the database follows.

## Learn more

To learn how tables and columns are planned and built, take {{link:CRS-0032}}.

## Related terms

- {{link:GLS-0054}}
- {{link:GLS-0055}}
- {{link:GLS-0062}}
- {{link:GLS-0060}}
