---
id: AIT-0232
title: Chroma
slug: chroma
description: "Chroma is an open-source embedding database for AI apps and RAG. Free to self-host under Apache 2.0; its cloud service closes 22 December 2026."
category: ai-coding-tools
topics: [vector-database, rag, embeddings, open-source]
entities: [chroma]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: Is Chroma free?
    a: "Yes. The open-source database is free to self-host under Apache 2.0, in any deployment mode. Chroma Cloud has a Starter plan at $0 a month plus usage, but the cloud service is winding down in December 2026."
  - q: Is Chroma Cloud shutting down?
    a: "Yes. Chroma announced on 23 October 2026 that Chroma Cloud stops accepting writes on 7 December 2026 and stops serving reads on 22 December 2026. The open-source database is not affected and stays under Apache 2.0."
  - q: What happens to my data on Chroma Cloud?
    a: "Export it before 22 December 2026. Chroma says egressing data is easy, and the open-source database runs the same APIs, so you can move your collections to a self-hosted instance."
  - q: Can I run Chroma without the cloud?
    a: "Yes, and that is now the recommended path. Chroma runs embedded in a Python app, as a single-node server, or distributed on your own infrastructure, all free under Apache 2.0."
  - q: What is a collection in Chroma?
    a: "A collection is where your embeddings, documents and metadata live. It is like a table for vector data: you add documents with IDs, and you query the collection by text or by vector."
  - q: Does Chroma create embeddings for me?
    a: "Yes. Chroma has a built-in default embedding model, so you can add plain text and it embeds it for you. You can also plug in your own embedding function, including OpenAI models."
  - q: How many vectors can Chroma hold?
    a: "It depends on RAM, because the vector index must fit in memory. Chroma's docs advise at least 2 GB of RAM and estimate about 245,000 1,024-dimension vectors per GB."
  - q: Does Chroma support hybrid search?
    a: "Dense, sparse and hybrid search exist in Chroma, but sparse vectors and hybrid ranking are cloud-only features. The open-source version has dense vector search, full-text search and metadata filtering."
  - q: Is Chroma good for production?
    a: "For small and single-node workloads, yes. For large production use, the open-source version has no built-in authentication, no replication and no high availability, so you need to add those yourself."
  - q: What is the latest Chroma version?
    a: "The last stable release was 1.5.9 in May 2026. There has been no stable release since then, only development builds. Check the GitHub repository for the current state."
vendor: Chroma
officialUrl: https://www.trychroma.com
pricing:
  free: true
  from: 250
  currency: USD
platforms: [web, python, typescript, docker]
factsCheckedOn: 2026-12-06
alternatives: [pinecone, weaviate, qdrant]
kind: tool
---

## Summary

Chroma is an open-source embedding database for AI apps, written mostly in Rust. You add documents, it embeds them, and you search by meaning with a few lines of Python. It is the simplest way to add RAG to a prototype, and it runs free on your own machine under Apache 2.0.

## Key facts

| | |
|---|---|
| What it does | Open-source embedding database for AI search and RAG |
| Vendor | Chroma |
| Free plan | Yes, self-hosted open source is free forever under Apache 2.0 |
| Cloud status | Chroma Cloud is winding down: writes stop 7 December 2026, reads stop 22 December 2026 |
| Paid plans from | $250 a month (Cloud Team, before the wind-down) |
| Platforms | Web, Python, TypeScript, Docker |
| Official site | https://www.trychroma.com |
| Facts checked on | 6 December 2026 |

## What is Chroma?

Chroma is an embedding database, which is a database built to store embeddings and the documents they came from, then search them by meaning. It was built by developers who found the existing vector databases hard to start with, and it shows: a pip install gives you a working database in minutes, with a default embedding model built in.

Chroma runs in three modes. Embedded mode runs inside your Python process, with data in memory or on disk. Single-node mode runs as a small server you host yourself. Distributed mode runs across machines, either self-hosted or on Chroma Cloud. The same codebase powers all three, under an Apache 2.0 licence.

A collection is the core idea. You create a collection, add documents with IDs and metadata, and Chroma embeds the text for you. Then you query with a text string or a vector, and Chroma returns the nearest documents, with full-text, regex and metadata filters to narrow the results.

One fact matters more than any feature right now. Chroma announced on 23 October 2026 that Chroma Cloud is winding down. Writes stop on 7 December 2026 and reads stop on 22 December 2026. The open-source database is not affected and stays under Apache 2.0, and Chroma says the same codebase powers both. If you use Chroma Cloud, export your data now and move to a self-hosted instance or another database.

Chroma is not a language model and it does not answer questions on its own. It is the memory layer that finds the right context, and the model does the answering.

> **Tip:** If you are starting with Chroma today, start self-hosted, not on the cloud. The embedded client is the fastest path, and it is the path that survives the cloud wind-down.

## Features

1. **Embedded mode.** Chroma runs inside your Python app with no server to install. A few lines of code give you a working vector database for a prototype or a demo.
2. **Built-in embeddings.** A default sentence-transformer model embeds your text automatically. You can also plug in your own embedding function, including OpenAI models.
3. **Collections with metadata.** Each collection stores documents, embeddings, metadata and IDs together, so you can filter by author, date or topic and keep the source text next to its vector.
4. **Full-text and regex search.** Beyond vector search, Chroma filters by full text and by regular expressions, which helps when a query is an exact term rather than a meaning.
5. **Sparse and hybrid search.** Chroma Cloud adds sparse vectors and hybrid ranking that mix keyword and vector search. These features are cloud-only and do not exist in the open-source version.
6. **Persistent client.** The persistent client stores your data on disk, so a collection survives a restart and you can build on it across sessions.

## Use cases

1. **RAG prototype.** A developer builds a chatbot over company documents in an afternoon, with Chroma embedded in the same Python app.
2. **Local AI assistant.** A user runs a personal assistant on their own machine, with notes and files indexed in Chroma and nothing sent to a cloud database.
3. **Semantic search over notes.** A researcher searches years of notes by meaning instead of keywords, and finds the note they half remember.
4. **Testing embeddings.** A team compares two embedding models by loading the same documents into two collections and checking which returns better results.
5. **Classroom demos.** A teacher shows how vector search works with a live demo that installs in minutes and needs no account.
6. **Small internal tools.** A team indexes a few thousand internal documents and gives staff a search box that understands plain questions.
7. **Agent memory in development.** A developer stores an agent's past actions in Chroma while building, then moves to a managed database for production.
8. **Document question answering.** A user loads a PDF into a collection, asks questions about it, and gets answers grounded in the retrieved passages.

## Best for

1. **Beginners.** The fastest start in the vector database category, with a tiny API and no account needed.
2. **Prototyping.** An afternoon is enough to test whether RAG works for your data, before you commit to a managed service.
3. **Local-first developers.** Everything runs on your own machine, with no data leaving it and no cloud bill.
4. **Teaching.** A simple, readable codebase and a quick setup make it the easiest vector database to explain.

## How to use Chroma

1. **Install Chroma.** Run `pip install chromadb` in your Python environment. No account and no server are needed for the embedded mode.
2. **Create a client.** Use the in-memory client for a quick test, or the persistent client with a path on disk so your data survives a restart.
3. **Create a collection.** Call `get_or_create_collection` with a name. The collection holds your documents, embeddings, metadata and IDs.
4. **Add documents.** Pass lists of documents and IDs. Chroma embeds the text with its default model and stores everything together.
5. **Query by text.** Call `query` with a question and a result count. Chroma embeds your question, finds the nearest documents, and returns them with their metadata.

```python
import chromadb

client = chromadb.PersistentClient(path="./chroma-data")
collection = client.get_or_create_collection(name="notes")

collection.add(
    documents=["Chroma stores embeddings and text together."],
    ids=["doc-1"],
)
results = collection.query(
    query_texts=["What does Chroma store?"],
    n_results=3,
)
print(results["documents"])
```

## How to get the best results

1. **Keep collections small on one node.** Chroma's index must fit in memory, at about 245,000 1,024-dimension vectors per GB. Plan your RAM before your collection grows.
2. **Use metadata filters.** Filter by author, date or topic before ranking, so the search only considers the documents that can possibly match.
3. **Pick an embedding function that matches your data.** The default model is fine for general text. For code, legal text or another domain, a specialist model returns better results.
4. **Persist to disk for repeat runs.** The in-memory client forgets everything when the process ends. The persistent client keeps your collection between sessions.
5. **Move to a managed database before production scale.** Chroma is the best prototype in the category, but production needs authentication, replication and high availability, which the open-source version does not include.

## Prompts to try

These three prompts are for the RAG app you build on Chroma. Test them against your own collection and check the answers against the retrieved documents.

1. **Grounded answer.** "Answer using only the context below. If the answer is not in the context, say you do not know. Context: [retrieved documents] Question: [user question]" Good for answers that must not hallucinate.
2. **Find and explain.** "Find the document that best answers this question, quote the relevant part, and explain it in plain words. Question: [question] Documents: [retrieved documents]" Good for research over notes.
3. **Summarise the collection.** "Summarise these retrieved documents in three bullet points, and name the source document for each point. Documents: [retrieved documents]" Good for turning search results into a brief.

## Pros and cons

**Pros:** free forever to self-host under Apache 2.0; the fastest start in the category, with a working database in minutes; a tiny, readable API; built-in embeddings, so no separate model service is needed; the same codebase powers embedded, server and cloud modes.

**Cons:** Chroma Cloud is winding down, with writes stopping 7 December 2026 and reads stopping 22 December 2026. The open-source server has no built-in authentication and no dependable multi-tenancy, so it needs a proxy before anything untrusted reaches it. The vector index must fit in memory, which caps single-node size. There has been no stable release since 1.5.9 in May 2026. Hybrid search and sparse vectors are cloud-only, so they disappear with the cloud.

## Pricing

Self-hosted Chroma is free under Apache 2.0, in every deployment mode, and you pay only for your own infrastructure. Chroma Cloud follows three tiers, in US dollars, but the service is winding down. Prices checked 6 December 2026.

- **Starter, $0 a month plus usage.** 10 databases, 10 team members, community Slack, $5 in free credits. Usage is billed at $2.50 per GiB written, $0.33 per GiB stored a month, $0.0075 per TiB queried and $0.09 per GiB returned.
- **Team, $250 a month plus usage.** 100 databases, 30 team members, Slack support, volume discounts, $100 of included usage that does not roll over.
- **Enterprise, custom.** Unlimited databases and team members, single-tenant clusters, BYOC, SLAs and dedicated support.

**Do not start a new Chroma Cloud project.** Chroma announced the wind-down on 23 October 2026: the cloud stops accepting writes on 7 December 2026 and stops serving reads on 22 December 2026. If you already use it, export your data before 22 December 2026 and move to a self-hosted Chroma instance or another database.

### Monthly price at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of Chroma monthly prices: Starter 0 dollars, Team 250 dollars">
<title>Chroma monthly prices</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">Starter</text>
<rect x="90" y="10" width="4" height="18" fill="#2563eb" />
<text x="100" y="22" font-size="14" fill="#0f1e3d">$0</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">Team</text>
<rect x="90" y="50" width="300" height="18" fill="#7c3aed" />
<text x="396" y="62" font-size="14" fill="#0f1e3d">$250</text>
<text x="0" y="120" font-size="12" fill="#64748b">Monthly base price in US dollars, checked 6 December 2026.</text>
<text x="0" y="138" font-size="12" fill="#64748b">Chroma Cloud stops serving reads on 22 December 2026,</text>
<text x="0" y="156" font-size="12" fill="#64748b">so do not buy a plan. Self-hosted Chroma stays free.</text>
</svg>

## Responsible use

> **Note:** The open-source Chroma server has no built-in authentication. Never expose it to the internet without an auth proxy and network controls. And if you use Chroma Cloud, export your data before 22 December 2026, because reads stop on that date.

Do not store secrets or unredacted personal data in a collection. Remember that deleting a document from your app does not delete its embedding unless you delete it from Chroma too. For production work, plan the move from Chroma to a managed database with authentication and replication before your collection outgrows one node.

## Chroma vs alternatives

**Pinecone** is the managed rival. It runs production RAG with no operations, namespaces and an uptime SLA. Chroma is the free prototype that runs on your own machine, and Pinecone is the step up when the prototype needs to serve real users.

**Weaviate** is the open-source rival with more features. It adds hybrid search, generative search and multi-tenancy, and it can be self-hosted or run in the cloud. Chroma is simpler and faster to start, while Weaviate is the fuller production database.

**Qdrant** is the open-source rival written in Rust. It scales further, with quantization, strong filtering and distributed deployment. Chroma is easier for a first RAG app, while Qdrant is the choice when the collection grows past one node.

### Compare at a glance

| | Chroma | Pinecone | Weaviate | Qdrant |
|---|---|---|---|---|
| Free plan | Yes, free self-hosting | Yes, Starter | Yes, always-free cloud tier | Yes, forever-free cloud cluster |
| Paid plans from | $250 a month (Cloud Team) | $20 a month (Builder) | $45 a month (Flex) | About $65 a month (Standard) |
| Best for | Fastest RAG prototype | Zero-ops production RAG | Open-source hybrid search | Cheap scale with full control |
| Self-hosting | Yes, Apache 2.0 | No, closed source | Yes, BSD-3 | Yes, Apache 2.0 |
| Hybrid search | Cloud only | Yes | Yes, built in | Yes |
| Managed cloud | Closing 22 December 2026 | Yes, AWS, GCP, Azure | Yes, AWS, GCP | Yes, AWS, Azure, GCP |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: Chroma in action

Two videos, both checked 6 December 2026:

- **RAG Similarity Search with ChromaDB** (YouTube). A tutorial that builds a vector store from training data and uses it for similarity search in a RAG pipeline. [Watch on YouTube](https://www.youtube.com/watch?v=C0qj0I-jtX8)
- **Master ChromaDB: Supercharge Your RAG Tasks with the Ultimate Guide** (YouTube). A walkthrough of using Chroma as the vector database for RAG tasks, from installation to querying. [Watch on YouTube](https://www.youtube.com/watch?v=td-nRVwYIig)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, the cloud shutdown, what happens to cloud data, running Chroma without the cloud, collections, built-in embeddings, capacity, hybrid search, production use, and the latest version.

## Source

Facts and prices checked 6 December 2026 against Chroma's pricing page and the Chroma Cloud wind-down notice published 23 October 2026, as reported by independent roundups dated December 2026. Re-check on the official site before publishing: https://www.trychroma.com
