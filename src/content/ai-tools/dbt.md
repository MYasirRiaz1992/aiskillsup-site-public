---
id: AIT-1049
title: dbt
slug: dbt
description: "dbt is a data transformation tool that turns warehouse SQL into tested, documented models, with a free Developer plan for one seat."
category: ai-industry-tools
subcategory: Data Transformation
topics: [data transformation, analytics engineering, sql, warehouse]
entities: [dbt, dbt labs]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is dbt free?"
    a: "Yes. The Developer plan is free for one seat and one project, with 3,000 successful models built per month."
  - q: "How much is dbt Starter?"
    a: "Starter costs $100 per user per month, with up to five developer seats and 15,000 successful models built per month."
  - q: "What does dbt do?"
    a: "dbt transforms data inside a warehouse using SQL models, and adds tests, documentation and lineage around them."
  - q: "Is dbt an AI tool?"
    a: "The core tool is SQL transformation, not AI. The platform offers dbt Wizard, an analytics agent, as a paid add on."
  - q: "Do I need to know Python for dbt?"
    a: "Mostly no. Models are SQL with some Jinja templating. Python appears in advanced setups and some adapters."
  - q: "What warehouses does dbt work with?"
    a: "dbt connects to popular cloud data warehouses through adapters. Check the official docs for your warehouse."
  - q: "What are dbt tests?"
    a: "Assertions on your data, such as unique keys, not null columns and accepted values, run as part of a build."
  - q: "What is the semantic layer?"
    a: "A place to define metrics once and query them consistently. It is included on Starter and above."
  - q: "Can dbt run on a schedule?"
    a: "Yes. The hosted platform includes job scheduling and monitoring, with alerts when runs fail."
  - q: "What happens if I pass the free model limit?"
    a: "The free plan caps successful models built at 3,000 a month. Upgrade or reduce builds to keep jobs running."
vendor: dbt Labs
officialUrl: https://www.getdbt.com/
pricing:
  free: true
  from: 100
  currency: USD
platforms: [web, cli, macos, windows, linux]
factsCheckedOn: 2026-12-12
alternatives: [great-expectations, feast, dagster]
kind: tool
---

## Summary

dbt is a tool for transforming data inside your warehouse. Analysts and engineers write SQL select statements as models, and dbt builds them into tables and views in the right order, with tests, documentation and lineage showing how data flows.

The hosted dbt platform has a free Developer plan for one seat, one project and 3,000 successful models built per month, checked on the official pricing page on 12 December 2026. Paid Starter costs $100 per user per month. dbt is not an AI chatbot, though the platform now offers dbt Wizard, an agent for analytics engineering, as a paid add on with trial credit.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Transforms warehouse data with SQL models and tests |
| Vendor | dbt Labs |
| Price | Free Developer plan, Starter $100 a user a month |
| Free limits | One seat, one project, 3,000 models a month |
| Works with | Cloud data warehouses |
| Best first step | Model one clean table from raw data |
| Official site | https://www.getdbt.com/ |
| Facts checked on | 12 December 2026 |

## What is dbt?

dbt sits in the transform step of analytics. Raw data lands in a warehouse from your apps and tools. Instead of hand written scripts that nobody can trace, you write models: SQL files that select from raw tables or other models. dbt works out the dependency order and builds each model as a table, view or incremental update.

Testing is built in. You can assert that a key column is unique and not null, that values fall in an allowed set, or that two tables relate as expected. When a test fails, the run tells you before a dashboard quietly shows wrong numbers. Documentation and lineage graphs show where each column came from and what depends on it.

The hosted platform adds a browser IDE, job scheduling and monitoring, CI checks on GitHub and GitLab, and catalog features on paid plans. A semantic layer on Starter and above defines metrics once so tools query the same definitions. The command line tool remains an option for teams that prefer local development.

## Features

1. **SQL models with dependencies.** Write select statements and reference other models by name. dbt builds the graph and runs models in the correct order.
2. **Data tests.** Check uniqueness, nulls, accepted values and relationships, plus custom tests, so bad data fails loudly instead of silently.
3. **Documentation and lineage.** Generate docs from your project and see lineage graphs that trace tables and columns back to their sources.
4. **Browser IDE and scheduling.** The hosted platform includes an IDE, job scheduling and monitoring, and CI checks on pull requests.
5. **Semantic layer.** On Starter and above, define metrics once and query them consistently across tools through the semantic layer API.
6. **Incremental models.** Build only new or changed rows for large tables, which saves warehouse compute and shortens run times.

## Use cases

1. **Cleaning raw product data.** An analyst turns messy event tables into a tidy sessions model that every dashboard can share.
2. **Building a metrics layer.** A team defines revenue and active users once, so finance and product stop arguing over definitions.
3. **Testing before release.** CI checks run model tests on each pull request, catching broken joins before they reach production tables.
4. **Documenting a warehouse.** New joiners browse lineage and column descriptions instead of asking around for what a table means.
5. **Incremental event tables.** A growing events table updates only with new rows each hour, keeping warehouse bills under control.
6. **Preparing ML features.** Feature tables for a model are built as tested dbt models, with the same definitions in training and scoring.
7. **Auditing a number.** When a KPI looks wrong, lineage shows every model and source behind it, so the fault is found fast.
8. **Standardising finance data.** Monthly close tables build on a schedule with tests that must pass before reports go out.

## Best for

1. **Analytics engineers.** Models, tests and lineage are the core of the job, and dbt is built exactly for that workflow.
2. **Data analysts who write SQL.** You keep writing SQL, while dbt adds ordering, testing and documentation around it.
3. **Small data teams.** The free Developer plan covers one person well, and Starter adds seats and catalog features.
4. **Teams with metric disputes.** A semantic layer gives one definition of each metric for every tool to query.

## How to use dbt

1. **Connect a warehouse.** Create a dbt account or install the command line tool, then connect your warehouse with a dedicated user and role.
2. **Declare your sources.** List raw tables as sources so lineage starts at the true origin and freshness checks can watch them.
3. **Write a first model.** Create a SQL model that cleans one raw table. Reference sources and models by name, not hard coded paths.
4. **Add tests and descriptions.** Assert key columns are unique and not null, and describe columns in plain words for the next reader.
5. **Schedule the job.** Run models on a timetable in the hosted platform, with alerts when a run or test fails.

## How to get the best results

1. **Model in layers.** Stage raw data first, then build intermediate logic, then final marts. Layers keep each model simple to test.
2. **Test what matters.** Unique and not null tests on keys catch most silent breakage. Add relationship tests where joins must hold.
3. **Name things clearly.** Consistent model and column names make lineage readable and reviews faster for the whole team.
4. **Use incremental builds wisely.** Large append only tables suit incremental models. Confirm the logic on a full refresh before trusting it.
5. **Review models like code.** Pull requests, CI checks and small diffs keep transformations safe as the project grows.

## Prompts to try

These four prompts are ready to paste into an AI assistant. Replace the bracketed parts with your own details.

1. **Draft a model.** "Write a dbt model that cleans this raw orders table and dedupes by order id: [paste schema]." Good for a first model.
2. **Suggest tests.** "Suggest dbt tests for a payments model with these columns: [paste columns]." Good before a model ships.
3. **Explain lineage.** "Explain how to trace a wrong KPI back through dbt lineage to its source." Good during an audit.
4. **Plan layers.** "Plan staging, intermediate and mart models for subscription revenue data." Good at project start.

## Pros and cons

**Pros:** SQL first workflow analysts already know, built in tests and lineage, a genuinely useful free plan for one developer, and scheduling and CI in the hosted platform. Metric definitions can live in one place.

**Cons:** Starter jumps to $100 per user per month, the free plan allows one seat and one project, and warehouse compute still costs money. Teams must learn modelling discipline to get full value.

## Pricing

The Developer plan is free, with one developer seat, one project and 3,000 successful models built per month. It includes the browser IDE, multi factor authentication, job scheduling and monitoring, and CI checks, per the official pricing page checked 12 December 2026.

Starter costs $100 per user per month for up to five developer seats, 15,000 successful models built per month, 5,000 queried metrics per month and one project, adding catalog lineage, the semantic layer and API access. Enterprise and Enterprise+ use custom pricing with larger allowances and governance features. Add ons such as dbt State and dbt Wizard are billed by use, with trials and some free monthly usage.

## Responsible use

Give dbt a warehouse role with only the access it needs, and keep credentials out of model files. Tests protect against bad data, but they only check what you assert, so review important models by hand. Be careful with personal data in models and docs, and control who can see lineage and column descriptions.

## dbt vs alternatives

**Great Expectations.** Great Expectations focuses on data quality tests and validation. dbt transforms data and includes tests around its models.

**Feast.** Feast is a feature store for serving ML features consistently. dbt can build the feature tables that Feast then serves.

**Dagster.** Dagster orchestrates pipelines and assets across systems. dbt handles SQL transformation inside the warehouse, often run by an orchestrator.

### Compare at a glance

| Feature | dbt | Great Expectations | Feast | Dagster |
| --- | --- | --- | --- | --- |
| Free plan | Yes, one seat Developer | Yes, open source | Yes, open source | Yes, open source |
| Paid plans from | $100 a user a month Starter | Check official site | Check official site | Check official site |
| Main job | SQL transformation and tests | Data quality validation | ML feature store | Pipeline orchestration |
| Language | SQL and Jinja | Python | Python | Python |
| Runs where | Warehouse plus hosted platform | Your environment | Your infrastructure | Self hosted or cloud |

Prices checked 12 December 2026. Check the official site before you pay, because prices change.

## Watch: dbt in action

dbt Labs publishes documentation and learning material on its official site. Start with the getting started guide, then build one model with tests before scaling up. No video length was verified for this page, so no video is embedded here.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers covering price, free use, main features, limits and safe use.

## Source

Facts and prices checked 12 December 2026 on the official dbt pricing page: https://www.getdbt.com/pricing
