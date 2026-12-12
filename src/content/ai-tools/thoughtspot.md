---
id: AIT-1998
title: ThoughtSpot
slug: thoughtspot
description: "ThoughtSpot is a business intelligence platform with search and AI analyst Spotter for company data. Plans start at $25 per user a month."
category: ai-industry-tools
subcategory: Business Intelligence Platforms
topics: [business intelligence, analytics, dashboards, data search]
entities: [thoughtspot, spotter]
priority: P1
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: "Is ThoughtSpot free?"
    a: "Only for developers embedding analytics. Embedded Developer is free for the first year, up to 10 users and 25 million rows."
  - q: "How much does ThoughtSpot cost?"
    a: "Essentials is $25 per user a month billed annually. Pro is $50 per user a month billed annually. Enterprise is custom priced."
  - q: "What is Spotter in ThoughtSpot?"
    a: "Spotter is the AI analyst. Ask a question about company data in plain words and it builds an answer with a chart."
  - q: "Does Essentials include Spotter?"
    a: "No. In the December 2026 pricing readings, Essentials covers dashboards and does not include the Spotter AI analyst."
  - q: "What limits apply to Spotter on Pro?"
    a: "Spotter AI Agents are capped at 25 queries per user a month on Pro. Usage based Pro from $0.10 per credit lifts the cap."
  - q: "Does ThoughtSpot offer a trial?"
    a: "Yes, a 14 day trial appears in the December 2026 readings. Check the official site, because trial terms can change."
  - q: "What data does ThoughtSpot need?"
    a: "A cloud data warehouse and a semantic model your team owns, with clear names, synonyms and correct joins."
  - q: "What happened to ThoughtSpot Sage?"
    a: "Sage was replaced by Spotter in June 2026 in the readings for this page. Older guides may still say Sage."
  - q: "Who should use ThoughtSpot?"
    a: "Teams with clean warehouse data who want business users to ask questions without waiting for an analyst every time."
  - q: "What are the main alternatives to ThoughtSpot?"
    a: "Tableau, Power BI and Looker. Check each official site for current prices before you compare total cost."
vendor: ThoughtSpot
officialUrl: https://www.thoughtspot.com
pricing:
  free: true
  from: 25
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-13
alternatives: [tableau, power-bi, looker]
kind: tool
---

## Summary

ThoughtSpot is a business intelligence platform built around search. A business user types a question about company data and gets a chart back, instead of waiting for an analyst to build a report. Its AI analyst is Spotter. Paid plans start at $25 per user a month billed annually. The free option is narrow. It is for developers embedding analytics, not a team that wants free dashboards.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Search and AI analysis over company data, with dashboards |
| Vendor | ThoughtSpot |
| AI analyst | Spotter, which replaced Sage in June 2026 in the readings |
| Free option | Embedded Developer, free first year, 10 users, 25 million rows |
| Paid plans from | $25 per user a month billed annually |
| Trial | 14 days in the December 2026 readings |
| Platforms | Web |
| Official site | https://www.thoughtspot.com |
| Facts checked on | 13 December 2026 |

## What is ThoughtSpot?

ThoughtSpot is a business intelligence platform for companies that keep data in a cloud data warehouse. The idea is simple. A sales manager or finance lead asks a question in plain words and sees the answer, without filing a request with the data team and waiting days for a chart.

Two parts do the work. First, search over a semantic model. Your data team defines the tables, the joins, the names people use and the synonyms for those names. ThoughtSpot matches a search to that model and builds the query. Second, Spotter, the AI analyst, takes a fuller question and returns an answer with a chart. Sage was replaced by Spotter in June 2026 in the readings, so older articles that praise Sage describe the earlier name. Dashboards cover the fixed numbers a team checks every week.

Ownership is the limit to understand early. ThoughtSpot does not clean your data or guess your business rules. If revenue means three things in three tables, answers will reflect that mess. Accuracy depends on the semantic model, synonyms and joins. A tidy warehouse with a named model owner gets far more from it.

## Features

1. **Search in plain words.** Type the measure, grouping and time period, such as sales by region this quarter. ThoughtSpot matches your words to the model and builds the chart. Ordinary questions do not need SQL.
2. **Spotter AI analyst.** Ask a fuller question and Spotter works through the data to answer it. On Pro, Spotter AI Agents are capped at 25 queries per user a month.
3. **Dashboards.** Pin charts a team checks again and again into one view, for weekly meetings and month end reviews.
4. **Semantic model.** The data team defines tables, joins, names and synonyms once. That model keeps answers consistent, and most setup effort goes here.
5. **Cloud warehouse connection.** ThoughtSpot works over a cloud data warehouse, which stays the source of truth.
6. **Embedded analytics.** Developers can embed analysis in their own product. Embedded Developer is free for the first year, up to 10 users and 25 million rows.

## Use cases

1. **Sales pipeline.** Which regions are behind target this quarter, and which accounts explain the gap?
2. **Marketing review.** Compare spend and signups by channel for the last campaign, without a fresh report request.
3. **Finance variance.** Why did costs rise in one department, checked against month end numbers?
4. **Operations and stock.** Which products are running low in which warehouse before the planning meeting?
5. **Support load.** Which issue types grew fastest this month, and does one product area drive the rise?
6. **Product usage.** How many accounts used a new feature each week since launch, split by plan?
7. **Headcount.** How did headcount change by department, and where have open roles sat longest?
8. **Executive review.** One dashboard for core numbers, then search and Spotter for the rest.

## Best for

1. **Companies with a cloud warehouse.** ThoughtSpot assumes data already sits in a warehouse in decent shape. Search and Spotter then sit on top of it.
2. **Teams with repeat questions.** Sales, finance, marketing and operations teams that ask similar questions weekly stop waiting in the analyst queue.
3. **Data teams wanting one model.** If analysts rebuild the same measures in separate reports, one semantic model is the real prize.
4. **Product teams embedding analytics.** The free first year suits a small team testing customer facing analytics before paying.

## How to use ThoughtSpot

1. **Connect the warehouse.** An admin connects the cloud warehouse and picks tables in scope. Start with one subject area, such as sales.
2. **Build the semantic model.** Set joins, name measures in plain business words and add synonyms. Give this step an owner.
3. **Check known answers.** Ask questions where finance already knows the answer. Fix names, joins and filters until answers match.
4. **Teach users.** Show staff how to search and how to ask Spotter, using questions from their own work.
5. **Pin dashboards.** Put weekly numbers on dashboards, watch common questions and improve the model where answers confuse people.

## How to get the best results

1. **Use plain names.** If the business says bookings and the table says ord_amt, add the plain name and synonyms. Spotter matches words it has been taught.
2. **One definition per measure.** Decide what revenue and churn mean, write it down and use it everywhere. Two definitions mean two answers.
3. **Start narrow.** One clean subject area with trusted answers beats ten messy ones. Expand after users believe the first numbers.
4. **Watch the query cap.** Pro caps Spotter at 25 queries per user a month. Track who hits it before paying for usage.
5. **Treat wrong answers as model bugs.** Check joins, synonyms and filters first. Most bad answers trace back to the model.

## Prompts to try

Four example questions to ask Spotter. Replace the bracketed parts with your own measures.

1. **Explain a change.** "Why did [revenue] change in [region] this quarter? Show the top five drivers." Check drivers against source reports.
2. **Compare groups.** "Compare [signups] by [channel] for the last 90 days. Which channel grew fastest?" Good for marketing reviews.
3. **Find outliers.** "Which [accounts] had the largest drop in [usage] this month, and what plan are they on?" A call list, not just a total.
4. **Check a target.** "Are we on track for the [quarter] [measure] target? Show progress by week and the gap left." Needs the target in the model.

## Pros and cons

**Pros:** business users answer their own questions in plain words, Spotter handles fuller questions than search, dashboards cover weekly numbers, one model keeps definitions consistent, and Embedded Developer is free for a first year of testing.

**Cons:** no general free plan for dashboards, Essentials has no Spotter in the readings, Pro caps Spotter at 25 queries per user a month, annual per user pricing means seat costs multiply, and you need a warehouse plus a model owner. Implementation is not priced in the readings. Ask for that cost in writing.

## Pricing

Prices from the official pricing readings checked 13 December 2026. Paid plans here bill annually, so each per user price is a yearly commitment.

| Plan | Price | Limits and notes |
| --- | --- | --- |
| Embedded Developer | Free first year | 10 users, 25 million rows. Embedding only, not general free business intelligence |
| Essentials | $25 per user a month, annual billing | 5 to 50 users, 25 million rows, dashboards, no Spotter in the readings |
| Pro | $50 per user a month, annual billing | Up to 1,000 users, 250 million rows, Spotter capped at 25 queries per user a month |
| Usage based Pro | From $0.10 per credit | Lifts the Spotter cap. Credit maths is not fully published |
| Enterprise | Custom | Unlimited in the readings, priced by sales |

A 14 day trial appears in the readings. Do the seat maths before it ends. Fifty Pro users at $50 a month billed annually cost $30,000 a year, before warehouse, credits or implementation. Ask how credits are counted and what happens past a row limit.

## Responsible use

Answers are only as trustworthy as the model under them. A confident chart built on a wrong join is still wrong, and it looks more convincing than a spreadsheet error. Check important numbers against finance before acting on pay, pricing, hiring or external reporting.

Control who sees which data. Plain word questions make salary, customer and margin data easier to reach, so set access rules by team and review them when roles change. Keep personal data out of subject areas that do not need it. Spotter explains data. It does not certify it.

## ThoughtSpot vs alternatives

**Tableau** is the rival many data teams know first, with a long history in visual analysis. ThoughtSpot pushes harder on search and plain word questions. Compare both on your own data.

**Power BI** is the natural rival in companies that run on Microsoft tools. ThoughtSpot is more search led and sits over your warehouse. Licences and model ownership usually decide this.

**Looker** also puts a semantic model at the centre. Both reward teams that define measures once. Compare joins, synonyms and access rules, and test Spotter on your hardest questions.

### Compare at a glance

| Feature | ThoughtSpot | Tableau | Power BI | Looker |
| --- | --- | --- | --- | --- |
| Paid plans from | $25 per user a month, annual | Check official site | Check official site | Check official site |
| Free option | Embedded Developer, first year | Check official site | Check official site | Check official site |
| AI analyst | Spotter, Pro and above | Check official site | Check official site | Check official site |
| Query cap | 25 per user a month on Pro | Check official site | Check official site | Check official site |
| Trial | 14 days in the readings | Check official site | Check official site | Check official site |
| Billing | Annual | Check official site | Check official site | Check official site |

Prices checked 13 December 2026. Check the official site before you pay.

## Watch: ThoughtSpot in action

No video is linked here because no video length was verified for this page. Check the official site for current Spotter demos. Ask for a trial on one subject area and judge answers against numbers you trust.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions covering the free option, prices, Spotter, limits, the trial, data needs, Sage and alternatives.

## Source

Facts and prices checked 13 December 2026 against the official site and December 2026 pricing readings. Re-check before you buy: https://www.thoughtspot.com
