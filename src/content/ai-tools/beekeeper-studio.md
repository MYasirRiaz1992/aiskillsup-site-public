---
id: AIT-2366
title: Beekeeper Studio
slug: beekeeper-studio
description: "Beekeeper Studio is a SQL editor and database manager for Windows, macOS and Linux, with a free Community edition and paid plans."
category: ai-coding-tools
subcategory: Database Tools
topics: [sql, databases, developer-tools, open-source, data]
entities: [beekeeper-studio, postgresql, mysql, sqlite, sql-server]
priority: P1
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
factsCheckedOn: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: Is Beekeeper Studio free?
    a: "Yes, in part. The Community edition is free. Paid Indie, Professional and Business plans add more databases and power tools."
  - q: Is Beekeeper Studio an AI tool?
    a: "Not at its core. It is a SQL editor and database manager. An AI Shell is a paid extra on Professional and Business, and it is off by default."
  - q: Which databases does the free edition support?
    a: "Common databases, including PostgreSQL, MySQL, SQLite, SQL Server, MariaDB, Redis, Amazon Redshift, CockroachDB, TiDB and Google BigQuery."
  - q: Which systems does Beekeeper Studio run on?
    a: "It runs on Windows, macOS and Linux. It is a desktop app that connects from your computer to your database."
  - q: What does the Community edition leave out?
    a: "It leaves out the JSON sidebar, editing SQL query results, import and export, backup and restore, cloud workspaces, AI Shell and some database engines."
  - q: How much do paid plans cost?
    a: "Indie is 9 dollars per user a month billed yearly. Professional is 14 dollars and Business is 18 dollars on the same basis. Monthly billing costs more."
  - q: Is there a trial of paid features?
    a: "Yes. The official pricing page lists a 14 day trial that starts inside the app. No card is needed to start it."
  - q: Does Beekeeper Studio send my data to its servers?
    a: "The vendor says connections, queries and results stay on your machine unless you use a cloud workspace. AI features use your own key when you turn them on."
  - q: Can I edit table data in Beekeeper Studio?
    a: "Yes. Table data opens in an editable spreadsheet view. Editing SQL query results directly is a paid feature."
  - q: Is Beekeeper Studio safe for production databases?
    a: "It can be used with care, but it does not make SQL safe. Use read only access where you can, check every write, and keep backups before you change data."
vendor: Beekeeper Studio
officialUrl: https://www.beekeeperstudio.io/
pricing:
  free: true
  from: 9
  currency: USD
platforms: [windows, macos, linux]
alternatives: [ai2sql, deepnote, hex]
kind: tool
---

## Summary

Beekeeper Studio is a SQL editor and database manager for Windows, macOS and Linux. You connect from your computer to a database, browse tables in a spreadsheet view, write SQL with autocomplete, and change schemas from the interface. Community is free and covers common databases with unlimited connections and tabs. Paid plans add more engines, import and export, backup and restore, cloud workspaces and an AI Shell. Its core is not AI.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | SQL editor and database manager with table browsing, schema editing and saved queries |
| Vendor | Beekeeper Studio |
| Price | Community free. Indie from 9 dollars per user a month billed yearly |
| Licence | Community edition open source under GPLv3, paid features under commercial terms |
| AI features | AI Shell on Professional and Business only, off by default, uses your own key |
| Platforms | Windows, macOS and Linux desktop app |
| Official site | https://www.beekeeperstudio.io/ |
| Facts checked on | 13 December 2026 |

## What is Beekeeper Studio?

Most database work is a mix of looking and changing. You look at rows, run a query, fix a value or add a column. Beekeeper Studio keeps that work light, with tabs, a clear table view and a SQL editor that stays out of the way. Table data appears as a spreadsheet you can sort, filter and edit. The editor offers autocomplete, saved queries and history. Folders help when you work with many databases, and SSH tunnels are included in every edition.

Be plain about what it is not. It is not a database server and not a hosted service by default. The app connects directly from your computer to your database. It is not an AI tool at its core. The paid AI Shell is an extra on higher plans. Community is a real free edition, not a short trial, but paid plans unlock engines such as Oracle and MongoDB plus power tools. Read the pricing section before you assume a feature is free.

## Features

1. **SQL editor with autocomplete.** Write queries in tabs with syntax highlighting and autocomplete. Saved queries and run history make it easier to reuse work and find a query that worked last week.
2. **Editable table view.** Open a table as a spreadsheet, sort and filter rows, and edit values in place. This is fast for checking records and fixing small data problems.
3. **Schema editing.** Create and modify tables, relations, triggers and indexes from the interface. You can still write SQL by hand when you need full control.
4. **Many database engines.** Community covers PostgreSQL, MySQL, SQLite, SQL Server, MariaDB, Redis, Redshift, CockroachDB, TiDB and BigQuery. Paid plans add Oracle, MongoDB, DuckDB, ClickHouse and Snowflake by plan.
5. **Folders, tabs and history.** Query and connection folders keep work tidy. Unlimited connections, queries and tabs are listed for every plan, including Community.
6. **Paid power tools.** Paid plans add a JSON sidebar, direct editing of SQL query results, import and export, backup and restore, and running queries to a file. Professional and Business add cloud workspaces and AI Shell.

## Use cases

1. **Checking application data.** A user reports a wrong order total. You filter the orders table, read the row, and compare it with the payment record.
2. **Writing report queries.** An analyst saves weekly sales queries in folders and runs them again without rebuilding the SQL each time.
3. **Fixing one bad record.** A name or status value is wrong in a single row. The table view lets you correct it after you confirm the right value.
4. **Learning SQL on a local database.** A student connects to SQLite, creates tables, runs queries and sees results at once, with no server to set up first.
5. **Moving between projects.** A developer keeps local, staging and client connections in folders, with tabs open for each job.
6. **Changing a schema.** You add a column, set a default value and create an index through the schema tools, then check the table again.
7. **Working through an SSH tunnel.** A database is not open to the public internet. The tunnel lets the desktop app reach it through a server you trust.
8. **Sharing queries with a team.** On Professional or Business, cloud workspaces let a team share connections and queries instead of sending SQL in chat.

## Best for

1. **Developers who touch many databases.** One desktop app for PostgreSQL, MySQL, SQLite and more beats learning a new tool for each project.
2. **Analysts who write SQL daily.** Tabs, saved queries, history and autocomplete suit repeated report work.
3. **Students and hobby builders.** The free Community edition is strong enough for learning and small projects, with no tab limit.
4. **Small teams that want a clean interface.** Paid plans stay simple to price per user, and cloud workspaces help teams share work on higher tiers.

## How to use Beekeeper Studio

1. **Download it from the official site.** Choose the build for Windows, macOS or Linux. Start with the free Community edition unless you already know you need a paid engine.
2. **Add a connection.** Enter the host, port, database name and user details, or open a local SQLite file. Use an SSH tunnel when the database sits behind a private network.
3. **Browse before you write.** Open tables, read columns and sample rows, and learn the shape of the data before you run a query.
4. **Write and test SQL in small steps.** Start with a select query and a limit. Check the rows, then widen the query when the result looks right.
5. **Save useful queries.** Put repeat queries in folders with clear names. Your future self will thank you when the same question comes back.

## How to get the best results

1. **Use read only access for looking.** If your job is to inspect data, ask for a user that cannot write. It removes a whole class of accidents.
2. **Select before you update or delete.** Run the same condition as a select first and read the rows. Only then run the write, inside a transaction where the database supports it.
3. **Name connections clearly.** Local, staging and production should never look alike. A clear name and folder can stop a costly mistake.
4. **Keep backups before schema changes.** Adding columns and indexes can lock tables or fail halfway. A tested backup turns a bad day into a short restore.
5. **Treat AI SQL as a draft.** If you use AI Shell, read every query before you run it. Check joins, filters and write clauses with the same care as hand written SQL.

## Prompts to try

These are task briefs for practice, or prompts for AI Shell on a paid plan. Test them on a copy of your data first.

1. **Explain a query.** "Explain this SQL query in plain English. Name each table, each join and each filter. Do not rewrite it yet." Good for learning what old report SQL really does.
2. **Draft a safe check query.** "Write a select query that counts orders by status for the last 30 days. Add a limit and explain each line." Good for report work.
3. **Find duplicate rows.** "Write a query that finds duplicate email values in the users table and shows how many times each one appears." Good for data cleaning checks.
4. **Review a write before it runs.** "Review this update statement. Tell me which rows it will change, what could go wrong, and what select query I should run first." Good for safety before a production change.

## Pros and cons

| Pros | Cons |
| --- | --- |
| Free Community edition with unlimited connections, queries and tabs | Import and export, backup and restore and JSON sidebar need a paid plan |
| Clean desktop app for Windows, macOS and Linux | Some engines, such as Oracle, MongoDB and Snowflake, need paid plans |
| SQL editor with autocomplete, saved queries and history | AI Shell needs Professional or Business and your own key |
| Editable table view and schema tools in every edition | Cloud workspaces need an active Professional or Business subscription |
| SSH tunnels included, data stays on your machine by default | Indie covers one device per user, so multi device work needs a higher plan |
| Paid prices are clear per user, with a 14 day trial | It makes SQL faster to run, which also makes a careless write faster |

## Pricing

Prices were checked on 13 December 2026. There is no Ultimate plan on the current page. Plans are Community, Indie, Professional and Business, priced per user a month billed yearly in US dollars plus tax. Monthly billing is 18, 28 and 35 dollars.

| Plan | Price | What you get | Main limits |
| --- | --- | --- | --- |
| Community | $0 | Common databases, unlimited connections, queries and tabs, editable table view, schema editing, SSH tunnels | No JSON sidebar, query result editing, import and export, backup and restore, cloud workspaces or AI Shell. Some engines excluded |
| Indie | $9 per user a month billed yearly | Broad database support, power tools, import and export, backup and restore, JSON sidebar, lifetime access licence | One device per user, per licence user cap of 2, no AI Shell or cloud workspaces |
| Professional | $14 per user a month billed yearly | Everything in Indie, multiple devices, all features unlocked, AI Shell, cloud workspaces, email support | Per licence user cap of 20, cloud workspaces need an active subscription |
| Business | $18 per user a month billed yearly | Everything in Professional, Snowflake support, Entra, IAM and Kerberos auth, air gapped support, prioritized support | Highest price, invoice terms need 5 or more users |

Paid plans carry a lifetime usage licence for versions released in your subscription period. Annual subscribers get it right away, monthly subscribers after 12 straight months. Cloud workspaces need an active subscription. A 14 day trial starts inside the app, with no card needed.

## Responsible use

A database tool gives you direct power over live records. One update without a where clause can change every row. Work on a copy first, select before you write, use transactions where you can, and keep tested backups. Give each person only the access their job needs, and protect passwords and SSH keys. If you turn on AI Shell, your schema and query text go to the AI provider you choose. Do not send customer data unless your rules allow it.

## Beekeeper Studio vs alternatives

**AI2SQL** turns plain English into SQL with AI. Beekeeper Studio connects to your database so you can browse tables and run SQL yourself. Some people use both, one to draft and one to check and run.

**Deepnote** is a notebook tool for data work, charts and team reports. Beekeeper Studio is a desktop database client for direct table work, schema changes and quick checks.

**Hex** is a workspace for analysis, notebooks and apps. Beekeeper Studio is narrower and closer to the database, a strength for developers and a limit for presentation work.

### Compare at a glance

| Feature | Beekeeper Studio | AI2SQL | Deepnote | Hex |
| --- | --- | --- | --- | --- |
| Main job | SQL editor and database manager | AI help to write SQL | Data notebooks and analysis | Data workspace and apps |
| Price | Community free, paid from $9 per user a month billed yearly | Check official site | Check official site | Check official site |
| Runs on | Windows, macOS and Linux desktop | Check official site | Check official site | Check official site |
| Table editing | Editable spreadsheet view | Check official site | Check official site | Check official site |
| Best for | Direct database work across engines | Drafting queries with AI | Shared notebook analysis | Team analysis and dashboards |

Check each official site before you buy, as rival prices change often.

## Watch

No official video was verified for this page. Start with the official site instead: [Beekeeper Studio official site](https://www.beekeeperstudio.io/)

## Frequently asked questions

### Is Beekeeper Studio free?

Yes, in part. The Community edition is free. Paid Indie, Professional and Business plans add more databases and power tools.

### Is Beekeeper Studio an AI tool?

Not at its core. It is a SQL editor and database manager. An AI Shell is a paid extra on Professional and Business, and it is off by default.

### Which databases does the free edition support?

Common databases, including PostgreSQL, MySQL, SQLite, SQL Server, MariaDB, Redis, Amazon Redshift, CockroachDB, TiDB and Google BigQuery.

### Which systems does Beekeeper Studio run on?

It runs on Windows, macOS and Linux. It is a desktop app that connects from your computer to your database.

### What does the Community edition leave out?

It leaves out the JSON sidebar, editing SQL query results, import and export, backup and restore, cloud workspaces, AI Shell and some database engines.

### How much do paid plans cost?

Indie is 9 dollars per user a month billed yearly. Professional is 14 dollars and Business is 18 dollars on the same basis. Monthly billing costs more.

### Is there a trial of paid features?

Yes. The official pricing page lists a 14 day trial that starts inside the app. No card is needed to start it.

### Does Beekeeper Studio send my data to its servers?

The vendor says connections, queries and results stay on your machine unless you use a cloud workspace. AI features use your own key when you turn them on.

### Can I edit table data in Beekeeper Studio?

Yes. Table data opens in an editable spreadsheet view. Editing SQL query results directly is a paid feature.

### Is Beekeeper Studio safe for production databases?

It can be used with care, but it does not make SQL safe. Use read only access where you can, check every write, and keep backups before you change data.

## Source

Facts checked 13 December 2026 against the official site and pricing page: https://www.beekeeperstudio.io/pricing/ Check it again before you buy.
