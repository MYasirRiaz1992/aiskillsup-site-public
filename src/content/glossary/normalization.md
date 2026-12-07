---
id: GLS-0062
title: Normalization
slug: normalization
description: "Normalization is the practice of splitting data into tables so no fact is stored twice. Learn the idea, the common forms, and see a simple example."
category: data
topics: [normalization, data, database]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Normalization
shortDefinition: "The practice of splitting data into linked tables so each fact is stored once."
related: [schema, relational-database, primary-key, foreign-key]
faq:
  - q: "What problem does normalization solve?"
    a: "It stops the same fact being stored in many places, where one copy can change and the others stay old, which causes wrong answers."
  - q: "Is more normalization always better?"
    a: "No. Very split tables need many joins to read, which can be slow, so teams stop at the level that fits their app."
---

## What it means

Normalization is the practice of splitting data into linked tables so that each fact is stored once. It is a set of rules for planning tables in a relational database.

The problem it solves is repeated facts. If a customer address is copied into every order, the address lives in many places. When the customer moves, some copies change and some stay old, and the database gives wrong answers. Normalization moves the address into the customers table and links orders to it.

There are common levels, called forms. The first forms split repeated groups and single facts into their own tables. Higher forms remove facts that depend on other facts. Most working databases stop at a level that is tidy but still easy to read.

## Example

A shop first keeps orders in one table with the customer name and address in every row. After normalization, the address lives only in the customers table, and the orders table holds a customer number that links to it. One move of house now needs one change, not a hundred.

## Common confusion

People often think normalization means cleaning up messy data, such as fixing spelling. Normalization is a stricter idea: it means splitting tables so each fact is stored once. People also mix it up with sorting or ordering data. Sorting changes how rows are shown, while normalization changes how the tables are built.

## Learn more

To see how well planned tables look in real SQL, take {{link:CRS-0032}}.

## Related terms

- {{link:GLS-0061}}
- {{link:GLS-0055}}
- {{link:GLS-0057}}
- {{link:GLS-0058}}
