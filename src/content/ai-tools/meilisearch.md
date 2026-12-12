---
id: AIT-1466
title: Meilisearch
slug: meilisearch
description: "Meilisearch is a fast search engine for apps and websites, with keyword, vector and hybrid search. Free to run yourself, Cloud from $20 a month."
category: ai-coding-tools
subcategory: Search Tools
topics: [search, vector search, hybrid search, api, developer tools]
entities: [meilisearch]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Meilisearch free?"
    a: "Yes, if you run it on your own server. The engine is open source under the MIT licence, so the software costs nothing. You still pay for your own server. The managed Cloud service is paid."
  - q: "How much does Meilisearch Cloud cost?"
    a: "Cloud starts at $20 a month for the smallest instance. The price varies by region. Disk and outbound bandwidth are billed on top, and larger instances cost more."
  - q: "Is there a free trial for Cloud?"
    a: "Yes. Cloud includes a free trial of 14 days. The pricing page says no credit card is required to start."
  - q: "What is hybrid search in Meilisearch?"
    a: "Hybrid search mixes keyword search with semantic search. Keyword search matches exact words. Semantic search matches meaning, using vectors made by an embedding model. Meilisearch blends both sets of results into one ranked list."
  - q: "Does Meilisearch need a large language model?"
    a: "No. Semantic search uses an embedding model, not a chat model. You can connect a provider such as OpenAI, or use other supported providers. Some providers charge for the embeddings they create."
  - q: "What kind of data can I search?"
    a: "You send documents to an index through the API. Product records, articles, help pages, listings and catalogue items are common examples. Each document needs fields that Meilisearch can search, filter or sort."
  - q: "Can Meilisearch handle typing mistakes?"
    a: "Yes. Typo tolerance is a core part of the engine. A user can mistype a word and still get useful results, which matters for names, brands and long product titles."
  - q: "Should I run it myself or use Cloud?"
    a: "Run it yourself if you want full control and can manage updates, backups and scaling. Use Cloud if you want managed hosting, automatic upgrades and email support, and you accept a monthly bill."
  - q: "Is Meilisearch a database?"
    a: "No. It is a search engine, not your main store of record. Keep your main data in your database, then send a copy of the searchable fields to Meilisearch and keep that copy updated."
  - q: "What are the limits of Meilisearch?"
    a: "It does not write answers like a chatbot, and it does not replace your database. Semantic results depend on the embedding model you choose and on the quality of your documents. Poor data still gives poor results."
vendor: Meilisearch
officialUrl: https://www.meilisearch.com
pricing:
  free: true
  from: 20
  currency: USD
platforms: [web, api, docker]
factsCheckedOn: 2026-12-12
alternatives: [supabase, upstash, convex]
kind: tool
---

## Summary

Meilisearch is a search engine that developers add to a website or an app. Users type a few words and get ranked results very fast, even with a typing mistake. It can also search by meaning by mixing keyword search with vector search. The engine is open source and free to run yourself. Meilisearch Cloud hosts it from $20 a month, with a free trial of 14 days.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Fast search for apps and websites, with keyword, vector and hybrid search |
| Vendor | Meilisearch |
| Free option | Yes. The open source engine is free to run on your own server under the MIT licence |
| Paid plans from | $20 a month for Meilisearch Cloud, varying by region |
| Free trial | 14 days on Cloud, with no credit card required to start |
| AI relevance | Semantic and hybrid search using embedding models that turn text into vectors |
| Platforms | Web dashboard on Cloud, API access, and your own server or container |
| Official site | https://www.meilisearch.com |
| Facts checked on | 12 December 2026 |

## What is Meilisearch?

Instead of writing your own search logic, you send your documents to Meilisearch and it builds an index. When a user searches, your app asks Meilisearch for results and shows them. The official site says results can return in less than 50 milliseconds for search as you type.

Meilisearch is not a chatbot. It does not hold a conversation or write long answers. Its AI value is retrieval. Hybrid search combines keyword matching, which suits exact names and codes, with meaning matching. An embedding model turns each document and query into a list of numbers called a vector. Items with close vectors tend to be about similar things, so users can search with different words and still find the right item.

Real users search in messy ways. One types a product code. Another describes what the product does. Hybrid search aims to cover both, and you can adjust the balance with a setting.

You can run the open source engine yourself and manage the server, updates and backups. Or use Meilisearch Cloud, a managed service with a fixed monthly price by instance size, nine hosting regions and unlimited team members.

Meilisearch is a search layer, not your main database. Your database stays the source of truth, and Meilisearch holds a searchable copy that must stay updated.

## Features

1. **Fast keyword search.** Results return quickly enough for search as you type, where results update on each keystroke. The official site puts this at less than 50 milliseconds.
2. **Typo tolerance.** The engine forgives spelling mistakes, missing letters and swapped letters.
3. **Hybrid and semantic search.** You can configure an embedder so Meilisearch creates vectors for your documents and searches by meaning as well as by words. It batches documents, caches embeddings, and only regenerates them when content changes, according to the documentation.
4. **Filters, facets and sorting.** Users can narrow results by category, price, date or other fields you define. Facets show counts for each filter option.
5. **Relevance controls.** You choose which fields matter most, so a match in a title can rank above a match buried in a long description. You can also set synonyms and stop words.
6. **API and client libraries.** You add documents, change settings and run searches through an API, with client libraries for common languages and frameworks.

## Use cases

1. **Product search in a shop.** Shoppers find items by name or description, then filter by price, size or brand.
2. **Help centre and docs search.** Users find the right guide even when they describe the problem in their own words.
3. **Content and media libraries.** Readers search articles, videos or episodes by topic and meaning, not only by headline words.
4. **Marketplace listings.** Titles from many sellers are inconsistent, yet results stay sensible with filters.
5. **Internal company search.** Staff find policies, project notes and records fast, with access rules handled by the app.
6. **Job and property boards.** Users search by keyword, then narrow by place, salary, rooms or other fields.
7. **Retrieval for an AI assistant.** The engine fetches relevant passages from your documents for a chat model to answer from.
8. **Search inside a product.** A notes app or learning platform lets people find their own items without scrolling long lists.

## Best for

1. **Developers adding search to a product.** You get a ready search engine with an API, instead of building ranking, typo handling and filtering from scratch.
2. **Small teams that want simple pricing.** Cloud charges a fixed monthly price by instance size, no matter how many searches you run, which makes the bill easier to predict.
3. **Teams that want control of their data.** The open source engine can run on your own server, which suits compliance, data residency or cost reasons.
4. **Products where meaning matters.** Hybrid search helps when users describe what they want rather than naming it exactly, such as help content, catalogues and document libraries.

## How to use Meilisearch

1. **Choose how to run it.** Start the free trial on Cloud if you want the fastest start, or install the engine on your own server or in a container if you want full control. For a first test, Cloud removes server work from the picture.
2. **Create an index and add documents.** An index is a collection of searchable documents. Send your records through the API as structured data, with a unique id for each document and clear fields for title, body and any values you want to filter or sort by.
3. **Set the search rules.** Choose which fields are searchable, which fields can be used for filters and sorting, and which fields matter most for ranking. Add synonyms for words your users treat as the same thing.
4. **Add hybrid search if you need it.** Configure an embedder from a supported provider, and write a short document template that picks the fields which best describe each document. Meilisearch then creates and caches the embeddings for you.
5. **Connect your interface and test with real queries.** Put a search box in your app, call the search endpoint, and test with the messy queries real users type, including mistakes and vague descriptions. Tune ranking and filters based on what you see.

## How to get the best results

1. **Clean your documents first.** Short, clear titles beat long copied text. Remove boilerplate that appears in every document, because it adds noise to ranking.
2. **Pick searchable fields with care.** Index the fields a user would actually search. Adding every field can push weak matches above strong ones.
3. **Test hybrid search on your own data.** Compare keyword only results with hybrid results on real queries before you commit to an embedding provider and its costs.
4. **Keep the index in sync.** When a record changes or is deleted in your database, send the same change to Meilisearch. Stale results damage trust fast.
5. **Watch the top results, not only speed.** Review the first few results for common searches, and adjust ranking, synonyms and field weights until they look right.

## Prompts to try

Meilisearch is a search engine, not a chatbot, so these prompts are for planning and testing your search setup with an AI assistant or with your team. Replace the bracketed parts with your own details.

1. **Plan the index.** "I run a [type of site] with [number] records. Each record has [list fields]. Suggest which fields should be searchable, filterable and sortable in Meilisearch, and explain why in plain words."
2. **Build a test query set.** "Write 30 search queries a real user might type on a [type of site], including spelling mistakes, vague descriptions and exact product names. Group them by what the user is trying to find."
3. **Choose synonyms.** "For a [topic] catalogue, list pairs of words users treat as the same thing, such as [example pair]. Keep only pairs that would improve search results, and flag any pair that could cause wrong matches."
4. **Review weak results.** "Here are search queries and the top results they returned: [paste queries and results]. For each one, say whether the top result is right, and suggest one change to fields, ranking or synonyms that would fix it."

## Pros and cons

**Pros:** the engine is free and open source, so you can start at no software cost and keep control of your data. Search is fast, typo tolerance is built in, and the API is simple to learn. Hybrid search adds meaning based matching without forcing you to run a separate vector database. Cloud pricing is fixed by instance size rather than charged per search, and team members are unlimited with no per seat fees.

**Cons:** you still need a developer to integrate it, design the index and keep data in sync. Running it yourself means you own updates, backups, monitoring and scaling. Cloud has no permanent free plan, only a trial of 14 days, and disk plus outbound bandwidth add to the monthly price. Semantic search needs an embedding provider, which can add cost and another account to manage. It is also not a database and not a chatbot, so you need other tools around it for storage and for written answers.

## Pricing

Prices checked on the official pricing page on 12 December 2026. Amounts are in US dollars.

The open source engine is free. You can deploy it on your own infrastructure under the MIT licence with no usage limits, and you pay only for your own server. The work of running it is yours.

Meilisearch Cloud is the managed service. It starts at $20 a month for the smallest instance, called XS, with 0.5 vCPU, 1 GB of RAM and 32 GiB of disk. The price varies by region. You pay a fixed monthly price for the instance size, whatever your search volume, plus disk at $0.165 per GiB with a 32 GiB minimum, and outbound bandwidth at $0.15 per GB. Larger self serve instances go up to XL, with 4 vCPU and 16 GB of RAM. Every plan includes managed infrastructure, resizing, email support and an analytics dashboard. Cloud includes a free trial of 14 days, and no credit card is required to start.

Enterprise is priced through sales. It is aimed at larger and mission critical deployments, with custom infrastructure, dedicated support, single sign on and an uptime service level of up to 99.999 percent.

Plan for embedding costs too. An outside provider may charge for the text it processes, and changing your embedder setup later can mean embedding every document again.

## Responsible use

Search results shape what people see and buy, so treat ranking as a responsibility. Do not hide honest results or push paid placements without telling users. Label promoted results clearly.

Protect the data you index. Only send fields that search truly needs, and never index passwords or private records. Keep private indexes behind your own app controls and guard your access keys. If you use an outside embedding provider, your document text is sent to that provider, so check its data terms first.

Semantic search finds items that seem related in meaning. It does not check facts. If you feed passages to a chat model, show sources and let users open the original document.

## Meilisearch vs alternatives

**Supabase** is a backend platform built around a Postgres database, with authentication, storage and APIs. It can power search inside your database, but search is one part of a much wider platform. Choose Supabase when you need the database and backend first. Choose Meilisearch when search quality, typo tolerance and hybrid ranking are the main problem.

**Upstash** offers serverless data services, including Redis, Kafka and a vector database, priced around usage. Its vector product suits meaning based retrieval inside a serverless stack. Choose Upstash when you want serverless data pieces that scale to zero. Choose Meilisearch when you want a dedicated search engine that blends keyword and semantic results in one index.

**Convex** is a backend platform with a reactive database and server functions, aimed at app developers who want data to update live in the interface. It includes search features inside that platform. Choose Convex when you want one backend for your whole app. Choose Meilisearch when you already have a backend and need a stronger, separate search layer.

### Compare at a glance

| Feature | Meilisearch | Supabase | Upstash | Convex |
| --- | --- | --- | --- | --- |
| Main job | Dedicated search engine | Backend platform with database | Serverless data services | Backend platform with reactive database |
| Keyword and typo tolerant search | Core feature | Possible inside the database | Not the main focus | Included in the platform |
| Vector and hybrid search | Yes, with an embedder you configure | Possible with database extensions | Vector database product | Included in the platform |
| Free option | Yes, run the open source engine yourself | Check the official site | Check the official site | Check the official site |
| Paid plans from | $20 a month for Cloud | Check the official site | Check the official site | Check the official site |
| Best for | Adding strong search to an existing product | Building a full backend around Postgres | Serverless data that scales with usage | Apps that want live data and one backend |

Prices checked 12 December 2026 for Meilisearch. Check each official site before you pay, because prices and plans change.

## Watch: Meilisearch in action

No verified video is listed here yet. To see the product and its documentation, start from the official site at https://www.meilisearch.com and follow the links to the docs and the Cloud trial.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free engine, Cloud pricing, the trial, hybrid search, embedding models, data, typo tolerance, hosting choices and limits.

## Source

Facts and prices checked 12 December 2026 against the official Meilisearch site and pricing page: https://www.meilisearch.com
