---
id: AIT-1115
title: Neon
slug: neon
description: "Neon is serverless Postgres with branching and scale to zero. Free plan has 100 projects, paid plans are usage based with no base fee."
category: ai-coding-tools
subcategory: Databases
topics: [postgres, database, serverless]
entities: [neon, postgres, databricks]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Neon free?"
    a: "Yes. The Free plan is permanent, needs no credit card, and covers 100 projects with 100 CU hours and 1 GB of storage each."
  - q: "What happens when I hit the free limits?"
    a: "Compute for that project suspends until the next month if you use up CU hours or egress. Other projects keep running, and upgrading lifts the limits at once."
  - q: "Is Neon real Postgres?"
    a: "Yes. It is Postgres with separated compute and storage, so standard drivers, ORMs and SQL work as normal."
  - q: "What is a Neon branch?"
    a: "A copy on write clone of your database, data included, for tests, previews and migrations. Free includes 10 branches per project."
  - q: "How much does Neon cost when I pay?"
    a: "Launch and Scale are usage based with no base fee. Launch compute is $0.106 per CU hour and storage is $0.35 per GB month."
  - q: "Does Neon pause free projects?"
    a: "No. Compute scales to zero after five idle minutes and wakes on the next query. Projects are not paused for inactivity."
  - q: "Can I use Neon for AI apps?"
    a: "Yes. pgvector stores embeddings for search, and the AI Gateway routes model calls. On Free the gateway needs a card and prepaid credits."
  - q: "Who owns Neon?"
    a: "Neon joined Databricks in 2025. The product, console and pricing remain at neon.com."
  - q: "Can I try Neon without an account?"
    a: "Yes. Claimable Neon gives an instant project with no account. Claim it within 72 hours to keep it."
  - q: "Neon or Supabase?"
    a: "Neon for Postgres control, branching and many free projects. Supabase for a fuller backend with auth and storage as the main event."
vendor: Neon (Databricks)
officialUrl: https://neon.com
pricing:
  free: true
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-12
alternatives: [supabase, mongodb, firebase]
kind: tool
---

## Summary

Neon is a serverless Postgres database service. You create a project, get a connection string, and connect from your app like any Postgres database. Compute scales up under load and scales to zero when idle, and you can branch a database in seconds for tests and previews. The Free plan is permanent, needs no card, and covers 100 projects.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Serverless Postgres with branching, autoscaling and scale to zero |
| Vendor | Neon, part of Databricks |
| Free plan | Yes, permanent, no card, 100 projects |
| Free limits | 100 CU hours and 1 GB storage per project, 5 GB egress |
| Paid plans | Launch and Scale, usage based, no base fee |
| AI link | AI Gateway and pgvector for AI apps, stated plainly below |
| Platforms | Web console, CLI, API |
| Official site | https://neon.com |
| Facts checked on | 12 December 2026 |

## What is Neon?

Neon calls its product Lakebase Postgres. Under the name it is ordinary Postgres, so your existing drivers, ORMs and SQL work as they do anywhere else. The difference is how compute and storage are separated. Storage is shared and durable, while compute starts when queries arrive, grows when load grows, and stops after five minutes idle on the Free plan. An idle project uses no compute allowance, and the next query wakes it, typically within a few hundred milliseconds according to Neon.

Branching is the feature most teams notice first. A branch is a copy on write clone of your database, data included, ready in about a second. You can test a migration on a branch, give every pull request its own database, or let an AI agent experiment without touching production data. Auth, object storage and functions branch alongside the database when you use them.

Neon is a database first, not an AI model. Its AI value is practical: pgvector stores embeddings next to your rows for search and retrieval, and an AI Gateway routes model calls with prepaid credits. On the Free plan the gateway needs a card and prepaid credits even though the plan itself stays free, and that limit is worth knowing before you plan around it.

## Features

1. **Serverless Postgres.** Full Postgres with connection pooling through PgBouncer and read replicas. Sizes autoscale up to 2 CU on Free, about 8 GB of RAM, and far higher on paid plans.
2. **Database branching.** Instant copy on write branches for previews, tests and migrations. Free includes 10 branches per project, and branches carry auth and storage with them.
3. **Scale to zero.** Idle compute stops after five minutes on Free, so side projects cost nothing while nobody uses them. Paid plans can shorten the delay or keep compute always on.
4. **Instant restore.** Roll a database back to an earlier point. Free keeps up to six hours of history, Launch up to seven days, and Scale up to thirty days.
5. **Backend services.** Managed Better Auth, S3 style object storage, functions and a data API sit in every project, with free allowances on the Free plan.
6. **Extensions and AI Gateway.** Extensions such as pgvector and PostGIS are available, and the AI Gateway gives apps and agents one route to model providers on prepaid credits.

## Use cases

1. **A side project database.** A builder creates a free project in minutes, connects an app, and pays nothing while traffic is small or absent.
2. **Preview environments.** Each pull request gets a branch with real shaped data, so reviewers test against something close to production.
3. **Migration rehearsals.** A team runs a risky schema change on a branch first, checks the result, then repeats it on the main branch with confidence.
4. **AI search features.** A developer stores embeddings with pgvector beside product rows and builds semantic search without a second database.
5. **Database per tenant apps.** Each customer gets an isolated project with its own allowance, which suits platforms that onboard many small tenants.
6. **Learning Postgres.** A student practises SQL, branches before destructive exercises, and restores when an experiment goes wrong.
7. **Agent sandboxes.** An AI coding agent gets a branch to run queries and migrations against, keeping production data out of reach.
8. **Small production apps.** A low traffic product runs on Free within limits, then moves to Launch by changing billing rather than migrating data.

## Best for

1. **Indie builders and students.** One hundred free projects with no card is hard to beat for learning, demos and small live apps.
2. **Teams that preview often.** Branching makes per pull request databases cheap and fast compared with copying dumps around.
3. **AI app developers.** pgvector, auth, storage and functions in one project cover much of what a small AI product needs.
4. **Postgres users who hate idle bills.** Scale to zero means quiet databases stop consuming compute allowance.

## How to use Neon

1. **Create an account at neon.com.** The Free plan needs no credit card, and a project is ready with a connection string.
2. **Connect from your app.** Paste the connection string into your driver or ORM settings exactly as you would for any Postgres host.
3. **Create tables and load data.** Use the console SQL editor, psql, or your usual migration tool.
4. **Branch before risky work.** Make a branch for a migration or a test run, then delete it when the job is done.
5. **Watch the allowances.** Check CU hours, storage and egress in the console, and upgrade to Launch before a busy launch rather than after.

## How to get the best results

1. **Use the pooled connection string for serverless apps.** Pooling protects the database when many short lived functions connect at once.
2. **Keep compute small while developing.** A quarter CU covers about 400 active hours inside the free allowance, which is plenty for most building work.
3. **Branch for every experiment.** Branches are cheap insurance against a bad update, and deleting one takes seconds.
4. **Index vector columns properly.** Semantic search with pgvector is only as fast as the index and query shape you give it.
5. **Set spending alerts on paid plans.** Usage pricing rewards idle projects and punishes runaway queries, so alerts and query checks matter.

## Prompts to try

These four prompts are ready to paste into your AI assistant. Replace the bracketed parts with your own details.

1. **Design a schema.** "Design a Postgres schema for a booking app with users, listings and reservations. Include indexes and explain each choice." Good before you write migrations.
2. **Explain a slow query.** "Here is my query and its explain output: [paste]. Tell me why it is slow and rewrite it." Good for performance work.
3. **Plan a migration.** "I need to add a column and backfill it on a large table with no downtime. Give me safe steps for Postgres." Good before production changes.
4. **Build vector search.** "Show me how to store embeddings with pgvector and query the ten closest rows in Postgres." Good for a first AI search feature.

## Pros and cons

**Pros:** a generous permanent free plan, real Postgres with no lock in tricks, instant branching, scale to zero, and backend services included in every project.

**Cons:** free storage is only 1 GB per project, compute suspends for the month if you use up 100 CU hours or 5 GB of egress, the AI Gateway needs prepaid credits and a card even on Free, and usage pricing needs watching as traffic grows.

## Pricing

**Free, $0.** Permanent, no card. 100 projects, 100 CU hours and 1 GB of storage per project, 5 GB of egress, sizes up to 2 CU, 10 branches, six hours of restore history, unlimited team members, plus free allowances for auth, object storage and functions.

**Launch, usage based.** No base fee. Compute is $0.106 per CU hour and storage is $0.35 per GB month, with sizes up to 16 CU and seven days of restore history. Neon gives $15 a month as a typical spend example, which is an example and not a fixed price.

**Scale, usage based.** Compute is $0.222 per CU hour with sizes up to 56 CU, thirty days of restore history, and compliance options such as HIPAA and private networking. Neon gives $701 a month as a typical spend example.

Because paid plans have no monthly minimum, there is no single starting price to quote, so this page leaves the starting price blank rather than inventing one. Prices checked 12 December 2026 on the official pricing page, last updated 8 December 2026.

## Responsible use

Treat connection strings like passwords. Never commit them to a public repository, never paste production credentials into a chatbot, and use branches with masked or sample data for tests and agent work. Backups and restore history help after mistakes, but they do not replace your own export routine for data you cannot lose. Check who has access to each project, especially when team members are unlimited on the Free plan.

## Neon vs alternatives

**Supabase** Supabase is the fuller backend, with auth, storage, realtime and edge functions as the headline. Neon is Postgres first, with branching and scale to zero as the headline. Pick Supabase for an all in one backend, Neon for database control and many small projects.

**MongoDB** MongoDB Atlas stores documents rather than relational tables, with its own query language and vector search. Neon keeps you in standard Postgres and SQL. Pick MongoDB when your data is naturally document shaped, Neon when relations and SQL matter.

**Firebase** Firebase is Google app backend with Firestore, auth and hosting, strong for mobile apps. Neon is a relational database you can reach from anywhere with standard tools. Pick Firebase for mobile first apps in the Google world, Neon for SQL based products.

### Compare at a glance

| Feature | Neon | Supabase | MongoDB | Firebase |
| --- | --- | --- | --- | --- |
| Free plan | Yes, 100 projects | Check official site | Check official site | Check official site |
| Database type | Postgres | Postgres | Documents | Firestore documents |
| Branching | Yes, instant | Check official site | Check official site | Check official site |
| Scale to zero | Yes | Check official site | Check official site | Check official site |
| Paid pricing | Usage based, no base fee | Check official site | Check official site | Check official site |
| Best for | Many small Postgres projects | Full app backend | Document data | Mobile apps |

Rival prices change often, so check the official site before you pay.

## Watch: Neon in action

No verified video with a confirmed length is listed here yet. Start with the official site and documentation at https://neon.com and check the pricing page before you commit money or data.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers covering the free plan, pricing, limits and alternatives.

## Source

Facts and prices checked 12 December 2026 against the official Neon pricing page, last updated 8 December 2026: https://neon.com
