---
id: GLS-0066
title: Data Pipeline
slug: data-pipeline
description: "A data pipeline is the set of steps that move data from where it is made to where it is used. Learn the steps, why it matters, and see a simple example."
category: data
topics: [data-pipeline, data, etl]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Data Pipeline
shortDefinition: "The set of steps that move data from its source to where it is used."
related: [etl, data-warehouse, dataset, big-data]
faq:
  - q: "What are the parts of a data pipeline?"
    a: "A pipeline takes data from a source, cleans and reshapes it, and delivers it to a store or a report. Many pipelines also check the data for errors on the way."
  - q: "What breaks a data pipeline?"
    a: "A changed source, a failed step or bad data can stop the flow, so good pipelines log errors and alert the team at once."
---

## What it means

A data pipeline is the set of steps that move data from where it is made to where it is used. It takes data from a source, cleans and reshapes it, and delivers it to a store, a report, or an app.

A pipeline runs on its own, often on a schedule or when new data arrives. Each step does one job: take, clean, check, or deliver. If one step fails, the pipeline logs the error and alerts the team, so bad data does not reach the reports.

Pipelines are the plumbing of data work. Without them, every report would need a person to copy and clean data by hand, which is slow and full of mistakes. With them, fresh data flows to the right place on its own.

## Example

A weather service runs a pipeline every hour. It takes readings from thousands of sensors, drops broken readings, turns the rest into one format, and loads them into a store. The forecast page reads the store and shows the latest weather without anyone touching the data by hand.

## Common confusion

People often use data pipeline and ETL as if they were the same thing. ETL is one pattern a pipeline can follow, but a pipeline can also move data with no transform step at all. People also think a pipeline is a single script. A pipeline is the whole running system, with a schedule, checks, and a store at the end, not one file of code.

## Related terms

- {{link:GLS-0063}}
- {{link:GLS-0064}}
- {{link:GLS-0067}}
- {{link:GLS-0065}}
