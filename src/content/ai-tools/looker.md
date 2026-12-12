---
id: AIT-1973
title: Looker
slug: looker
description: "Looker is Google Cloud business intelligence with a LookML semantic layer for governed metrics. Annual editions are quote only, with no free plan."
category: ai-industry-tools
subcategory: Business Intelligence Platforms
topics: [business intelligence, semantic layer, dashboards, data analytics, embedded analytics]
entities: [looker, google cloud, lookml, bigquery, data studio]
priority: P1
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: "Is Looker free?"
    a: "No. Looker is paid and sold on an annual contract through sales. Data Studio, called Looker Studio until April 2026, is a separate free product. Its free tier is not a Looker free plan."
  - q: "How much does Looker cost?"
    a: "Google publishes no dollar price for the platform editions. Standard, Enterprise and Embed are call sales, so price comes from a quote. Third party estimates vary widely. Check the official site."
  - q: "What is LookML?"
    a: "LookML is the modelling language for defining metrics, dimensions, joins and rules once, in code. Every dashboard and question then uses the same governed definitions."
  - q: "Looker or Data Studio?"
    a: "Looker is the enterprise platform with LookML, governed exploration, embedding and an API. Data Studio is a separate free report builder. Data Studio Pro costs 9 dollars per user per project per month."
  - q: "Does Looker work only with BigQuery?"
    a: "No. It fits BigQuery closely but connects to other warehouses and databases too. Queries run in the warehouse, so warehouse query costs are extra."
  - q: "What are the Looker editions?"
    a: "Standard, Enterprise and Embed, on an annual contract. Standard suits smaller internal teams, Enterprise larger internal use, and Embed analytics inside your own product. Confirm limits with sales."
  - q: "What is Conversational Analytics?"
    a: "Plain language questions turned by Gemini into governed Looker queries. Promotional access runs to 31 January 2027. From 1 February 2027, usage above the included token pool costs 3 dollars per million input tokens and 20 dollars per million output tokens."
  - q: "Who should use Looker?"
    a: "Teams that need one trusted definition per metric and have data engineers to own the LookML model. It is overkill for small teams needing a few simple reports."
  - q: "Can Looker embed dashboards?"
    a: "Yes. Embedding is a core use and the Embed edition targets customer facing analytics. Check user counts and API limits in your quote, as they differ by edition."
  - q: "Looker or Tableau or Power BI?"
    a: "Pick Looker for governed definitions, Tableau for visual exploration, and Power BI for a Microsoft based company. Check the official site for each rival before comparing prices."
vendor: Google Cloud
officialUrl: https://cloud.google.com/looker
pricing:
  free: false
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-13
alternatives: [tableau, power-bi, qlik]
kind: tool
---

## Summary

Looker is the business intelligence platform from Google Cloud. Its centre is LookML, a semantic layer where a data team defines each metric once. Every dashboard, report and plain language question then uses that same definition. It suits companies where teams argue about whose revenue number is right. It is sold on an annual contract by quote, with no free plan and no published dollar price for the platform editions. It is not the free Data Studio report builder.

## Key facts

| Item | Detail |
|---|---|
| What it does | Governed business intelligence, dashboards, exploration and embedded analytics |
| Vendor | Google Cloud |
| Semantic layer | LookML, written and reviewed like code |
| Editions | Standard, Enterprise and Embed, annual contract, call sales |
| Free plan | No. Data Studio is a separate free product |
| Published platform price | None. Quote only |
| Data Studio Pro | 9 dollars per user per project per month, separate product |
| Extra costs | Warehouse queries, plus AI token overage from 1 February 2027 |
| Platforms | Web |
| Official site | https://cloud.google.com/looker |
| Facts checked on | 13 December 2026 |

## What is Looker?

Looker sits between your warehouse and the people asking questions. It connects to a warehouse or database, sends queries to it, and shows dashboards, charts and saved reports. The warehouse does the computing, so warehouse query costs sit on top of the contract.

The semantic layer sets it apart. In many tools each author writes their own logic, so one dashboard counts revenue before refunds and another after. Numbers disagree and meetings become arguments about definitions.

LookML stops that. A data engineer defines tables, joins, dimensions and measures in code, giving revenue, active customer and churn one definition each. Users explore governed fields instead of raw tables. Change a definition in one place, review it, and every report follows.

That model has a cost. Someone skilled must maintain LookML. A small team with simple questions will get value faster from a lighter report builder.

> **Note:** Do not confuse Looker with Data Studio. Google called Data Studio by the name Looker Studio until April 2026, then renamed it back. Data Studio is free, and Data Studio Pro costs 9 dollars per user per project per month. None of that makes Looker free.

## Features

1. **LookML semantic layer.** Metrics, dimensions, joins and rules defined once in code, so teams stop publishing rival versions of the same number.
2. **Governed exploration.** Users build questions from approved fields, filtering and drilling into rows without writing SQL or touching raw tables.
3. **Dashboards and saved reports.** Shared dashboards, scheduled deliveries and alerts, all drawing on the same model so totals agree.
4. **Conversational Analytics.** Plain language questions that Gemini turns into governed queries grounded in LookML. Quality still depends on the model.
5. **Embedding and API access.** Dashboards inside other applications, plus an API for queries and content management. The Embed edition targets customer facing analytics.
6. **Access control.** Rules for who can see which models, fields and rows, vital when finance, sales and outside customers share one platform.

## Use cases

1. **One revenue number.** Finance defines revenue and refunds once. Sales, marketing and leadership dashboards all read that definition.
2. **Product analytics.** Active user, session and conversion defined once, so experiments are measured the same way by every team.
3. **Customer facing analytics.** A software company embeds dashboards so each customer sees only its own usage and billing data.
4. **Operations monitoring.** Orders, delivery times, stock and support queues on governed dashboards, with alerts at agreed thresholds.
5. **Marketing measurement.** Campaign spend joined to pipeline and revenue, explored through approved fields with stable definitions.
6. **Finance reporting.** Month end views from modelled measures, with a code audit trail when definitions change.
7. **Manager self service.** Plain language questions or governed Explores instead of a ticket for every small question.
8. **Partner data products.** Controlled dashboards for partners or franchise owners, each seeing only permitted rows.

## Best for

1. **Companies with metric arguments.** One governed definition per measure is the main reason to buy Looker.
2. **Teams with data engineers.** Looker needs owners for the model, warehouse and access rules.
3. **Google Cloud and BigQuery users.** A natural fit, though other warehouses and databases connect too.
4. **Products needing embedded analytics.** The Embed edition, API and row level control suit customer facing reporting.

## How to use Looker

1. **Agree the metrics first.** List the measures the business argues about, with an owner and plain English definition each.
2. **Connect the warehouse.** Link BigQuery or another warehouse with proper service accounts. Queries bill to the warehouse.
3. **Build the LookML model.** Define views, joins, dimensions and measures for one subject area at a time, starting where arguments hurt most.
4. **Review like code.** Test model changes before production. A wrong join can inflate every total on the platform.
5. **Publish Explores and dashboards.** Governed Explores for user questions, plus a small set of trusted leadership dashboards.

## How to get the best results

1. **Keep the model small at first.** Model core tables well. A huge model with weak definitions helps nobody.
2. **Name fields for business users.** If users cannot tell two revenue fields apart, they will pick the wrong one.
3. **Test totals against finance.** Reconcile measures with a trusted source before launch and publish the checks.
4. **Watch warehouse costs.** Heavy dashboards raise the warehouse bill. Use caching and sensible refresh schedules.
5. **Govern AI answers too.** Conversational Analytics is only as good as LookML and field descriptions. Test common questions.

## Prompts to try

For Conversational Analytics once a governed model exists. Replace the bracketed parts with your measures and dates.

1. **Weekly revenue check.** "Show total revenue by week for [the last 12 weeks], split by [region], and flag any week down more than [10 percent]."
2. **Customer change.** "How many active customers in [March] versus [February]? Break the change down by [plan type]."
3. **Support load.** "Show open tickets by [priority] and [team] today, and list the ten oldest."
4. **Campaign return.** "For campaigns in [the last quarter], show spend, new customers and revenue, sorted by revenue."

## Pros and cons

**Pros:** one governed definition per metric, a reviewable code based semantic layer, strong embedding and API options, field and row level access control, and a natural Google Cloud fit.

**Cons:** no free plan and no published platform price, so budgeting needs a sales quote. It needs data engineers, making it slow and costly for small teams. Warehouse queries cost extra. The Looker, Looker Studio and Data Studio name history still confuses buyers.

## Pricing

Pricing checked 13 December 2026. Google sells Standard, Enterprise and Embed on an annual contract, showing call sales instead of a dollar price. This page asserts no third party estimate, because published estimates vary widely. Get the full quote in writing, including licence types, API limits, support and renewal terms.

| Edition or item | Price | Notes |
|---|---|---|
| Standard | Quote only, annual contract | Smaller internal teams |
| Enterprise | Quote only, annual contract | Larger internal analytics, stronger controls |
| Embed | Quote only, annual contract | Analytics inside your own product |
| Data Studio | Free | Separate report builder, formerly Looker Studio |
| Data Studio Pro | 9 dollars per user per project per month | Separate product, not a Looker plan |
| Warehouse queries | Extra | Queries run in your warehouse, such as BigQuery |
| Conversational Analytics overage | 3 dollars per million input tokens, 20 dollars per million output tokens | Above the included pool, from 1 February 2027 |

Two extra costs matter. Warehouse queries bill to your warehouse, so busy use raises that bill. Promotional Conversational Analytics access runs to 31 January 2027, then usage above the included token pool bills at the rates above. Confirm your pool with Google.

Free Data Studio is not a Looker trial or free plan. Budget for both products separately if your team uses both.

## Responsible use

> **Note:** A governed model can still be wrong. A bad join or a definition that excludes refunds will repeat in every dashboard and AI answer. Review, test and reconcile before people act.

Control access by role, field and row. Keep personal data out of dashboards that do not need it. For finance, health, legal or safety decisions, treat a dashboard as evidence, not the decision.

## Looker vs alternatives

**Tableau** suits analysts who live in charts. Looker is stronger when governed definitions in code matter most. Check the official site for Tableau plans.

**Power BI** fits Microsoft based companies. Looker fits Google Cloud data platforms better. Check the official site for Power BI plans.

**Qlik** offers free associative exploration. Looker guides users through governed fields. Choose by freedom versus control. Check the official site for Qlik plans.

### Compare at a glance

| Item | Looker | Tableau | Power BI | Qlik |
|---|---|---|---|---|
| Main strength | Governed metrics in LookML | Visual exploration | Microsoft ecosystem fit | Associative exploration |
| Free plan | No | Check official site | Check official site | Check official site |
| Platform price | Quote only, annual | Check official site | Check official site | Check official site |
| Best for | Teams with data engineers | Analysts exploring visually | Microsoft based companies | Free exploration |
| Embedded analytics | Yes, Embed edition | Check official site | Check official site | Check official site |

Check the official site for each product before you pay or sign.

## Watch: Looker in action

One video, checked 13 December 2026:

1. **New Way Now: Kohl's turns data analysis into active conversation with Gemini Enterprise** (YouTube). Conversational questions over governed Looker data. [Watch on YouTube](https://www.youtube.com/watch?v=anNPjezJoyQ)

## Frequently asked questions

Rendered from the frontmatter. Ten questions covering pricing, LookML, Data Studio, editions, token billing and rivals.

## Source

Facts checked 13 December 2026 against official Google Cloud Looker pages, including call sales editions, the April 2026 rename of Looker Studio back to Data Studio, Data Studio Pro pricing, and Conversational Analytics overage from 1 February 2027. Re-check before you buy: https://cloud.google.com/looker
