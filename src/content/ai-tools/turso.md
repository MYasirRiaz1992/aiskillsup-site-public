---
id: AIT-1165
title: Turso
slug: turso
description: "Turso is a SQLite database service for apps that need fast data close to users. Free plan available, paid plans from $4.99 a month."
category: ai-coding-tools
subcategory: Databases
topics: [database, sqlite, edge, backend]
entities: [turso, sqlite, supabase]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Turso free?"
    a: "Yes. The Free plan costs $0 a month with 100 databases and 5 GB storage, and needs no credit card."
  - q: "How much is Turso Developer?"
    a: "Developer is $4.99 a month billed yearly or $5.99 billed monthly, in December 2026 readings of the official pricing page."
  - q: "What is Turso built on?"
    a: "SQLite. You write SQL and use tables and indexes, with hosting, sync and edge copies handled by Turso."
  - q: "What happens if I pass a Free limit?"
    a: "On the Free plan your databases are blocked once you pass a limit such as storage or rows read, until you upgrade or usage resets."
  - q: "Are free databases deleted if unused?"
    a: "Free databases are archived after 10 days of inactivity. You can unarchive them with the command line or API."
  - q: "Can Turso store AI embeddings?"
    a: "Yes. Vector search lets you store embeddings and search by meaning beside your normal tables."
  - q: "Is Turso joining Supabase?"
    a: "Turso announced on 2 October 2026 that Supabase is acquiring it, and said the service keeps running. Check official updates for any later change."
  - q: "Can each customer have a database?"
    a: "Yes. That is a common Turso pattern, and the Free plan already allows 100 databases."
  - q: "Does Turso work offline?"
    a: "With embedded replicas and sync, an app can keep a local copy and sync later, within your plan sync allowance."
  - q: "Is Turso a Postgres replacement?"
    a: "No. It is SQLite. If you need advanced Postgres features, look at Neon or Supabase instead."
vendor: Turso
officialUrl: https://turso.tech
pricing:
  free: true
  from: 4.99
  currency: USD
platforms: [web, api]
factsCheckedOn: 2026-12-12
alternatives: [supabase, neon, mongodb]
kind: tool
---

## Summary

Turso is a database service built on SQLite, the small database engine that stores data in a single file. Yes, Free $0, 100 databases, 5 GB storage, no card. Paid plans start at $4.99 a month Developer billed yearly, $5.99 monthly. This page explains what it does, who it fits, what the free plan really includes, and what to check before you pay. Facts were checked on 12 December 2026 against the official site and December 2026 readings of official pricing pages. Prices and limits change, so confirm current terms on the official site before you commit money or move important work.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Databases |
| Vendor | Turso |
| Free plan | Yes, Free $0, 100 databases, 5 GB storage, no card |
| Paid plans from | $4.99 a month Developer billed yearly, $5.99 monthly |
| Category | ai-coding-tools |
| Official site | https://turso.tech |
| Facts checked on | 12 December 2026 |

## What is Turso?

Turso is a database service built on SQLite, the small database engine that stores data in a single file. Turso takes that simple model and makes it work for apps with users in many places. You create databases, connect from your app with a client library, and run SQL queries much as you would with local SQLite. The difference is that Turso hosts the databases for you, copies data to locations near your users, and lets many small databases exist side by side instead of forcing every customer into one large shared database.

Turso announced on 2 October 2026 that Supabase is acquiring it. Turso said the service keeps running and that databases, APIs and workflows continue as they do today. No plan change was announced with that news, but check the official site before you build a long term plan around any single price.

Like every tool in this directory, Turso should be judged on the job in front of you, not on a feature list. Start with the free plan, run one real task from beginning to end, and note where you hit a limit. That short test tells you more than any review. If the free plan covers your normal week, there is no rush to pay. If you hit the same limit again and again, the paid plan may be worth it, and you will know exactly which limit you are paying to remove.

## Features

1. **SQLite databases in the cloud.** You get real SQLite databases with tables, indexes and SQL. If you already know SQLite, the learning curve is small.
2. **Many databases per app.** The Free plan allows 100 databases. That suits apps where each customer, project or workspace gets its own database, which keeps data apart and makes backups and deletes simpler.
3. **Data close to users.** Turso is built for edge use, which means copies of data can sit near the people using your app. Shorter distance usually means faster reads.
4. **Local sync.** Embedded replicas and sync let an app keep a local copy and sync changes with the cloud. That helps offline work and fast local reads, within the sync allowance on your plan.
5. **Vector search.** Turso supports vector search for AI features such as semantic search and recommendations, so embeddings can live beside your normal tables.
6. **CLI and dashboard.** You can create, inspect and manage databases from the command line or the web dashboard, and connect from popular languages and frameworks.

## Use cases

1. **A small SaaS app.** Give each customer a database and keep their data separate without building a complex multi tenant schema.
2. **A personal project.** Build a side project with a real SQL database and no server to maintain.
3. **A mobile app with offline data.** Keep a local copy on the device and sync when the user is back online.
4. **An AI search feature.** Store text and embeddings together and search by meaning as well as by keyword.
5. **A blog or content site.** Store posts, comments and settings in a database that is cheap to run at small scale.
6. **A classroom project.** Students can learn SQL on a hosted database without installing a database server.
7. **A prototype for a client.** Show a working app quickly, then upgrade only if usage grows.
8. **Many small sites.** Run one database per site or per shop from a single account.

## Best for

1. **Indie developers.** The Free plan is large enough for many real projects, and paid plans start under five dollars a month.
2. **SQLite fans.** You keep the simple SQLite model and gain hosting, sync and scale.
3. **Apps with many small customers.** One database per customer is a clean fit for the way Turso is priced and built.
4. **AI app builders.** Vector search beside normal tables keeps the stack small.

## How to use Turso

1. **Create a free account.** Sign up on the official site. The Free plan needs no credit card.
2. **Create a database.** Use the dashboard or the command line to create your first database and note its URL.
3. **Create an auth token.** Generate a token for your app and store it in an environment variable, never in public code.
4. **Connect from your app.** Install the client library for your language and run a first query to check the connection.
5. **Watch your usage.** Check storage, rows read and rows written in the dashboard so a busy month does not surprise you.

## How to get the best results

1. **Design for SQLite.** Use the strengths of SQLite. Keep schemas simple, index the columns you filter on, and avoid patterns that need a large server database.
2. **Count your reads.** Pricing is tied to rows read and written. A query that scans a whole table on every page view can use your allowance fast.
3. **Use one database per customer where it fits.** It makes deletes, exports and backups for one customer much easier.
4. **Test sync with real offline use.** Turn off the network, make changes, reconnect, and confirm the result before you ship.
5. **Keep tokens secret.** Treat database tokens like passwords. Rotate them if they leak.

## Prompts to try

These four prompts are ready to paste into an AI assistant to plan your setup. Replace the bracketed parts with your own details, and check the answer against the official documentation before you act on it.

1. **Design a schema.** "Design a SQLite schema for a small invoicing app with customers, invoices and payments. Explain each table in plain words."
2. **Write a query.** "Write a SQL query that lists the ten customers with the highest unpaid total, and explain how it works."
3. **Plan per customer databases.** "My app gives each customer one Turso database. List the steps to create, migrate and delete a customer database safely."
4. **Cut rows read.** "This query reads too many rows. Suggest indexes and a rewrite, and explain the trade off."

## Pros and cons

**Pros:** a generous Free plan, simple SQLite model, one database per customer pattern, vector search for AI features, and a low starting paid price.

**Cons:** it is not a full Postgres replacement, so apps that need advanced Postgres features should look elsewhere. Free databases are archived after 10 days of inactivity, and past a Free limit your databases are blocked until you upgrade. The Supabase acquisition also means ownership is changing, so read official updates.

## Pricing

Prices in US dollars, checked 12 December 2026. Confirm current prices on the official site before you pay, because vendors change plans and promotions change displayed figures.

- **Free, $0 a month.** 100 databases, 5 GB storage, 500 million rows read a month, 10 million rows written a month, 3 GB syncs, 1 day point in time restore, community support. No credit card required.
- **Developer, $4.99 a month billed yearly or $5.99 monthly.** Unlimited databases, 9 GB storage, 2.5 billion rows read and 25 million rows written a month, 10 day point in time restore. Overage rates apply past the included amounts.
- **Scaler and Pro.** Higher storage and row allowances for larger apps. December 2026 readings of the official pricing page showed Scaler at $24.92 a month and Pro at $416.58 a month on yearly billing. Confirm current figures on the official site.

## Responsible use

Keep database tokens out of public code and out of chat messages. Back up data you cannot afford to lose, and test restore before you need it. If you store personal data, know which country your data sits in and tell your users plainly. Do not use a free database as the only copy of business records.

## Turso vs alternatives

**Supabase.** Supabase is a full backend platform built on Postgres, with auth, storage and realtime features. Turso is narrower and simpler, focused on SQLite databases. Note that Supabase announced it is acquiring Turso in October 2026.

**Neon.** Neon is serverless Postgres with branching. Choose Neon if you need Postgres. Choose Turso if SQLite and many small databases fit your app.

**MongoDB.** MongoDB stores documents instead of tables. It suits flexible document data. Turso suits relational data and SQL queries.

### Compare at a glance

| Feature | Turso | Supabase | Neon | MongoDB |
|---|---|---|---|---|
| Free plan | Yes | Check official site | Check official site | Check official site |
| Paid plans from | $4.99 a month Developer billed yearly, $5.99 monthly | Check official site | Check official site | Check official site |
| Best for | Indie developers | See comparison above | See comparison above | See comparison above |

Prices checked 12 December 2026. Rival prices are marked check official site rather than guessed, because they change often.

## Watch: Turso in action

No verified video is listed here, because a video length could not be verified for this page. Start with the official site and documentation at https://turso.tech, and use the free plan for a hands on test. That is a better guide than an old tutorial, because plans and screens change.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, paid pricing, limits, and how Turso compares with alternatives.

## Source

Facts and prices checked 12 December 2026 against the official site and December 2026 readings of official pricing pages. Re-check before publishing or paying: https://turso.tech
