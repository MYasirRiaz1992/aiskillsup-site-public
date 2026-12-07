---
id: AIT-0233
title: Qdrant
slug: qdrant
description: "Qdrant is an open-source vector database written in Rust, built for fast filtered search at scale. Free to self-host, cloud from $65 a month."
category: ai-coding-tools
topics: [vector-database, rag, semantic-search, open-source]
entities: [qdrant]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: Is Qdrant free?
    a: "Yes. The open-source database is free under Apache 2.0, and Qdrant Cloud has a forever-free cluster with 0.5 vCPU, 1 GB of RAM and 4 GB of disk."
  - q: How much does Qdrant Cloud cost?
    a: "Standard is usage-based and billed hourly for the vCPU, RAM and disk your cluster uses, from about $65 a month. The pricing page lists no rate card, so use the calculator. Qdrant's own calculator puts 1M 1,536-dimension vectors at $102.51 a month, or $34.17 with scalar quantization."
  - q: What is quantization in Qdrant?
    a: "Quantization compresses vectors so they use less memory. Scalar quantization can cut memory use by up to 4 times, with a small loss of accuracy. Qdrant also supports product and binary quantization."
  - q: Can Qdrant do hybrid search?
    a: "Yes. Qdrant combines dense vectors with sparse vectors and BM25 keyword search, fused with reciprocal rank fusion. It also supports multivector search for models like ColBERT."
  - q: How is Qdrant different from Pinecone?
    a: "Qdrant is open source under Apache 2.0 and you can self-host it for free, while Pinecone is closed source and managed only. Qdrant is usually cheaper at large scale, while Pinecone needs no operations at all."
  - q: Does Qdrant support multi-tenancy?
    a: "Yes. Qdrant supports multi-tenant collections with payload-based partitioning, so one collection can serve many customers with isolated data."
  - q: What is the free tier limit?
    a: "The forever-free cloud cluster has 0.5 vCPU, 1 GB of RAM and 4 GB of disk on a single node. That holds about 250,000 uncompressed 1,536-dimension vectors."
  - q: Which languages does Qdrant support?
    a: "Qdrant has official clients for Python, TypeScript, Go, Rust, Java, C Sharp and PHP, plus a REST API and a gRPC API."
  - q: Is Qdrant good for production RAG?
    a: "Yes. It is used in production RAG at large scale, with distributed sharding and replication, on-disk HNSW for 100M-plus vectors on a single node, and filtered search with full recall."
  - q: What is FastEmbed?
    a: "FastEmbed is Qdrant's lightweight library for generating embeddings. It runs small embedding models locally, so you can create vectors without calling an external embedding service."
vendor: Qdrant
officialUrl: https://qdrant.tech
pricing:
  free: true
  from: 65
  currency: USD
platforms: [web, docker, kubernetes, python, typescript, go, rust]
factsCheckedOn: 2026-12-06
alternatives: [pinecone, weaviate, chroma]
kind: tool
---

## Summary

Qdrant is an open-source vector database written in Rust, built for fast, filtered search over millions of embeddings. It combines dense and sparse vectors, strong metadata filtering and quantization in one engine. It is built for teams who want production RAG with full control over cost and hosting.

## Key facts

| | |
|---|---|
| What it does | Open-source vector database for AI search and RAG |
| Vendor | Qdrant |
| Free plan | Yes, free self-hosting and a forever-free cloud cluster |
| Paid plans from | About $65 a month (Cloud Standard, usage-based) |
| Self-hosting | Yes, Apache 2.0, Docker or a single binary |
| Platforms | Web, Docker, Kubernetes, Python, TypeScript, Go, Rust |
| Official site | https://qdrant.tech |
| Facts checked on | 6 December 2026 |

## What is Qdrant?

Qdrant is a vector database written in Rust, built for one job: find the nearest vectors to a query, fast, even when the query has strict filters. It stores vectors with a payload, which is metadata like author, date or topic, and it searches with filters applied during the search, not after it. That matters, because a filter applied after ranking can return too few results, while Qdrant's filtered search keeps full recall.

Qdrant is open source under Apache 2.0. You can run it on your own servers with Docker or a single binary, or use Qdrant Cloud, the managed service on AWS, Azure and Google Cloud. The same engine runs in both places, so a prototype on your laptop and a production cluster in the cloud behave the same way.

The engine has the features that production RAG needs. HNSW indexing for fast approximate search. Quantization to shrink memory use. Hybrid search that mixes dense vectors, sparse vectors and BM25 keyword search. Multivector support for models like ColBERT. Named vectors, so one collection can hold vectors from different models. Distributed sharding and replication for scale.

Qdrant also ships FastEmbed, a small library that generates embeddings locally with small models, so you can create vectors without calling an external embedding service.

Qdrant is not a language model and it does not answer questions on its own. It is the search layer that finds the right context, and the model does the answering.

> **Tip:** Turn on scalar quantization early, not when memory runs out. It can cut memory use by up to 4 times, and it is easier to enable on a fresh collection than to retrofit later.

## Features

1. **HNSW index.** A layered graph index that finds nearest neighbours in milliseconds, even across millions of vectors. Small collections skip the index and check every vector, so results are exact.
2. **Quantization.** Scalar, product and binary quantization compress vectors to use less memory. Scalar quantization alone can cut memory use by up to 4 times, which is often the difference between one node and three.
3. **Payload filtering.** Metadata filters run during the search, not after it, so a query for one customer's documents returns the right ten results with full recall, not a filtered subset of ten.
4. **Hybrid search.** Dense vectors, sparse vectors and BM25 keyword search combine in one query, fused with reciprocal rank fusion. Meaning and exact terms both count.
5. **Multivector and named vectors.** Store several vectors per point, for example one per document section, and store vectors from different models in one collection with named vectors.
6. **Distributed deployment.** Sharding and replication spread a collection across nodes, with on-disk HNSW that holds 100M-plus vectors on a single node. Qdrant Cloud adds managed backups, monitoring and alerting.

## Use cases

1. **RAG at scale.** A team serves a chatbot over millions of documents, with filtered search that respects each user's access rights.
2. **Filtered semantic search.** A support team searches only the documents for one product and one region, and gets the right ten results every time.
3. **Recommendations.** An online store finds products similar to the one a shopper is viewing, filtered by price, brand and stock.
4. **Image similarity.** A media team stores image embeddings and finds visually similar images, or searches images with a text query.
5. **Agent memory.** An AI agent stores past actions and conversations, then retrieves the relevant ones when it needs context for the next step.
6. **Multi-tenant SaaS.** A software company serves hundreds of customers from one collection, with payload-based partitioning keeping each customer's data separate.
7. **On-prem search.** A regulated company runs Qdrant in its own data centre, where customer data cannot leave the building.
8. **Research over large corpora.** A research team searches millions of papers by meaning and keyword together, with quantization keeping the whole index on a few nodes.

## Best for

1. **Teams with operations capacity.** If you can run Docker or Kubernetes, Qdrant gives you production search at a fraction of managed prices.
2. **Cost-sensitive production.** No per-query billing and quantization that cuts memory use make large collections affordable.
3. **Regulated industries.** Self-hosting, Hybrid Cloud and Private Cloud keep data under your control, with air-gapped deployment possible on Private Cloud.
4. **Large-scale RAG.** On-disk HNSW and distributed sharding handle 100M-plus vectors, which is where managed services get expensive.

## How to use Qdrant

1. **Start Qdrant.** Run it with Docker, or download the single binary. Qdrant runs on localhost on port 6333, with a web dashboard on the same port.
2. **Install the client.** Install the Qdrant client for Python, TypeScript, Go, Rust or another supported language.
3. **Create a collection.** Pick a name, a vector size that matches your embedding model, and a distance metric, usually cosine.
4. **Upsert points with payloads.** Send vectors with an ID and a payload of metadata. Add a payload index for the fields you filter on, so filtered search stays fast.
5. **Query with filters.** Send a query vector with a filter, get the nearest points with their payloads, and pass them to your language model as context.

```python
from qdrant_client import QdrantClient
from qdrant_client.models import Distance, VectorParams, PointStruct

client = QdrantClient(url="http://localhost:6333")
client.create_collection(
    collection_name="docs",
    vectors_config=VectorParams(size=384, distance=Distance.COSINE),
)
client.upsert(
    collection_name="docs",
    points=[PointStruct(id=1, vector=[0.1, 0.2, 0.3], payload={"topic": "billing"})],
)
hits = client.query_points(
    collection_name="docs",
    query=[0.1, 0.2, 0.3],
    limit=5,
).points
for hit in hits:
    print(hit.id, hit.score, hit.payload)
```

## How to get the best results

1. **Use scalar quantization to cut memory.** It shrinks vectors by up to 4 times with a small accuracy cost, and it often lets one node do the work of three.
2. **Set payload indexes for filtered fields.** A filter on a field without an index is slow. Index the fields you filter on, like customer, date and topic.
3. **Use named vectors for multi-model data.** One collection can hold a text vector and an image vector per point, so a single query can search both.
4. **Use hybrid search for keyword-heavy data.** Product codes, names and error codes are exact terms. BM25 plus vectors catches them where dense search alone misses.
5. **Test recall with a small evaluation set.** Build a set of questions with known answers, run them against your collection, and measure how often the right document is in the top results before you ship.

## Prompts to try

These three prompts are for the RAG app you build on Qdrant. Test them against your own collection and check the answers against the retrieved points.

1. **Grounded answer.** "Answer using only the context below. If the answer is not in the context, say you do not know. Context: [retrieved points] Question: [user question]" Good for answers that must not hallucinate.
2. **Cite the source.** "Answer the question, then list the source document for each fact in your answer. Context: [retrieved points] Question: [user question]" Good for answers a reader can verify.
3. **Compare the evidence.** "These retrieved passages disagree on one point. Name the point, quote both passages, and say which one is newer. Passages: [retrieved points]" Good for testing whether the model reads the context instead of guessing.

## Pros and cons

**Pros:** free open source under Apache 2.0; fast filtered search with full recall; quantization cuts memory use by up to 4 times; no per-query billing, so the bill follows cluster size, not traffic; runs anywhere, from a laptop to an air-gapped data centre.

**Cons:** the cloud pricing page lists no rates, so you must use the calculator to see a number. Self-hosting needs operations work for upgrades, backups and scaling. The managed ecosystem is smaller than Pinecone's, with fewer hosted extras. The dashboard is functional rather than polished. Tuning HNSW and quantization takes learning, and a badly tuned collection is slow.

## Pricing

Self-hosted Qdrant is free under Apache 2.0, and you pay only for your own infrastructure. Qdrant Cloud has three tiers, in US dollars. Prices checked 6 December 2026.

- **Free, $0, forever.** For testing and prototypes. A single-node cluster with 0.5 vCPU, 1 GB of RAM and 4 GB of disk, no credit card needed. It holds about 250,000 uncompressed 1,536-dimension vectors. Free cloud inference is included with selected models.
- **Standard, usage-based, from about $65 a month.** For production workloads. Dedicated clusters billed hourly for the vCPU, RAM, disk and backups you run, with a 99.5 percent uptime SLA, automated daily backups, built-in monitoring and alerting, and RBAC. Qdrant's own calculator, run in November 2026 on AWS us-east-1 with 1,536-dimension vectors, estimates 1M vectors at $102.51 a month, or $34.17 with scalar quantization, and 10M vectors at $820.07, or $214.40 with scalar quantization.
- **Premium, minimum spend, by quote.** For enterprise security and compliance. A 99.9 percent uptime SLA, 99.95 percent multi-AZ, SSO, VPC private links, customer-managed encryption keys and GPU indexing.

Hybrid Cloud runs Qdrant-managed clusters on your own infrastructure, and Private Cloud is a fully isolated option for highly regulated industries, listed at $2,083.33 a month on an annual commitment.

### Monthly price at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of Qdrant monthly prices: Free 0 dollars, Standard from 65 dollars, 1M vectors 34 dollars with quantization, 1M vectors 103 dollars without">
<title>Qdrant monthly prices</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">Free</text>
<rect x="90" y="10" width="4" height="18" fill="#2563eb" />
<text x="100" y="22" font-size="14" fill="#0f1e3d">$0</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">Standard</text>
<rect x="90" y="50" width="189" height="18" fill="#2563eb" />
<text x="285" y="62" font-size="14" fill="#0f1e3d">$65</text>
<text x="0" y="102" font-size="14" fill="#0f1e3d">1M quant.</text>
<rect x="90" y="90" width="99" height="18" fill="#2563eb" />
<text x="195" y="102" font-size="14" fill="#0f1e3d">$34</text>
<text x="0" y="142" font-size="14" fill="#0f1e3d">1M full</text>
<rect x="90" y="130" width="299" height="18" fill="#7c3aed" />
<text x="395" y="142" font-size="14" fill="#0f1e3d">$103</text>
<text x="0" y="170" font-size="12" fill="#64748b">Monthly cost in US dollars, checked 6 December 2026. 1M vectors, 1,536 dimensions.</text>
</svg>

## Responsible use

> **Note:** Qdrant stores your vectors and payloads, and payloads can hold personal data. Filter what you store, secure the API key and the dashboard port, and remember that a payload is as sensitive as the document it came from.

Do not store passwords, secrets or unredacted personal data as payloads. Remember that deleting a document from your app does not delete its point unless you delete it from Qdrant too. For regulated work, check whether the cloud plans meet your rules, or self-host where you control the data.

## Qdrant vs alternatives

**Pinecone** is the managed rival. It needs no operations and its flat Builder plan is easy to budget. Qdrant is cheaper at large scale, gives you full control over your data, and costs nothing to self-host, while Pinecone charges for every read and write.

**Weaviate** is the open-source rival with more built-in features. It adds hybrid and generative search and automatic vectorisation, which Qdrant leaves to your app. Qdrant is faster on filtered search, cheaper on memory with quantization, and simpler to model for cost.

**Chroma** is the simplest start in the category. It runs embedded in a Python app for free and is the fastest way to prototype RAG. Qdrant is the production step up, with distributed deployment, quantization and filtered search at scale.

### Compare at a glance

| | Qdrant | Pinecone | Weaviate | Chroma |
|---|---|---|---|---|
| Free plan | Yes, forever-free cloud cluster | Yes, Starter | Yes, always-free cloud tier | Yes, free self-hosting |
| Paid plans from | About $65 a month (Standard) | $20 a month (Builder) | $45 a month (Flex) | $250 a month (Cloud Team) |
| Best for | Cheap scale with full control | Zero-ops production RAG | Open-source hybrid search | Fastest RAG prototype |
| Self-hosting | Yes, Apache 2.0 | No, closed source | Yes, BSD-3 | Yes, Apache 2.0 |
| Hybrid search | Yes | Yes | Yes, built in | Cloud only |
| Managed cloud | Yes, AWS, Azure, GCP | Yes, AWS, GCP, Azure | Yes, AWS, GCP | Closing 22 December 2026 |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: Qdrant in action

Two videos, both checked 6 December 2026:

- **Vector Databases for AI: Embeddings, HNSW, Hybrid Search and Local RAG with Qdrant** (YouTube). A hands-on lesson that turns a policy library into vectors, loads it into Qdrant, and measures the trade-offs live, then builds local RAG with citations. [Watch on YouTube](https://www.youtube.com/watch?v=39KPiE605VU)
- **Cosine vs Euclidean vs HNSW: How Vector Search Really Works** (YouTube). A session that explains the maths on a small example, builds brute-force search in NumPy, checks Qdrant against it, and benchmarks HNSW on 10,000 real embeddings. [Watch on YouTube](https://www.youtube.com/watch?v=5bYdbOjMjRI)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, cloud costs, quantization, hybrid search, the difference from Pinecone, multi-tenancy, free tier limits, supported languages, production RAG, and FastEmbed.

## Source

Facts and prices checked 6 December 2026 against Qdrant's pricing page and calculator as reported by independent roundups dated July to November 2026. Re-check on the official site before publishing: https://qdrant.tech
