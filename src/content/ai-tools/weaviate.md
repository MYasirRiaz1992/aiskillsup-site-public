---
id: AIT-0231
title: Weaviate
slug: weaviate
description: "Weaviate is an open-source vector database with hybrid search and built-in AI modules. Free to self-host, cloud from $45 a month."
category: ai-coding-tools
topics: [vector-database, rag, hybrid-search, semantic-search]
entities: [weaviate]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: Is Weaviate free?
    a: "Yes. The open-source database is free to self-host under a BSD-3 licence, and Weaviate Cloud has an always-free tier with 100,000 objects, 1 GB of memory and 10 GB of disk."
  - q: What is hybrid search in Weaviate?
    a: "Hybrid search runs a vector search and a BM25 keyword search in one query and fuses the results. Dense search catches meaning, keyword search catches exact terms, and together they miss less."
  - q: Can I self-host Weaviate?
    a: "Yes. The Community Edition is free under BSD-3 and runs with Docker, Kubernetes or embedded. A paid Enterprise Edition adds features like shard self-recovery and deduplicated backups."
  - q: What is the difference between Free and Flex?
    a: "Free is an always-free cloud tier for evaluation, with 100,000 objects and one collection. Flex is the pay-as-you-go production plan from $45 a month, with unlimited objects, 1,000 collections and a 99.5 percent uptime SLA."
  - q: Does Weaviate do RAG?
    a: "Yes, with generative search built in. Weaviate retrieves the relevant objects, then passes them to a language model and returns a generated answer, in one API call."
  - q: What are modules in Weaviate?
    a: "Modules extend the database. Vectorizer modules turn text, images or audio into vectors as data arrives. Generative modules connect language models, and reranker modules reorder results."
  - q: What is multi-tenancy in Weaviate?
    a: "Multi-tenancy lets one collection serve many tenants, for example one tenant per customer. Each tenant's data is isolated, and you can turn tenants on and off without touching the others."
  - q: Which clouds does Weaviate Cloud run on?
    a: "AWS and Google Cloud on the Free, Flex and Premium shared plans. Premium dedicated adds Azure. Bring Your Own Cloud runs in your own cloud account."
  - q: What is Engram?
    a: "Engram is a separately billed managed memory product for AI agents, launched by Weaviate in August 2026. It is a second product line alongside the database, with its own pricing."
  - q: Is Weaviate good for production?
    a: "Yes, if you pick the right plan. Flex and Premium add uptime SLAs, backups and support. Self-hosting is free but you run the operations yourself, including upgrades and backups."
vendor: Weaviate
officialUrl: https://weaviate.io
pricing:
  free: true
  from: 45
  currency: USD
platforms: [web, docker, kubernetes, python, typescript]
factsCheckedOn: 2026-12-06
alternatives: [pinecone, qdrant, chroma]
kind: tool
---

## Summary

Weaviate is an open-source vector database that stores your data and its embeddings together, then searches by meaning, keywords, or both at once. It vectorises text, images and more as data arrives, so a RAG app needs less glue code. It is built for developers who want a full search engine they can also self-host.

## Key facts

| | |
|---|---|
| What it does | Open-source vector database with hybrid search, generative search and built-in AI modules |
| Vendor | Weaviate |
| Free plan | Yes, always-free cloud tier and free self-hosted Community Edition |
| Paid plans from | $45 a month (Flex, pay as you go) |
| Premium plans from | $400 a month (Premium, prepaid) |
| Platforms | Web, Docker, Kubernetes, Python, TypeScript |
| Official site | https://weaviate.io |
| Facts checked on | 6 December 2026 |

## What is Weaviate?

Weaviate is a vector database with a different starting point from most rivals. It does not only store vectors. It stores your objects, their vectors and their metadata together, and it can create the vectors itself. When you import a document, a vectorizer module turns it into an embedding automatically, so your app does not need a separate embedding service.

That idea runs through the whole product. Hybrid search combines vector search with BM25 keyword search in a single query. Generative search retrieves the relevant objects and asks a language model to answer from them, in one call. Multi-vector support stores several vectors per object, for example one per language or one per image region. Named vectors let one collection hold vectors from different models at once.

Weaviate is open source under a BSD-3 licence, and you can run it yourself with Docker, Kubernetes or embedded in your own service. The same engine is sold as Weaviate Cloud, a managed service on AWS and Google Cloud, with a free tier, a pay-as-you-go Flex plan and a prepaid Premium plan.

Weaviate also sells Engram, a managed memory product for AI agents launched in August 2026. It is billed separately from the database, per pipeline run, and is a second product line rather than part of the database plans.

Weaviate is not a language model and it is not a chatbot. It is the search and retrieval layer that finds the right information, and the model does the answering.

> **Tip:** Let Weaviate vectorise at import time instead of embedding in your app. It removes a whole service from your stack, and the vectors stay in step with the data they describe.

## Features

1. **Hybrid search.** One query runs vector search and keyword search together and fuses the results. You control the balance with a single alpha value.
2. **Generative search.** Weaviate retrieves the relevant objects and generates an answer from them with a connected language model, in a single API call. That is RAG without the plumbing.
3. **Built-in vectorisation.** Modules turn text, images and audio into vectors as data arrives. You can use Weaviate's hosted models or bring your own, including OpenAI and Cohere.
4. **Multi-vector and named vectors.** Store several vectors per object, or vectors from different models in one collection. Useful for multilingual data and for mixing text and image search.
5. **Multi-tenancy.** One collection serves many tenants, one per customer or team, with isolated data and the ability to switch tenants on and off independently.
6. **GraphQL and REST APIs.** Query with GraphQL for flexible reads, or REST for simple calls. Clients exist for Python, TypeScript, Go and Java, and the database speaks the same API whether it is self-hosted or in the cloud.

## Use cases

1. **RAG chatbot.** A support team stores help articles in Weaviate, and generative search answers each question from the retrieved articles.
2. **Semantic search for documents.** A user asks a question in plain words and finds the document that answers it, even when the words do not match.
3. **Image search.** A media team stores image vectors and searches a photo library by description, or finds visually similar images.
4. **Product search.** A store combines vector search with keyword search, so a shopper finds the product whether they describe it or name it.
5. **Recommendations.** An app finds content similar to what a user liked, using vectors built from titles, descriptions and behaviour.
6. **Knowledge search with cross-references.** A research team links papers, authors and topics, then follows the references from a search result to related work.
7. **Agent memory.** An AI agent stores past actions and conversations, then retrieves the relevant ones when it needs context.
8. **Enterprise search.** A company indexes internal documents across teams and lets staff search them by meaning, with tenants keeping each team's data separate.

## Best for

1. **Teams who want open source.** The database is free to self-host under BSD-3, with no licence fee at any scale.
2. **RAG builders who want less glue code.** Vectorisation, hybrid search and generative search are built in, so the app stays small.
3. **Multi-tenant SaaS.** Tenants isolate each customer's data inside one collection, which keeps the architecture simple.
4. **Enterprises needing control.** Bring Your Own Cloud runs the database in your own cloud account, and Premium dedicated adds HIPAA and PrivateLink.

## How to use Weaviate

1. **Start Weaviate with Docker.** Save a docker-compose file from the Weaviate configuration tool, then run `docker compose up -d`. Weaviate runs at localhost on port 8080.
2. **Install the client.** Install the Weaviate client for Python, TypeScript, Go or Java, and connect to your local instance.
3. **Create a collection with a vectorizer.** Define a collection with a schema for your objects and pick a vectorizer module, so Weaviate creates embeddings as data arrives.
4. **Import objects in batches.** Send your data in batches for speed. Each object gets a vector automatically, and you can add metadata like author or date.
5. **Run a hybrid query.** Search with a text query and a vector, tune the alpha balance between keyword and vector search, and pass the results to your model.

```python
import weaviate

client = weaviate.connect_to_local()
print(client.is_ready())

articles = client.collections.get("Article")
results = articles.query.hybrid(
    query="refund policy",
    limit=5,
)
for item in results.objects:
    print(item.properties["title"])
```

## How to get the best results

1. **Let Weaviate vectorise at import.** Embedding in your app means two systems to keep in step. Vectorisation in the database keeps vectors and data together.
2. **Tune the hybrid alpha.** An alpha of 0.5 balances keyword and vector search. Move it toward 1 for meaning-heavy queries and toward 0 for exact-term queries like product codes.
3. **Use named vectors for multi-modal data.** One collection can hold a text vector and an image vector per object, so a single query can search both.
4. **Batch your imports.** Single-object writes are slow. Batch imports in the hundreds or thousands, and watch memory while a large import runs.
5. **Use multi-tenancy per customer.** One tenant per customer isolates data, makes deletion a single call, and lets you switch a tenant off without touching the others.

## Prompts to try

These three prompts are for the RAG app you build on Weaviate. Test them with generative search and check the answers against the retrieved objects.

1. **Grounded answer.** "Using only these search results, answer in two sentences. If the answer is not in the results, say so. Results: [retrieved objects] Question: [user question]" Good for answers that must stay grounded.
2. **List the evidence.** "List the three most relevant documents from these results, with one line each on why they match. Results: [retrieved objects]" Good for turning search results into a short brief.
3. **Draft a reply.** "Draft a short reply to this customer, grounded in the retrieved help articles. Do not invent policy details. Customer message: [message] Articles: [retrieved objects]" Good for support drafts that stay factual.

## Pros and cons

**Pros:** open source under BSD-3 with free self-hosting; hybrid and generative search built in, so less glue code; automatic vectorisation at import; multi-tenancy and named vectors for complex apps; flexible deployment from embedded to BYOC.

**Cons:** cloud pricing is usage-based and hard to forecast, because it bills by vector dimensions and storage. The Plus tier was removed in mid-2026, so the jump from Flex at $45 to Premium at $400 is large. Some self-hosted features, like shard self-recovery, need a paid Enterprise Edition licence. Self-hosting needs operations skill for upgrades, backups and scaling.

## Pricing

Weaviate Cloud has three tiers, in US dollars. Prices checked 6 December 2026.

- **Free, $0, always free.** For evaluation and prototyping. One cluster per user, 100,000 objects, 1 GB of memory, 10 GB of disk, one collection, 2,000 embedding requests a day and 1,000 Query Agent requests a month. No credit card needed. The old 14-day sandbox is gone.
- **Flex, from $45 a month.** Pay as you go, no commitment, 99.5 percent uptime SLA. Unlimited objects and 1,000 collections. Billed mainly by vector dimensions, from $0.00465 per million dimensions, plus storage from $0.12 per GiB. Backups are billed on top, with 7-day retention.
- **Premium, from $400 a month.** Prepaid contract. Shared deployment with a 99.9 percent SLA, or dedicated with a 99.95 percent SLA, SSO and SAML, 30 to 45 days of backups, and HIPAA and AWS PrivateLink on dedicated. The pricing page now lists Premium as contact sales, while the FAQ still cites a minimum from $400 a month.

Self-managed Weaviate is free as the Community Edition under BSD-3, and you pay only for your own infrastructure. The Enterprise Edition is paid, with object-based pricing and a 30-day trial, and a Platform Edition is custom priced. Engram, the managed memory product for agents, is billed separately per pipeline run.

### Monthly price at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of Weaviate monthly prices: Free 0 dollars, Flex 45 dollars, Premium 400 dollars">
<title>Weaviate monthly prices</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">Free</text>
<rect x="90" y="10" width="4" height="18" fill="#2563eb" />
<text x="100" y="22" font-size="14" fill="#0f1e3d">$0</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">Flex</text>
<rect x="90" y="50" width="34" height="18" fill="#2563eb" />
<text x="130" y="62" font-size="14" fill="#0f1e3d">$45</text>
<text x="0" y="102" font-size="14" fill="#0f1e3d">Premium</text>
<rect x="90" y="90" width="300" height="18" fill="#7c3aed" />
<text x="396" y="102" font-size="14" fill="#0f1e3d">$400</text>
<text x="0" y="150" font-size="12" fill="#64748b">Monthly minimum in US dollars, checked 6 December 2026.</text>
<text x="0" y="168" font-size="12" fill="#64748b">Flex and Premium add usage charges for dimensions and storage.</text>
</svg>

## Responsible use

> **Note:** Vectorisation sends your text to an embedding model, which may run on Weaviate's cloud or a third party. Check where that runs before you index private documents, and keep passwords and secrets out of indexed text entirely.

Do not index personal data you have no right to store. Remember that deleting a document from your app does not delete its object and vector unless you delete it from Weaviate too. For regulated work, check whether the cloud plans meet your rules, or self-host the Community Edition where you control the data.

## Weaviate vs alternatives

**Pinecone** is the managed rival. It is simpler to start, because there is nothing to run, and its flat Builder plan is easy to budget. Weaviate gives you open source, self-hosting and built-in generative search, which Pinecone charges extra for through separate services.

**Qdrant** is the open-source rival written in Rust. It is cheaper at large scale, with strong filtering and quantization, and its cloud pricing is simpler to model. Weaviate is stronger on hybrid search, generative search and automatic vectorisation, which Qdrant leaves to your app.

**Chroma** is the simplest start in the category. It runs embedded in a Python app for free and is the fastest way to prototype RAG. Weaviate is the step up for production, with multi-tenancy, hybrid search and a managed cloud.

### Compare at a glance

| | Weaviate | Pinecone | Qdrant | Chroma |
|---|---|---|---|---|
| Free plan | Yes, always-free cloud tier | Yes, Starter | Yes, forever-free cloud cluster | Yes, free self-hosting |
| Paid plans from | $45 a month (Flex) | $20 a month (Builder) | About $65 a month (Standard) | $250 a month (Cloud Team) |
| Best for | Open-source hybrid search | Zero-ops production RAG | Cheap scale with full control | Fastest RAG prototype |
| Self-hosting | Yes, BSD-3 | No, closed source | Yes, Apache 2.0 | Yes, Apache 2.0 |
| Hybrid search | Yes, built in | Yes | Yes | Cloud only |
| Generative search | Yes, built in | Via Assistant | No | No |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: Weaviate in action

Two videos, both checked 6 December 2026:

- **What is Vector Search? Vector Databases with Weaviate: Part 2** (YouTube, Weaviate community series). An introduction to vector search with a hands-on demo, including a search over the Wikipedia dataset in Weaviate. [Watch on YouTube](https://www.youtube.com/watch?v=v5vqbTussW4)
- **Weaviate + Jina AI for Image Search** (YouTube). A demo of building image search with Weaviate and DocArray, showing how vectors make images searchable by meaning. [Watch on YouTube](https://www.youtube.com/watch?v=rBKvoIGihnY)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, hybrid search, self-hosting, Free versus Flex, RAG, modules, multi-tenancy, supported clouds, Engram, and production use.

## Source

Facts and prices checked 6 December 2026 against Weaviate's pricing page as reported by independent roundups dated November 2026. Re-check on the official site before publishing: https://weaviate.io
