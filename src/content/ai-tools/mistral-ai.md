---
id: AIT-0213
title: Mistral AI
slug: mistral-ai
description: "Mistral AI offers open-weight models through La Plateforme, its developer API, plus Le Chat and Vibe. Pay per token, free tier available."
category: ai-coding-tools
topics: [api, coding, llm]
entities: [mistral-ai, mistral]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: Is the Mistral API free?
    a: "Mistral offers a free Experiment mode with rate limits and no card required. Production use is pay per token, with billing activated in the console."
  - q: How much does the Mistral API cost?
    a: "Ministral 3B costs $0.10 per million input tokens, Small 4 costs $0.15, Large 3 costs $0.50, and the new Large 4 costs $0.70."
  - q: What is La Plateforme?
    a: "La Plateforme is Mistral's developer console at console.mistral.ai. It holds your API keys, billing, usage tracking and model settings."
  - q: What is the difference between Mistral AI and Le Chat?
    a: "Mistral AI is the company and its API platform. Le Chat is its consumer chat app, now with Vibe, its coding agent, built in."
  - q: Are Mistral models open source?
    a: "Many are open weight. Large 3 and Small 4 are Apache 2.0 licensed, and Medium 3.5 uses a modified MIT licence. You can self-host them."
  - q: What is Mistral Large 4?
    a: "Large 4 is Mistral's newest flagship, in public preview since 6 October 2026. It has about 1.05 trillion parameters and a 1 million token context window."
  - q: What is the Batch API discount?
    a: "Batch jobs cost 50 percent off standard rates across the platform. Cached input tokens cost 10 percent of the fresh input rate."
  - q: How do I get a Mistral API key?
    a: "Create an account at console.mistral.ai, open API Keys, create a key and copy it at once. The key is shown only once, so store it safely."
  - q: Does Mistral train on my API data?
    a: "Mistral offers an opt-out for training on your data. Check the current data terms in the console before you send private material through the API."
  - q: Where does Mistral run its models?
    a: "Mistral runs its own datacenters in Europe. That suits teams that need European hosting and data residency for compliance reasons."
vendor: Mistral AI
officialUrl: https://mistral.ai
pricing:
  free: true
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-06
alternatives: [deepseek, openai-api, anthropic-api]
kind: tool
---

## Summary

Mistral AI is the French AI lab behind Le Chat and La Plateforme, its developer API. It offers strong models at low per-token prices, and many of them are open weight, so you can run them on your own servers. Its newest flagship, Large 4, arrived in public preview in October 2026.

## Key facts

| | |
|---|---|
| What it does | Developer API for Mistral models, plus Le Chat and the Vibe coding agent |
| Vendor | Mistral AI (Paris, France) |
| Free plan | Yes, free Experiment mode with rate limits |
| Paid plans from | $0.10 per million input tokens (Ministral 3B) |
| Current models | Mistral Large 4, Large 3, Medium 3.5, Small 4, Ministral 3B/8B/14B |
| Context window | Up to 1 million tokens on Large 4 |
| Platforms | Web, Python and JavaScript SDKs |
| Official site | https://mistral.ai |
| Facts checked on | 6 December 2026 |

## What is Mistral AI?

Mistral AI is a French AI company that builds large language models and sells access to them through an API. It is best known for two things: low prices, and open weights. Many of its models are released under Apache 2.0 or a modified MIT licence, so anyone can download the weights and run them on their own hardware.

La Plateforme is the developer console at console.mistral.ai. That is where you create API keys, set up billing, track usage and pick models. The API follows standard REST conventions with bearer token authentication at api.mistral.ai/v1, and official SDKs exist for Python and JavaScript.

Le Chat is the consumer chat app, with a free plan, Pro at $14.99 a month and Team at $24.99 per user a month. Vibe is Mistral's coding agent, built into Le Chat, with a CLI, IDE support and remote coding agents. Mistral Studio is the dashboard for tracking API usage and costs.

Mistral runs its own datacenters in Europe, which suits teams that need European hosting. And because the weights are open, you are never locked into Mistral's cloud: you can self-host a model and keep your data on your own servers.

> **Tip:** Try the free Experiment mode first. It needs no card, and it is enough to test the API, try the models and run a small prototype before you add billing.

## Features

1. **La Plateforme.** A clean developer console for keys, billing, usage tracking and model settings, with a free Experiment mode for testing.
2. **Open-weight models.** Large 3, Small 4 and the Ministral family are open weight under Apache 2.0, so you can self-host them anywhere.
3. **Mistral Large 4.** The newest flagship, in public preview since 6 October 2026, with about 1.05 trillion parameters and a 1 million token window.
4. **Agents API.** Build agents with function calling, code execution, web search and retrieval, with conversation state handled by the platform.
5. **Mistral OCR and speech.** Document OCR priced per 1,000 pages, and Voxtral speech models billed per minute, alongside the text models.
6. **Vibe coding agent.** An agentic coding assistant in the CLI, IDE and web, with remote agents that open pull requests on your behalf.

## Use cases

1. **Cheap chatbots.** A startup runs customer chat on Small 4 at $0.15 per million input tokens, a fraction of the cost of the big US models.
2. **Self-hosted AI.** A European bank runs Large 3 on its own servers, keeping customer data inside its own network.
3. **Document processing.** A team uses Mistral OCR to read scanned PDFs, then Small 4 to extract tables and figures.
4. **Coding help.** A developer uses Vibe in the terminal to write code, fix bugs and open pull requests.
5. **Agents.** An app builds an agent that searches the web, reads documents and answers questions with citations.
6. **Classification at scale.** A moderation team labels millions of short texts with Ministral 3B, the cheapest model on the platform.
7. **Reasoning work.** A research team uses Magistral Medium for chain-of-thought reasoning on hard problems.
8. **European compliance.** A public sector team picks Mistral for European hosting and data residency, with open weights as a backup.

## Best for

1. **Budget-conscious developers.** Mistral's per-token prices are among the lowest for frontier-class models.
2. **European teams.** French company, European datacenters, and open weights suit compliance needs.
3. **Self-hosters.** Teams that want to run models on their own hardware, with no vendor lock-in.
4. **High-volume apps.** Small 4 and the Ministral family keep the cost of millions of small calls very low.

## How to use the Mistral API

1. **Create an account.** Sign up at console.mistral.ai with an email, Google or GitHub account. The free Experiment mode needs no card.
2. **Create an API key.** Open API Keys, create a key, and copy it at once. Mistral shows the key only once.
3. **Store the key safely.** Save it as an environment variable, for example `MISTRAL_API_KEY`, and never paste it into code or a public repo.
4. **Install the SDK.** Run `pip install mistralai` for Python or `npm install @mistralai/mistralai` for JavaScript.
5. **Make your first call.** Send a short prompt to Small 4 and print the reply, as in the code sample below.

```python
import os
from mistralai import Mistral

client = Mistral(api_key=os.environ["MISTRAL_API_KEY"])

response = client.chat.complete(
    model="mistral-small-latest",
    messages=[{"role": "user", "content": "Explain what an API key is in one sentence, for a beginner."}],
)

print(response.choices[0].message.content)
```

## How to get the best results

1. **Pin the model version.** Aliases like `mistral-large-latest` always point at the current version. Pin the exact version string in production so behaviour does not change under you.
2. **Set max_tokens on every call.** An uncapped call can generate up to the full context window, turning a ten cent call into a two dollar call.
3. **Use Batch for bulk work.** Batch jobs cost half price across the platform, which suits labelling, extraction and evaluation runs.
4. **Cache repeated prompts.** Cached input costs 10 percent of the fresh input rate, so reuse system prompts and long documents.
5. **Pick the smallest model that works.** Ministral 3B handles classification and routing well. Only move to Large 4 when the small model fails the task.

## Prompts to try

These three prompts work well through the API. Send them as the user message with a short system prompt that sets the role.

1. **Classify support tickets.** System: "You classify support tickets." User: "Classify this ticket as billing, technical, account or other, and give one line of reasoning: [paste ticket]. Reply in JSON with keys category and reason." Good for testing Small 4 on high-volume work.
2. **Summarise a document.** System: "You summarise documents in plain English." User: "Summarise this report in 5 bullet points: the decision, the evidence, the cost, the risk, and the next step. [paste text]." Good for testing structure and compression on Large 3.
3. **Review code.** System: "You are a terse senior reviewer. One paragraph, no flattery." User: "Review this function and name the bug: [paste code]." Good for testing reasoning on Medium 3.5 or Large 4.

## Pros and cons

**Pros:** very low per-token prices, open weights you can self-host, a free Experiment mode with no card, European hosting, Batch at half price, and a strong coding agent in Vibe.

**Cons:** the newest flagship, Large 4, is still in public preview. Model names and aliases change often, and the docs still name older models in places. Billing must be activated before a production key works. Mistral's ecosystem is smaller than OpenAI's, with fewer third-party integrations.

## Pricing

The Mistral API is pay per token, with no monthly fee. A free Experiment mode exists with rate limits. Prices below are standard rates per million tokens, checked 6 December 2026 against Mistral's pricing page and independent guides dated October to November 2026.

- **Ministral 3B, $0.10 in / $0.10 out.** The cheapest model on the platform. The 8B version costs $0.15 and the 14B version $0.20, with output priced the same as input.
- **Mistral Small 4, $0.15 in / $0.60 out.** The high-volume production default. Cached input $0.015 per million tokens.
- **Mistral Large 3, $0.50 in / $1.50 out.** The open flagship, Apache 2.0 licensed. Cached input $0.05 per million tokens.
- **Mistral Large 4, $0.70 in / $2.10 out.** The newest flagship, in public preview since 6 October 2026. Some guides list a sale price of $0.68 and $2.09.
- **Mistral Medium 3.5, $1.50 in / $7.50 out.** The most expensive row on the card. Mistral points new work at Large 4 instead.
- **Magistral Medium, $2.00 in / $5.00 out.** The reasoning model for chain-of-thought work.
- **Batch API, 50 percent off.** Batch jobs cost half price across the whole platform.
- **Cached input, 10 percent.** Repeated prompt prefixes are billed at a tenth of the fresh input rate.

Le Chat, the consumer app, is billed separately: Free, Pro $14.99 a month, Team $24.99 per user a month, and verified students get Pro for $5.99 a month.

### Input price at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of Mistral API input prices per million tokens: Ministral 3B 0.10 dollars, Small 4 0.15 dollars, Large 3 0.50 dollars, Large 4 0.70 dollars, Medium 3.5 1.50 dollars">
<title>Mistral API input prices per million tokens</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">Ministral 3B</text>
<rect x="100" y="10" width="20" height="18" fill="#2563eb" />
<text x="126" y="22" font-size="14" fill="#0f1e3d">$0.10</text>
<text x="0" y="52" font-size="14" fill="#0f1e3d">Small 4</text>
<rect x="100" y="40" width="30" height="18" fill="#2563eb" />
<text x="136" y="52" font-size="14" fill="#0f1e3d">$0.15</text>
<text x="0" y="82" font-size="14" fill="#0f1e3d">Large 3</text>
<rect x="100" y="70" width="100" height="18" fill="#2563eb" />
<text x="206" y="82" font-size="14" fill="#0f1e3d">$0.50</text>
<text x="0" y="112" font-size="14" fill="#0f1e3d">Large 4</text>
<rect x="100" y="100" width="140" height="18" fill="#2563eb" />
<text x="246" y="112" font-size="14" fill="#0f1e3d">$0.70</text>
<text x="0" y="142" font-size="14" fill="#0f1e3d">Medium 3.5</text>
<rect x="100" y="130" width="300" height="18" fill="#7c3aed" />
<text x="406" y="142" font-size="14" fill="#0f1e3d">$1.50</text>
<text x="0" y="170" font-size="12" fill="#64748b">Input price in US dollars per million tokens, standard rates, checked 6 December 2026.</text>
</svg>

## Responsible use

> **Note:** Your API key is shown only once when you create it. Copy it at once, store it as an environment variable, and never paste it into code, a chat message or a public repo.

Do not send passwords, private customer data or trade secrets through the API unless your data agreement covers it. Check the opt-out setting for training before you send private material. Check model output before it reaches customers, especially facts, prices and legal claims. Set spend limits before launch, and pin model versions in production so an alias change does not alter behaviour overnight.

## Mistral AI vs alternatives

**DeepSeek** is the closest rival on price and openness. Its API is cheaper still, and its weights are open. Mistral wins on European hosting, on the breadth of its model family, and on Vibe for coding.

**OpenAI API** is the capability leader. Its models are stronger on the hardest reasoning work, and its tool set is wider. Mistral wins on price: Large 4 costs a tenth of GPT-6.2 Astra per input token.

**Anthropic API** is the writing and coding specialist. Claude Code is the best coding agent in the field. Mistral wins on cost and on open weights you can self-host.

### Compare at a glance

| | Mistral AI | DeepSeek | OpenAI API | Anthropic API |
|---|---|---|---|---|
| Free plan | Yes, free Experiment mode | No | No | $5 free credit for new accounts |
| Input price from | $0.10 per million tokens | $0.15 per million tokens | $0.10 per million tokens | $0.10 per million tokens |
| Flagship input price | $0.70 (Large 4) | $0.66 (V4-Pro) | $8.00 (GPT-6.2 Astra) | $8.00 (Fable 5.2) |
| Best for | Low cost and open weights | Lowest cost at scale | Agents and broad tooling | Long documents, careful writing |
| Open weights | Yes, Apache 2.0 | Yes, Apache 2.0 | No | No |
| Batch discount | 50 percent off | Off-peak pricing | 50 percent off | 50 percent off |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: Mistral AI in action

One video, checked 6 December 2026:

- **Learn Mistral AI: JavaScript Tutorial** (YouTube, freeCodeCamp.org). A full course on building intelligent apps with Mistral's models, from chat completions to RAG and function calling. [Watch on YouTube](https://www.youtube.com/watch?v=mNMDd6D1om8)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, cost, La Plateforme, Le Chat, open weights, Large 4, Batch, API keys, training data and European hosting.

## Source

Facts and prices checked 6 December 2026 against Mistral's official pricing page and independent price guides dated October to November 2026. Re-check on the official site before buying: https://mistral.ai/pricing
