---
id: GLS-0057
title: Primary Key
slug: primary-key
description: "A primary key is the column that gives every row in a table a unique identity. Learn how it works, why it matters, and see a simple example."
category: data
topics: [primary-key, data, database]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Primary Key
shortDefinition: "The column or columns that give every row in a table a unique identity."
related: [relational-database, foreign-key, schema, index]
faq:
  - q: "Can a primary key be empty?"
    a: "No. A primary key must have a value in every row, and no two rows may share the same value."
  - q: "Can a primary key use two columns?"
    a: "Yes. A primary key can use two or more columns together, as long as the combined values are unique for every row."
---

## What it means

A primary key is the column, or set of columns, that gives every row in a table a unique identity. No two rows may share the same primary key value, and no row may leave it empty.

The key is how the database tells rows apart. A customers table may have hundreds of people called Sara, but each one has a different customer number, and that number is the primary key. When the app asks for customer 1042, it gets exactly one row.

A primary key also speeds up the database. The database builds an index on the key, so looking up one row by its key is fast even in a table with millions of rows. Other tables link to this table by storing the same key value in a foreign key.

## Example

A school gives every student a student number when they join. The students table uses that number as its primary key. The grades table stores the student number with each grade, so the school can find every grade for student 1042 without mixing it with another student who has the same name.

## Common confusion

People often mix up a primary key with any column that has no repeats. A unique column can hold no repeats, but only the primary key identifies each row for the whole table. People also mix it up with a foreign key. A primary key identifies a row in its own table, while a foreign key points to a primary key in another table.

## Learn more

To see keys in real tables and queries, take {{link:CRS-0032}}.

## Related terms

- {{link:GLS-0055}}
- {{link:GLS-0058}}
- {{link:GLS-0061}}
- {{link:GLS-0059}}
