---
id: AIT-1066
title: MongoDB
slug: mongodb
description: "MongoDB is a document database with Atlas cloud hosting and vector search for AI apps. Free M0 cluster available, paid tiers billed by use."
category: ai-coding-tools
subcategory: Databases
topics: [database, vector-search, atlas, embeddings]
entities: [mongodb, atlas, voyage-ai]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is MongoDB free?"
    a: "Yes. The Atlas M0 cluster is free forever for learning and prototypes, with 512 MB storage, shared RAM and vCPU, up to 100 operations per second and 500 connections."
  - q: "Is MongoDB an AI tool?"
    a: "MongoDB itself is a database. Its AI value is Vector Search and Automated Embedding, which help apps you build search your own data by meaning."
  - q: "What is MongoDB Atlas?"
    a: "Atlas is the managed cloud service for MongoDB. It runs on AWS, Google Cloud and Azure across more than 125 regions."
  - q: "What is MongoDB Vector Search?"
    a: "Vector Search stores embeddings in your documents and finds results by meaning. It supports up to 8192 dimensions, approximate and exact search, and hybrid search with full text."
  - q: "How much does MongoDB Atlas cost?"
    a: "M0 is free. Flex starts from $0.011 per hour, about $8 for 30 days, capped at $30 a month. Dedicated M10 was from about $57 a month in recent readings, billed hourly."
  - q: "What is Automated Embedding?"
    a: "Automated Embedding uses Voyage AI models to create embeddings for your data. It became generally available in August 2026, at $0.02 to $0.12 per million tokens."
  - q: "What are the free M0 limits?"
    a: "M0 includes 512 MB storage, shared resources, up to 100 operations per second, 500 connections, 3 search or vector indexes and one cluster per project. Check the limits page for backup details."
  - q: "Can I build a chatbot over my documents with MongoDB?"
    a: "Yes. Store documents and embeddings in MongoDB, use Vector Search to find close matches, and pass those matches to a language model to write the answer."
  - q: "Which clouds does Atlas support?"
    a: "Atlas runs on AWS, Google Cloud and Azure, across more than 125 regions in recent official readings."
  - q: "MongoDB or a dedicated vector database?"
    a: "Choose MongoDB if app data already lives in documents and you want search in the same database. Check the official site for current rival prices."
vendor: MongoDB
officialUrl: https://www.mongodb.com
pricing:
  free: true
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-12
alternatives: [supabase, pinecone, weaviate]
kind: tool
---

## Summary

MongoDB is a document database. You store data as documents, close in shape to the objects your code already uses, and query it from your app. MongoDB Atlas is the managed cloud version, run for you on AWS, Google Cloud or Azure.

MongoDB itself is a database, not a chatbot or a language model. Its AI value is Vector Search and Automated Embedding. They let an app you build search your own documents by meaning, which supports chatbots over company files, product search by intent and recommendations from similar content. The free M0 cluster covers learning and prototypes.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Document database with managed cloud hosting and vector search |
| Vendor | MongoDB |
| Free plan | Yes, Atlas M0 free forever, 512 MB storage, one per project |
| Paid plans | Flex from $0.011 per hour, about $8 for 30 days, capped at $30 a month. Dedicated M10 from about $57 a month in recent readings, billed hourly |
| Cloud providers | AWS, Google Cloud and Azure, more than 125 regions |
| Vector Search | Embeddings in documents, up to 8192 dimensions, approximate and exact search, hybrid with full text |
| Automated Embedding | Voyage AI, generally available August 2026, $0.02 to $0.12 per million tokens |
| Platforms | Web, through MongoDB Atlas |
| Official site | https://www.mongodb.com |
| Facts checked on | 12 December 2026 |

## What is MongoDB?

MongoDB stores records as documents instead of rows in fixed tables. Each document holds fields and values, and documents in one collection can hold different fields. That suits app data such as products, user profiles and articles, which rarely fit one rigid table. Developers work with a shape close to their code, so less translation work sits between app and database.

Atlas is the managed cloud service around MongoDB. You pick a provider and region, and Atlas runs the cluster. Recent official readings put Atlas on AWS, Google Cloud and Azure across more than 125 regions. You connect your app and build, rather than patching database servers yourself.

The AI part needs a plain statement. MongoDB does not write text or answer questions. It stores data and finds the right pieces fast. Vector Search stores embeddings inside documents. An embedding is a list of numbers that captures the meaning of text or other content. Your app turns a user question into an embedding, MongoDB returns the closest documents, and a language model writes the answer from them. Automated Embedding, built with Voyage AI and generally available since August 2026, can create those embeddings for you.

Judge MongoDB on that basis. If you need a model, look elsewhere. If you need app data and search by meaning in one place, it is a strong fit.

## Features

1. **Document database.** Flexible documents with fields and values. Collections can hold different shapes, which suits products, profiles, articles and records that change over time.
2. **Atlas managed cloud.** MongoDB on AWS, Google Cloud or Azure in more than 125 regions, without running database servers yourself.
3. **Vector Search.** Embeddings stored in documents and searched by meaning, up to 8192 dimensions, with approximate search for speed and exact search when every result must be checked.
4. **Hybrid search.** Vector search combined with full text search, for queries that mix meaning with exact words such as a product name or part number.
5. **Automated Embedding.** Voyage AI models create embeddings in the Atlas workflow, at $0.02 to $0.12 per million tokens in recent readings, with 200 million free tokens per model one time.
6. **Free and flexible tiers.** M0 is free forever for learning and prototypes. Flex is a low cost paid step with 5 GB storage. Dedicated clusters such as M10 serve production work.

## Use cases

1. **Chatbot over company documents.** Store help articles with embeddings, find the closest articles per question, and let a language model draft the reply from them.
2. **Product search by intent.** Shoppers describe what they need in plain words. Vector Search finds similar products, while full text still catches exact brand and model names.
3. **Content recommendations.** Store article embeddings and show pieces close in meaning to the one a reader just finished.
4. **App data for a new product.** Store users, orders and settings as documents, start free on M0, then move to Flex or a dedicated cluster as traffic grows.
5. **Internal knowledge search.** Index guides and past tickets so staff find the right page by describing the problem in their own words.
6. **Catalogues with varied fields.** Marketplace items in different categories carry different fields, held naturally as documents.
7. **Personalisation.** Store preferences and history per user, then suggest content similar to what they liked before.
8. **AI feature prototype.** Test retrieval quality on the free cluster with real documents before paying for production tiers.

## Best for

1. **Developers building AI apps.** App data and embeddings in one database means one system to connect, secure and pay for.
2. **Teams already using MongoDB.** Adding Vector Search to stored data beats copying it to a second database and keeping both in sync.
3. **Learners and prototype builders.** M0 costs nothing, needs no server setup, and includes 3 search or vector indexes.
4. **Products with flexible data.** Catalogues, profiles and content with changing fields fit documents better than fixed tables.

## How to use MongoDB

1. **Create an Atlas account and free cluster.** Sign up on the official site and create an M0 cluster in the provider and region closest to your users.
2. **Connect your app.** Add the Atlas connection string to your app settings, keep it out of public code, and test reading and writing a document.
3. **Store your documents.** Insert records into a collection. For AI search, include the text people should find, plus title, source and date fields for filtering and citations.
4. **Add embeddings and a vector index.** Use Automated Embedding with Voyage AI, or store embeddings from a model you choose, then index the embedding field.
5. **Query by meaning and check results.** Embed a user question, run vector search, and read the top matches. Fix source text or chunk size if matches look wrong.

## How to get the best results

1. **Split long documents with care.** One embedding for a whole manual matches everything and nothing. Use focused pieces, keep titles with them, and link back to the source.
2. **Use hybrid search for exact terms.** Meaning search can miss a code or name. Combine it with full text when exact words must match.
3. **Filter before you rank.** Narrow by category, language, date or customer first. Cleaner sets give better matches and protect private data.
4. **Test with real questions.** Run twenty questions users will truly ask and check the returned documents. Repeat after model or chunk changes.
5. **Watch cost and limits.** Free caps on storage, operations and indexes suit prototypes only. Move up before real traffic and check the official limits page.

## Prompts to try

MongoDB is a database, so you do not prompt it like a chatbot. Use these prompts with a coding assistant while you build, replacing the bracketed parts.

1. **Design the document shape.** "Design a MongoDB document for a [product catalogue] with fields for search, filtering and an embedding. Explain each field." Good for a clean start.
2. **Write the search query.** "Write an Atlas Vector Search query for the 5 closest documents to a query embedding, filtered by [category], returning title, text and score." Good for core retrieval.
3. **Plan chunking.** "My documents are [help articles of about 800 words]. Suggest chunk size and overlap for embeddings, with trade offs." Good before embedding a large set.
4. **Debug weak matches.** "Vector search returns the wrong topic for [paste query]. List likely causes in chunking, index and filters, in order." Good when results are close but wrong.

## Pros and cons

**Pros:** app data and embeddings live in one database, with less to sync and secure. Atlas covers three big clouds and more than 125 regions. M0 is a real free starting point, not a short trial. Vector Search supports 8192 dimensions, exact and approximate search and hybrid search. Automated Embedding removes a step from building retrieval.

**Cons:** MongoDB is not a model, so you still need a language model and an app. M0 is small, with 512 MB storage, shared resources and one cluster per project. Usage based pricing is harder to predict than a flat plan. Backup details differ between official pages, so check the limits page for your tier.

## Pricing

Atlas pricing is usage based, so no single starting plan price fits every app. Figures below come from official pages read in November and December 2026, checked 12 December 2026.

M0 is free forever, with 512 MB storage, shared RAM and vCPU, up to 100 operations per second, 500 connections and 3 search or vector indexes, one per project. MongoDB positions it for learning and prototypes. Backup details differ between official pages, so check the limits page before relying on it for data you cannot lose.

Flex is the first paid step, from $0.011 per hour, about $8 for 30 days, capped at $30 a month, with 5 GB storage. A quiet app costs less than a busy one, up to the cap, so the Flex figure is a usage estimate, not a flat plan price.

Dedicated clusters serve production work. M10 was from about $57 a month in recent readings, billed hourly, varying by provider and region. Larger clusters cost more with added resources.

Automated Embedding costs $0.02 to $0.12 per million tokens by Voyage AI model in recent readings, with 200 million free tokens per model one time. Estimate token volume before embedding a large catalogue. Confirm current prices and limits on the official site before you commit.

## Responsible use

Keep connection strings secret and give each app and person only the access they need. Never place credentials in public code or screenshots. Filter vector search so one customer can never retrieve another customer's documents, and test that boundary with real queries.

Embeddings are made from your text and can reveal information about it, so private text needs the same care as the original documents. Show sources where answers come from retrieved documents, and check generated answers before customers see them. Plan backups for your tier, test a restore, and watch spending, because usage based pricing grows with a busy app.

## MongoDB vs alternatives

**Supabase** is a hosted Postgres platform with database, auth and storage together. It suits teams that want tables and SQL. MongoDB suits teams that prefer documents with vector search beside flexible app data. Check official site for current Supabase prices.

**Pinecone** is a dedicated vector database, often paired with a separate main database. MongoDB keeps documents and embeddings together, removing sync work. Check official site for current Pinecone prices.

**Weaviate** is a vector database built around embeddings and search. It suits search first teams. MongoDB suits teams centred on app data, with search as one part of the product. Check official site for current Weaviate prices.

### Compare at a glance

| Feature | MongoDB | Supabase | Pinecone | Weaviate |
|---|---|---|---|---|
| Type | Document database with Atlas cloud | Hosted Postgres platform | Dedicated vector database | Vector database |
| Free plan | Yes, M0 free forever | Check official site | Check official site | Check official site |
| Paid plans from | Flex about $8 for 30 days, capped at $30 a month, usage based | Check official site | Check official site | Check official site |
| Vector search | Yes, up to 8192 dimensions, hybrid with full text | Check official site | Yes, core purpose | Yes, core purpose |
| Best for | App data plus search in one database | SQL apps with auth and storage | Vector search as a separate service | Search first vector workloads |

MongoDB prices checked 12 December 2026. Rival prices change often, so check the official site before you pay.

## Watch

No verified video is listed on this page. For official guides and product news, start at https://www.mongodb.com and follow its Atlas and Vector Search documentation.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free M0 cluster, whether MongoDB is an AI tool, Atlas, Vector Search, pricing, Automated Embedding, free limits, document chatbots, cloud providers and dedicated vector databases.

## Source

Facts and prices checked 12 December 2026 against official MongoDB pages read in November and December 2026, covering Atlas tiers, M0 limits, Vector Search and Automated Embedding. Re-check on the official site: https://www.mongodb.com
