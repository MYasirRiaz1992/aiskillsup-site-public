---
id: AIT-0235
title: pgvector
slug: pgvector
description: "pgvector is a free open-source PostgreSQL extension that adds vector search to the database you already run. No new service, no new bill."
category: ai-coding-tools
topics: [vector-search, postgresql, rag]
entities: [pgvector, postgresql]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: Is pgvector free?
    a: "Yes. pgvector is open source under the PostgreSQL Licence and free to use. You pay only for the PostgreSQL server you run it on, which you probably already pay for."
  - q: What does pgvector do?
    a: "pgvector adds a vector data type and similarity search to PostgreSQL. You store embeddings in a normal table column and find the closest matches with a SQL query."
  - q: Which PostgreSQL versions work with pgvector?
    a: "pgvector supports PostgreSQL 13 and later. The current release is 0.8.7, released in October 2026, and it is preinstalled on most managed PostgreSQL services."
  - q: What vector types does pgvector support?
    a: "Four types: vector for full-precision floats, halfvec for half precision, bit for binary vectors, and sparsevec for sparse vectors. Vectors can store up to 16,000 dimensions."
  - q: What is the difference between HNSW and IVFFlat?
    a: "HNSW is a graph index that is fast and accurate, and the usual pick. IVFFlat splits vectors into lists and is cheaper on memory. Both are approximate search; without an index, pgvector does exact search with perfect recall."
  - q: How do I install pgvector?
    a: "Use the official Docker image pgvector/pgvector, install it with Homebrew, APT or PGXN, or compile it from source. Then run CREATE EXTENSION vector in each database that needs it."
  - q: Does pgvector work on managed PostgreSQL?
    a: "Yes. It ships on Amazon RDS, Supabase, Azure Database for PostgreSQL, Google Cloud SQL, Neon and most other managed Postgres services, often a version or two behind the latest release."
  - q: Can pgvector do hybrid search?
    a: "Not by itself. Combine it with PostgreSQL full-text search in SQL and merge the two result lists with reciprocal rank fusion or a cross-encoder, which you write in your own code."
  - q: How many vectors can pgvector handle?
    a: "Teams run it past 100 million vectors. Above that scale, or when you need GPU search and many index types, a purpose-built vector database like Milvus is usually a better fit."
  - q: Is pgvector better than Pinecone?
    a: "pgvector wins when PostgreSQL is already your system of record, because vectors live next to your data with transactions, joins, backups and roles you already have. Pinecone wins as a fully managed service with no database to run."
vendor: pgvector
officialUrl: https://github.com/pgvector/pgvector
pricing:
  free: true
platforms: [linux, macos, windows, docker]
factsCheckedOn: 2026-12-06
alternatives: [milvus, pinecone, chroma]
kind: tool
---

## Summary

pgvector is an open-source extension that turns PostgreSQL into a vector database. You store embeddings in a normal table column, then find the closest matches with plain SQL. There is no new service to run, no new bill to pay and no data to sync, because the vectors live next to the rest of your data.

## Key facts

| | |
|---|---|
| What it does | Vector similarity search inside PostgreSQL |
| Vendor | pgvector project, open source |
| Free plan | Yes, free under the PostgreSQL Licence |
| Paid plans from | None, you pay only for your PostgreSQL hosting |
| Current version | 0.8.7, released October 2026 |
| Platforms | Linux, macOS, Windows, Docker |
| Official site | https://github.com/pgvector/pgvector |
| Facts checked on | 6 December 2026 |

## What is pgvector?

pgvector is a PostgreSQL extension. It adds a `vector` column type, distance operators and two index types to the database you already run. An embedding is a list of numbers that captures the meaning of a piece of text or an image. pgvector stores those numbers and answers one question fast: which rows are closest to this query vector?

Because vectors are ordinary columns, they share everything PostgreSQL already gives you: transactions, joins, backups, replication and roles. You can filter by a date, join to a users table and sort by similarity in a single query. That is the whole appeal. You do not adopt a new database to add AI search to an app that already runs on Postgres.

> **Tip:** If you already run PostgreSQL, try pgvector before you adopt a separate vector database. Most teams never outgrow it, and the vectors stay where your data already lives.

## Features

1. **Four vector types.** `vector` for full precision, `halfvec` for half precision, `bit` for binary vectors and `sparsevec` for sparse vectors, so you can trade accuracy against storage.
2. **Six distance measures.** L2 distance, inner product, cosine distance, L1 distance, Hamming distance and Jaccard distance, covering text, image and binary embeddings.
3. **HNSW index.** A graph index that is fast and accurate, and the usual pick for production search.
4. **IVFFlat index.** Splits vectors into lists for cheaper memory use, a good pick when HNSW does not fit.
5. **Exact search by default.** Without an index, pgvector scans every row and returns perfect recall, which is ideal for small collections and for testing.
6. **Iterative index scans.** Version 0.8.0 added scans that keep going until enough filtered rows match, so filtered searches stay fast instead of returning too few results.

## Use cases

1. **Retrieval-augmented generation.** A chatbot stores document chunks and their embeddings in Postgres, retrieves the closest chunks with SQL, and hands them to a language model.
2. **Semantic search.** A help centre lets users ask questions in plain words and returns the most similar articles, ranked by cosine distance.
3. **Product recommendations.** A store finds items similar to the one a shopper viewed, using embeddings stored next to prices and stock levels.
4. **Duplicate detection.** A forum spots near-duplicate posts by comparing embeddings, and flags them for a moderator.
5. **Personalised feeds.** An app ranks content for each user by comparing user embeddings with item embeddings, all inside one SQL query.
6. **Image similarity.** A media library finds visually similar photos by storing image embeddings next to file metadata.
7. **Chat memory.** A support bot stores past conversation turns as vectors, so it can recall what a customer asked last week.
8. **Anomaly detection.** A monitoring tool compares new events against normal patterns and flags the ones that sit far away in vector space.

## Best for

1. **Teams already on PostgreSQL.** If Postgres is your system of record, pgvector adds vector search with zero new infrastructure.
2. **Small and mid-size collections.** Up to tens of millions of vectors, pgvector is fast, simple and free.
3. **Apps that join vectors with business data.** Filtering, joining and aggregating in one query is where pgvector beats a separate store.
4. **Budget-conscious projects.** There is no licence cost and no new service bill. Your existing Postgres hosting is the only cost.

## How to use pgvector

1. **Start Postgres with pgvector.** The fastest route is the official Docker image, which ships Postgres with the extension built in.
2. **Enable the extension.** Run `CREATE EXTENSION IF NOT EXISTS vector;` once in each database that needs vector search.
3. **Create a table.** Add a `vector(384)` column, where 384 matches the dimension of your embedding model. The database rejects vectors of the wrong length.
4. **Insert your embeddings.** Generate embeddings with your model, then insert them with normal SQL or your usual database driver.
5. **Search and index.** Query with `ORDER BY embedding <=> '[...]' LIMIT 5` for cosine distance, then add an HNSW index when the table grows past a few thousand rows.

```sql
CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE documents (
    id BIGSERIAL PRIMARY KEY,
    content TEXT NOT NULL,
    embedding vector(384)
);

INSERT INTO documents (content, embedding)
VALUES ('How to reset a password', '[0.1, 0.2, 0.3]');

SELECT id, content FROM documents
ORDER BY embedding <=> '[0.1, 0.2, 0.3]'
LIMIT 5;
```

```python
import psycopg
from pgvector.psycopg import register_vector

conn = psycopg.connect("postgresql://user:password@localhost:5432/mydb")
register_vector(conn)
```

## How to get the best results

1. **Match the dimension to your model.** A 384-dimension model needs `vector(384)`. Postgres rejects any other length, so check the model output before you create the table.
2. **Use halfvec to save memory.** Half precision halves storage and speeds up search, with a small accuracy cost that most apps never notice.
3. **Add the index after loading data.** Build the HNSW index once the table holds most of its rows. Building it on an empty table and growing it is slower.
4. **Filter with SQL, not in code.** Put date, category and permission filters in the WHERE clause so pgvector scans fewer rows and returns relevant results.
5. **Measure recall on your own data.** Exact search gives perfect recall. Compare your HNSW results against exact search on a sample, then tune the index if recall is too low.

## Prompts to try

These three prompts are ready to paste into a coding assistant. Replace the bracketed parts with your own details.

1. **Build a RAG store.** "Write a Python script that uses psycopg and pgvector to create a documents table, insert 500 text chunks with 384-dimension embeddings, and run a top-5 cosine similarity search with a category filter." Good for a first retrieval store.
2. **Compare indexes.** "Write a benchmark that loads 100,000 vectors into pgvector, builds an HNSW index and an IVFFlat index, and reports query time and recall against exact search for each." Good for picking the right index.
3. **Add hybrid search.** "Show me SQL that combines pgvector cosine similarity with PostgreSQL full-text search on the same table, merges the two rankings with reciprocal rank fusion, and returns the top 10 rows." Good for search that mixes meaning and keywords.

## Pros and cons

**Pros:** free and open source, no new service to run, vectors live next to your data with transactions, joins, backups and roles, four vector types and six distance measures, exact search with perfect recall, and wide support on managed Postgres services.

**Cons:** it is not a purpose-built vector database, so it tops out sooner than Milvus or Pinecone at very large scale. There is no GPU search, no built-in hybrid search, and no embedding generation, so you bring your own model. Managed Postgres services often ship a version or two behind the latest release, and very large HNSW indexes need careful memory tuning.

## Pricing

pgvector costs nothing by itself. Prices checked 6 December 2026.

- **pgvector, $0.** Open source under the PostgreSQL Licence. No licence fee, no paid tier, no usage charge.
- **Your PostgreSQL hosting, varies.** That is the only bill. A small VPS or a managed Postgres plan covers it, and many teams already pay for Postgres before they add pgvector.
- **Managed Postgres with pgvector, from $0.** Supabase, Neon and other providers include pgvector in their free tiers. Paid plans bill for the database, not for the extension.

There is no price to compare, so the chart below shows what pgvector can index instead.

### Maximum indexed dimensions at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of pgvector maximum indexed dimensions: vector 2000, halfvec 4000, bit 64000">
<title>pgvector maximum indexed dimensions</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">vector</text>
<rect x="70" y="10" width="9" height="18" fill="#2563eb" />
<text x="85" y="22" font-size="14" fill="#0f1e3d">2,000</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">halfvec</text>
<rect x="70" y="50" width="19" height="18" fill="#2563eb" />
<text x="95" y="62" font-size="14" fill="#0f1e3d">4,000</text>
<text x="0" y="102" font-size="14" fill="#0f1e3d">bit</text>
<rect x="70" y="90" width="300" height="18" fill="#7c3aed" />
<text x="376" y="102" font-size="14" fill="#0f1e3d">64,000</text>
<text x="0" y="142" font-size="14" fill="#0f1e3d">Licence</text>
<rect x="70" y="130" width="4" height="18" fill="#2563eb" />
<text x="80" y="142" font-size="14" fill="#0f1e3d">$0, free forever</text>
<text x="0" y="170" font-size="12" fill="#64748b">Dimensions per vector type, from the pgvector docs. Vectors store up to 16,000 dimensions.</text>
</svg>

## Responsible use

> **Note:** Embeddings can reveal what they were made from, so treat a vector column like the source text. Apply the same row-level security and access controls you use for the rest of the table, and never expose a raw similarity endpoint to the public without limits.

pgvector inherits PostgreSQL security, so use it. Restrict who can read the embedding column, and use row-level security when different users must see different rows. Do not log raw query vectors in plain text. When you use pgvector for retrieval in a chatbot, remember that the model can still hallucinate around retrieved text, so check answers that affect money, health or safety before acting on them.

## pgvector vs alternatives

**Milvus** is a purpose-built vector database with more index types, GPU search and horizontal scaling across nodes. pgvector wins when your data already lives in Postgres and your collection fits comfortably. Milvus wins past roughly 100 million vectors or when you need GPU search.

**Pinecone** is a fully managed vector database service with no server to run. pgvector wins on cost and control, because you pay only for Postgres and keep your data in your own database. Pinecone wins when you want zero database operations and are happy to pay for a managed service.

**Chroma** is a small, simple open-source vector store that runs in-process or as a server, popular for local prototypes. pgvector wins when you need SQL joins, transactions and backups. Chroma wins for a quick local prototype with no Postgres to set up.

### Compare at a glance

| | pgvector | Milvus | Pinecone | Chroma |
|---|---|---|---|---|
| Free plan | Yes, free forever | Yes, self-hosted and cloud free tier | Yes, free tier | Yes, free forever |
| Paid plans from | None, Postgres hosting only | Usage based, dedicated from about $99 a month | Usage based | None, self-hosted |
| Best for | Teams already on PostgreSQL | Billions of vectors, RAG at scale | Zero operations managed search | Quick local prototypes |
| Runs inside | PostgreSQL 13 and later | Own cluster or Zilliz Cloud | Managed service only | In-process or own server |
| GPU search | No | Yes | No | No |
| SQL joins and filters | Yes, native | Yes, scalar filters | Yes, metadata filters | Limited |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: pgvector in action

Two videos, both checked 6 December 2026:

- **Postgres pgvector Extension, Vector Database with PostgreSQL and LangChain** (YouTube, Bug Bytes). Sets up Postgres with pgvector in Docker, stores OpenAI embeddings with LangChain, and queries them with SQL. [Watch on YouTube](https://www.youtube.com/watch?v=FDBnyJu_Ndg)
- **PGVector: Turn PostgreSQL Into A Vector Database** (YouTube, NeuralNine). A clear walkthrough of installing pgvector, creating embeddings with a language model and building a recommender with similarity search. [Watch on YouTube](https://www.youtube.com/watch?v=j1QcPSLj7u0)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free licence, what pgvector does, PostgreSQL versions, vector types, HNSW and IVFFlat, installation, managed hosting, hybrid search, scale and Pinecone.

## Source

Facts checked 6 December 2026 against the pgvector README on GitHub and the pgvector documentation, with independent guides used only to cross-check version numbers and managed hosting support. Re-check on the official site before publishing: https://github.com/pgvector/pgvector
