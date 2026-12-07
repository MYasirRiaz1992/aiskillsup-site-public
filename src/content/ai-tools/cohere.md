---
id: AIT-0214
title: Cohere
slug: cohere
description: "Cohere sells enterprise AI models through an API: Command chat models, Embed search, Rerank and the open-weight Command A+ model."
category: ai-coding-tools
topics: [api, llm, rag]
entities: [cohere]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
vendor: Cohere
officialUrl: https://cohere.com
pricing:
  free: false
platforms: [web, api]
factsCheckedOn: 2026-12-06
alternatives: [openai-api, anthropic-api, mistral-ai]
kind: tool
faq:
  - q: Is Cohere free?
    a: "There is no free plan for commercial use. A free trial key gives 1,000 API calls a month for testing only, and Command A+ is free within its rate limits."
  - q: What is Command A+?
    a: "Command A+ is Cohere's flagship model, released 20 May 2026. It is a 218 billion parameter mixture-of-experts model with 24 billion active parameters, published under the Apache 2.0 licence."
  - q: How much does the Cohere API cost?
    a: "Command A costs $2.50 per million input tokens and $10 per million output tokens. Command R costs $0.15 in and $0.60 out. Command R7B costs $0.0375 in and $0.15 out."
  - q: What is Cohere best for?
    a: "Search over your own documents. Embed finds candidate passages, Rerank sorts them by real relevance, and Chat answers with citations from the documents you pass in."
  - q: Can I use a Cohere trial key in production?
    a: "No. Trial keys are limited to 1,000 calls a month and are not allowed for production or commercial use. You need a production key for real users."
  - q: Does Cohere offer private deployment?
    a: "Yes. Cohere models can run inside your own cloud or on premises, which suits banks, governments and other regulated organisations that cannot send data out."
  - q: What happened to Cohere fine-tuning?
    a: "Self-serve fine-tuning was retired in September 2025, along with the old generate, summarize and classify endpoints and the chat.cohere.com web chat."
  - q: Which Cohere model should I use for agents?
    a: "Command A+ is the newest all-rounder, with tool use, vision, reasoning and translation. If you need production volume without a sales call, use Command A or the R family."
  - q: Does Cohere support tool use?
    a: "Yes. Command models support tool calling, so an agent can call your functions, read the results and answer from them. The docs show the full pattern."
  - q: How many languages does Cohere support?
    a: "Command A+ is documented at 48 languages. Embed and Rerank cover more than 100 languages, which makes Cohere a strong pick for multilingual search."
---

## Summary

Cohere is a Canadian AI company that sells language models to businesses through an API. Its Command models, Embed search models and Rerank models sit inside other companies' products, answering questions over their own documents. Its flagship, Command A+, is published as open weights under the Apache 2.0 licence.

## Key facts

| | |
|---|---|
| What it does | Enterprise language models through an API: chat, search, reranking |
| Vendor | Cohere |
| Free plan | No, trial key only, 1,000 calls a month, testing only |
| Paid plans from | Pay per token, Command A $2.50 in and $10 out per 1M tokens |
| Current model | Command A+, released 20 May 2026 |
| Platforms | Web dashboard, API, private deployment |
| Official site | https://cohere.com |
| Facts checked on | 6 December 2026 |

## What is Cohere?

Cohere is an enterprise AI company based in Toronto, founded in 2019. It builds models for businesses rather than consumers. You will find Cohere underneath somebody else's search box or support tool, not on your phone as a chat app.

The product line has three parts. Command is the chat model family, used for answers, agents and tool use. Embed turns text into vectors for search. Rerank reads a query and a list of documents together and scores real relevance, which fixes the weak ranking that plain vector search often gives. Around those sit North, an agent platform, plus Transcribe for speech and Parse for documents.

Cohere's flagship, Command A+, is unusual. It is a mixture-of-experts model with 218 billion total parameters and 24 billion active, published under the Apache 2.0 licence, so any business can download it from Hugging Face and run it. Cohere says it needs one B200 or two H100 GPUs at its compressed size. The hosted API still bills per token, but the weights are yours to keep.

Cohere is not a general chatbot and it is not a search engine. It is a set of building blocks for developers who want AI inside their own software, with private deployment for regulated industries.

> **Tip:** Start with Command A+ in the Playground, then click View Code. The dashboard turns what you typed into working code, so you can paste it into your own app without writing the call from scratch.

## Features

1. **Chat with Command models.** The Chat endpoint runs the Command family for answers, agents and tool use, with structured JSON output and streaming.
2. **Embed for search.** Embed models turn documents and queries into vectors in the same space, in more than 100 languages, with sizes from 256 to 2,048 dimensions.
3. **Rerank for relevance.** Rerank reads each query and document pair and returns a relevance score from 0 to 1, so the best passage lands at the top.
4. **Citations in answers.** Pass documents to Chat and the response includes citations that link each claim back to the source passage.
5. **Tool use and agents.** Command models can call your functions, read the results and answer from them, which is the core of an agent workflow.
6. **Private deployment.** Models can run inside your own cloud or on premises, which suits banks, governments and other organisations that cannot send data to a shared API.

## Use cases

1. **Search over company documents.** A support team embeds its help centre, reranks the top candidates and answers with citations, so agents find the right page in seconds.
2. **RAG chatbots.** A developer builds a chatbot that answers only from the company's own documents, with citations users can check.
3. **Multilingual search.** A global company searches documents in many languages with one embedding model, instead of one model per language.
4. **Agent workflows.** A team builds an agent that calls internal tools, reads the results and completes a task, using Command A+ for reasoning and tool use.
5. **Document question answering.** A lawyer asks questions over a contract set and gets answers that point at the exact clause.
6. **Content classification.** A moderation team embeds user posts and classifies them with a simple model on top of the vectors.
7. **Translation.** A product team translates interface text and help pages with Command A Translate, which covers 23 languages.
8. **Regulated deployment.** A bank runs Cohere models inside its own cloud, so customer data never leaves its network.

## Best for

1. **Developers building RAG.** Embed, Rerank and Chat with citations are the three pieces a retrieval app needs, and Cohere sells all three.
2. **Enterprise teams.** Private deployment, SSO and admin controls suit large organisations with strict data rules.
3. **Multilingual products.** More than 100 languages in Embed and Rerank, and 48 in Command A+, cover most global use cases.
4. **Open-weight fans.** Command A+ under Apache 2.0 lets you download the flagship and run it yourself, which almost no other frontier lab allows.

## How to use Cohere

1. **Create an account at dashboard.cohere.com.** Sign up with Google, GitHub or email. A trial API key is created for you automatically.
2. **Copy your trial key.** Open the API Keys page in the dashboard and copy the key. Keep it out of source control.
3. **Install the SDK.** Run `pip install -U cohere` for Python. SDKs exist for other languages too.
4. **Make your first call.** Use ClientV2 and the Chat endpoint with a model ID, for example `command-a-plus-05-2026`.
5. **Move to a production key when real users arrive.** Go to the Billing and Usage page and click Get Your Production key. Trial keys are not allowed for production or commercial use.

```python
import cohere

co = cohere.ClientV2(api_key="YOUR_API_KEY")

response = co.chat(
    model="command-a-plus-05-2026",
    messages=[
        {"role": "user", "content": "Summarise this report in three bullet points."}
    ],
)
print(response.message.content[0].text)
```

## How to get the best results

1. **Pin the dated model ID.** Rolling aliases such as `command-r` have been retired. Keep the full ID, like `command-a-03-2025`, in configuration.
2. **Embed documents and queries differently.** Use `input_type="search_document"` when indexing and `"search_query"` for questions. A mismatch weakens results.
3. **Rerank after retrieval.** Retrieve the top 20 to 50 candidates with Embed, then rerank to the top 5. This two-stage pattern beats either stage alone.
4. **Use citations.** Pass documents to Chat and show the citations to your users, so they can check each claim against the source.
5. **Start small and cheap.** Route simple calls to Command R or R7B, and keep Command A for the hard ones. At $0.15 in per million tokens, Command R costs about one seventeenth of Command A on input.

## Prompts to try

These three prompts are ready to paste into the Playground or your own app. Replace the bracketed parts with your own details.

1. **Answer from documents.** "Answer only from the documents below. If the answer is not in them, say so. Cite the document for each claim: [paste documents]. Question: [your question]." Good for a support chatbot that must not invent answers.
2. **Rerank check.** "Here is a user question and five candidate passages. Rank them by how well each answers the question, and give one line of reasoning per passage: [paste question and passages]." Good for testing whether reranking helps your search.
3. **Summarise with limits.** "Summarise this meeting transcript in five bullet points, each under 20 words, and list any action items with owners: [paste transcript]." Good for turning long text into something a busy team will read.

## Pros and cons

**Pros:** strong search stack with Embed and Rerank in one place, citations built into Chat, open-weight flagship under Apache 2.0, private deployment for regulated industries, broad language coverage.

**Cons:** no free plan for commercial use, and the trial key caps at 1,000 calls a month. The newest models are capped like trial keys on production keys too, until you talk to sales. Fine-tuning was retired in September 2025, and the old v1 endpoints are gone, so old tutorials break. Command A does not appear as a line item on the public pricing page, which makes budgeting harder.

## Pricing

Cohere bills per token, with no monthly plan and no seats. Prices checked 6 December 2026 against Cohere's pricing page as reported by independent roundups dated November 2026.

- **Trial key, $0.** Free, 1,000 API calls a month, testing only. No commercial or production use.
- **Command A+, $0 within rate limits.** The flagship is free through an API key or as a download, until rate limits are reached. Production volume on the newest models needs a sales conversation.
- **Command A, $2.50 in and $10 out per 1M tokens.** The 111B parameter model with a 256K context window.
- **Command R, $0.15 in and $0.60 out per 1M tokens.** The cheaper workhorse for simple calls.
- **Command R7B, $0.0375 in and $0.15 out per 1M tokens.** The smallest and cheapest chat model.
- **Embed 5, from $0.08 per 1M tokens.** Rerank 5 costs $0.02 per 1,000 searches. Enterprise pricing is quoted by sales.

Cohere bills production keys by the token, not by headcount. There is no monthly fee to pay before you start.

### Input price at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of Cohere input prices per million tokens: Command A Plus 0 dollars, Command R7B 0.04 dollars, Command R 0.15 dollars, Command A 2.50 dollars">
<title>Cohere input prices per million tokens</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">Command A+</text>
<rect x="110" y="10" width="4" height="18" fill="#2563eb" />
<text x="120" y="22" font-size="14" fill="#0f1e3d">$0</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">Command R7B</text>
<rect x="110" y="50" width="4" height="18" fill="#2563eb" />
<text x="120" y="62" font-size="14" fill="#0f1e3d">$0.04</text>
<text x="0" y="102" font-size="14" fill="#0f1e3d">Command R</text>
<rect x="110" y="90" width="9" height="18" fill="#2563eb" />
<text x="125" y="102" font-size="14" fill="#0f1e3d">$0.15</text>
<text x="0" y="142" font-size="14" fill="#0f1e3d">Command A</text>
<rect x="110" y="130" width="150" height="18" fill="#7c3aed" />
<text x="266" y="142" font-size="14" fill="#0f1e3d">$2.50</text>
<text x="0" y="170" font-size="12" fill="#64748b">Input price in US dollars per million tokens, checked 6 December 2026. Output costs more.</text>
</svg>

## Responsible use

> **Note:** Trial keys are not allowed for production or commercial use, and Cohere keeps API logs for 30 days by default. If you work with private material, use a production key or a private deployment, and check what your plan logs before you send sensitive documents.

Do not send passwords, private customer data or trade secrets to a shared API unless you understand the logging and retention rules. Do not present uncited model output as fact. Check answers against the source documents before acting on them, especially in legal, medical or financial work. If your app serves other people, tell them an AI model is involved and show the citations.

## Cohere vs alternatives

**OpenAI API** is the broader platform, with the largest model range, image and audio models, and the biggest ecosystem. Cohere wins for search-heavy work, where Embed plus Rerank plus citations is a tighter stack, and for teams that want an open-weight flagship.

**Anthropic API** is the strongest rival for careful, long-form writing and coding agents, with Claude models that many developers prefer for reasoning. Cohere is cheaper at the low end and stronger on multilingual search, while Anthropic has no embedding or reranking models of its own.

**Mistral AI** is the closest peer on open weights, with its own API and downloadable models. Cohere's edge is the search stack and private deployment story, while Mistral's edge is a wider open model catalogue and European hosting.

### Compare at a glance

| | Cohere | OpenAI API | Anthropic API | Mistral AI |
|---|---|---|---|---|
| Free plan | Trial key only | $5 free credit for new accounts | $5 free credit for new accounts | Free Experiment mode |
| Paid from | Pay per token, no monthly fee | Pay per token | Pay per token | Pay per token |
| Flagship input price | $2.50 per 1M (Command A) | $2 per 1M (GPT-6.2 Sol) | $2 per 1M (Sonnet 5.5) | $0.70 per 1M (Large 4) |
| Open-weight flagship | Yes, Command A+ Apache 2.0 | No | No | Yes, several models |
| Embed and rerank models | Yes, built in | Embeddings only | No | No |
| Private deployment | Yes | No | No | Yes |

Prices checked 6 December 2026. Check the official site before you build a budget, because prices change.

## Watch: Cohere in action

One video, checked 6 December 2026:

- **RAG But Better: Rerankers with Cohere AI** (YouTube, James Briggs). An independent tutorial that explains why reranking helps retrieval, using Cohere's Rerank API. The model names and API in the video are older, so use the code on this page. [Watch on YouTube](https://www.youtube.com/watch?v=Uh9bYiVrW_s)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free trial, Command A+, API prices, the best use case, production keys, private deployment, retired fine-tuning, agents and languages.

## Source

Facts and prices checked 6 December 2026 against Cohere's pricing page and docs as reported by independent roundups dated November 2026. Re-check on the official site before building: https://cohere.com
