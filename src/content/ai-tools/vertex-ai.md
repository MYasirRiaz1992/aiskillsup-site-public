---
id: AIT-0224
title: Vertex AI
slug: vertex-ai
description: "Vertex AI is Google Cloud's platform for building and running AI apps, now called Gemini Enterprise Agent Platform. Pay per token, no monthly fee."
category: ai-coding-tools
topics: [api, coding, llm]
entities: [vertex-ai, google]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: Is Vertex AI free?
    a: "There is no free plan. Vertex AI is pay as you go, with no monthly fee. New Google Cloud customers get $300 in free credits to try it."
  - q: What is the new name for Vertex AI?
    a: "Google renamed Vertex AI to Gemini Enterprise Agent Platform in April 2026. The old name still works everywhere, and most people still search for Vertex AI."
  - q: How much does Vertex AI cost?
    a: "You pay per million tokens. Gemini 4 Carbon and Argon cost $4 in and $20 out, Neon costs $3 and $15, Hydrogen costs $1.50 and $7.50, and Flash-Lite costs $0.25 and $1.50."
  - q: What is the difference between Vertex AI and the Gemini API?
    a: "The models and token prices are the same on the global endpoint. Vertex AI adds enterprise controls, SLAs, VPC controls, Provisioned Throughput and compliance tools."
  - q: Which models can I use on Vertex AI?
    a: "Gemini 4 models, plus more than 200 third-party models in Model Garden, including Claude, Llama and Mistral, all billed through your Google Cloud account."
  - q: How do I start with Vertex AI?
    a: "Create a Google Cloud project, enable the Vertex AI API, and install the Python SDK. The quickstart below makes a first call in a few lines of code."
  - q: Does Google train its models on my Vertex AI data?
    a: "Google says it does not use your Vertex AI data to train its models. Your prompts and data stay inside your Google Cloud project."
  - q: Can I fine-tune a model on Vertex AI?
    a: "Yes. Vertex AI supports tuning Gemini models on your own data, with your tuned model deployed to a private endpoint inside your project."
  - q: What is Vertex AI Agent Builder?
    a: "Agent Builder is the no-code and low-code tool for building search and chat agents grounded in your own documents, with RAG built in."
  - q: What happened to Gemini 2.5 on Vertex AI?
    a: "Gemini 2.5 models retired on 20 October 2026. New work should use Gemini 4 or Gemini 3.8 Flash instead."
vendor: Google
officialUrl: https://cloud.google.com/vertex-ai
pricing:
  free: false
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-06
alternatives: [gemini-api, openai-api, anthropic-api]
kind: tool
---

## Summary

Vertex AI is Google Cloud's platform for building, training and running AI applications. It gives you Gemini models, more than 200 third-party models, and the tools to deploy agents and custom models in production. In April 2026 Google renamed it Gemini Enterprise Agent Platform, but the old name still works and is the name most people search for.

## Key facts

| | |
|---|---|
| What it does | Google Cloud platform for building, training and running AI apps and agents |
| Vendor | Google |
| Current name | Gemini Enterprise Agent Platform (renamed April 2026) |
| Free plan | No, pay as you go, $300 credit for new Google Cloud customers |
| Paid plans from | $0.25 per million input tokens (Gemini 3.1 Flash-Lite) |
| Current models | Gemini 4 Carbon, Neon, Hydrogen, Gemini 3.8 Flash |
| Context window | 1 million tokens |
| Platforms | Web console, Python and JavaScript SDKs, REST API |
| Official site | https://cloud.google.com/vertex-ai |
| Facts checked on | 6 December 2026 |

## What is Vertex AI?

Vertex AI is Google's managed AI platform on Google Cloud. It covers the whole lifecycle of an AI application: pick a model, test it in a notebook, tune it on your data, deploy it behind an endpoint, and monitor it in production. You can also build agents that search your documents and call your tools, without managing servers.

The platform's models come from Model Garden, a catalogue of more than 200 models. Gemini is Google's own family, and the Garden also serves Anthropic Claude, Meta Llama and Mistral models at the same token prices as the vendors charge directly, billed through your Google Cloud account.

Vertex AI is not a chatbot app. It is the platform developers and teams use to put AI inside their own products. If you only want to chat with Gemini, use the Gemini app or Google AI Studio instead.

> **Tip:** If you already use the Gemini API, your Vertex AI code is almost the same. The main change is authentication: Vertex AI uses a Google Cloud service account, while the Gemini API uses an API key.

## Features

1. **Model Garden.** More than 200 models in one place: Gemini, Claude, Llama, Mistral and many open models, all reachable from one project.
2. **Vertex AI Studio.** A browser console for testing prompts, comparing models side by side, and tuning a model on your data.
3. **Agent Builder.** Build search and chat agents grounded in your documents, with retrieval built in and no code required to start.
4. **Agent Engine.** A managed runtime for deploying agents built with LangGraph, CrewAI and other frameworks, with sessions and memory handled for you.
5. **Model tuning.** Fine-tune Gemini models on your own data and deploy the tuned model to a private endpoint.
6. **Enterprise controls.** VPC Service Controls, data residency, compliance certifications, SLAs and Provisioned Throughput for steady capacity.

## Use cases

1. **Customer support agents.** A retailer builds an agent that answers questions from its help centre and hands off to a human when it is unsure.
2. **Document search.** A law firm indexes thousands of contracts and lets lawyers ask questions in plain English, with citations to the source page.
3. **Content generation.** A marketing team generates product copy and images from one platform, with brand rules baked into the prompts.
4. **Custom model training.** A bank trains a classifier on its own transaction data and deploys it behind an internal endpoint.
5. **Code assistance.** A software team gives developers a Gemini-powered assistant inside their IDE, grounded in their own codebase.
6. **Call centre analytics.** A telecom transcribes and summarises support calls, flags unhappy customers, and routes them to a specialist.
7. **Multimodal analysis.** A hospital system analyses scans and reports together, with a human doctor making the final call.
8. **Internal copilots.** A company builds a copilot over its wikis and tickets, so staff get answers instead of searching five systems.

## Best for

1. **Teams already on Google Cloud.** Billing, identity and networking are already in place, so setup is a project and an API enable away.
2. **Regulated industries.** Banks, hospitals and governments get the compliance controls and data residency that the plain Gemini API does not offer.
3. **Agent builders.** Agent Builder and Agent Engine cover the full path from a first prototype to a deployed agent with memory and tools.
4. **Enterprises with many models.** One platform serves Gemini, Claude, Llama and Mistral, so teams stop juggling vendor accounts.

## How to use Vertex AI

1. **Create a Google Cloud project.** Sign in to the Google Cloud console, create a project, and enable billing. New customers get $300 in free credits.
2. **Enable the Vertex AI API.** In the console, search for the Vertex AI API and enable it for your project.
3. **Set up authentication.** Create a service account with the Vertex AI User role, download its key, and set `GOOGLE_APPLICATION_CREDENTIALS` to the key file.
4. **Install the SDK.** Run `pip install google-cloud-aiplatform` for Python, or use the REST API from any language.
5. **Make your first call.** Initialise the SDK with your project and region, pick a model, and send a prompt, as in the code sample below.

```python
import vertexai
from vertexai.generative_models import GenerativeModel

vertexai.init(project="your-project-id", location="us-central1")

model = GenerativeModel("gemini-4-carbon")
response = model.generate_content(
    "Explain what a vector database is in one sentence."
)
print(response.text)
```

## How to get the best results

1. **Start in Vertex AI Studio.** Test prompts and compare models in the browser before you write code. It is faster than debugging through an SDK.
2. **Ground answers in your data.** Use Agent Builder or a RAG setup so the model answers from your documents, not from memory. It cuts hallucinations more than any prompt trick.
3. **Pick the cheapest model that works.** Flash-Lite handles simple jobs at $0.25 per million input tokens. Only move to Carbon when the small model fails.
4. **Cache repeated context.** Gemini caches repeated prompt prefixes at 10 percent of the input price, so reuse long instructions instead of rewriting them each call.
5. **Set budgets and alerts.** Turn on billing alerts before launch. A bug in a loop can burn through pay-as-you-go credits fast, and Vertex AI has no spending cap by default.

## Prompts to try

These three prompts work well through Vertex AI. Send them as the user message with a short system instruction that sets the role.

1. **Summarise a document.** "Summarise this document in 5 bullet points, then list the three numbers that matter most. [attach document]." Good for testing document understanding.
2. **Draft a support reply.** "You are a support agent for a bank. Answer this customer question in a calm, plain tone, and say what you cannot do. [paste question]." Good for testing grounded agent behaviour.
3. **Review code for risks.** "Review this function for security risks and performance problems. List each issue with its line number and a fix. [paste code]." Good for testing code review with a strong model.

## Pros and cons

**Pros:** the full Gemini 4 family plus 200 third-party models in one place, enterprise controls and SLAs, a free $300 credit for new customers, strong grounding and RAG tooling, and tuning for your own data.

**Cons:** no free plan beyond the trial credit, so every call costs money. The console and IAM setup are heavy for a solo developer, and model names and prices change often. The rename to Gemini Enterprise Agent Platform confuses anyone searching for the old name.

## Pricing

Vertex AI is pay as you go, with no monthly fee and no free plan. Prices below are standard global-endpoint rates per million tokens, checked 6 December 2026 on Google's official pricing page. Non-global endpoints cost 10 percent more.

- **Gemini 3.1 Flash-Lite, $0.25 in / $1.50 out.** The cheapest model, for simple high-volume work.
- **Gemini 3.8 Flash, $0.75 in / $3.75 out.** Introductory rate through 31 December 2026, then $1.50 and $7.50 from 1 January 2027.
- **Gemini 4 Hydrogen, $1.50 in / $7.50 out.** The cheapest current-generation model.
- **Gemini 4 Neon, $3.00 in / $15.00 out.** The balanced frontier model.
- **Gemini 4 Carbon, $4.00 in / $20.00 out.** The most capable model. Argon cost the same from 1 December 2026, after its promotional rate ended.
- **Cached input, 10 percent.** Repeated prompt prefixes cost a tenth of the input price on every model.
- **Batch, 50 percent off.** Non-urgent requests cost half price.
- **Other services.** Training, endpoints, tuning, Agent Builder and search carry their own meters, billed separately from token use.

New Google Cloud customers get $300 in free credits for 90 days, which covers a real trial of Vertex AI before you pay.

### Input price at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of Vertex AI input prices per million tokens: Lite 0.25 dollars, Hydrogen 1.50 dollars, Neon 3 dollars, Carbon 4 dollars">
<title>Vertex AI input prices per million tokens</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">Lite</text>
<rect x="70" y="10" width="19" height="18" fill="#2563eb" />
<text x="95" y="22" font-size="14" fill="#0f1e3d">$0.25</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">Hydrogen</text>
<rect x="70" y="50" width="112" height="18" fill="#2563eb" />
<text x="188" y="62" font-size="14" fill="#0f1e3d">$1.50</text>
<text x="0" y="102" font-size="14" fill="#0f1e3d">Neon</text>
<rect x="70" y="90" width="225" height="18" fill="#2563eb" />
<text x="301" y="102" font-size="14" fill="#0f1e3d">$3.00</text>
<text x="0" y="142" font-size="14" fill="#0f1e3d">Carbon</text>
<rect x="70" y="130" width="300" height="18" fill="#7c3aed" />
<text x="376" y="142" font-size="14" fill="#0f1e3d">$4.00</text>
<text x="0" y="170" font-size="12" fill="#64748b">Input price in US dollars per million tokens, global endpoint, checked 6 December 2026.</text>
</svg>

## Responsible use

> **Note:** Vertex AI has no spending cap by default. Set a billing budget and an alert before you deploy anything public, and never put a service account key in a public repo or a client-side app.

Do not send passwords or private customer data to any model unless your data agreement covers it. Check model output before it reaches customers, especially facts, prices and legal claims. Ground answers in your own documents for anything factual. Remember that Gemini 2.5 retired in October 2026 and model prices change several times a year, so check the pricing page before you lock in a model.

## Vertex AI vs alternatives

**Gemini API** is the same models at the same token prices on the global endpoint, reached with a simple API key. It is the better choice for a quick prototype. Vertex AI wins when you need enterprise controls, SLAs and VPC networking.

**OpenAI API** is the broadest developer platform, with image generation, realtime voice and the widest tool set. Vertex AI wins on Google Cloud integration, on grounding with Google Search, and on serving many vendors' models from one account.

**Anthropic API** is the writing and coding specialist, and Claude is available inside Vertex AI too. The direct Anthropic API is simpler to set up. Vertex AI wins when you want Claude plus Gemini plus Llama under one bill and one set of controls.

### Compare at a glance

| | Vertex AI | Gemini API | OpenAI API | Anthropic API |
|---|---|---|---|---|
| Free plan | No, $300 trial credit only | Yes, free tier on some models | No | $5 free credit for new accounts |
| Input price from | $0.25 per million tokens | $0.75 per million tokens | $0.10 per million tokens | $0.10 per million tokens |
| Flagship input price | $4.00 (Gemini 4 Carbon) | $4.00 (Gemini 4 Carbon) | $8.00 (GPT-6.2 Astra) | $8.00 (Claude Fable 5.2) |
| Best for | Google Cloud teams, regulated work | Quick prototypes, free tier | Agents and broad tooling | Long documents, careful writing |
| Third-party models | Yes, 200 plus in Model Garden | No | No | No |
| Enterprise controls | Yes, VPC, SLAs, compliance | Limited | Limited | Limited |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: Vertex AI in action

Two videos, both checked 6 December 2026:

- **Introduction to foundation models on Google Cloud** (YouTube, Google Cloud Tech). A tour of Vertex AI Model Garden, with demos of text, chat, code and image models. [Watch on YouTube](https://www.youtube.com/watch?v=YCZ6nwGnL4o)
- **Vertex AI Agents - Getting Started Part 1 - Introduction** (YouTube, Google Cloud). An engineer from Google Cloud walks through building a first agent with playbooks and tools. [Watch on YouTube](https://www.youtube.com/watch?v=cQfl3Nl3RXA)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, the rename, pricing, the Gemini API, Model Garden, setup, training data, tuning, Agent Builder and Gemini 2.5.

## Source

Facts and prices checked 6 December 2026 against Google's official Vertex AI pricing page and independent price guides dated November to December 2026. Re-check on the official site before buying: https://cloud.google.com/vertex-ai/pricing
