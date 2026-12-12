---
id: AIT-1024
title: Great Expectations
slug: great-expectations
description: Great Expectations is a free open source Python library for testing data quality with clear rules, suites, checkpoints and readable reports.
category: ai-industry-tools
subcategory: Data Quality
topics: [data-quality, data-testing, python, data-pipelines]
entities: [great-expectations, gx-core, fivetran]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Great Expectations free?"
    a: "Yes. GX Core is free and open source under the Apache 2.0 licence. You run it yourself and pay only for your own compute and storage."
  - q: "Is Great Expectations an AI tool?"
    a: "No. It is a data quality testing library. It helps teams check the data that feeds reports and AI models, but it is not an AI model itself."
  - q: "How do I install Great Expectations?"
    a: "Install it with pip in a Python environment. The official docs use the command pip install great_expectations and list Python 3.10 to 3.14."
  - q: "What is an Expectation in GX?"
    a: "An Expectation is a clear test about your data. One example is a rule that a column must never be empty."
  - q: "What is an Expectation Suite?"
    a: "An Expectation Suite is a group of Expectations for the same data. You run the group together to check a table or a batch of records."
  - q: "What data can Great Expectations check?"
    a: "It can connect to databases, schemas and data files in cloud object storage. The docs also show pandas DataFrames, SQL tables and Spark data."
  - q: "What are Data Docs?"
    a: "Data Docs are readable pages made by GX. They show your Expectation Suites and your validation results in a form people can review."
  - q: "What happened to GX Cloud?"
    a: "GX Cloud was acquired by FICO. Great Expectations said GX Cloud would no longer be publicly available beginning 1 June 2026."
  - q: "Who looks after GX Core now?"
    a: "Fivetran became the steward of the open source community and the GX Core project. GX Core continues as an open source project."
  - q: "Do I need to write code to use Great Expectations?"
    a: "Yes. GX Core is a Python library. You define checks in code and run them in a notebook, a script or a data pipeline."
vendor: Fivetran
officialUrl: https://greatexpectations.io
pricing:
  free: true
  currency: USD
platforms: [python]
factsCheckedOn: 2026-12-12
alternatives: [evidently-ai, deepchecks, cleanlab]
kind: tool
---

## Summary

Great Expectations, often called GX, is a free open source Python library for data quality testing. You write clear rules about what good data should look like. GX then checks your data against those rules and reports what passed and what failed. It is not AI itself. It is a testing tool that helps teams trust the data behind reports, dashboards and AI models. The open source library is called GX Core. The old hosted product, GX Cloud, is no longer publicly available.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Tests data quality with rules written in Python |
| Also called | GX, and GX Core for the open source library |
| Vendor | Open source project stewarded by Fivetran |
| Licence | Apache 2.0 |
| Free | Yes, GX Core is free to use |
| Install | pip install great_expectations |
| Python versions in docs | 3.10 to 3.14 |
| Hosted cloud | GX Cloud ended public availability on 1 June 2026 |
| Official site | https://greatexpectations.io |
| Facts checked on | 12 December 2026 |

## What is Great Expectations?

Great Expectations is a framework for describing data with expressive tests and then checking that the data meets those tests. The official docs call GX Core a Python library for building and running data validation workflows. That plain sentence is the heart of the tool. You state what you expect. GX checks the real data. You get a result you can read and act on.

An Expectation is one verifiable claim about data. It might say that an order id column must be unique. It might say that a price must be above zero. It might say that a status column may only hold a small set of values. A group of Expectations for the same data is an Expectation Suite. Suites let you run many checks together and reuse them on new batches of the same data.

GX works with data in more than one place. The docs show connections to databases, schemas and data files in cloud object storage. They also show work with pandas DataFrames, SQL tables and Spark data. This matters because data quality problems rarely live in one neat file. They appear in tables, files and pipeline outputs.

GX is not an AI model and it does not learn from your data. The rules come from you and your team. That is a strength when you need clear control. It is also a limit. GX will only catch the problems you thought to test for, so the quality of your rules matters as much as the tool.

In 2026 the project changed hands. FICO acquired GX Cloud to use it in the FICO platform. Great Expectations said GX Cloud would no longer be publicly available beginning 1 June 2026. At the same time, Fivetran became the steward of the open source community and the GX Core project. So today, new users should plan around GX Core, the library you run yourself.

## Features

1. **Expectations.** You write clear tests about columns, values, ranges, sets and table shape. Each test states one claim about the data in a form GX can check.
2. **Expectation Suites.** You group related Expectations into a suite for one table or data asset. The suite becomes a reusable contract for that data.
3. **Data connections.** GX connects through a Data Source and a Data Asset. You can point it at a database table, a query result, files or a DataFrame.
4. **Checkpoints.** A Checkpoint runs validations in a production setting. It can run a list of checks with shared settings on a schedule you control.
5. **Actions and alerts.** Checkpoints can pass results to Actions. The docs give email alerts and Slack or Microsoft Teams messages as typical uses.
6. **Data Docs.** GX builds readable documentation from your suites and results. People who do not read code can still see the rules and the latest outcome.

## Use cases

1. Check a daily sales table for missing order ids before a dashboard refresh.
2. Test that prices and quantities stay in a sensible range after each load.
3. Confirm that a customer table has no duplicate email values where they should be unique.
4. Validate files from a partner before they enter your main pipeline.
5. Guard the training data for a model so bad rows are caught early.
6. Check that a status column only contains values your team agreed on.
7. Compare row counts and summary values after a migration to a new system.
8. Give auditors and managers a readable record of the rules and results.

## Best for

1. Data engineers who want data tests that live in code with the pipeline.
2. Analytics teams that need shared rules for important tables.
3. Machine learning teams that want checks on training and scoring data.
4. Teams that prefer a free open source library over a hosted service.

## How to use Great Expectations

1. **Install GX Core.** Use a Python environment and run pip install great_expectations. Then import the library and print the version to confirm the install worked.
2. **Create a Data Context.** The Data Context holds your settings and gives access to your GX objects and results. Every GX workflow starts here.
3. **Connect to your data.** Add a Data Source and a Data Asset for your table, file or DataFrame. Define how GX should take a batch of records for checking.
4. **Write Expectations.** Start with a few rules that matter most, such as no empty key column and values in an allowed set. Group them into an Expectation Suite.
5. **Run and review.** Run a validation or a Checkpoint and read the Validation Results. Fix the data or fix the rule, then run the check again. Share Data Docs with your team.

## How to get the best results

1. Start small. Test the five rules that would hurt most if they broke, then grow the suite over time.
2. Write rules with the people who own the data. A rule nobody understands will be ignored when it fails.
3. Run checks close to where data arrives. Early checks stop bad data from spreading into reports and models.
4. Keep suites in version control with your pipeline code. Review rule changes like you review code changes.
5. Act on failures fast. Route alerts to a place your team reads, and agree who owns each failing check.

## Prompts to try

Use these prompts with a coding assistant to draft GX checks for your own data. Always review the code before you run it.

1. "Write Great Expectations checks for a [table name] table. The key column is [column name] and it must be unique and never empty."
2. "Draft an Expectation Suite for [dataset] where [column name] must stay between [low value] and [high value] and [status column] may only hold [allowed values]."
3. "Explain this failed GX result in plain words and suggest checks for [table name]: [paste result]."
4. "Plan data quality checks for a machine learning dataset with columns [column list]. Group the checks by completeness, range and allowed values."

## Pros and cons

**Pros**

1. Free and open source under the Apache 2.0 licence, with no licence fee for GX Core.
2. Rules are written in Python, so they fit code review and version control.
3. Data Docs make rules and results readable for people outside the data team.
4. It works across tables, files, DataFrames and Spark data.

**Cons**

1. You run and maintain it yourself, since GX Cloud is no longer publicly available.
2. It needs Python skills. There is no simple point and click path in GX Core.
3. Rules only catch problems you thought to test for.
4. A large suite needs care, or alerts become noise that people ignore.

## Pricing

GX Core is free. It is open source under the Apache 2.0 licence, so there is no licence fee to install and use the library. Your real costs are your own compute, storage, scheduling and staff time to write and maintain checks.

GX Cloud was the hosted product from the same team. FICO acquired GX Cloud, and Great Expectations said it would no longer be publicly available beginning 1 June 2026. For that reason, do not plan a new project around buying GX Cloud. If you see old GX Cloud plan pages, treat them as history and confirm the current position on the official site before you rely on them. This page lists no paid starting price for Great Expectations, because the current public path is the free GX Core library.

## Responsible use

Data quality checks can touch sensitive records. Keep access to source data tight, and share Data Docs only with people who need them. Results may show sample values from failed rows, so treat result pages with the same care as the data itself.

Be honest about what a passing check means. It means the data met your rules. It does not prove the data is correct in every way. Keep human review for high stakes decisions, and update rules when the business meaning of a column changes. If you use GX checks before training a model, record which suite ran and when, so results can be traced later.

## Great Expectations vs alternatives

Evidently AI focuses on evaluation and monitoring for machine learning models and data, with reports that help teams spot drift and quality issues. Great Expectations focuses on rules you define and run as tests in your pipeline. Choose Evidently AI when model monitoring is the main need. Choose GX when clear data contracts in code are the main need. Check the official Evidently AI site for current prices.

Deepchecks focuses on testing machine learning models and data, with checks for issues such as data integrity and model behaviour. GX is broader for general data pipelines and tables that may have nothing to do with a model. Check the official Deepchecks site for current prices.

Cleanlab focuses on finding errors in data and labels, which is useful when training data quality limits model quality. GX does not hunt for label errors for you. It runs the rules you write. The two can work together, with Cleanlab helping clean training data and GX guarding data as it moves. Check the official Cleanlab site for current prices.

### Compare at a glance

| Tool | Main focus | Best fit | Price note |
| --- | --- | --- | --- |
| Great Expectations | Data quality rules in Python | Pipeline and table checks | GX Core is free and open source |
| Evidently AI | Model and data evaluation and monitoring | Watching models after release | Check the official site |
| Deepchecks | Testing for models and data | Model quality checks | Check the official site |
| Cleanlab | Finding data and label errors | Cleaning training data | Check the official site |

## Watch: Great Expectations in action

No verified video is listed on this page. For a guided start, use the official GX Core docs at https://docs.greatexpectations.io/docs/core/introduction/try_gx/ and work through the sample data examples there.

## Frequently asked questions

The questions and answers for this page are rendered from the frontmatter above.

## Source

Official site: https://greatexpectations.io and official docs at https://docs.greatexpectations.io/docs/core/introduction/gx_overview . Facts checked on 12 December 2026.
