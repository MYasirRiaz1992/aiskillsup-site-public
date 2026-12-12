---
id: AIT-1274
title: Metabase
slug: metabase
description: "Metabase is a business intelligence tool for dashboards and questions on your data. Free open source edition, cloud plans from 90 dollars a month."
category: ai-industry-tools
subcategory: Business Intelligence
topics: [business intelligence, dashboards, analytics]
entities: [metabase]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Metabase free?"
    a: "Yes. The open source edition is free to self-host with unlimited users, and that free edition is permanent. It is not a trial that ends."
  - q: "How much does Metabase Cloud cost?"
    a: "Starter is 100 dollars a month, or 90 dollars a month billed yearly, with 5 users included and then 6 dollars per user a month. Check the current pricing page before you pay."
  - q: "What is Metabase used for?"
    a: "Metabase is a business intelligence tool. Teams use it to ask questions on their data, build charts and dashboards, and share the results with other people."
  - q: "Do I need to know SQL to use Metabase?"
    a: "No. The query builder lets you pick tables, filters and groupings without writing code. People who know SQL can use the SQL editor when they need more control."
  - q: "What is Metabot?"
    a: "Metabot is the AI helper in Metabase. On the open source edition you connect your own AI provider, so AI answers depend on that provider and its own terms and costs."
  - q: "How do I run the free edition?"
    a: "The open source edition runs as one Docker container. You host it yourself, which means you patch it, back it up and secure it."
  - q: "What does the Pro plan add?"
    a: "Pro adds SAML, JWT and OIDC sign in, row and column security, Remote Sync and usage analytics. It is available on Cloud or self-hosted."
  - q: "Is there a free trial of the paid plans?"
    a: "Yes. Starter and Pro have a 14-day free trial. The open source edition is separate and stays free after any trial ends."
  - q: "Can Metabase send dashboards by email or Slack?"
    a: "Yes. Dashboards can be sent as email and Slack subscriptions. On the open source edition, email goes through your own SMTP server."
  - q: "What is the Metabase MCP server?"
    a: "It is a way for AI tools that support MCP to connect to Metabase. Check the official documentation for what your setup supports before you rely on it."
vendor: Metabase
officialUrl: https://www.metabase.com/articles/internal-dashboards
pricing:
  free: true
  from: 90
  currency: USD
platforms: [web, linux, docker]
factsCheckedOn: 2026-12-12
alternatives: [apache-superset, grafana, databricks]
kind: tool
---

## Summary

Metabase is a business intelligence tool for asking questions on your data and sharing the answers as charts and dashboards. The open source edition is free to self-host with unlimited users. Cloud plans start at 90 dollars a month billed yearly. AI help comes through Metabot, and on the open source edition you bring your own AI provider.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Business intelligence dashboards and questions on your data |
| Vendor | Metabase |
| Free plan | Yes, open source edition, free to self-host, unlimited users |
| Paid plans from | 90 dollars a month billed yearly for Cloud Starter |
| AI feature | Metabot, with your own AI provider on the open source edition |
| Platforms | Web, Linux, Docker |
| Official site | https://www.metabase.com/articles/internal-dashboards |
| Facts checked on | 12 December 2026 |

## What is Metabase?

Metabase helps a team turn data it already holds into clear answers. You connect a database, ask a question such as how many orders came in this week, and Metabase shows the result as a table or chart. Useful questions can be saved and placed together on a dashboard, so a manager can open one page and see the numbers that matter.

It is a business intelligence tool first, not a general chatbot. The core work is querying data, building dashboards and sharing them. AI is one part of the product through Metabot, which can help people explore data in plain words. On the open source edition, Metabot needs your own AI provider. That means you choose the provider, you hold that account, and its prices and data rules apply to the AI part.

There are two broad ways to run it. You can self-host the free open source edition, which runs as one Docker container, or you can pay for Metabase Cloud and let Metabase handle hosting. Self-hosting saves the subscription fee, but the work moves to you. You patch the software, back up the data, secure access and fix problems when they happen. Cloud costs money each month, but hosting, backups, upgrades and managed email are handled for you.

## Features

1. **Query builder.** Build a question by picking a table, filters, groupings and a chart type. No SQL is needed, which makes it usable for people outside the data team.
2. **SQL editor.** People who know SQL can write their own queries for questions the builder cannot express, then save the result like any other question.
3. **Dashboards.** Place saved charts and tables on one page, arrange them for a team or a topic, and keep the view current as the data changes.
4. **Email and Slack subscriptions.** Send a dashboard to people on a schedule by email or Slack, so weekly numbers arrive without anyone opening the tool. On the open source edition, email goes through your own SMTP server.
5. **Metabot.** Ask for help exploring data in plain words. On the open source edition you connect your own AI provider, so check that provider's cost and data terms first.
6. **MCP server.** AI tools that support MCP can connect to Metabase through its MCP server. Check the official documentation for what your edition and setup support.

## Use cases

1. **Weekly sales dashboard.** A sales lead saves orders, revenue and top products on one dashboard and checks it each Monday instead of asking for a spreadsheet.
2. **Support workload view.** A support manager tracks open tickets by team and age, so slow queues are spotted before customers complain.
3. **Marketing results.** A marketer compares signups by channel each week and shares the chart with the team through a Slack subscription.
4. **Finance checks.** A finance worker watches payments, refunds and failed charges, and uses the SQL editor for a closer look when a number looks wrong.
5. **Product usage.** A product team follows active users and feature use over time, grouped by plan, to see whether a release helped.
6. **Operations board.** An operations team keeps stock levels, delivery times and open tasks on one internal dashboard for the daily meeting.
7. **Self-serve answers.** Staff answer simple data questions themselves with the query builder, instead of waiting for an analyst to run a report.
8. **Board reporting.** A founder builds a monthly dashboard of revenue, users and costs, then sends it by email subscription before the board meeting.

## Best for

1. **Small teams with a database.** The free open source edition gives unlimited users, so a small company can start without a per seat bill.
2. **Non-technical staff.** The query builder lets people ask questions without SQL, while analysts still have the SQL editor for harder work.
3. **Teams that want cloud hosting.** Starter includes hosting, backups, upgrades and managed email, which suits teams with no one to run a server.
4. **Larger teams with access rules.** Pro adds SAML, JWT and OIDC sign in plus row and column security, which matters when different people may see different data.

## How to use Metabase

1. **Choose how to run it.** Pick the free open source edition if you can host and maintain it, or start a Cloud trial if you want Metabase to run it for you.
2. **Connect your data.** Add your database connection and check that Metabase can read the tables you plan to use. Start with one database, not everything at once.
3. **Ask a first question.** Use the query builder to pick a table, add a filter and group the results. Save the question with a clear name when the answer looks right.
4. **Build a dashboard.** Add saved questions to one page for a team or topic. Keep it focused, with the most important numbers at the top.
5. **Share it.** Invite the people who need it, or set an email or Slack subscription so the dashboard reaches them on a schedule.

## How to get the best results

1. **Name tables and fields clearly.** People trust and reuse questions when names say what the data means. Fix confusing names early, before dashboards spread.
2. **Start with a few key dashboards.** One good dashboard for sales and one for support beat twenty half finished pages that nobody opens.
3. **Check numbers against the source.** Compare a new chart with a known total from your database or billing system before the team relies on it.
4. **Control who sees what.** Give each person only the data they need. On Pro, row and column security can limit the rows and fields a group can see.
5. **Keep the server maintained.** If you self-host, patch on a schedule, test your backups and review access. A free tool still needs care to stay safe.

## Prompts to try

These prompts are for Metabot where it is set up, or for planning your dashboards with your team. Replace the bracketed parts with your own details. Remember that Metabot on the open source edition uses your own AI provider.

1. **Find a trend.** "Show [orders] by week for the last three months, grouped by [channel], and point out the biggest change." Good for a first look at growth.
2. **Explain a drop.** "Revenue fell last week. Which [product] or [region] accounts for most of the fall?" Good for starting an investigation, then check the numbers yourself.
3. **Plan a dashboard.** "We run a [support team] and meet every Monday. Which five numbers should be on our dashboard, and why?" Good for planning before you build.
4. **Write a query plan.** "I want customers who ordered twice but not in the last 60 days. Which tables and filters should I use in the query builder?" Good when you are unsure where to start.

## Pros and cons

**Pros:** the open source edition is free with unlimited users and runs as one Docker container. The query builder is friendly for non-technical staff, and the SQL editor is there for analysts. Dashboards can be sent by email and Slack. Cloud removes hosting work, and Pro adds strong sign in and data security options.

**Cons:** self-hosting means you patch, back up and secure the system yourself. Email on the open source edition needs your own SMTP server. Metabot on the open source edition needs your own AI provider, with its own cost and terms. Paid plans charge per user after the included users, so costs grow as the team grows.

## Pricing

Prices below are from the official Metabase page dated 12 November 2026, rechecked on 12 December 2026. Prices change, so check the current pricing page before you pay. The pricing figure of 90 dollars a month used on this page is the Cloud Starter price billed yearly, shown as a monthly equivalent.

**Open source edition, free.** Free to self-host with unlimited users. It runs as one Docker container and includes the query builder, SQL editor, dashboards and email and Slack subscriptions, with email through your own SMTP server. Metabot works with your own AI provider. This free edition is permanent. It is not a trial.

**Cloud Starter, 100 dollars a month, or 90 dollars a month billed yearly.** Five users are included, then 6 dollars per user a month. Metabase handles hosting, backups, upgrades and managed email. Support replies within 3 days.

**Pro, 575 dollars a month, or 517.50 dollars a month billed yearly.** Ten users are included, then 12 dollars per user a month. Pro adds SAML, JWT and OIDC sign in, row and column security, Remote Sync and usage analytics. It is available on Cloud or self-hosted.

Starter and Pro both have a 14-day free trial. That trial is for the paid plans only. The open source edition stays free whether or not you ever start a trial. No Enterprise price is stated here, because no Enterprise price was shown on the official page checked.

## Responsible use

Dashboards often hold customer, staff and money data, so treat access with care. Give people the smallest view they need, review who can see each database, and remove access when people leave. If you self-host, patch promptly, keep tested backups and protect the server like any other system that holds company data.

Check AI answers before you act on them. Metabot can help you explore, but a chart or explanation can still be wrong if the question, filters or data are wrong. Confirm important numbers against the source data. If you connect your own AI provider, read its data terms and make sure sending your questions and data context to it fits your company rules.

## Metabase vs alternatives

**Apache Superset** is another open source business intelligence tool for charts and dashboards. It can suit teams that want an open source option and have the skills to run and shape it. Metabase is often picked for a simpler start, with a friendly query builder for non-technical staff.

**Grafana** is best known for monitoring dashboards, such as server and system metrics over time. It can chart many data sources, but its home ground is operations. Metabase is aimed more at business questions on company data, such as sales, support and product numbers.

**Databricks** is a data and AI platform, much broader than a dashboard tool. It suits teams building large data pipelines and AI work in one place. Metabase is narrower and simpler when the main need is questions and dashboards on data you already hold.

### Compare at a glance

| Feature | Metabase | Apache Superset | Grafana | Databricks |
| --- | --- | --- | --- | --- |
| Main job | Business intelligence dashboards | Business intelligence dashboards | Monitoring dashboards | Data and AI platform |
| Free option | Yes, open source edition | Check official site | Check official site | Check official site |
| Paid plans from | 90 dollars a month billed yearly | Check official site | Check official site | Check official site |
| Best for | Teams asking business questions | Open source BI teams | Operations and metrics | Large data and AI work |
| AI help | Metabot, own provider on open source | Check official site | Check official site | Check official site |

Check each official site before you pay, because prices and plans change.

## Watch: Metabase in action

No verified video is listed on this page. For official guidance and product detail, use the official Metabase page: [Metabase official page](https://www.metabase.com/articles/internal-dashboards).

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free edition, Cloud pricing, SQL, Metabot, self-hosting, Pro features, the trial, subscriptions and the MCP server.

## Source

Facts and prices checked on 12 December 2026 against the official Metabase article, which shows prices dated 12 November 2026: https://www.metabase.com/articles/internal-dashboards. Check the current pricing page before you pay, because prices change.
