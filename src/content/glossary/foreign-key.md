---
id: GLS-0058
title: Foreign Key
slug: foreign-key
description: "A foreign key is a column that points to a primary key in another table. Learn how it links tables, keeps data correct, and see a simple example."
category: data
topics: [foreign-key, data, database]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Foreign Key
shortDefinition: "A column that points to a primary key in another table and links the two tables."
related: [primary-key, relational-database, schema, normalization]
faq:
  - q: "What happens if I delete a row that a foreign key points to?"
    a: "The database blocks the delete or removes the linked rows too, depending on its rules. This stops orphan rows that point to nothing."
  - q: "Why use a foreign key instead of copying the data?"
    a: "A foreign key stores the fact once and links to it, so the data stays in one place and cannot drift out of date in copies."
---

## What it means

A foreign key is a column in one table that points to a primary key in another table. It is how tables link to each other in a relational database.

The link also protects the data. The database checks that every foreign key value matches a real primary key in the other table. You cannot add an order for customer 9999 if no such customer exists, and you cannot delete a customer who still has orders, unless the rules say otherwise.

Without foreign keys, links would be plain numbers with no checks, and mistakes would creep in. A wrong number would point to the wrong row or to nothing at all, and the app would show wrong facts. Foreign keys keep the links honest.

## Example

An orders table has a customer number column that is a foreign key to the customers table. When a new order arrives for customer 1042, the database checks that customer 1042 exists. If the number is typed wrong, the database refuses the order instead of storing a link to nobody.

## Common confusion

People often mix up a foreign key with a primary key. A primary key identifies a row in its own table, while a foreign key stores a copy of that value to link to the other table. People also think a foreign key copies the whole row. It copies only the key value, and the database checks that the linked row really exists.

## Learn more

To see how tables link together in real queries, take {{link:CRS-0032}}.

## Related terms

- {{link:GLS-0057}}
- {{link:GLS-0055}}
- {{link:GLS-0061}}
- {{link:GLS-0062}}
