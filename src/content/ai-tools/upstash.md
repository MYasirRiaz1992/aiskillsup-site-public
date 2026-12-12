---
id: AIT-1441
title: Upstash
slug: upstash
description: "Upstash is a serverless data platform with Redis, Vector search, QStash messaging and Workflow. Free plans available, Fixed Redis from $10 a month."
category: ai-coding-tools
subcategory: Serverless Databases
topics: [redis, serverless, database, vector-search]
entities: [upstash, redis]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Upstash free?"
    a: "Yes. Redis has a free plan with 250 MB of data, 10 GB of monthly bandwidth, 500K monthly commands and 1 free database for prototypes and hobby projects."
  - q: "How much does Upstash Redis cost?"
    a: "Pay as You Go costs $0.2 per 100K commands plus storage at $0.25 per GB. Fixed plans start from $10 a month. Enterprise pricing is custom."
  - q: "Is Upstash an AI chatbot?"
    a: "No. The core Redis product is data infrastructure for apps. Upstash Vector supports AI apps that need vector search, but Upstash itself is not a chatbot."
  - q: "What products does Upstash offer?"
    a: "Current readings of the official pages list Redis, Vector, QStash and Workflow. Each product has its own free limits and pay as you go pricing."
  - q: "How does Upstash Redis connect to an app?"
    a: "You can connect with a REST API or with the Redis protocol. Global replication is available for apps with users in more than one place."
  - q: "What is the free temporary Redis database?"
    a: "Upstash offers a free temporary Redis database through a POST request with no signup. It expires in 3 days unless you claim it."
  - q: "What does the Prod Pack add?"
    a: "The Prod Pack adds $200 a month per database for an SLA, multi zone high availability, encryption at rest, SOC 2, Prometheus and Datadog."
  - q: "Can I cap my Upstash bill?"
    a: "Yes. A budget cap is available on Pay as You Go, which helps you control spend when command volume is hard to predict."
  - q: "What are the Vector, QStash and Workflow free limits?"
    a: "Vector includes 10K daily queries and 1 GB free. QStash includes 1,000 messages a day free. Workflow includes 1,000 steps a day free."
  - q: "Should I choose Fixed or Pay as You Go Redis?"
    a: "Choose Pay as You Go when usage is small or uneven. Choose Fixed when you want a known monthly price with unlimited commands from $10 a month."
vendor: Upstash
officialUrl: https://upstash.com/pricing
pricing:
  free: true
  from: 10
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-12
alternatives: [supabase, convex, appwrite]
kind: tool
---

## Summary

Upstash is a serverless data platform for developers. Its core product is Redis, a fast data store used for caching and other app data. Upstash also offers Vector for vector search in AI apps, QStash for messaging and Workflow for multi step jobs. Redis has a free plan, Pay as You Go pricing per unit and Fixed plans from $10 a month. State it plainly at the start: core Redis is data infrastructure, not a chatbot.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Serverless Redis, Vector search, QStash messaging and Workflow |
| Vendor | Upstash |
| Free plan | Yes, Redis free with 250 MB data and 500K monthly commands |
| Paid plans from | Fixed Redis from $10 a month, Pay as You Go priced per unit |
| Connection | REST API and Redis protocol, with global replication |
| Best known for | Serverless Redis for prototypes, hobby projects and production apps |
| Official site | https://upstash.com/pricing |
| Facts checked on | 12 December 2026 |

## What is Upstash?

Upstash gives developers data services without running their own servers. You create a database, connect your app, and pay for the plan or usage you choose.

Redis is the main product. Apps use it when data must be read and written very quickly, such as cached results. Upstash Redis can be reached through a REST API, which suits serverless functions, or through the standard Redis protocol. Global replication copies data across regions, and extra read regions can be added on Fixed plans.

The wider platform matters for AI builders. Vector stores vectors and answers similarity queries, the kind of search many AI apps use to find relevant text. QStash handles messages and Workflow runs steps in order. None of this makes Upstash a chatbot. It is the data layer underneath an app.

For testing, Upstash offers a free temporary Redis database through a POST request with no signup. It expires in 3 days unless claimed, so treat it as a quick trial only.

## Features

1. **Serverless Redis.** A managed Redis database with a free plan, Pay as You Go pricing and Fixed plans. You create the database and connect, rather than running a server yourself.
2. **REST API and Redis protocol.** Connect over HTTP with the REST API, or use the Redis protocol when your app or library expects a normal Redis connection.
3. **Global replication.** Data can be replicated across regions for apps with users in different places. On Fixed plans, each extra read region adds $5 a month.
4. **Vector search.** Upstash Vector supports AI apps that search by meaning. The free level includes 10K daily queries and 1 GB, then pay as you go is $0.40 per 100K requests.
5. **QStash messaging.** QStash moves messages between services and jobs. It includes 1,000 messages a day free, then $1 per 100K messages.
6. **Workflow steps.** Workflow runs multi step jobs in order. It includes 1,000 steps a day free, then $1 per 100K steps.

## Use cases

1. **Caching API results.** Store a slow or costly result in Redis and serve it again quickly until it needs a refresh.
2. **Speeding up a web app.** Keep frequently read data in Redis so pages and API calls answer faster under load.
3. **Prototyping an idea.** Start on the free Redis plan or a temporary database, test the idea, then claim or upgrade only if it works.
4. **Building an AI search feature.** Store vectors in Upstash Vector and query them to find the most relevant content for an answer.
5. **Sending background messages.** Use QStash when one part of an app needs to hand work to another part without blocking the user.
6. **Running ordered jobs.** Use Workflow when a task has several steps that must happen in sequence and be tracked.
7. **Serving users in many regions.** Use global replication and read regions so data sits closer to the people reading it.
8. **Keeping costs tied to use.** Start with Pay as You Go and a budget cap while traffic is small, then move to Fixed when usage steadies.

## Best for

1. **Developers building serverless apps.** The REST API fits apps that run as functions and cannot hold a long lived connection easily.
2. **Hobby builders and prototypes.** The free Redis plan and the temporary database make it cheap to test an idea before paying.
3. **AI app builders.** Vector gives an AI app a search layer, while Redis, QStash and Workflow cover caching, messages and steps.
4. **Teams that want predictable options.** Pay as You Go suits uneven use, Fixed suits steady use, and the Prod Pack adds production controls.

## How to use Upstash

1. **Pick the product you need.** Choose Redis for fast app data, Vector for AI search, QStash for messages or Workflow for ordered steps. Do not buy all four by default.
2. **Start free.** Create a free Redis database for a prototype, or use the temporary database through a POST request for a quick test with no signup.
3. **Connect your app.** Use the REST API for serverless code or the Redis protocol for a standard Redis client, and keep your credentials out of public code.
4. **Test with real shaped data.** Run the reads and writes your app will actually make, and watch command counts against the free limit of 500K monthly commands.
5. **Set a budget and upgrade on evidence.** Turn on a budget cap on Pay as You Go, claim a temporary database before its 3 days end, and move to Fixed when the numbers justify it.

## How to get the best results

1. **Estimate commands before you scale.** Pay as You Go is priced per 100K commands, so a chatty app can cost more than a quiet one with the same data size.
2. **Choose the pricing model on purpose.** Pay as You Go rewards small and uneven use. Fixed from $10 a month rewards steady use with unlimited commands.
3. **Use the budget cap early.** Set it before launch, not after a surprise bill, especially while you are still learning your traffic pattern.
4. **Add read regions only where users are.** Each extra read region on Fixed adds $5 a month, so add regions for real demand, not for a map that looks complete.
5. **Treat temporary databases as temporary.** Anything in a free temporary database is gone in 3 days unless claimed, so never store the only copy of important data there.

## Prompts to try

These are planning prompts for an AI assistant or for your own notes. Upstash itself does not answer prompts.

1. **Plan a cache.** "My app calls a slow API for product data that changes once an hour. Plan what to store in Redis, when to refresh it and how to estimate monthly commands."
2. **Compare pricing models.** "Estimate my Upstash Redis cost at 2 million commands a month and 1 GB of data on Pay as You Go, then compare it with Fixed from $10 a month."
3. **Design an AI search layer.** "I am building an AI help centre. Plan how documents become vectors, how queries run against Upstash Vector and what the free limits allow me to test."
4. **Map messages and steps.** "My app sends email, updates records and notifies users after signup. Plan which parts belong in QStash messages and which belong in Workflow steps."

## Pros and cons

### Pros

1. Free Redis plan with 250 MB data, 10 GB monthly bandwidth and 500K monthly commands.
2. Two connection styles, REST API and Redis protocol, so serverless and standard apps both fit.
3. Clear choice between Pay as You Go per unit and Fixed from $10 a month.
4. Vector, QStash and Workflow sit beside Redis, which suits AI apps that need more than a cache.
5. Budget cap on Pay as You Go helps control spend.

### Cons

1. Pay as You Go costs rise with command volume, so busy apps must watch usage closely.
2. The free plan allows 1 free database, which limits how much you can test at once.
3. Production controls such as an SLA and encryption at rest sit in the Prod Pack at plus $200 a month per database.
4. A temporary database expires in 3 days unless claimed, so it is easy to lose test data by forgetting.

## Pricing

Prices below come from the official pricing page, read on 12 December 2026. Check it before you buy, because usage pricing depends on your volume.

Redis Free costs $0. It includes 250 MB of data, 10 GB of monthly bandwidth, 500K monthly commands and 1 free database. Upstash positions it for prototypes and hobby projects.

Redis Pay as You Go is priced per unit, not as a flat monthly fee. Commands cost $0.2 per 100K commands, with unlimited commands and unlimited bandwidth. Data can reach 100 GB, storage costs $0.25 per GB, and bandwidth is free up to 200 GB, then $0.03 per GB. A budget cap is available.

Redis Fixed starts from $10 a month. The entry level includes 250 MB of data, 50 GB of bandwidth and unlimited commands. Each extra read region adds $5 a month.

The Prod Pack adds $200 a month per database. It covers an SLA, multi zone high availability, encryption at rest, SOC 2, Prometheus and Datadog. Enterprise pricing is custom.

The other products have their own free levels. Vector is free for 10K daily queries and 1 GB, then $0.40 per 100K requests. QStash is free for 1,000 messages a day, then $1 per 100K messages. Workflow is free for 1,000 steps a day, then $1 per 100K steps.

## Responsible use

Treat database credentials like passwords and keep them in server side settings, never in public code. Think before storing personal data, since encryption at rest and SOC 2 are listed with the Prod Pack rather than the entry plans. Set a budget cap so a bug or traffic spike cannot run up an open ended bill. Upstash stores and moves data; it does not check whether content your AI app generates is true.

## Upstash vs alternatives

Upstash suits developers who want serverless Redis first, with Vector, QStash and Workflow in the same platform. Supabase, Convex and Appwrite are the closest alternatives in this directory. Compare the backend shape you want, the free limits you will use and the paid price at your expected volume. Rival prices change, so check each official site.

### Compare at a glance

| Tool | Focus on this page | Free plan | Paid price |
|---|---|---|---|
| Upstash | Serverless Redis, Vector, QStash and Workflow | Yes, Redis free plan | Fixed Redis from $10 a month, Pay as You Go per unit |
| Supabase | Alternative backend platform in this directory | Check official site | Check official site |
| Convex | Alternative backend platform in this directory | Check official site | Check official site |
| Appwrite | Alternative backend platform in this directory | Check official site | Check official site |

## Watch: Upstash in action

No verified video is included on this page. For current product and pricing detail, use the official Upstash page at https://upstash.com/pricing and read the plan terms there before you sign up.

## Frequently asked questions

Common questions about pricing, products and connection options are answered in the FAQ section of this page.

## Source

Official Upstash pricing page, https://upstash.com/pricing, read on 12 December 2026, with December 2026 readings of the official product pages for Vector, QStash and Workflow. Prices and limits can change, so confirm them on the official site before buying.
