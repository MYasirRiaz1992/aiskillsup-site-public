---
id: GLS-0063
title: ETL
slug: etl
description: "ETL stands for Extract, Transform, Load: moving data from one place to another. Learn each step, why teams use it, and see a simple example."
category: data
topics: [etl, data, data-warehouse]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: ETL
shortDefinition: "The three steps that move data from a source, clean it, and load it somewhere new."
related: [data-warehouse, data-pipeline, dataset, database]
faq:
  - q: "What does each letter in ETL stand for?"
    a: "Extract takes data out of a source, Transform cleans and reshapes it, and Load puts it into its new home, such as a data warehouse."
  - q: "How is ETL different from a data pipeline?"
    a: "ETL is one pattern of moving data in three steps, while a data pipeline is the wider system that can move data in many ways, including live streams."
---

## What it means

ETL stands for Extract, Transform, Load. It is the three step pattern for moving data from where it is made to where it is used.

Extract takes data out of a source, such as a shop database or a spreadsheet. Transform cleans it and reshapes it: it fixes dates, drops bad rows, joins tables, and renames columns so the data matches the new home. Load puts the clean data into its new place, such as a data warehouse.

Teams run ETL on a schedule, often every night. The reports the next morning then read clean, ready data instead of raw data from many systems. If a step fails, the team is alerted and the old data stays in place until the problem is fixed.

## Example

A shop runs ETL every night. It extracts the day orders from the shop database, transforms them by turning prices into one currency and dropping test orders, then loads them into the data warehouse. The morning sales report reads the warehouse, not the live shop database.

## Common confusion

People often use ETL to mean any move of data from one place to another. ETL is one kind of move, with three steps: extract, transform, and load. A simple copy of data with no changes is not ETL, because nothing is transformed. People also mix up ETL with a data pipeline, but ETL is the pattern, while a pipeline is the running system that carries it out again and again.

## Related terms

- {{link:GLS-0064}}
- {{link:GLS-0066}}
- {{link:GLS-0067}}
- {{link:GLS-0054}}
