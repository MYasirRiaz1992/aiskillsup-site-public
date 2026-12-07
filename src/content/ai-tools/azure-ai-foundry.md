---
id: AIT-0223
title: Azure AI Foundry
slug: azure-ai-foundry
description: "Azure AI Foundry, now called Microsoft Foundry, is Microsoft's platform for building AI apps and agents. Platform free, pay per token from $0.10."
category: ai-coding-tools
topics: [api, coding, llm]
entities: [azure-ai-foundry, microsoft]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: Is Azure AI Foundry free?
    a: "The platform is free to use and explore. You pay per token for the models you call, and a new Azure account comes with $200 in credit for 30 days."
  - q: What is Azure AI Foundry now called?
    a: "Microsoft Foundry. Microsoft dropped Azure from the name on 1 January 2026. It is the same product, with the same portal, projects and model catalog."
  - q: How much does Azure AI Foundry cost?
    a: "It depends on the model. GPT-6 Luna costs $0.10 per million input tokens, GPT-4o costs $2.50, and GPT-6 Astra costs $10.00."
  - q: What is Azure AI Foundry?
    a: "It is Microsoft's unified platform for building, deploying and governing AI apps and agents on Azure, with a catalog of more than 10,000 models."
  - q: How do I get started with Azure AI Foundry?
    a: "Create an Azure subscription, create a Foundry resource in the Azure portal, open the Foundry portal at ai.azure.com, and deploy a model from the catalog."
  - q: What models does Azure AI Foundry run?
    a: "More than 10,000 models from Microsoft, OpenAI, Anthropic, Meta, Google, xAI, Mistral and Hugging Face, including GPT-6, Claude, Grok and Llama."
  - q: What is the Foundry Batch API?
    a: "Global Batch runs non-urgent jobs at 50 percent off Global Standard rates, for work that can wait up to 24 hours."
  - q: What is a PTU in Azure AI Foundry?
    a: "A Provisioned Throughput Unit reserves model capacity at a fixed hourly cost, for steady production loads that need guaranteed throughput."
  - q: What is Foundry Agent Service?
    a: "Foundry Agent Service builds agents from instructions, a model, tools, knowledge and memory, with file search, code interpreter and web search built in."
  - q: What is Foundry IQ?
    a: "Foundry IQ is a permission-aware retrieval engine grounded in Microsoft Graph, so agents can search your company's files with the right access rules."
vendor: Microsoft
officialUrl: https://azure.microsoft.com/en-us/products/ai-foundry
pricing:
  free: true
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-06
alternatives: [amazon-bedrock, openai-api, gemini-api]
kind: tool
---

## Summary

Azure AI Foundry is Microsoft's platform for building and governing AI apps and agents. It holds more than 10,000 models from Microsoft, OpenAI, Anthropic, Meta, Google and xAI, plus agent tools in one place. Microsoft renamed it Microsoft Foundry on 1 January 2026. The platform is free to use, and you pay per token from $0.10 per million input tokens.

## Key facts

| | |
|---|---|
| What it does | Unified platform for building, deploying and governing AI apps and agents |
| Vendor | Microsoft |
| Free plan | Platform free, new Azure accounts get $200 credit for 30 days |
| Paid plans from | $0.10 per million input tokens (GPT-6 Luna) |
| Current name | Microsoft Foundry, renamed from Azure AI Foundry on 1 January 2026 |
| Current models | GPT-6 Astra, GPT-6.1 Sol, GPT-6 Luna, GPT-4o, Claude, Grok, Llama |
| Platforms | Web, Python and JavaScript SDKs |
| Official site | https://azure.microsoft.com/en-us/products/ai-foundry |
| Facts checked on | 6 December 2026 |

## What is Azure AI Foundry?

Azure AI Foundry is Microsoft's platform for building AI apps and agents on Azure. It replaces the old pattern of stitching together Azure OpenAI, AI Search, Machine Learning and other services by hand. One Foundry resource holds projects, models, agents, tools and governance, with one set of access controls, networking and policy rules.

The catalog holds more than 10,000 models from Microsoft, OpenAI, Anthropic, Meta, Google, xAI, Mistral and Hugging Face. Most teams start with Foundry Models, the subset Microsoft bills and supports directly, including the GPT-6 family, Claude, Grok and Llama.

The platform has six parts. Foundry Models is the model catalog. Foundry Agent Service builds agents from instructions, a model, tools, knowledge and memory. Foundry Tools covers the older Azure AI services such as OCR, translation and speech. Foundry IQ is a permission-aware retrieval engine grounded in Microsoft Graph. Foundry Control Plane handles governance and observability. Foundry Local runs models on your own device or at the edge.

The name changed on 1 January 2026. Microsoft dropped Azure from the name at Ignite on 18 November 2025 and now calls the product Microsoft Foundry. The pricing page moved from the old ai-foundry address to the microsoft-foundry address. It is the same product, with the same portal at ai.azure.com, the same projects and the same model catalog. This page keeps the name Azure AI Foundry because that is the name in the AISkillsUp catalog, and states the new name wherever it matters.

Foundry is not a chatbot app. It is infrastructure inside Azure: you bring the subscription, the prompts and the data, it runs the models and agents, and you pay for what you use.

> **Tip:** Skip the old hub model and start with one Foundry project and one agent. New capabilities such as the agent playground, the agent service and memory only come to Foundry projects.

## Features

1. **Model catalog of 10,000 plus models.** GPT-6, Claude, Grok, Llama, DeepSeek, Mistral and more, with performance metrics and cost estimates in the portal.
2. **Foundry Agent Service.** Agents built from instructions, a model, tools, knowledge and memory, with file search, code interpreter and web search built in.
3. **Foundry IQ.** Permission-aware retrieval grounded in Microsoft Graph, so agents search company files with the right access rules.
4. **Foundry Tools.** Speech, translation, OCR and language services in the same project as your models and agents.
5. **Governance and observability.** One control plane for access, networking, policy, monitoring and evaluation across every project.
6. **Foundry Local.** On-device and edge inference for work that must stay off the cloud.

## Use cases

1. **Customer support agents.** An agent answers customers from company documents, with file search and a human handoff when it cannot help.
2. **Document summarisation.** A law firm feeds a contract to a model and gets a plain-language summary with the key clauses flagged.
3. **Code assistance.** A developer tool sends code and an error message, and the model explains the bug and suggests a fix.
4. **Data extraction.** A finance team pulls invoice numbers, dates and totals from thousands of PDFs into a table.
5. **Internal search.** Employees ask questions in plain words and get answers grounded in Microsoft Graph files, with permissions respected.
6. **Voice apps.** An app takes a spoken question, analyses it with a model, and answers back in speech, using Foundry Tools.
7. **Content generation.** A marketing app writes product descriptions in a brand voice, one per product, at scale.
8. **Evaluation and testing.** A team runs prompts through several models, compares quality and cost, and picks the best one before launch.

## Best for

1. **Teams already on Microsoft.** Anyone with Azure, Microsoft 365 and Entra ID gets Foundry with the same billing, identity and access rules they already use.
2. **Enterprises.** Private networking, RBAC, audit logs and data residency suit regulated workloads.
3. **Agent builders.** The Agent Service, tools, knowledge and memory are built for multi-step work, not just one-shot chat.
4. **Developers who want choice.** One catalog for many providers means you can switch models without leaving the platform.

## How to use Azure AI Foundry

1. **Create an Azure subscription.** Sign up for Azure. A new account comes with $200 in credit for 30 days to try services out.
2. **Create a Foundry resource.** In the Azure portal, search for Microsoft Foundry, create a resource, pick a resource group and a region, and give it a globally unique name.
3. **Open the Foundry portal.** Go to ai.azure.com, create a project inside your resource, and open the model catalog.
4. **Deploy a model.** Pick a model such as GPT-6 Luna, click Deploy, and test it in the playground with your own prompts.
5. **Call it from code.** Install the SDK with `pip install azure-ai-foundry`, authenticate with your key or Entra ID, and send your first chat completion, as in the code sample below.

```python
import os
from azure.ai.foundry import FoundryClient
from azure.identity import DefaultAzureCredential

client = FoundryClient(
    endpoint=os.environ["FOUNDRY_ENDPOINT"],
    credential=DefaultAzureCredential(),
)

response = client.chat.completions.create(
    model="gpt-6-luna",
    messages=[
        {"role": "user", "content": "Explain what a foundry is in one sentence, for a beginner."}
    ],
    temperature=0.5,
    max_tokens=200,
)

print(response.choices[0].message.content)
```

## How to get the best results

1. **Pick the cheapest model that works.** Test GPT-6 Luna and DeepSeek-V4 Flash first. Only move to GPT-6 Astra or Claude when the cheap model fails.
2. **Ground answers in your data.** Foundry IQ and file search beat a bigger model for accuracy on company questions.
3. **Use Batch for bulk work.** If a job can wait, Global Batch costs half the Global Standard rate. It is ideal for classifying or labelling large sets.
4. **Reserve capacity for steady loads.** PTUs cost less than pay-as-you-go once traffic is steady, and they remove the rate-limit surprises.
5. **Watch the hidden meters.** Model tokens are usually the biggest line, but search, storage, private endpoints and egress add up. Check the full bill, not just the token line.

## Prompts to try

These three prompts work well through the Foundry API. Send them as the user message with a short system prompt that sets the role.

1. **Summarise a document.** System: "You summarise documents in plain English." User: "Summarise this report in 5 bullet points: the main finding, the key numbers, the biggest risk, and what happens next. [paste text]." Good for testing extraction and structure.
2. **Classify support tickets.** System: "You classify support tickets." User: "Classify this ticket as billing, technical, account or other, and give one line of reasoning: [paste ticket]. Reply in JSON with keys category and reason." Good for testing structured outputs.
3. **Draft a reply.** System: "You write short, polite customer replies." User: "A customer says their delivery is three days late. Draft a 60 word reply that apologises, explains the delay, and offers a new date or a refund." Good for testing tone and length control.

## Pros and cons

**Pros:** the largest model catalog of any single platform, agents, retrieval and governance in one place, the platform itself is free, a $200 trial credit for new Azure accounts, and the same identity, billing and access rules as the rest of Microsoft.

**Cons:** no single simple price, because every model, tool and Azure service bills on its own meter. Some deployments land 15 to 40 percent above the raw token estimate once search, storage and networking are added. The rename from Azure AI Foundry to Microsoft Foundry confuses old guides and links. Regional and Data Zone deployments carry a premium, and some flagship models are PTU only.

## Pricing

The Foundry platform is free to use and explore. You pay per token for the models you call, plus the tools and Azure services your deployment uses. Prices below are Global Standard pay-as-you-go rates, checked 6 December 2026 against Microsoft's Foundry pricing as reported by independent price guides dated August to November 2026.

- **GPT-6 Luna, $0.10 in / $0.50 out.** The cheapest GPT-6 model, cached input $0.01, 1.05M context.
- **DeepSeek-V4 Flash, $0.20 in / $0.80 out.** A cheap open model on Foundry, pay as you go only.
- **GPT-4o mini, $0.165 in / $0.66 out.** The cheap OpenAI model for high-volume work.
- **GPT-6.1 Sol, $2.00 in / $10.00 out.** The everyday GPT-6 model, cached input $0.10, 1.05M context.
- **GPT-4o, $2.50 in / $10.00 out.** The widely used OpenAI model, 128K context.
- **Claude Sonnet 4.5, $3.00 in / $15.00 out.** Anthropic's model on Foundry.
- **GPT-6 Astra, $10.00 in / $50.00 out.** The flagship GPT-6 model, cached input $1.00, 1.05M context.
- **Global Batch, 50 percent off.** Non-urgent jobs cost half the Global Standard rate.
- **Provisioned Throughput.** Reserved capacity from about $1 per PTU per hour, for steady production loads.
- **Agent tools.** File search per GB per day with the first 1 GB free, code interpreter per session, and web search per 1,000 transactions, each billed separately.

A short chat reply of about 1,200 input tokens and 300 output tokens costs around $0.00027 on GPT-6 Luna, $0.0054 on GPT-6.1 Sol, and $0.027 on GPT-6 Astra at standard rates.

### Input price at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of Azure AI Foundry input prices per million tokens: GPT-6 Luna 0.10 dollars, DeepSeek-V4 Flash 0.20 dollars, GPT-6.1 Sol 2.00 dollars, GPT-4o 2.50 dollars, GPT-6 Astra 10.00 dollars">
<title>Azure AI Foundry input prices per million tokens</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">GPT-6 Luna</text>
<rect x="140" y="10" width="4" height="18" fill="#2563eb" />
<text x="150" y="22" font-size="14" fill="#0f1e3d">$0.10</text>
<text x="0" y="52" font-size="14" fill="#0f1e3d">DeepSeek-V4 Flash</text>
<rect x="140" y="40" width="6" height="18" fill="#2563eb" />
<text x="152" y="52" font-size="14" fill="#0f1e3d">$0.20</text>
<text x="0" y="82" font-size="14" fill="#0f1e3d">GPT-6.1 Sol</text>
<rect x="140" y="70" width="60" height="18" fill="#2563eb" />
<text x="206" y="82" font-size="14" fill="#0f1e3d">$2.00</text>
<text x="0" y="112" font-size="14" fill="#0f1e3d">GPT-4o</text>
<rect x="140" y="100" width="75" height="18" fill="#2563eb" />
<text x="221" y="112" font-size="14" fill="#0f1e3d">$2.50</text>
<text x="0" y="142" font-size="14" fill="#0f1e3d">GPT-6 Astra</text>
<rect x="140" y="130" width="300" height="18" fill="#7c3aed" />
<text x="446" y="142" font-size="14" fill="#0f1e3d">$10.00</text>
<text x="0" y="170" font-size="12" fill="#64748b">Input price in US dollars per million tokens, Global Standard, checked 6 December 2026.</text>
</svg>

## Responsible use

> **Note:** Your Azure credentials are like a password with a credit card attached. Never paste keys into code, a chat message or a public repo. Use Entra ID and managed identities where you can, give each app the smallest role it needs, and delete any key that leaks at once.

Do not send passwords, private customer data or trade secrets through Foundry unless your data agreement covers it. Check model output before it reaches customers, especially facts, prices and legal claims. Ground answers in your own data with Foundry IQ or file search, and set budgets and alerts before launch, because a bug in a loop can burn through credits in minutes. Remember that the bill is the sum of many meters, so check the full Azure cost view, not just the token line.

## Azure AI Foundry vs alternatives

**Amazon Bedrock** is the closest rival. It is AWS's managed service for the same job, with hundreds of models and a simpler per-token bill. Bedrock wins on model choice per dollar and on the depth of AWS integration, while Foundry wins for teams already on Microsoft 365, Entra ID and Azure.

**OpenAI API** is the direct-model rival. Its GPT-6 models are the same ones Foundry serves, with a simpler platform and a broader tool set. Foundry wins on choice: you can switch between GPT-6, Claude, Grok and Llama without changing platforms, and you keep Microsoft controls.

**Gemini API** is Google's answer. Its free tier covers several models, which makes it the cheapest way to start. Foundry wins on the catalog size, on agents and governance, and on the depth of Microsoft integration.

### Compare at a glance

| | Azure AI Foundry | Amazon Bedrock | OpenAI API | Gemini API |
|---|---|---|---|---|
| Free plan | Yes, platform free, $200 credit | Yes, AWS Free Tier | No | Yes, free tier on some models |
| Input price from | $0.10 per million tokens | $0.035 per million tokens | $0.10 per million tokens | $0.25 per million tokens |
| Flagship input price | $10.00 (GPT-6 Astra) | $8.00 (Claude Fable 5.2) | $8.00 (GPT-6.2 Astra) | $4.00 (Gemini 4 Carbon) |
| Best for | Microsoft shops | Widest model choice on AWS | Agents and broad tooling | Free tier and Google apps |
| Batch discount | 50 percent off | 50 percent off | 50 percent off | 50 percent off |
| Agent service | Yes, built in | Yes, Agents and AgentCore | Responses API and Agents SDK | Agent tools |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: Azure AI Foundry in action

One video, checked 6 December 2026:

- **The Easiest Way to Build AI Text and Voice Apps on Azure (AI-901)** (YouTube). A demo that builds a Python app in Microsoft Foundry: create a project, deploy GPT-5-mini and an audio model, analyse help desk tickets, and answer a spoken question. [Watch on YouTube](https://www.youtube.com/watch?v=4XwUPOf9ixU)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, the rename to Microsoft Foundry, cost, what Foundry is, getting started, models, the Batch API, PTUs, the Agent Service and Foundry IQ.

## Source

Facts and prices checked 6 December 2026 against Microsoft's Foundry pricing page as reported by independent price guides dated August to November 2026, and Microsoft Learn and the Microsoft Foundry Blog for the rename and the platform structure. Re-check on the official site before buying: https://azure.microsoft.com/pricing/details/microsoft-foundry/
