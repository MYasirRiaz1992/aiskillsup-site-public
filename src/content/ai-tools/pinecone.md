---
id: AIT-0230
title: Pinecone
slug: pinecone
description: "Pinecone is a fully managed serverless vector database for AI search and RAG. Free Starter plan, paid plans from $20 a month."
category: ai-coding-tools
topics: [vector-database, rag, semantic-search, embeddings]
entities: [pinecone]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: Is Pinecone free?
    a: "Yes. The Starter plan is free with 2 GB of storage, 2 million write units and 1 million read units a month, and up to 5 serverless indexes. No credit card is needed."
  - q: Can I self-host Pinecone?
    a: "No. Pinecone is closed source with no downloadable server edition. The database runs on Pinecone's serverless platform on AWS, Google Cloud or Azure, or in your own cloud account through BYOC on Enterprise."
  - q: What is a namespace in Pinecone?
    a: "A namespace is a partition inside an index. It lets one index serve many tenants, for example one namespace per customer, each with its own vectors and limits."
  - q: What are read and write units?
    a: "They are Pinecone's billing units. A read unit is one query against 1 GB of data in a namespace, with a 0.25 unit minimum. A write unit is one vector written or updated. Storage is billed per GB a month."
  - q: How much does Pinecone cost for 1 million vectors?
    a: "It depends on query volume, not only vector count. Storage is $0.33 per GB a month, reads are $16 to $18 per million on Standard, and writes are $4 to $4.50 per million. Model your reads and writes before you commit."
  - q: Does Pinecone support hybrid search?
    a: "Yes. Pinecone supports hybrid search that combines dense vectors with sparse keyword vectors, plus metadata filtering and hosted reranking."
  - q: What is Pinecone Assistant?
    a: "Pinecone Assistant is a RAG service built on Pinecone. You upload documents and it answers questions from them, without you building the retrieval pipeline yourself."
  - q: Which clouds does Pinecone run on?
    a: "AWS, Google Cloud and Azure. The free Starter plan runs on AWS us-east-1 only. Enterprise can also run in your own cloud account through Bring Your Own Cloud."
  - q: What happened to pod-based indexes?
    a: "Pod-based indexes are legacy. Organisations created on or after 18 August 2025 cannot create them, and SDKs from September 2026 no longer create them. Existing pod indexes keep working. Serverless is the default now."
  - q: Is Pinecone good for small projects?
    a: "Yes, for prototypes and small apps. The free Starter plan covers 2 GB of storage and the $20 Builder plan covers small production apps with a flat monthly fee."
vendor: Pinecone
officialUrl: https://www.pinecone.io
pricing:
  free: true
  from: 20
  currency: USD
platforms: [web, python, typescript, go]
factsCheckedOn: 2026-12-06
alternatives: [weaviate, chroma, qdrant]
kind: tool
---

## Summary

Pinecone is a fully managed serverless vector database for AI search and retrieval. You store embeddings, then search by meaning instead of keywords, with no servers to run. It is built for teams who want production RAG and semantic search without operating database infrastructure.

## Key facts

| | |
|---|---|
| What it does | Fully managed serverless vector database for AI search and RAG |
| Vendor | Pinecone |
| Free plan | Yes, Starter, 2 GB storage, 2M write units, 1M read units a month |
| Paid plans from | $20 a month (Builder, flat fee) |
| Production plans | Standard $50 a month minimum, Enterprise $500 a month minimum |
| Platforms | Web, Python, TypeScript, Go |
| Official site | https://www.pinecone.io |
| Facts checked on | 6 December 2026 |

## What is Pinecone?

Pinecone is a managed vector database. It stores vectors, the lists of numbers that represent the meaning of text, images or audio, and finds the nearest ones to a query in milliseconds. That is the core of RAG: your app retrieves the most relevant passages from Pinecone, then hands them to a language model to answer.

The key idea is serverless. You do not pick a machine size, shard data or tune an index. You create an index, upsert vectors, and query. Pinecone separates storage from shared read compute, and bills you for the storage, reads and writes you actually use.

Pinecone also covers the steps around the database. It hosts embedding and reranking models, so you can send raw text and get vectors back. It offers hybrid search that mixes dense vectors with sparse keyword vectors. It offers metadata filtering, namespaces for multi-tenancy, and Pinecone Assistant, a RAG service that answers questions from your uploaded documents.

Pinecone is closed source, and there is no self-hosted edition. If your data must stay in your own environment, Pinecone's answer is Bring Your Own Cloud on Enterprise, where Pinecone runs the database inside your cloud account.

Pinecone is not a language model and it does not answer questions on its own. It is the memory layer that finds the right context, and the model does the answering.

> **Tip:** Start on the free Starter plan and measure your real read and write volume before you pick a paid plan. The bill follows usage, not vector count, so a small index with heavy traffic costs more than a large index that is rarely queried.

## Features

1. **Serverless indexes.** Indexes scale without capacity planning. Storage and compute are separate, so a growing index does not force you to resize a cluster.
2. **Namespaces.** Partition one index into namespaces, one per customer, team or document set. Each namespace has its own vectors and its own limits, which makes multi-tenant apps simple.
3. **Metadata filtering.** Store metadata with each vector, like author, date or topic, and filter queries by it. You can search only the vectors that match, which is faster and more accurate.
4. **Hybrid search.** Combine dense vectors with sparse keyword vectors in one query. Dense search catches meaning, sparse search catches exact terms, and together they miss less.
5. **Hosted inference.** Pinecone hosts embedding and reranking models behind the same API. Send text, get vectors or a reranked list back, without running a model server.
6. **Pinecone Assistant.** Upload documents and get a question-answering service without building the retrieval pipeline yourself. It is RAG with the plumbing already done.

## Use cases

1. **RAG chatbot over documents.** A support team stores help articles in Pinecone, and the chatbot retrieves the right article before answering each question.
2. **Semantic search for a help centre.** A user types a question in plain words and finds the article that answers it, even when the words do not match.
3. **Product recommendations.** An online store finds products similar to the one a shopper is viewing, based on the meaning of titles and descriptions.
4. **Duplicate detection.** A content team finds near-duplicate support tickets or documents by comparing their vectors.
5. **Image search.** A media team stores image embeddings and finds visually similar images, or searches images with a text query.
6. **Personalisation.** An app stores a user's interests as vectors and retrieves the content closest to them.
7. **Agent memory.** An AI agent stores past actions and conversations in Pinecone, then retrieves the relevant ones when it needs context.
8. **Legal and medical document search.** A firm searches thousands of contracts or papers by meaning, then grounds the model's answer in the retrieved passages.

## Best for

1. **Teams shipping RAG fast.** First semantic search in under an hour, with no infrastructure knowledge needed.
2. **Startups without ops staff.** There is nothing to run, patch or scale. The database is a service you call.
3. **Apps with many tenants.** Namespaces give each customer an isolated slice of one index, up to 100,000 namespaces on Standard.
4. **Enterprises needing compliance.** Enterprise adds a 99.95 percent uptime SLA, SSO, audit logs, customer-managed keys and BYOC.

## How to use Pinecone

1. **Create an account and get an API key.** Sign up at pinecone.io. The Starter plan is free and needs no credit card.
2. **Install the client.** Install the Pinecone client for Python, TypeScript, Go or another supported language.
3. **Create a serverless index.** Pick a name, a dimension that matches your embedding model, and a distance metric, usually cosine.
4. **Upsert vectors with metadata.** Send your embeddings with an ID and metadata, in a namespace if you need one. Pinecone can also embed text for you with a hosted model.
5. **Query and use the results.** Send a query vector, get the nearest matches with their metadata, and pass them to your language model as context.

```python
from pinecone import Pinecone

pc = Pinecone(api_key="your-api-key")
index = pc.Index("support-docs")

index.upsert(
    vectors=[{"id": "doc-1", "values": [0.12, -0.04, 0.87], "metadata": {"topic": "billing"}}],
    namespace="help-centre",
)
results = index.query(vector=[0.12, -0.04, 0.87], top_k=5, namespace="help-centre")
for match in results["matches"]:
    print(match["id"], match["score"], match["metadata"])
```

## How to get the best results

1. **Pick the right metric.** Cosine is the right choice for normalised embeddings, which covers most text models. Dot product equals cosine on normalised vectors and is cheaper.
2. **Use namespaces per tenant.** One namespace per customer keeps data separate, makes deletion easy, and stops one customer's traffic from affecting another's limits.
3. **Filter with metadata before ranking.** A metadata filter narrows the search to the right documents first, which is faster and more accurate than ranking everything and filtering after.
4. **Use sparse vectors for keyword-heavy queries.** Product codes, names and error codes are exact terms. Hybrid search catches them where dense search alone misses.
5. **Model your read and write units.** The bill follows query volume. Estimate reads per day, writes per day and storage in GB, then check the total against the plan minimums before launch.

## Prompts to try

These three prompts are for the RAG app you build on Pinecone. Test them against your own index and check the answers against the retrieved passages.

1. **Grounded answer.** "Answer using only the context below. If the answer is not in the context, say you do not know. Context: [retrieved passages] Question: [user question]" Good for answers that must not hallucinate.
2. **Summarise the evidence.** "Summarise these five retrieved passages in three bullet points, and cite the source of each point. Passages: [retrieved passages]" Good for turning search results into a short brief.
3. **Rewrite without changing facts.** "Rewrite this support answer in a friendly tone, keeping every fact from the retrieved text unchanged. Answer: [draft] Retrieved text: [passages]" Good for polishing drafts without inventing facts.

## Pros and cons

**Pros:** zero operations, first search in under an hour; scales to billions of vectors; namespaces make multi-tenancy easy; hosted embeddings and reranking remove a whole service from your stack; excellent documentation; a free Starter plan and a flat $20 Builder plan for small production apps.

**Cons:** closed source with no self-hosting, so you cannot run it in your own data centre. Usage billing is hard to forecast, because reads and writes depend on traffic. Standard and Enterprise charge a monthly minimum even if your usage is lower. The Starter plan runs on AWS us-east-1 only. Leaving is expensive, because egress is billed and your vectors live in Pinecone's format.

## Pricing

Pinecone has four plans, in US dollars. Prices checked 6 December 2026.

- **Starter, $0.** For prototypes and small apps. Up to 5 serverless indexes, 2 GB of database storage, 2 million write units and 1 million read units a month, 1 GB of egress a month, on AWS us-east-1 only.
- **Builder, $20 a month flat.** For solo developers and small production apps. A flat monthly fee with higher limits than Starter and no usage overages, with multi-region and multi-cloud support.
- **Standard, $50 a month minimum.** For production teams. Usage billed above the $50 floor: read units from $16 to $18 per million, write units from $4 to $4.50 per million, storage $0.33 per GB a month, egress $0.10 per GB after 100 GB a month. Rates vary by cloud and region. A 3-week trial includes $300 of credits.
- **Enterprise, $500 a month minimum.** For regulated and high-scale workloads. The same meters at higher unit rates, read units from $24 to $27 per million, write units from $6 to $6.75 per million, a 99.95 percent uptime SLA, advanced security, BYOC and Pro support.

Support plans are add-ons: Developer support is $29 a month and Pro support is $250 a month. HIPAA compliance is a $190 a month add-on. Pod-based indexes are legacy and cannot be created by new organisations.

### Monthly price at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of Pinecone monthly prices: Starter 0 dollars, Builder 20 dollars, Standard 50 dollars minimum, Enterprise 500 dollars minimum">
<title>Pinecone monthly prices</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">Starter</text>
<rect x="90" y="10" width="4" height="18" fill="#2563eb" />
<text x="100" y="22" font-size="14" fill="#0f1e3d">$0</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">Builder</text>
<rect x="90" y="50" width="12" height="18" fill="#2563eb" />
<text x="108" y="62" font-size="14" fill="#0f1e3d">$20</text>
<text x="0" y="102" font-size="14" fill="#0f1e3d">Standard</text>
<rect x="90" y="90" width="30" height="18" fill="#2563eb" />
<text x="126" y="102" font-size="14" fill="#0f1e3d">$50</text>
<text x="0" y="142" font-size="14" fill="#0f1e3d">Enterprise</text>
<rect x="90" y="130" width="300" height="18" fill="#7c3aed" />
<text x="396" y="142" font-size="14" fill="#0f1e3d">$500</text>
<text x="0" y="170" font-size="12" fill="#64748b">Monthly minimum in US dollars, checked 6 December 2026. Usage is billed on top.</text>
</svg>

## Responsible use

> **Note:** Embeddings can leak information about the source text. A vector is a compressed fingerprint of a document, not a safe hash. Treat your Pinecone index as sensitive data, use namespaces to isolate tenants, and check the region and retention rules before you store customer documents.

Do not store passwords, secrets or unredacted personal data as vectors or metadata. Remember that deleting a document from your app does not delete its vector unless you delete it from Pinecone too. For regulated work, check whether the managed cloud meets your rules, because self-hosting is not an option.

## Pinecone vs alternatives

**Weaviate** is the open-source rival. It offers hybrid search, built-in vectorisation and a free self-hosted edition under a BSD-3 licence. Pinecone is simpler to run, because there is nothing to run, but Weaviate gives you full control over your data.

**Qdrant** is the open-source rival written in Rust. It is cheaper at large scale, with strong filtering and quantization, and it runs anywhere, including on your own servers. Pinecone is faster to start and needs no operations, while Qdrant needs someone to run it.

**Chroma** is the simplest start in the category. It runs embedded in a Python app for free and is the fastest way to prototype RAG. Pinecone is the production step up, with managed scale, namespaces and an uptime SLA.

### Compare at a glance

| | Pinecone | Weaviate | Qdrant | Chroma |
|---|---|---|---|---|
| Free plan | Yes, Starter | Yes, always-free cloud tier | Yes, forever-free cloud cluster | Yes, free self-hosting |
| Paid plans from | $20 a month (Builder) | $45 a month (Flex) | About $65 a month (Standard) | $250 a month (Cloud Team) |
| Best for | Zero-ops production RAG | Open-source hybrid search | Cheap scale with full control | Fastest RAG prototype |
| Self-hosting | No, closed source | Yes, BSD-3 | Yes, Apache 2.0 | Yes, Apache 2.0 |
| Hybrid search | Yes | Yes, built in | Yes | Cloud only |
| Managed cloud | Yes, AWS, GCP, Azure | Yes, AWS, GCP | Yes, AWS, Azure, GCP | Closing 22 December 2026 |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: Pinecone in action

Two videos, both checked 6 December 2026:

- **GPT-4 and LangChain Tutorial: How to Chat With A 56-Page PDF Document (w/Pinecone)** (YouTube, Chat with data). The most-watched Pinecone tutorial, building a chatbot that answers questions from a 56-page legal PDF using LangChain and Pinecone. [Watch on YouTube](https://www.youtube.com/watch?v=ih9PBGVVOO4)
- **Step-by-Step Tutorial: Build an AI Agent with n8n and Pinecone** (YouTube). A beginner-friendly build that stores documents in Pinecone and lets an agent answer questions about them, with no code. [Watch on YouTube](https://www.youtube.com/watch?v=nE7XATKx6iQ)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, self-hosting, namespaces, read and write units, cost for 1 million vectors, hybrid search, Pinecone Assistant, supported clouds, pod-based indexes, and small projects.

## Source

Facts and prices checked 6 December 2026 against Pinecone's pricing page as reported by independent roundups dated August to November 2026. Re-check on the official site before publishing: https://www.pinecone.io
