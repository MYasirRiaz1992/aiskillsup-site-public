---
id: AIT-0179
title: Tableau Pulse
slug: tableau-pulse
description: "Tableau Pulse is Salesforce's AI metric watcher for Tableau Cloud. It spots changes in your KPIs and sends digests to Slack, email and mobile."
category: ai-productivity-tools
subcategory: ""
topics: [analytics, metrics, business-intelligence]
entities: [tableau-pulse, tableau]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: Is Tableau Pulse free?
    a: "No. Pulse has no separate price and no free plan. It is included with paid Tableau Cloud editions, which start at $15 per user per month billed annually."
  - q: How much does Tableau Pulse cost?
    a: "You pay for Tableau Cloud, not for Pulse itself. Standard starts at $15 per user per month billed annually, Enterprise at $35, and Cloud+ is quoted by sales."
  - q: Do I need a Creator license to use Pulse?
    a: "Every Tableau Cloud deployment needs at least one Creator license. Viewers and Explorers can follow metrics and receive digests, but only Creators define metrics."
  - q: What does Tableau Pulse actually do?
    a: "It watches the metrics you follow, detects changes that matter, and sends a short plain-language summary with charts to Slack, email, Teams or mobile."
  - q: Does Pulse work with Tableau Server?
    a: "No. Pulse is a Tableau Cloud feature. Tableau Server plans do not include it, so on-premises teams cannot use Pulse."
  - q: How often does Pulse check my metrics?
    a: "Pulse checks for new insights every 24 hours and sends digests daily, weekly or monthly, depending on what each user chooses in their preferences."
  - q: What is Tableau Agent in Pulse?
    a: "Tableau Agent is the conversational AI inside Tableau. In Pulse it answers follow-up questions about a metric. The full agent experience needs Tableau+."
  - q: Can Pulse send alerts to Slack?
    a: "Yes. Digests and alerts can go to Slack, Microsoft Teams, email and the Tableau Mobile app, as well as the Pulse home page in the browser."
  - q: What data does Pulse need?
    a: "A Creator builds metric definitions on a single published data source in Tableau Cloud, choosing one measure and one time dimension, plus filters."
  - q: Is my data used to train AI models?
    a: "Tableau says customer data is not used to train its AI models. Pulse insights are computed from your own data under your Tableau Cloud agreement."
vendor: Tableau
officialUrl: https://www.tableau.com/products/tableau-pulse
pricing:
  free: false
  from: 15
  currency: USD
platforms: [web, ios, android]
factsCheckedOn: 2026-12-06
alternatives: [hex, deepnote, rows]
kind: tool
---

## Summary

Tableau Pulse is Salesforce's AI analytics tool for Tableau Cloud. It watches the metrics you choose, sends a plain-language digest to Slack, email or mobile when a number moves, and answers follow-up questions in chat. You never open a dashboard. It is included with Tableau Cloud from $15 per user per month, billed annually, with no free plan.

## Key facts

| | |
|---|---|
| What it does | Watches KPIs and sends AI-written insight digests |
| Vendor | Tableau, part of Salesforce |
| Free plan | No, included with paid Tableau Cloud only |
| Paid plans from | $15 per user per month, billed annually (Standard) |
| User roles | Viewer $15, Explorer $42, Creator $75 per user per month, billed annually |
| Platforms | Web, iOS, Android (Tableau Mobile) |
| Official site | https://www.tableau.com/products/tableau-pulse |
| Facts checked on | 6 December 2026 |

## What is Tableau Pulse?

Tableau Pulse is a reimagined data experience for people who do not spend their days inside dashboards. It launched for Tableau Cloud customers in February 2024. A data analyst or Creator defines a metric once, on a published data source, and Pulse takes over from there. It watches that metric, runs statistical checks, and tells each follower what changed and why it matters, in plain words.

Pulse uses deterministic statistics first: period-over-period change, unexpected values, trend changes, outliers, and top drivers and detractors. A language model then writes the summary, so the digest reads like a short note from an analyst, not a table of numbers. Each user follows their own metrics and gets their own digest, with row-level security respected, so a manager sees only the data they are allowed to see.

Pulse is not a dashboard builder and it is not a chatbot you can ask anything. It is a monitoring layer on top of Tableau Cloud. If you want to explore data freely, you still use Tableau Desktop or web authoring. If you want to know, without asking, when revenue dips or a region surges, that is Pulse.

> **Tip:** Follow five metrics at most when you start. A digest with five focused numbers gets read every morning. A digest with fifty metrics gets ignored, and Pulse works best when the signal stays loud.

## Features

1. **Metric definitions.** A Creator defines a metric on one published data source: one measure, one time dimension, and filters. The same metric can feed dashboards, digests and alerts.
2. **Insight detection.** Pulse runs statistical models that spot trend changes, unexpected values, outliers and the drivers behind a move, without anyone writing a query.
3. **AI-written summaries.** A language model turns the detected insights into a short plain-language summary, with charts, so a non-analyst can understand the change in seconds.
4. **Personal digests.** Each user gets a digest of the metrics they follow, daily, weekly or monthly, in email, Slack, Teams or the Tableau Mobile app.
5. **Metric alerts.** Pulse checks for new insights every 24 hours and can alert followers when a metric moves past a threshold or behaves unexpectedly.
6. **Ask questions.** Tableau Agent in Pulse answers follow-up questions about a metric, with correlated metrics and forecasts on higher tiers.

## Use cases

1. **Morning KPI check.** A sales director follows revenue, pipeline and win rate, and reads one digest with coffee instead of opening six dashboards.
2. **Regional performance watch.** A retail manager follows sales by region, and Pulse flags the one store whose numbers moved, with the likely driver named.
3. **Finance month-end.** A finance lead follows monthly spend against budget, and Pulse highlights the cost lines that drifted before the month closes.
4. **Marketing campaign tracking.** A marketer follows signups and cost per lead daily, and gets an alert the morning a campaign underperforms.
5. **Operations monitoring.** An operations manager follows delivery times and defect rates, and Pulse spots the outlier shift before customers complain.
6. **Executive briefing.** A CEO follows five company metrics and gets a weekly digest in plain language, with no dashboard skills needed.
7. **Product usage tracking.** A product manager follows active users and feature adoption, and Pulse calls out the feature whose usage jumped after a release.
8. **Support load watch.** A support lead follows ticket volume and resolution time, and Pulse flags a spike in one category with its top driver.

## Best for

1. **Executives and managers.** People who need the numbers but will never build a dashboard. Pulse brings the insight to them.
2. **Tableau Cloud teams.** Organisations already on Tableau Cloud get Pulse inside the editions they pay for, with no extra product to buy.
3. **Sales and operations leads.** Anyone who watches the same handful of numbers every day and wants to be told when one of them moves.
4. **Analysts who serve many stakeholders.** One metric definition serves every follower, so analysts stop writing the same weekly report for ten people.

## How to use Tableau Pulse

1. **Get Tableau Cloud.** Pulse needs Tableau Cloud. Make sure your site has it enabled, and that you have at least one Creator license in the deployment.
2. **Publish a data source.** Connect your data and publish a governed data source in Tableau Cloud. Pulse metrics are built on published sources only.
3. **Define a metric.** As a Creator, open Pulse, pick the data source, choose one measure and one time dimension, add filters, and save the metric definition.
4. **Follow the metrics you care about.** Each user follows the metrics that matter to them. Set digest preferences: channel, daily, weekly or monthly.
5. **Read the digest and ask questions.** When a digest arrives, read the summary, open the metric to see the chart, and ask Tableau Agent a follow-up question if you want more detail.

## How to get the best results

1. **Define metrics on clean, governed data.** Pulse is only as good as its source. Build the metric on a published, trusted data source, not on a one-off spreadsheet upload.
2. **Name metrics the way people talk.** "Weekly revenue" beats "SUM([Sales]) by [Order Date]". People follow metrics they recognise at a glance.
3. **Set favourable and unfavourable directions.** Tell Pulse whether up is good or bad for each metric. A cost going up and revenue going up are not the same kind of news.
4. **Keep the followed list short.** Five to ten metrics per person is the sweet spot. More than that and the digest becomes noise people stop reading.
5. **Act on the alert, then check the driver.** When Pulse flags a driver, open the metric and verify it before you act. The summary points at the cause, but a human still owns the decision.

## Prompts to try

These three prompts work with Tableau Agent in Pulse, where it is available. Adjust the bracketed parts to your own metrics.

1. **Explain the change.** "Why did [metric name] change last week compared with the previous week, and which segment drove the move?" Good for turning a digest alert into an explanation you can share.
2. **Compare two metrics.** "How does [metric A] relate to [metric B] over the last three months, and is the link getting stronger or weaker?" Good for checking whether two numbers move together.
3. **Check the goal.** "Are we on track against our [goal name] target for this quarter, and what would need to change to hit it?" Good for a quick status check before a meeting.

## Pros and cons

**Pros:** insights arrive without opening a dashboard; plain-language summaries non-analysts can read; respects row-level security, so each person sees only their data; digests work in Slack, Teams, email and mobile; one metric definition serves every follower.

**Cons:** no free plan and no standalone purchase, you pay for Tableau Cloud; Pulse does not work on Tableau Server; the full agent experience, including Tableau Agent in Pulse, needs the Tableau+ tier at custom pricing; it watches metrics you define, so it cannot answer questions outside those metrics; all Tableau products need an annual contract, billed annually.

## Pricing

Pulse is not sold separately. You pay for Tableau Cloud, and Pulse comes with it. Prices checked 6 December 2026 on tableau.com/pricing.

- **Tableau Standard, from $15 per user per month, billed annually.** Includes Tableau Desktop, Prep Builder, Tableau Data Apps and Tableau Pulse.
- **Tableau Enterprise, from $35 per user per month, billed annually.** Adds Advanced Management, Data Management, 10 sites and eLearning.
- **Tableau Cloud+, contact sales.** Adds Tableau Studio, Tableau Agent and Tableau Knowledge, Premier Success, up to 200 sites and Release Preview.
- **Tableau+ Bundle, contact sales.** Tableau Cloud+ plus Tableau Next.

User roles are priced separately within an edition: Viewer $15, Explorer $42 and Creator $75 per user per month, billed annually. Every deployment needs at least one Creator, because only Creators define metrics. There is a Tableau Cloud trial that includes Pulse. Tableau Desktop Free Edition is free for local analysis, but it does not include Pulse, because Pulse needs the cloud.

### Price per user at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of Tableau Cloud role prices: Viewer 15 dollars, Explorer 42 dollars, Creator 75 dollars per user per month billed annually">
<title>Tableau Cloud role prices</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">Viewer</text>
<rect x="70" y="10" width="60" height="18" fill="#2563eb" />
<text x="136" y="22" font-size="14" fill="#0f1e3d">$15</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">Explorer</text>
<rect x="70" y="50" width="168" height="18" fill="#2563eb" />
<text x="244" y="62" font-size="14" fill="#0f1e3d">$42</text>
<text x="0" y="102" font-size="14" fill="#0f1e3d">Creator</text>
<rect x="70" y="90" width="300" height="18" fill="#7c3aed" />
<text x="376" y="102" font-size="14" fill="#0f1e3d">$75</text>
<text x="0" y="170" font-size="12" fill="#64748b">Per user per month, billed annually, checked 6 December 2026. Pulse is included; edition prices start at $15.</text>
</svg>

## Responsible use

> **Note:** Pulse summaries are written by an AI model from statistical detections. Treat them as a starting point, not a verdict. Check the underlying metric before you report a number to a client or a board.

Do not use Pulse digests as your only source for a financial report or a contractual claim. Verify the metric, the time range and the filters first. Remember that each follower sees data under their own permissions, so two people can legitimately see different numbers for the same metric. Do not share screenshots of a digest outside your organisation without checking who is allowed to see that data.

## Tableau Pulse vs alternatives

**Hex** is a workspace for analysts who write SQL and Python. It is better when the work starts with a question and ends with a published data app. Pulse is better when the metric is already defined and the audience just needs to be told when it moves.

**Deepnote** is a collaborative notebook for data science teams. It is better for exploration, modelling and shared analysis in code. Pulse is better for executives who will never open a notebook and need the answer pushed to them.

**Rows** is an AI spreadsheet that pulls live business data into a grid. It is better for a small team that lives in spreadsheets and wants AI formulas and automations. Pulse is better for an organisation already running Tableau Cloud at scale.

### Compare at a glance

| | Tableau Pulse | Hex | Deepnote | Rows |
|---|---|---|---|---|
| Free plan | No, trial only | Yes, Community | Yes | Yes |
| Paid plans from | $15 per user per month, billed annually | $36 per editor per month | $39 per editor per month, billed yearly | $8 per user per month |
| Best for | Executives watching KPIs | Data teams in SQL and Python | Data science notebooks | Live data in spreadsheets |
| AI assistant | Tableau Agent | Hex agent | Deepnote AI agent | AI Analyst |
| Live data connections | Tableau Cloud sources | Warehouses and files | Databases and warehouses | 50 plus business tools |
| Publish and share | Digests to Slack, email, mobile | Published data apps | Shared notebooks and apps | Published dashboards |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: Tableau Pulse in action

Two videos, both checked 6 December 2026:

- **Tableau Pulse Metric: How to Create and Add to Dashboard** (YouTube, XeoMatrix Incorporated). A step-by-step walkthrough of creating a Pulse metric on a dataset and adding it to a dashboard. [Watch on YouTube](https://www.youtube.com/watch?v=A22CsOYGp8M)
- **How to Enable Tableau Pulse on Your Cloud Site** (YouTube, XeoMatrix Incorporated). The admin side: switching Pulse on in Tableau Cloud settings so your team can start using it. [Watch on YouTube](https://www.youtube.com/watch?v=khh6WPqdqjI)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, the cost, Creator licences, what Pulse does, Tableau Server, check frequency, Tableau Agent, Slack alerts, data needs and AI training.

## Source

Facts and prices checked 6 December 2026 against tableau.com/pricing and the Tableau Pulse product page, with role prices corroborated from Salesforce Tableau pages and independent reads dated 1 to 3 December 2026. Re-check on the official site before buying: https://www.tableau.com/products/tableau-pulse
