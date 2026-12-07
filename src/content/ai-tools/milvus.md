---
id: AIT-0234
title: Milvus
slug: milvus
description: "Milvus is a free open-source vector database for AI search and retrieval. Self-host it, or run it managed on Zilliz Cloud with a free tier."
category: ai-coding-tools
topics: [vector-database, rag, embeddings]
entities: [milvus, zilliz]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: Is Milvus free?
    a: "Yes. Milvus is open source under the Apache 2.0 licence and free to self-host at any scale. Zilliz Cloud, the managed service, has a free tier with 5 GB of storage and 2.5 million vCUs a month."
  - q: What is Milvus used for?
    a: "Milvus stores vector embeddings and finds the closest matches fast. It powers semantic search, retrieval-augmented generation, recommendation systems, image search and fraud detection."
  - q: What is the difference between Milvus and Zilliz Cloud?
    a: "Milvus is the open-source database you run yourself. Zilliz Cloud is the managed service built by the same team, with a free tier, serverless usage pricing and dedicated clusters."
  - q: How much does Zilliz Cloud cost?
    a: "Serverless is usage based: $4 per million vCUs for reads and writes, and $0.30 per GB of storage a month. The free tier costs $0. Dedicated clusters start from about $99 a month."
  - q: Which programming languages work with Milvus?
    a: "Official SDKs exist for Python, Java, Go and Node.js, plus a REST API. Any language that can send HTTP requests can talk to Milvus."
  - q: What index types does Milvus support?
    a: "Milvus supports HNSW, IVF and DiskANN indexes, plus scalar quantization and GPU acceleration. HNSW is the usual pick for fast search with high recall."
  - q: Can Milvus do hybrid search?
    a: "Yes. Milvus combines vector search with full-text search and scalar filtering in one query, and it supports multi-vector search for documents with several embeddings."
  - q: How many vectors can Milvus hold?
    a: "Milvus is built for billions of vectors. It scales out across nodes, and Zilliz Cloud handles the scaling for you on the managed service."
  - q: What is Milvus Lite?
    a: "Milvus Lite is a lightweight version that runs inside a Python process with pip install milvus. It is made for local development, tests and small prototypes."
  - q: Is Milvus better than pgvector?
    a: "Milvus is a purpose-built vector database, so it wins on scale, index choice and GPU search. pgvector wins when you already run PostgreSQL and want vector search in the same database."
vendor: Zilliz
officialUrl: https://milvus.io
pricing:
  free: true
platforms: [linux, macos, windows, docker]
factsCheckedOn: 2026-12-06
alternatives: [pinecone, weaviate, qdrant]
kind: tool
---

## Summary

Milvus is an open-source vector database built for AI applications. You turn text, images or audio into vector embeddings, store them in Milvus, and ask it to find the closest matches in milliseconds. It is the database behind semantic search, retrieval-augmented generation and recommendation features, and it is free to self-host under the Apache 2.0 licence.

## Key facts

| | |
|---|---|
| What it does | Open-source vector database for similarity search at scale |
| Vendor | Zilliz, the company that created Milvus |
| Free plan | Yes, self-hosted free forever; Zilliz Cloud free tier included |
| Paid plans from | Usage based on Zilliz Cloud, no fixed monthly price |
| Current version | Milvus 2.x, a Linux Foundation project |
| Platforms | Linux, macOS, Windows, Docker, cloud |
| Official site | https://milvus.io |
| Facts checked on | 6 December 2026 |

## What is Milvus?

Milvus is a database designed for one job: storing high-dimensional vectors and searching them fast. A vector is a list of numbers that represents the meaning of a piece of text, an image or a sound. Two vectors close together mean two items with similar meaning. Milvus finds those neighbours without scanning every row, which is what makes semantic search possible at scale.

Milvus started at Zilliz and is now a project of the Linux Foundation. It runs as a distributed system, so you can add nodes as your data grows. It is not a general database. It does not replace PostgreSQL or MySQL. It sits next to them and handles the vector part of your application, while your normal database keeps the rest.

> **Tip:** Start with Milvus Lite for your first prototype. It installs with pip and runs inside Python, so you can test your embedding and retrieval code before you set up a cluster.

## Features

1. **Fast vector search.** Approximate nearest neighbour search over billions of vectors, with millisecond response on indexed collections.
2. **Index choice.** HNSW, IVF and DiskANN indexes, plus scalar quantization and GPU acceleration, so you can trade recall against speed and cost.
3. **Hybrid search.** One query can combine vector similarity, full-text search and scalar filters, for example "find similar documents, only from 2026, only in English".
4. **Multi-vector search.** A document can hold several vectors, one per chunk or per image, and Milvus ranks results across all of them.
5. **Flexible schemas.** Collections hold vector fields, text fields, numbers and JSON, so metadata lives with the vectors and filters run in the same query.
6. **Managed option.** Zilliz Cloud runs Milvus for you, with a free tier, serverless scaling and a faster Cardinal search engine, which Zilliz claims is 10 times faster than open-source Milvus.

## Use cases

1. **Retrieval-augmented generation.** A chatbot retrieves the most relevant documents from Milvus, then hands them to a language model so answers stay grounded in your own content.
2. **Semantic search.** A support site lets users ask questions in plain words and returns the most similar help articles, even when the words do not match.
3. **Recommendation.** An online store finds products similar to the one a shopper is viewing, using image or text embeddings.
4. **Image search.** A photo app finds visually similar images, so a user can search with a picture instead of keywords.
5. **Duplicate detection.** A content platform spots near-duplicate articles or copied images by comparing their embeddings.
6. **Fraud detection.** A payments team compares a new transaction against known fraud patterns stored as vectors.
7. **Voice search.** A call centre finds past calls with similar audio, to reuse the answer that worked before.
8. **Multimodal search.** A research tool stores text and image embeddings in the same space, so one query searches both.

## Best for

1. **AI developers building RAG.** Milvus is built for the retrieval step, with the indexes, filters and scale that RAG needs.
2. **Teams with large vector collections.** If you hold millions or billions of vectors, a purpose-built store beats an extension in a general database.
3. **Startups on the free tier.** The Zilliz Cloud free tier covers 5 GB of storage and 2.5 million vCUs a month with no card, which is enough for a real prototype.
4. **Platform teams.** Self-hosted Milvus gives full control over data, region and cost, with no vendor lock-in on the open-source core.

## How to use Milvus

1. **Try Milvus Lite first.** Install it with `pip install milvus` and start the built-in server in a Python script. No Docker or cluster needed.
2. **Create a collection.** Define a schema with an id field, a vector field with the right dimension, and any metadata fields you want to filter on.
3. **Insert your embeddings.** Generate embeddings with your model of choice, then insert them in batches. Bulk insert is free on Zilliz Cloud.
4. **Build an index.** Create an HNSW index on the vector field for fast search, then load the collection into memory.
5. **Search and filter.** Send a query vector with a top-k limit and any scalar filters, and Milvus returns the closest matches with their scores.

```python
from pymilvus import MilvusClient

client = MilvusClient("milvus_lite.db")
client.create_collection(
    collection_name="docs",
    dimension=384,
)
client.insert(
    collection_name="docs",
    data=[{"id": 1, "vector": [0.1, 0.2, 0.3], "text": "hello world"}],
)
results = client.search(
    collection_name="docs",
    data=[[0.1, 0.2, 0.3]],
    limit=5,
)
```

## How to get the best results

1. **Match the dimension to your model.** A 384-dimension model and a 1,536-dimension model need different collections. Mixing dimensions in one collection fails.
2. **Pick HNSW for most workloads.** It gives the best balance of speed and recall. Use IVF when memory is tight, and DiskANN when your data does not fit in RAM.
3. **Filter before you search.** Scalar filters on metadata cut the search space, which makes queries faster and results more relevant.
4. **Tune ef and nprobe.** Higher values return better recall at the cost of slower queries. Start with the defaults, measure recall on your own data, then tune.
5. **Batch your inserts.** Inserting vectors in batches of hundreds or thousands is far faster than one row at a time, and bulk import is free on Zilliz Cloud.

## Prompts to try

These three prompts are ready to paste into a coding assistant. Replace the bracketed parts with your own details.

1. **Build a RAG retriever.** "Write a Python script that uses PyMilvus to create a collection, insert 1,000 text chunks with 384-dimension embeddings from sentence-transformers, and run a top-5 similarity search with a metadata filter." Good for a first retrieval pipeline.
2. **Compare index types.** "Write a benchmark script that loads 100,000 vectors into Milvus, builds an HNSW index and an IVF index, and reports search latency and recall for each." Good for picking the right index.
3. **Add hybrid search.** "Show me how to run a hybrid search in Milvus that combines vector similarity with a full-text match on a title field and a filter on a date field." Good for search that mixes meaning and keywords.

## Pros and cons

**Pros:** free and open source under Apache 2.0, built for billions of vectors, wide index choice with GPU support, hybrid and multi-vector search, official SDKs in four languages, a generous free tier on Zilliz Cloud, and no vendor lock-in on the self-hosted core.

**Cons:** a distributed cluster is real work to run yourself, with etcd, MinIO and node orchestration to manage. The learning curve is steeper than pgvector if you already run PostgreSQL. Usage-based cloud pricing is hard to predict until you measure your own workload, and third-party roundups quote different dedicated prices, so check the pricing page before you commit.

## Pricing

Milvus itself is free. The cost comes from where you run it. Prices checked 6 December 2026.

- **Self-hosted, $0.** Apache 2.0 licence, free forever. You pay only for your own servers, storage and operations time.
- **Zilliz Cloud Free, $0.** 5 GB of storage, 2.5 million vCUs a month, up to 5 collections, no credit card required. Runs in a shared environment on Google Cloud.
- **Zilliz Cloud Serverless, usage based.** Reads and writes cost $4 per million vCUs, storage costs $0.30 per GB a month. No minimum spend and no idle compute charges. Import and bulk insert are free.
- **Zilliz Cloud Dedicated, from about $99 a month.** Reserved compute for steady production traffic. Third-party roundups quote $99 to $126 a month for a small dedicated cluster, so confirm the current figure on the pricing page.
- **Zilliz Cloud Enterprise and BYOC, custom.** Bring your own cloud, private networking and enterprise support, priced by Zilliz sales.

New sign-ups also get $200 in free credits and a 30-day trial of Standard and Enterprise features.

### Serverless usage rates at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of Zilliz Cloud Serverless usage rates: reads 4 dollars per million vCUs, writes 4 dollars per million vCUs, storage 0.30 dollars per GB per month">
<title>Zilliz Cloud Serverless usage rates</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">Read</text>
<rect x="70" y="10" width="300" height="18" fill="#2563eb" />
<text x="376" y="22" font-size="14" fill="#0f1e3d">$4 / 1M vCUs</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">Write</text>
<rect x="70" y="50" width="300" height="18" fill="#2563eb" />
<text x="376" y="62" font-size="14" fill="#0f1e3d">$4 / 1M vCUs</text>
<text x="0" y="102" font-size="14" fill="#0f1e3d">Storage</text>
<rect x="70" y="90" width="22" height="18" fill="#2563eb" />
<text x="98" y="102" font-size="14" fill="#0f1e3d">$0.30 / GB / mo</text>
<text x="0" y="142" font-size="14" fill="#0f1e3d">Dedicated</text>
<rect x="70" y="130" width="300" height="18" fill="#7c3aed" />
<text x="376" y="142" font-size="14" fill="#0f1e3d">from $99 / mo</text>
<text x="0" y="170" font-size="12" fill="#64748b">US dollars, checked 6 December 2026. Free tier: 5 GB storage and 2.5M vCUs a month.</text>
</svg>

## Responsible use

> **Note:** Vectors can leak information about the data they came from. Do not store embeddings of private documents in a shared or public cluster, and keep your API keys and cluster tokens out of code repositories.

Milvus stores what you put in it, so treat embeddings of private text as private data. Use access controls and private networking on production clusters. Test recall on your own data before you trust search results in a customer-facing product, because a fast answer is not always a correct one. When you use Milvus for retrieval in a chatbot, tell users the answer comes from your documents, and keep a human check on anything that affects money, health or safety.

## Milvus vs alternatives

**Pinecone** is a managed-only vector database with a simpler setup and no self-hosting option. Milvus wins if you want to self-host, or if you need index choice and GPU search. Pinecone wins if you want zero operations work and are happy to pay for a fully managed service.

**Weaviate** is also open source and adds built-in modules for generating embeddings and running hybrid search with less code. Milvus wins on raw scale and index variety. Weaviate wins when you want more of the pipeline built in.

**Qdrant** is a smaller, lighter open-source vector database written in Rust, with a simpler single-binary setup. Milvus wins for very large collections and GPU search. Qdrant wins when you want a simple self-hosted setup with low overhead.

### Compare at a glance

| | Milvus | Pinecone | Weaviate | Qdrant |
|---|---|---|---|---|
| Free plan | Yes, self-hosted and cloud free tier | Yes, free tier | Yes, self-hosted and cloud free tier | Yes, self-hosted and cloud free tier |
| Paid plans from | Usage based, dedicated from about $99 a month | Usage based | Usage based | Usage based |
| Best for | Billions of vectors, RAG at scale | Zero operations managed search | Built-in embedding modules | Simple self-hosted setup |
| Self-host | Yes, Apache 2.0 | No | Yes, Apache 2.0 | Yes, Apache 2.0 |
| GPU search | Yes | No | No | No |
| Hybrid search | Yes | Yes | Yes | Yes |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: Milvus in action

Two videos, both checked 6 December 2026:

- **Milvus vs Zilliz Cloud** (YouTube, Zilliz). The Zilliz team explains when to self-host Milvus and when to use the managed cloud, with a demo of the Cardinal search engine. [Watch on YouTube](https://www.youtube.com/watch?v=tFgK3AMjPkM)
- **StreamNative and RAG with OpenAI, Milvus, Zilliz and AWS Bedrock, Part 1** (YouTube, StreamNative). A hands-on walkthrough that creates embeddings and syncs them into a Zilliz collection. [Watch on YouTube](https://www.youtube.com/watch?v=xT8O7-86i-A)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, use cases, Zilliz Cloud, pricing, languages, index types, hybrid search, scale, Milvus Lite and pgvector.

## Source

Facts and prices checked 6 December 2026 against the Zilliz Cloud pricing page and the Milvus documentation, with third-party roundups used only to cross-check dedicated cluster prices. Re-check on the official site before publishing: https://milvus.io
