---
id: GLS-0056
title: NoSQL
slug: nosql
description: "NoSQL is a family of databases that store data without fixed tables. Learn when NoSQL fits, how it differs from SQL, and see a simple example."
category: data
topics: [nosql, data, database]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: NoSQL
shortDefinition: "A database that stores data in flexible formats instead of fixed tables."
related: [database, relational-database, schema, dataset]
faq:
  - q: "What does NoSQL mean?"
    a: "NoSQL means not only SQL. It is a name for databases that do not force data into fixed tables, such as document and key value stores."
  - q: "When is NoSQL a better choice than a relational database?"
    a: "NoSQL fits when the data has no fixed shape, changes often, or must grow very fast, such as a feed of posts or sensor readings."
---

## What it means

NoSQL is a name for databases that do not force data into fixed tables. The name means not only SQL. Instead of rows and columns, a NoSQL database may store documents, key value pairs, graphs, or wide columns.

The point is flexibility. A document store can hold a user profile with a name, a list of interests, and a photo link, all in one document, even if the next profile has different fields. A relational table would need a fixed column for every field, even the empty ones.

NoSQL databases also grow by adding more machines, which suits apps with huge amounts of data or sudden growth. The trade is that they give up some of the strict checks of a relational database, so the app must take more care with the data itself.

## Example

A social app stores each post as one document with the text, the author, the time, and a list of likes. Some posts have a photo link and some do not, and the database accepts both shapes. When the app grows, the team adds more machines to hold the new documents.

## Common confusion

People often read NoSQL as no SQL at all. It really means not only SQL, and some NoSQL databases still accept a query language. People also treat NoSQL as one product. It is a family of different designs, such as document stores and key value stores, and each one fits a different job.

## Related terms

- {{link:GLS-0054}}
- {{link:GLS-0055}}
- {{link:GLS-0061}}
- {{link:GLS-0067}}
