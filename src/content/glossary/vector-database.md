---
id: GLS-0082
title: Vector Database
slug: vector-database
description: "A vector database stores embeddings and finds the closest matches by meaning. Learn how it works with AI search and see a simple example."
category: ai
topics: [vector-database, ai, embedding]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Vector Database
shortDefinition: "A database that stores embeddings and finds items with the closest meaning to a question."
related: [embedding, rag, database, large-language-model]
faq:
  - q: "How is a vector database different from a normal database?"
    a: "A normal database finds exact matches, such as a name or a date. A vector database finds the closest meanings, even when no words match."
  - q: "Do I need a vector database for a small site?"
    a: "No. For a few hundred pages, simple search is enough. A vector database helps when you have many documents and need search by meaning."
---

## What it means

A vector database is a database built to store embeddings and find the closest ones to a question. An embedding is a list of numbers that represents meaning, so the database is really a search engine for meanings.

When you add a document, the database stores its embedding. When you ask a question, it turns the question into an embedding too, then returns the stored items whose numbers are closest. The result is a list of the most relevant pages, ranked by meaning.

Vector databases are the memory behind AI assistants that answer from your own files. They let the assistant find the right pages fast, even when the user words the question in a new way.

## Example

A company keeps 5,000 support articles in a vector database. A customer asks "my screen stays black after the update". The database finds the article about a blank screen after an update, even though the customer never used the words "blank" or "troubleshoot", because the meanings are close.

## Common confusion

People mix a vector database up with a normal database. A normal database finds exact matches, such as a name or a date. A vector database finds things that are similar in meaning, using embeddings. It answers what is like this, instead of what is exactly this.

## Learn more

To learn how large language models work inside, take {{link:CRS-0022}}.

## Related terms

- {{link:GLS-0081}}
- {{link:GLS-0083}}
- {{link:GLS-0054}}
- {{link:GLS-0074}}
