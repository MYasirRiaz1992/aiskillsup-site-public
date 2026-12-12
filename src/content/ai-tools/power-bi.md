---
id: AIT-1898
title: Microsoft Power BI
slug: power-bi
description: "Microsoft Power BI turns business data into interactive reports and dashboards. Free is for personal use, sharing needs Pro at $14 per user a month."
category: ai-industry-tools
subcategory: Business Intelligence Platforms
topics: [business intelligence, dashboards, data visualisation]
entities: [microsoft power bi, power bi, microsoft fabric]
priority: P2
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: "Is Microsoft Power BI free?"
    a: "Partly. Power BI Desktop and the free account cost nothing and need no credit card. Free is for building reports for yourself. Microsoft says to upgrade to Pro or Premium to share reports."
  - q: "How much does Power BI Pro cost?"
    a: "The official pricing page shows $14.00 per user a month, paid yearly, before tax. Every person who shares or opens shared content generally needs a paid licence, so costs multiply with headcount."
  - q: "How much is Premium Per User?"
    a: "The official pricing page shows $24.00 per user a month, paid yearly, before tax. It adds larger models up to 100 GB and up to 48 refreshes a day. Viewers of Premium Per User content need that licence too."
  - q: "Can free users view shared reports?"
    a: "Only in limited cases. Free users can view shared content when the workspace sits on Fabric capacity F64 or larger, or on older Premium capacity. Below F64, viewers need Pro or Premium Per User."
  - q: "What happened to Power BI Premium capacity?"
    a: "Microsoft is retiring Premium per capacity P SKUs. New P SKUs are no longer sold, existing subscriptions end at the close of the agreement term, and workspaces should move to Fabric F SKU capacity."
  - q: "How much does Fabric capacity cost?"
    a: "It varies by size, region and billing choice. December 2026 readings put F2 near $263 a month running all month and F64 near $8,410 a month pay as you go, or near $5,003 reserved. Check Azure pricing for your region."
  - q: "Does Copilot come with Pro or Premium Per User?"
    a: "No. Copilot in Power BI needs paid Fabric capacity F2 or higher, or existing Premium capacity P1 or higher, with admin settings on. Trial capacity and free SKUs do not qualify, and Premium Per User alone is not enough."
  - q: "Is Power BI Desktop free for business use?"
    a: "Desktop is a free Windows download for connecting to data, modelling and building reports. Sharing, collaboration and scheduled refresh in the service need paid licences or capacity."
  - q: "What are the main Pro limits?"
    a: "Official pricing readings show a 1 GB model size limit, 8 refreshes a day and 10 GB storage per licence for Pro. Premium Per User raises model size to 100 GB and refreshes to 48 a day."
  - q: "What should I check before buying?"
    a: "Count every viewer, not only report builders. Then check whether Pro for all viewers, Premium Per User, or Fabric capacity F64 and above is cheapest for your headcount, region and refresh needs."
vendor: Microsoft
officialUrl: https://www.microsoft.com/en-us/power-platform/products/power-bi
pricing:
  free: true
  from: 14
  currency: USD
platforms: [web, windows, ios, android]
factsCheckedOn: 2026-12-13
alternatives: [tableau, snowflake, databricks]
kind: tool
---

## Summary

Microsoft Power BI turns business data into interactive reports and dashboards. Desktop and the free account are free for building for yourself. Sharing is where money starts: Pro $14 and Premium Per User $24 per user a month paid yearly, with Fabric capacity costing far more for large audiences.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Business intelligence reports, dashboards and semantic models |
| Vendor | Microsoft |
| Free plan | Yes, Desktop and free account for personal report building |
| Paid plans | Pro $14 and Premium Per User $24 per user a month paid yearly |
| Capacity | Fabric F SKUs replace retiring Premium P SKUs, price varies |
| Copilot | Needs paid Fabric F2 or higher, or existing Premium P1 or higher |
| Platforms | Web service, Windows Desktop, iOS and Android apps |
| Official site | https://www.microsoft.com/en-us/power-platform/products/power-bi |
| Facts checked on | 13 December 2026 |

## What is Microsoft Power BI?

Companies keep answers scattered across spreadsheets, sales systems, finance tools and databases. Power BI connects to those sources, shapes data into a model with clear tables and measures, and presents charts, tables, maps and dashboards. A manager can filter by region or month and see sales, stock or costs change at once.

Power BI Desktop is the free Windows app where analysts connect to data, clean it with Power Query, build relationships and measures, and design reports. The Power BI service is the cloud home where reports are published, refreshed, shared through apps and viewed in a browser or mobile app. Licensing in the service decides who may open what.

Power BI is also the business intelligence layer inside Microsoft Fabric. Per user licences still exist, but shared compute is moving to Fabric capacity, older Premium P SKUs are retiring, and Copilot depends on paid capacity. Read pricing carefully before promising free dashboards.

## Features

1. **Data connections and Power Query.** Connect to spreadsheets, databases and cloud services, then clean, merge and shape tables before modelling.
2. **Semantic models and DAX.** Define relationships and measures once, so every report uses the same sales, margin or headcount definitions.
3. **Interactive reports.** Charts, tables, slicers and drill through pages let readers explore results instead of reading a static export.
4. **Dashboards and apps.** Pin key visuals to dashboards and package reports into apps for a team, department or whole company.
5. **Scheduled refresh and security.** Refresh data on a schedule and use row level security so each region or team sees only its own rows.
6. **Copilot with capacity.** Where paid Fabric or Premium capacity and admin settings allow it, Copilot can help draft report pages, explain measures and summarise insights in plain words.

## Use cases

1. **Sales reporting.** Track revenue, pipeline, targets and product mix by region, seller and month in one shared report.
2. **Finance dashboards.** Follow income, costs, cash and budget variance with definitions agreed by the finance team.
3. **Operations monitoring.** Watch stock, deliveries, defects, waiting times and service levels, then drill into the sites behind a problem.
4. **Marketing results.** Combine campaign spend, leads and sales to see which activity earns its budget.
5. **Human resources reporting.** Monitor headcount, absence, hiring and training while limiting sensitive rows to authorised managers.
6. **Customer service.** Measure ticket volumes, response times and satisfaction by team, channel and issue type.
7. **Executive scorecards.** Give leaders a small set of trusted measures that refresh on schedule instead of a monthly slide hunt.
8. **Embedded analytics.** Developers can place Power BI reports inside their own applications with Power BI Embedded, priced by capacity use.

## Best for

1. **Microsoft centred companies.** Teams already using Microsoft 365, Teams, Excel and Azure will find sign in, sharing and governance familiar.
2. **Analysts who model data.** Power Query, relationships and DAX reward people who want one governed model behind many reports.
3. **Departments with clear measures.** Sales, finance and operations teams gain most when definitions are agreed and refresh is scheduled.
4. **Large viewer audiences with budget.** Fabric capacity F64 and above can let many free users view reports, if the capacity bill makes sense.

## How to use Microsoft Power BI

1. **Start with one question.** Pick a decision the report must support, such as which products miss target, and list the measures needed.
2. **Download Desktop and connect.** Install Power BI Desktop on Windows, connect to a copy of your data and shape it in Power Query.
3. **Build the model.** Create clean tables, relationships and measures. Name measures in plain business words your readers use.
4. **Design for reading.** Put the headline answer first, add slicers for region and date, and test every filter before sharing.
5. **Publish and license viewers.** Publish to a workspace, set refresh and security, then confirm every viewer holds the licence or capacity access required.

## How to get the best results

1. **Agree definitions first.** Revenue, active customer and late delivery must mean one thing across every report, or trust collapses.
2. **Model, do not decorate.** A tidy model with correct relationships beats pretty charts built on messy duplicated tables.
3. **Count viewers before builders.** The licence bill depends on everyone who opens shared content, not only the analyst who made it.
4. **Keep reports focused.** One page should answer one question. Move detail to drill through pages for people who need it.
5. **Check refresh and access.** Test scheduled refresh, row level security and viewer licences with a real colleague account before launch day.

## Prompts to try

These prompts are for a separate AI chatbot or for Copilot where your capacity allows it. Never paste private company data, customer records or passwords into a chatbot. Replace the bracketed parts with general details only.

1. **Measure plan.** "List the measures and tables for a sales dashboard for [industry], with plain definitions for each measure."
2. **DAX help.** "Explain how to write a DAX measure for sales this year compared with last year, step by step for a beginner."
3. **Report layout.** "Suggest a one page layout for an operations dashboard showing stock, late orders and defects by site."
4. **Licence maths.** "Compare Pro licences for [number] viewers with Fabric capacity, and list the questions I should ask Microsoft sales."

## Pros and cons

**Pros:** free Desktop for building, strong modelling with Power Query and DAX, deep Microsoft 365 and Azure links, scheduled refresh, row level security, and a clear path from one analyst to company wide reporting through Fabric.

**Cons:** free cannot share widely, per user costs multiply because viewers usually need licences too, Premium Per User content needs that licence for viewers, Copilot needs paid capacity on top, and capacity pricing is complex and regional.

## Pricing

Power BI is free to build with and paid to share. The official pricing page lists a free account with no credit card required and says to upgrade to Pro or Premium to share reports. Desktop is also free. Colleagues cannot open shared reports for free unless the workspace sits on large enough capacity.

Pro costs $14.00 per user a month, paid yearly, before tax, or $168 a year. Official readings show a 1 GB model limit, 8 refreshes a day and 10 GB storage per licence. The trap is headcount: author and every viewer need Pro or Premium Per User. One hundred viewers cost about $1,400 a month. Check whether Microsoft 365 E5 already includes Pro before buying twice.

Premium Per User costs $24.00 per user a month, paid yearly, before tax. It adds models up to 100 GB and up to 48 refreshes a day. It suits a small group with big models. It does not solve wide sharing, because viewers need Premium Per User too, and it does not unlock Copilot alone.

Capacity is the other route. Microsoft is retiring Premium per capacity P SKUs: new P SKUs are no longer sold, existing subscriptions end at the close of the agreement term, and workspaces should move to Fabric F SKUs. P1 maps to F64. On F64 or larger, free users with the Viewer role can view shared content while creators still need Pro. Below F64, viewers need Pro or Premium Per User. December 2026 readings put F2 near $263 a month running all month, and F64 near $8,410 pay as you go or $5,003 reserved in one US region. Verify in Azure pricing; those are readings, not a quote.

Copilot needs paid Fabric capacity F2 or higher, or existing Premium P1 or higher, with admin settings on. Trial capacity and free SKUs do not qualify, Pro or Premium Per User alone is not enough, and Copilot does not support Premium Per User workspaces. A small team may pay Pro plus small Fabric capacity, while a large audience may need F64 for free viewing. Embedded is separate, with variable pricing; the official page says as little as $1 per hour with no end user licensing in that scenario.

### Price at a glance

| Plan | Price |
| --- | --- |
| Free account and Desktop | $0, build for yourself, upgrade to share |
| Power BI Pro | $14 per user a month paid yearly, before tax |
| Premium Per User | $24 per user a month paid yearly, before tax |
| Fabric capacity F2 | Near $263 a month in December 2026 readings, varies |
| Fabric capacity F64 | Near $8,410 pay as you go or $5,003 reserved in readings |
| Power BI Embedded | Variable, official page says as little as $1 per hour |

Prices checked 13 December 2026 in USD where shown. Microsoft notes page prices are for marketing, may vary by currency, country and region, and the checkout or Azure bill is the price that counts.

## Responsible use

Dashboards can expose salaries, customer records and prices if sharing is careless. Publish to the smallest audience that needs the report, use row level security, and test access with a viewer account. Do not send files with embedded data to people who should only see totals. Check measures against source systems, label refresh time, and verify Copilot summaries against the numbers.

## Microsoft Power BI vs alternatives

**Tableau** is the closest classic rival for visual analysis. Compare viewer licensing and total cost for your audience. Power BI often fits Microsoft centred estates; Tableau may suit teams preferring its visual workflow.

**Snowflake** is mainly a cloud data platform where data is stored and queried. It can feed Power BI rather than replace it. Choose Snowflake for the data layer, then decide which reporting tool sits on top for readers.

**Databricks** is a data and AI platform for engineering, analytics and machine learning workloads. Like Snowflake, it can sit behind Power BI. Compare it when your main need is large scale data processing and model building, not only dashboards.

### Compare at a glance

| Feature | Microsoft Power BI | Tableau | Snowflake | Databricks |
| --- | --- | --- | --- | --- |
| Free plan | Yes, personal building, sharing limited | Check official site | Check official site | Check official site |
| Paid plans from | Pro $14 per user a month paid yearly | Check official site | Check official site | Check official site |
| Best for | Microsoft centred reporting and dashboards | Visual analysis and dashboards | Cloud data storage and queries | Data engineering and AI workloads |
| Main output | Reports, dashboards and semantic models | Dashboards and visual analysis | Tables, queries and data sharing | Pipelines, notebooks and models |

Rival prices change often, so check the official site for each alternative before you decide.

## Watch: Microsoft Power BI in action

No verified video is listed here. Start with the official site at https://www.microsoft.com/en-us/power-platform/products/power-bi and check pricing, licensing and capacity terms there before you buy.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers cover the free plan, pricing, limits and what to check before paying.

## Source

Facts and prices checked 13 December 2026 against the official Microsoft product and pricing pages and Microsoft Learn guidance on Premium capacity retirement and Copilot capacity requirements, including the regional capacity readings noted above. Check again before paying: https://www.microsoft.com/en-us/power-platform/products/power-bi
