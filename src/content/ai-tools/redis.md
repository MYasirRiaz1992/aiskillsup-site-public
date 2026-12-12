---
id: AIT-1299
title: Redis
slug: redis
description: "Redis is a fast in-memory data store for caching, sessions, queues and vector search in AI apps. Free to self-host, cloud from $5 a month."
category: ai-industry-tools
subcategory: Data and AI Platforms
topics: [database, caching, vector-search, ai-infrastructure]
entities: [redis, redis-cloud, redis-open-source]
priority: P1
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: Is Redis free?
    a: "Yes. Redis Open Source is free to self-host. Redis Cloud also has a free database with 30 MB and 30 connections."
  - q: Is Redis an AI chatbot?
    a: No. Redis is a data store with no prompt box. AI apps use it for caching, sessions, queues and vector search.
  - q: What licence does Redis use now?
    a: "From Redis 8, Redis Open Source is tri-licensed: RSALv2, SSPLv1 or the OSI-approved AGPLv3. Older versions had different terms."
  - q: How much does Redis Cloud cost?
    a: Essentials starts at $5 a month. Pro has a $200 a month minimum. Prices checked 12 December 2026.
  - q: What is the free Redis Cloud limit?
    a: The free database gives 30 MB and 30 connections, for training and prototyping. One free database per account.
  - q: What do people use Redis for in AI apps?
    a: Caching model answers, chat history, sessions, job queues, rate limiting and vector search for retrieval.
  - q: Can Redis do vector search?
    a: Yes. It stores embeddings in hashes or JSON and searches them with metadata filters. Redis 8 added vector sets.
  - q: Do I need a server to use Redis?
    a: No. Start with the free Redis Cloud database. Self-host or pay for a managed plan later.
  - q: Is Redis a replacement for my main database?
    a: Usually not. Keep a main database for lasting records. Use Redis for fast temporary data.
  - q: What is the difference between Redis and MongoDB?
    a: MongoDB is a main document store. Redis is an in-memory store for cache, sessions, queues and vectors.
vendor: Redis Ltd.
officialUrl: https://redis.io
pricing:
  free: true
  from: 5
  currency: USD
platforms: [linux, macos, web]
factsCheckedOn: 2026-12-12
alternatives: [mongodb, clickhouse, duckdb]
kind: tool
---

## Summary

Redis is a fast in-memory data store. Apps use it for caching, sessions, queues and vector search. It is a building block inside AI apps, not a generative AI chatbot. It has no prompt box and it does not write answers for you. Redis Open Source is free to self-host. Redis Cloud has a free 30 MB database, and paid Essentials plans start at $5 a month. Prices checked 12 December 2026.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | In-memory data store for caching, sessions, queues and vector search |
| Vendor | Redis Ltd. |
| Free offer | Redis Open Source free to self-host, plus a free Redis Cloud database with 30 MB and 30 connections |
| Paid plans from | $5 a month for Redis Cloud Essentials, Pro has a $200 a month minimum |
| Licence | From Redis 8, your choice of RSALv2, SSPLv1 or AGPLv3 |
| Platforms | Linux, macOS, and managed cloud on AWS, Azure and Google Cloud |
| Official site | https://redis.io |
| Facts checked on | 12 December 2026 |

## What is Redis?

Redis keeps data in memory, which is why it answers so fast. Your app sends simple commands over the network and Redis returns values stored under keys. It supports rich data types, including strings, hashes, lists, sets, sorted sets and streams. Redis 8 folded in the old Redis Stack tools, so JSON, time series, probabilistic data types and the Redis Query Engine now sit in the core product. Redis 8 also added vector sets for similarity search.

That mix explains the AI link. A chatbot or agent needs fast short term memory, cached answers, job queues and the most relevant document chunks before it replies. Redis can hold all of that in one place. The model still does the thinking and writing. Redis is the fast shelf next to the model, not the model itself.

The licence changed twice, so check it with care. Redis 7.2 and earlier used the BSD 3-Clause licence. In March 2024, new releases moved to RSALv2 or SSPLv1, starting with Redis 7.4. In May 2025, Redis 8 added AGPLv3 as a third option. Today Redis Open Source from version 8 is tri-licensed. You choose RSALv2, SSPLv1 or AGPLv3. Redis calls AGPLv3 the OSI-approved open source option, and RSALv2 and SSPLv1 source-available licences.

## Features

1. **In-memory speed.** Data lives in RAM, so reads and writes are very fast. This is the core reason teams add Redis to an app that feels slow.
2. **Rich data types.** Strings, hashes, lists, sets, sorted sets, streams, JSON and time series cover most app needs without extra tools.
3. **Vector search.** Store embeddings in hashes or JSON documents. Search by nearest neighbour or range, and filter by metadata such as category or date. This powers retrieval in AI apps.
4. **Caching and semantic caching.** Cache exact answers for repeat requests. With semantic caching, similar questions can reuse a stored answer, which can cut model calls and cost.
5. **Queues and messaging.** Lists and streams work as job queues. Pub/sub messaging lets parts of your app notify each other in real time.
6. **Persistence and replication options.** Redis can save data to disk and copy data to replicas. Managed Redis Cloud plans add replication, backups and high availability options on paid tiers.

## Use cases

1. **Caching model answers.** A support bot stores answers to common questions. Repeat questions return at once and skip a paid model call.
2. **Chat history and sessions.** Keep each session and recent messages in Redis for fast context.
3. **Retrieval for AI answers.** Store document embeddings in Redis and fetch the closest chunks for each question.
4. **Job queues.** Slow work such as file processing, image jobs or report building goes into a Redis queue. Worker processes pick jobs up one by one.
5. **Rate limiting.** An API counts requests per user in Redis and blocks abuse when a limit is hit. Counters reset on a timer.
6. **Leaderboards and counters.** Sorted sets rank players, posts or products by score. Hashes and counters track views and likes in real time.
7. **Agent memory.** An agent stores short term state in Redis during a task, such as steps done and facts found, and reads it back at each step.
8. **Fast product data.** A shop caches prices and stock flags, so busy pages skip the main database.

## Best for

1. **Developers building AI apps.** One store covers cache, sessions, queues and vectors, so there are fewer moving parts to run.
2. **Web apps with slow pages.** A cache in front of a busy database is the classic Redis job and often the quickest win.
3. **Teams that want a free start.** Self-host Redis Open Source at no licence cost, or use the free 30 MB cloud database for a prototype.
4. **Real time features.** Counters, rankings, presence and notifications all suit a fast in-memory store.

## How to use Redis

1. **Pick how you will run it.** For learning, create a free Redis Cloud database. For control, install Redis Open Source on Linux or macOS, or run it in Docker.
2. **Connect from your app.** Install a Redis client library for your language. Use the host, port and password from your cloud console or local setup.
3. **Store and read a value.** Set a key with a value, then read it back. Add an expiry time for cache entries so old data clears itself.
4. **Choose the right data type.** Use hashes for objects, lists or streams for queues, sorted sets for rankings, and JSON or hashes with vectors for search.
5. **Plan for failure.** Turn on persistence if data must survive a restart. For production, use replication or a managed plan, and test what happens when Redis is down.

## How to get the best results

1. **Cache with a clear expiry.** Every cache entry should have a time limit. Stale answers hurt trust more than a slightly slower fresh answer.
2. **Keep the main database as the source of truth.** Treat Redis as fast temporary storage unless you have tested persistence and backups with care.
3. **Watch memory use.** Redis holds data in RAM, and RAM is the limit you pay for. Set a max memory policy and check key sizes before launch.
4. **Name keys with a pattern.** A pattern such as user, session and id parts makes debugging and cleanup far easier later.
5. **Measure before you scale.** Track cache hit rate, memory use and slow commands. Fix the hottest keys first instead of buying a bigger plan at once.

## Prompts to try

Redis has no prompt box, so these are planning prompts for a separate chatbot. Paste them into the chatbot you already use, and replace the bracketed parts with your own details.

1. **Plan a cache.** "I run a [type of app] and my slowest page reads [data] from a database. Show me a simple Redis caching plan with key names, expiry times and risks." Good for a first design.
2. **Design a queue.** "Design a Redis job queue for [task] in [language]. Include how workers retry failed jobs and how I stop the same job running twice." Good before you write code.
3. **Plan vector search.** "I have [number] documents for an AI assistant. Explain how to store embeddings in Redis, what metadata to keep, and how to test search quality." Good for retrieval projects.
4. **Check the licence.** "Explain in plain words what RSALv2, SSPLv1 and AGPLv3 mean for a small company that self-hosts Redis 8 for its own app. Flag what needs a lawyer." Good for a first read, not legal advice.

## Pros and cons

**Pros:** very fast reads and writes, one tool for cache, sessions, queues and vector search, free to self-host, a free cloud database for prototypes, and client libraries for common languages. Redis 8 brought JSON, search and time series into the core product, so there is less to install.

**Cons:** data in RAM costs more than data on disk, so large datasets get expensive. It is not a chatbot and gives no answers on its own. The licence changed in 2024 and again in 2025, so teams must check terms for their version and use case. Running it well in production still takes care with memory, persistence and failover.

## Pricing

Redis Open Source is free to download and self-host. You pay for your own server and your own time. Redis Cloud is the managed service from Redis Ltd. Prices below are in US dollars and were checked on the official pricing page on 12 December 2026.

Free Redis Cloud Essentials costs $0 for one database with 30 MB and 30 connections, made for training and prototyping. One free database per account.

Essentials starts at $0.007 an hour, shown as $5 a month. It is a shared single database, listed at 250 MB to 100 GB of RAM and SSD, with SAML SSO, role based access control, encryption, up to 99.99 percent uptime and basic support only.

Pro starts at $0.014 an hour with a $200 a month minimum, and the first $200 free. It is a dedicated deployment with unlimited RAM, multiple databases, active-active multi-region support, private connectivity and up to 99.999 percent uptime. Check the pricing page before you buy.

## Responsible use

Redis often holds session tokens, chat history and cached answers. Protect it like a database. Use a strong password and encryption in transit, and never expose it to the open internet without access controls. Set expiry times so personal data clears itself.

Check the licence before you build a business on Redis. RSALv2, SSPLv1 and AGPLv3 have different duties, above all if you modify Redis or offer it as a service. This page is not legal advice.

Cached AI answers can go stale and vector search can return the wrong chunks. Refresh cached content, show sources where you can, and test retrieval with real questions.

## Redis vs alternatives

**MongoDB** is a main document store for app records. Pick it as your system of record. Pick Redis for cache, sessions, queues or vectors next to it. Many apps use both.

**ClickHouse** is built for fast analytics over huge tables, such as reports and dashboards. Redis wins for tiny fast reads and writes, one key at a time.

**DuckDB** runs inside your app or laptop for local SQL analysis of files and tables. Redis suits shared fast state across many app servers.

### Compare at a glance

| Feature | Redis | MongoDB | ClickHouse | DuckDB |
| --- | --- | --- | --- | --- |
| Main job | Cache, sessions, queues, vector search | Main document database | Analytics over large tables | Local analytics with SQL |
| Free offer | Free self-host and free 30 MB cloud database | Check official site | Check official site | Check official site |
| Paid plans from | $5 a month for Redis Cloud Essentials | Check official site | Check official site | Check official site |
| Best for | Fast temporary data in web and AI apps | App records and documents | Reports and dashboards | File and table analysis |
| Runs where | Self-host or managed cloud | Self-host or managed cloud | Self-host or managed cloud | Inside your app or laptop |

Redis prices checked 12 December 2026. Rival prices change often, so check the official site for each tool before you pay.

## Watch: Redis in action

No verified video is listed here yet. Start with the official Redis site and documentation at https://redis.io, where you can read the guides and create a free database.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions on the free offer, licence, pricing and vector search.

## Source

Checked 12 December 2026 on the official Redis site. Pricing: https://redis.io/pricing. Licence announcement: https://redis.io/blog/agplv3/. Free limits from Redis Cloud docs at https://redis.io.
