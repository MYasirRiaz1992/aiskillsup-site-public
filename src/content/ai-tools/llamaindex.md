---
id: AIT-0228
title: LlamaIndex
slug: llamaindex
description: "LlamaIndex is a free open-source framework for connecting LLMs to your data, plus LlamaParse for turning documents into AI-ready context."
category: ai-coding-tools
topics: [api, coding, llm]
entities: [llamaindex, llamaparse]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: Is LlamaIndex free?
    a: "Yes. The LlamaIndex framework is free and open source under the MIT licence. You pay only for LlamaParse, the hosted document platform, and for model tokens."
  - q: What is the difference between LlamaIndex and LlamaParse?
    a: "LlamaIndex is the free framework for building RAG apps and agents. LlamaParse is the paid hosted platform that parses documents, extracts data and manages indexes."
  - q: What happened to LlamaCloud?
    a: "LlamaCloud was renamed LlamaParse. The hosted platform now sells under the LlamaParse name, with the same credit billing and the same products."
  - q: How much does LlamaParse cost?
    a: "Pay as you go is $0 a month with 10,000 free credits, then $1.50 per 1,000 credits. Pro is $500 a month for 400,000 credits, with further credits at $1.25 per 1,000."
  - q: How much does it cost to parse one page?
    a: "Fast costs 1 credit, Cost-effective costs 3, Agentic costs 10 and Agentic Plus costs 25, with layout extraction adding 3 credits a page on any tier."
  - q: Do I still pay for LLM calls with LlamaIndex?
    a: "Yes. LlamaIndex calls your own model provider, so you pay OpenAI, Anthropic, Google or whoever you configure, on top of any LlamaParse credits."
  - q: Which languages does LlamaIndex support?
    a: "Python is the main language, with TypeScript support too. The Python package gets about 3.1 million downloads a month."
  - q: What is LlamaExtract?
    a: "LlamaExtract pulls structured records from documents against a schema you define, with confidence scores, so you get clean data instead of plain text."
  - q: What is LlamaIndex Workflows?
    a: "Workflows is the framework's way to orchestrate multi-step agent processes, with events, steps and state, instead of a single straight-line chain."
  - q: Can I use LlamaIndex without the cloud platform?
    a: "Yes. The framework works fully on your own machine with a local vector store. LlamaParse only adds managed parsing, extraction and indexing."
vendor: LlamaIndex
officialUrl: https://www.llamaindex.ai
pricing:
  free: true
  from: 500
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-06
alternatives: [langchain, langflow, dify]
kind: tool
---

## Summary

LlamaIndex is a free, open-source framework for connecting large language models to your data. It loads your documents, chunks and indexes them, and lets an LLM answer questions grounded in what your files actually say. LlamaParse, its hosted platform, adds managed document parsing, extraction and indexing for teams that do not want to run the pipeline themselves.

## Key facts

| | |
|---|---|
| What it does | Open-source framework for RAG apps and agents over your own data |
| Vendor | LlamaIndex |
| Free plan | Yes, framework free under the MIT licence. LlamaParse free tier with 10,000 credits a month |
| Paid plans from | $500 a month (LlamaParse Pro) |
| Current version | LlamaIndex framework, LlamaParse hosted platform |
| Platforms | Web, Python and TypeScript SDKs |
| Official site | https://www.llamaindex.ai |
| Facts checked on | 6 December 2026 |

## What is LlamaIndex?

LlamaIndex is a data framework for LLM applications. A language model on its own knows only what it was trained on. LlamaIndex connects it to your files: it loads documents, splits them into chunks, turns them into embeddings, stores them in an index, and retrieves the right pieces when you ask a question. The model then answers from your data, with sources it can point to.

Three products share the name, and the difference matters. LlamaIndex is the open framework, free under the MIT licence. LlamaParse is the hosted platform, formerly called LlamaCloud, that parses documents into Markdown or JSON, extracts fields, classifies files and manages indexes. LlamaExtract is the extraction engine inside it, which pulls structured records against a schema you define.

LlamaIndex is not a chatbot and it does not run models. You bring your own model key and your own vector store, or use the managed LlamaParse index. The framework is the plumbing between your data and the model.

> **Tip:** Start with the free framework and a local index. You learn the whole RAG pattern for free, and you only pay for LlamaParse when your documents are messy enough that parsing quality, not the model, is the bottleneck.

## Features

1. **Document loading.** Connectors for PDFs, Word files, spreadsheets, web pages, databases and more than 150 other sources.
2. **Indexing.** VectorStoreIndex and other index types that chunk, embed and store your data for fast retrieval.
3. **Query engines.** Ask questions in plain English and get answers grounded in your documents, with citations to the source.
4. **LlamaParse.** Managed parsing that turns messy documents into clean Markdown or JSON, including scanned pages, tables and charts.
5. **LlamaExtract.** Pull structured records from documents against a schema you define, with confidence scores on every field.
6. **Workflows.** Orchestrate multi-step agent processes with events, steps and state, instead of a single straight-line chain.

## Use cases

1. **Document Q and A.** A team asks questions over its own contracts and manuals, and gets answers with page citations.
2. **Financial research.** An analyst queries dense filings and rate agreements, and the agent reads the tables instead of skimming.
3. **Support knowledge bases.** A help centre answers customer questions from its own docs, with links to the source page.
4. **Invoice processing.** A finance team extracts dates, amounts and payees from scanned invoices into a clean table.
5. **Legal review.** A law firm searches thousands of contracts for a clause, and reads the exact lines that match.
6. **Internal search.** A company replaces five search boxes with one agent that searches wikis, tickets and docs together.
7. **Research agents.** An agent plans a question, retrieves from several indexes, and writes a report with sources.
8. **Form processing.** A team extracts fields from scanned forms and feeds them straight into a database.

## Best for

1. **Teams with messy documents.** If your data lives in PDFs, scans and spreadsheets, LlamaParse is built for exactly that.
2. **RAG builders.** If your app answers questions from your own files, LlamaIndex is the most focused tool for the job.
3. **Solo developers and startups.** The framework is free, and the LlamaParse free tier gives 10,000 credits a month to evaluate on real documents.
4. **Data teams.** Extraction with schemas and confidence scores suits pipelines where clean data matters more than chat.

## How to use LlamaIndex

1. **Install Python 3.10 or newer.** The Python package is the main path, and it installs with pip.
2. **Install the framework.** Run `pip install llama-index`, plus `llama-index-llms-openai` for the OpenAI models.
3. **Set your model key.** Save your provider key as an environment variable, for example `OPENAI_API_KEY`, and never paste it into code.
4. **Put documents in a folder.** Create a `data` folder and drop in the files you want the model to read.
5. **Build an index and ask a question.** Load the documents, build a VectorStoreIndex, and query it, as in the code sample below.

```python
from llama_index.core import VectorStoreIndex, SimpleDirectoryReader

documents = SimpleDirectoryReader("data").load_data()
index = VectorStoreIndex.from_documents(documents)

query_engine = index.as_query_engine()
response = query_engine.query("What does this document say about refunds?")
print(response)
```

## How to get the best results

1. **Fix the documents first.** Retrieval quality is limited by what goes in. If LlamaParse reads your scans badly, no model prompt will save the answer.
2. **Pick the right parse tier.** Fast costs 1 credit a page and suits plain text. Agentic costs 10 and suits scanned pages, tables and charts. Do not pay for Agentic on clean text.
3. **Chunk with intent.** Short chunks suit fact lookup, longer chunks suit summaries. Test both on your own documents before you commit.
4. **Use the 48-hour parse cache.** Re-parsing the same file within 48 hours costs zero credits, so design your pipeline to reuse parsed results.
5. **Check citations, not just answers.** A good RAG answer points to a page. If the citation does not support the answer, the retrieval failed, not the model.

## Prompts to try

These three prompts work well through LlamaIndex. Send them as the user message with a short system instruction that sets the role.

1. **Answer with citations.** "Answer this question using only the documents provided. Quote the exact lines that support your answer. [paste question]." Good for testing grounded answers.
2. **Extract a table.** "Read these invoices and return a table with date, amount and payee for each one. [attach invoices]." Good for testing extraction with LlamaExtract.
3. **Compare two documents.** "Compare these two contracts and list every clause that differs, with the section number for each. [attach documents]." Good for testing multi-document retrieval.

## Pros and cons

**Pros:** free and open source, the best document parsing in the category, credit billing that starts free, schemas and confidence scores for clean extraction, and a 48-hour parse cache that saves real money.

**Cons:** the framework alone is a library, not a product, so you still build the app around it. Credit costs add up fast on hard documents: Agentic Plus at 25 credits a page works out to about $0.038 a page. You still pay separately for LLM calls and vector storage, and the LlamaCloud rename to LlamaParse confuses anyone following old guides.

## Pricing

The LlamaIndex framework is free under the MIT licence. LlamaParse, the hosted platform, bills in credits: 1,000 credits cost $1.50 on pay as you go and $1.25 on Pro. Prices below are from LlamaIndex's official pricing page, checked 6 December 2026.

- **Pay as you go, $0 a month.** 10,000 free credits every month, about 1,000 pages at the Agentic tier, then $1.50 per 1,000 credits. One project, 5 concurrent parse jobs.
- **Pro, $500 a month.** 400,000 credits included every month, further credits at $1.25 per 1,000. Five projects, 20 concurrent parse jobs, priority support.
- **Enterprise, custom.** Volume discounts on credits, custom limits, SaaS or hybrid deployment, SSO and a dedicated account manager.
- **Parse tiers, per page.** Fast 1 credit, Cost-effective 3, Agentic 10, Agentic Plus 25, with layout extraction adding 3 credits a page on any tier.
- **Index, extra.** Indexing bills 2 credits an exported page, 1 a retrieval query and 100 a chat turn, on top of the parse tier.

In February 2026 LlamaIndex raised the credit price from $1.00 to $1.25 per 1,000 and trimmed included credits by about 20 percent, while headline plan prices stayed the same. Check the pricing page before you commit, because credit prices have moved before.

### Included credits at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of LlamaParse included credits per month: Free 10,000 credits, Pro 400,000 credits">
<title>LlamaParse included credits per month</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">Free</text>
<rect x="70" y="10" width="8" height="18" fill="#2563eb" />
<text x="84" y="22" font-size="14" fill="#0f1e3d">10,000</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">Pro</text>
<rect x="70" y="50" width="300" height="18" fill="#7c3aed" />
<text x="376" y="62" font-size="14" fill="#0f1e3d">400,000</text>
<text x="0" y="100" font-size="12" fill="#64748b">Credits included per month on each LlamaParse plan, checked 6 December 2026.</text>
<text x="0" y="120" font-size="12" fill="#64748b">Pay as you go charges $1.50 per 1,000 credits after the free allowance. Pro charges $1.25.</text>
</svg>

## Responsible use

> **Note:** Documents you parse may hold private data. Do not send customer records, medical files or trade secrets to a hosted parsing service unless your data agreement covers it, and check what the vendor keeps.

Do not send passwords or private data through any LLM call unless your data agreement covers it. Check extraction results before they feed a database, because a confident wrong field is worse than a missing one. Verify citations on grounded answers. Remember that credit prices changed in February 2026, so check the pricing page before you build a budget around them.

## LlamaIndex vs alternatives

**LangChain** is the general agent framework, with tool use, multi-agent workflows and the LangSmith platform. LlamaIndex wins when documents are the job: parsing, extraction and indexing are its whole focus.

**Langflow** is a visual builder for LangChain agents, with a drag-and-drop canvas instead of code. LlamaIndex wins for data-heavy pipelines, where parsing quality and extraction schemas matter more than a visual canvas.

**Dify** is a low-code platform for building AI apps and agents with a visual interface and hosted deployment. LlamaIndex wins for developers who want open-source code they own and the best document parsing available.

### Compare at a glance

| | LlamaIndex | LangChain | Langflow | Dify |
|---|---|---|---|---|
| Free plan | Yes, framework free, MIT licence | Yes, framework free, MIT licence | Yes, free and open source | Yes, free Sandbox plan |
| Language | Python and TypeScript | Python and TypeScript | Python, visual builder | Visual builder, API |
| Paid plans from | $500 a month (LlamaParse Pro) | $39 a seat a month (LangSmith Plus) | Managed cloud discontinued | $59 a month (Professional) |
| Best for | Documents, RAG, extraction | General agents, RAG, teams | Visual agent building | Low-code AI apps |
| Document parsing | Yes, best in class | Basic, via loaders | Basic | Basic |
| Structured extraction | Yes, LlamaExtract with schemas | No | No | Limited |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: LlamaIndex in action

Two videos, both checked 6 December 2026:

- **LlamaCloud Index Demo** (YouTube, LlamaIndex). The official demo of building RAG applications with LlamaIndex Index and agents, using dense technical PDFs as the example data. [Watch on YouTube](https://www.youtube.com/watch?v=Trsu_NJIfnw)
- **Implementing RAG with LlamaIndex, Elasticsearch and Mistral** (YouTube, Elastic). Build a Q and A experience with LlamaIndex, Elasticsearch as the vector store, and a Mistral model running locally. [Watch on YouTube](https://www.youtube.com/watch?v=5QofwkEel2I)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, LlamaParse, the LlamaCloud rename, costs, page prices, LLM bills, languages, LlamaExtract, Workflows and self-hosting.

## Source

Facts and prices checked 6 December 2026 against LlamaIndex's official pricing page and independent reviews dated September to December 2026. Re-check on the official site before buying: https://www.llamaindex.ai/pricing
