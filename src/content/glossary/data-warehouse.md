---
id: GLS-0064
title: Data Warehouse
slug: data-warehouse
description: "A data warehouse is a central store built for reports and analysis. Learn how it differs from a working database, and see a simple example."
category: data
topics: [data-warehouse, data, big-data]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Data Warehouse
shortDefinition: "A central store that holds data from many sources for reports and analysis."
related: [etl, data-pipeline, big-data, database]
faq:
  - q: "How is a data warehouse different from a database?"
    a: "A working database serves one app and changes constantly, while a data warehouse gathers copies from many sources and is built for slow, wide questions over past data."
  - q: "Why not run reports straight on the working database?"
    a: "Heavy reports can slow the app for real users, so teams copy the data to a warehouse where reports run safely."
---

## What it means

A data warehouse is a central store that holds data from many sources, built for reports and analysis. It is not the database an app uses to run. It is a copy of the data, reshaped for asking wide questions.

A working database changes all day and serves one app. A data warehouse is filled on a schedule, often by ETL, and it keeps past data so teams can compare this year with last year. Its tables are wide and simple, so a report can read a lot of data fast.

The warehouse is where a business answers questions such as which products sell best in winter, which shops are growing, and which customers stopped buying. The app database would be too busy and too narrow for those questions.

## Example

A shop chain copies sales from every shop into one data warehouse each night. A manager asks which product sold best in December across all shops. The warehouse answers from its wide sales table in seconds, while the shop apps keep serving customers without slowing down.

## Common confusion

People often mix up a data warehouse with a normal database. A normal database serves the live app and handles many small reads and writes, while a warehouse holds copies of data from many sources, shaped for big questions and reports. People also mix it up with a data lake. A lake stores raw data in any shape, while a warehouse stores cleaned data in a planned shape.

## Related terms

- {{link:GLS-0063}}
- {{link:GLS-0066}}
- {{link:GLS-0065}}
- {{link:GLS-0054}}
