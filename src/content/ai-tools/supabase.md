---
id: AIT-0940
title: Supabase
slug: supabase
description: "Supabase is an open source backend platform built on Postgres with auth, storage, realtime data, Edge Functions and vector search for apps."
category: ai-coding-tools
subcategory: Backend Platforms
topics: [backend, database, postgres, authentication, storage, vector search]
entities: [Supabase, Postgres, pgvector]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "What is Supabase?"
    a: "Supabase is an open source backend platform built on Postgres. It gives an app a database, auth, storage, realtime features and Edge Functions."
  - q: "Is Supabase an AI model?"
    a: "No. Supabase is a backend platform. You bring your own AI model and connect it to your app and your data."
  - q: "What does the free plan include?"
    a: "The free plan includes 2 active projects, a 500 MB database, 50,000 monthly active users, 1 GB of storage and 5 GB of egress."
  - q: "Does a free project pause?"
    a: "Yes. A free project pauses after a week with no activity. Plan for this when you test an idea or share a demo."
  - q: "How much does the Pro plan cost?"
    a: "The Pro plan costs 25 dollars per month. Usage above the included limits can add extra cost on top."
  - q: "What does the Pro plan include?"
    a: "Pro includes 100,000 monthly active users, 8 GB of disk, 250 GB of egress and 100 GB of storage, plus compute credits."
  - q: "Can Supabase store vector embeddings?"
    a: "Yes. With pgvector, embeddings can live in the same Postgres database as the rest of your app data."
  - q: "What is the hosted MCP server for?"
    a: "The hosted MCP server lets coding agents work with your Supabase project through a standard connection."
  - q: "Does the dashboard have an AI assistant?"
    a: "Yes. The dashboard includes an AI assistant that can help while you work on your project."
  - q: "How much does the Team plan cost?"
    a: "The Team plan costs 599 dollars per month. Confirm current prices on the official site before you buy."
vendor: Supabase
officialUrl: https://supabase.com
pricing:
  free: true
  from: 25
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-12
alternatives: [replit, cursor, bubble]
kind: tool
---

## Summary

Supabase is an open source backend platform built on Postgres. It gives a web or mobile app the parts that sit behind the screen. These parts include a database, user auth, file storage, realtime updates and Edge Functions. It also supports pgvector, so vector embeddings can live in the same database as your normal app data. Supabase is not an AI model. You bring your own AI model and use Supabase to store data and run backend tasks. A free plan lets you test an idea before you pay.

## Key facts

| Field | Detail |
| --- | --- |
| Vendor | Supabase |
| Type | Open source backend platform |
| Database | Postgres |
| Main parts | Auth, storage, realtime, Edge Functions |
| Vector search | pgvector embeddings in the same database |
| AI help | Dashboard AI assistant and hosted MCP server |
| Free plan | Yes, with limits |
| Paid plans | Pro from 25 dollars per month, Team 599 dollars per month |
| Platform | Web |
| Official site | https://supabase.com |

## What is Supabase?

Supabase is a backend platform for people who build apps. Apps need a place to store records, a way for users to sign in, a place for files, and code that runs on a server. Supabase brings these parts together around a Postgres database. You can start with a hosted project on the web and manage it from a dashboard.

Supabase does not give you a chat model or a text model. If your app uses AI, you connect a model from another provider. Your app can then save prompts, results, user records and files in Supabase. With pgvector, it can also save embeddings in the same database. The dashboard AI assistant can help during setup, and the hosted MCP server gives coding agents a standard way to connect to your project.

## Features

1. **Postgres database.** Each project is built on Postgres. You store tables, rows and relations in a database that many developers already know. This suits app data such as users, orders, posts and settings.

2. **Auth for users.** Supabase includes auth, so your app can handle user accounts and sign in. You can link user records to rows in your database and control who can see or change each record.

3. **File storage.** Storage gives your app a place for files such as images, documents and uploads. A record can hold a title and owner, while storage holds the file itself.

4. **Realtime updates.** Realtime features let an app react when data changes. A page can show new records without a manual refresh. This suits chat, live lists, shared boards and status screens.

5. **Edge Functions.** Edge Functions let you run backend code for tasks that should not sit in the browser. You can use them for checks, calls to other services and small jobs linked to your data.

6. **pgvector and AI support.** pgvector lets you store embeddings in the same Postgres database as your app data. This helps search by meaning, not only by exact words.

## Use cases

1. **AI chat app data.** Save users, chats and results in Postgres while your chosen model creates the replies.

2. **Search by meaning.** Store embeddings with pgvector and find records that match the meaning of a question.

3. **A new web app.** Start with auth, storage and a database in one project, then add pages and features as you learn.

4. **A mobile app backend.** Give a phone app one backend for accounts, records, files and realtime updates.

5. **A small team tool.** Build an internal tool with shared records and live updates for the team.

6. **User uploads.** Let users upload images or documents and link each file to their account record.

7. **A demo or prototype.** Use the free plan to test an idea with real data before you spend money.

8. **Coding agent workflow.** Connect a coding agent through the hosted MCP server so it can work with project context.

## Best for

1. **Developers who know Postgres.** If you already like SQL and Postgres, Supabase will feel familiar.

2. **Founders who need speed.** A small team can launch with auth, storage and a database in one place.

3. **Builders of AI apps.** Supabase suits apps that need user data and embeddings in one database. You still bring your own AI model.

4. **People who value open source.** The platform is open source and built on Postgres.

## How to use Supabase

1. **Create a project.** Go to the official site and start a project. The free plan allows 2 active projects.

2. **Plan your tables.** Decide what records your app needs before you build pages. Write down users, main records and links between them.

3. **Add auth and storage.** Set up user sign in if people need accounts. Add storage if users will upload files.

4. **Connect your app.** Link your app to the project and test basic actions. Create a record, read it back, update it and delete a test record.

5. **Add AI parts if needed.** Connect your chosen AI model in your app code. If you need search by meaning, store embeddings with pgvector.

## How to get the best results

1. **Start small.** Build one clear feature first and test it with real records.

2. **Guard your data rules.** Decide who can read and change each table. Test with a normal user account, not only with an admin view.

3. **Watch free plan limits.** The free plan has a 500 MB database, 1 GB of storage and 5 GB of egress, and pauses after a week idle.

4. **Keep embeddings tidy.** If you use pgvector, note which model made each embedding and when.

5. **Check costs as you grow.** Paid plans include set limits, and usage above those limits can add cost. Review usage each month.

## Prompts

Use these example prompts with the dashboard AI assistant or a coding agent. Check every result before you use it.

> "Plan simple Postgres tables for a notes app with users, notes and tags. Explain each table in plain words."

> "Show me how to store a text embedding with pgvector beside the record it came from."

> "Check this table plan and tell me which fields should link to a user account."

> "Write a short test list for sign in, file upload and realtime updates in my app."

## Pros and cons

### Pros

1. It is open source and built on Postgres, a standard database.
2. Auth, storage, realtime and Edge Functions sit in one platform.
3. pgvector keeps embeddings in the same database as app data.
4. The free plan is enough to test many early ideas.
5. The hosted MCP server helps coding agents connect to a project.

### Cons

1. It is not an AI model, so you must connect a model from elsewhere.
2. Free projects pause after a week with no activity.
3. Free limits on database size, storage and egress are modest.
4. Usage above paid plan limits can add extra cost.
5. You still need care with data rules, costs and app design.

## Pricing

Supabase has a free plan. It includes 2 active projects, a 500 MB database, 50,000 monthly active users, 1 GB of storage and 5 GB of egress. A free project pauses after a week idle. This plan suits learning, testing and early prototypes.

The Pro plan costs 25 dollars per month. It includes 100,000 monthly active users, 8 GB of disk, 250 GB of egress and 100 GB of storage. It also includes compute credits. Usage above the included limits is charged on top, so your final bill can be higher than the base price.

The Team plan costs 599 dollars per month. It is aimed at larger teams with bigger needs. Prices and limits can change, so confirm prices on the official site before you buy or upgrade.

## Responsible use

Treat user data with care. Collect only what your app needs, and tell users how you use it. Set clear rules for who can read or change each record, and test those rules with normal accounts. If your app uses AI, check model output before you show it as fact. Keep private data out of prompts unless you have permission. Watch storage and egress so costs stay under control.

## Supabase vs alternatives

Replit, Cursor and Bubble focus on different parts of building software. Supabase focuses on the backend and the database. Replit and Cursor focus more on writing and running code. Bubble focuses on building apps with visual tools. Many people use Supabase with a coding tool, rather than instead of one.

### Compare at a glance

| Tool | Main focus | Starting price |
| --- | --- | --- |
| Supabase | Backend platform on Postgres | Free plan, Pro 25 dollars per month |
| Replit | Coding workspace | Check official site |
| Cursor | Code editor with AI help | Check official site |
| Bubble | Visual app builder | Check official site |

## Watch

No verified video is listed here. Visit the official site at https://supabase.com to see current product details, docs and pricing.

## FAQ

### What is Supabase?

Supabase is an open source backend platform built on Postgres. It gives an app a database, auth, storage, realtime features and Edge Functions.

### Is Supabase an AI model?

No. Supabase is a backend platform. You bring your own AI model and connect it to your app and your data.

### What does the free plan include?

The free plan includes 2 active projects, a 500 MB database, 50,000 monthly active users, 1 GB of storage and 5 GB of egress.

### Does a free project pause?

Yes. A free project pauses after a week with no activity. Plan for this when you test an idea or share a demo.

### How much does the Pro plan cost?

The Pro plan costs 25 dollars per month. Usage above the included limits can add extra cost on top.

### What does the Pro plan include?

Pro includes 100,000 monthly active users, 8 GB of disk, 250 GB of egress and 100 GB of storage, plus compute credits.

### Can Supabase store vector embeddings?

Yes. With pgvector, embeddings can live in the same Postgres database as the rest of your app data.

### What is the hosted MCP server for?

The hosted MCP server lets coding agents work with your Supabase project through a standard connection.

### Does the dashboard have an AI assistant?

Yes. The dashboard includes an AI assistant that can help while you work on your project.

### How much does the Team plan cost?

The Team plan costs 599 dollars per month. Confirm current prices on the official site before you buy.

## Source

Official site: [Supabase](https://supabase.com). Facts and prices were checked on 12 December 2026. Confirm current prices and limits on the official site before you buy.
