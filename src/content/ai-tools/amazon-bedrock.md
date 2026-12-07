---
id: AIT-0222
title: Amazon Bedrock
slug: amazon-bedrock
description: "Amazon Bedrock is AWS's managed service for running foundation models. Hundreds of models from 18 providers, pay per token from $0.035 per million."
category: ai-coding-tools
topics: [api, coding, llm]
entities: [amazon-bedrock, amazon]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: Is Amazon Bedrock free?
    a: "Bedrock is part of the AWS Free Tier, so new AWS accounts can try it without paying. After that you pay per token, with no platform fee."
  - q: How much does Amazon Bedrock cost?
    a: "It depends on the model. Amazon Nova Micro costs $0.035 per million input tokens, Claude Sonnet 5.5 costs $2.00, and Claude Fable 5.2 costs $8.00."
  - q: What is Amazon Bedrock?
    a: "Bedrock is a fully managed AWS service that gives you API access to foundation models from Anthropic, Meta, Mistral, Cohere, Amazon and others."
  - q: How do I get started with Amazon Bedrock?
    a: "Create an AWS account, open the Bedrock console, enable the models you want under model access, then call the Converse API with boto3 or another AWS SDK."
  - q: What models does Amazon Bedrock run?
    a: "Hundreds of models from 18 providers, including Claude, Llama, Mistral, Nova, Cohere, DeepSeek, OpenAI and Qwen, across 33 commercial AWS regions."
  - q: What is the Bedrock Batch API?
    a: "Batch inference runs large offline jobs at 50 percent off on-demand rates, with results written to Amazon S3 within 24 hours."
  - q: What is Bedrock Provisioned Throughput?
    a: "Provisioned Throughput reserves model capacity by the hour, billed per Model Unit whether or not traffic arrives, for steady production loads."
  - q: What are Bedrock Agents?
    a: "Bedrock Agents orchestrate multi-step work: a model plans a task, calls tools and APIs, and returns a result, with memory and guardrails built in."
  - q: What are Bedrock Knowledge Bases?
    a: "Knowledge Bases add retrieval to your app. Bedrock searches your documents and gives the model the relevant passages, so answers use your own data."
  - q: What are Bedrock Guardrails?
    a: "Guardrails filter content, block banned topics and sensitive data, and check outputs against your rules before they reach users."
vendor: Amazon Web Services
officialUrl: https://aws.amazon.com/bedrock/
pricing:
  free: true
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-06
alternatives: [azure-ai-foundry, openai-api, anthropic-api]
kind: tool
---

## Summary

Amazon Bedrock is AWS's managed service for running foundation models. It gives you one API for hundreds of models from 18 providers, including Claude, Llama, Mistral and Amazon's own Nova family, across 33 AWS regions. You pay per token from $0.035 per million input tokens, with no platform fee, and you can add agents, knowledge bases and guardrails on top.

## Key facts

| | |
|---|---|
| What it does | Managed API access to foundation models, plus agents, RAG and guardrails |
| Vendor | Amazon Web Services |
| Free plan | Part of the AWS Free Tier for new accounts |
| Paid plans from | $0.035 per million input tokens (Amazon Nova Micro) |
| Current models | Claude Sonnet 5.5, Claude Fable 5.2, Nova 2 Lite, Llama 4 Maverick |
| Platforms | Web, AWS SDKs for Python, JavaScript and more |
| Official site | https://aws.amazon.com/bedrock/ |
| Facts checked on | 6 December 2026 |

## What is Amazon Bedrock?

Amazon Bedrock is a fully managed AWS service that gives you API access to foundation models from many providers through one endpoint. You do not run servers, manage GPUs or install models. You call Bedrock from your app, pick a model, and get an answer back.

The catalog holds hundreds of models from 18 providers, including Anthropic's Claude, Meta's Llama, Mistral, Cohere, AI21, Stability AI, DeepSeek, OpenAI, Qwen and Amazon's own Nova family. It runs in 33 commercial AWS regions, so you can keep data close to your users.

Bedrock is more than a model API. Knowledge Bases add retrieval, so the model can answer from your own documents. Agents orchestrate multi-step work, calling tools and APIs on your behalf. Guardrails filter content and block sensitive data. Model evaluation, fine-tuning, prompt caching and cross-region inference are built in.

You reach Bedrock through the AWS console, the Converse API, or AWS SDKs such as boto3 for Python. Billing is per token, with no subscription and no platform fee. Batch inference costs half the on-demand rate, and Provisioned Throughput reserves capacity by the hour for steady loads.

Bedrock is not a chatbot app. It is infrastructure inside AWS: you bring the prompts, the data and the AWS account, it runs the models, and you pay for what you use.

> **Tip:** Start on Amazon Nova Micro at $0.035 per million input tokens. It handles classification, extraction and short generation for almost nothing, and you only move to Claude when the task needs it.

## Features

1. **Hundreds of models, one API.** Claude, Llama, Mistral, Nova, Cohere, DeepSeek, OpenAI and Qwen behind a single Converse API.
2. **Knowledge Bases.** Retrieval over your own documents, so answers use your data instead of only the model's training.
3. **Agents.** Multi-step orchestration with tools, APIs, memory and guardrails, including the newer AgentCore runtime for production agents.
4. **Guardrails.** Content filters, denied topics, sensitive data blocking and output checks, applied before users see a reply.
5. **Batch inference.** Large offline jobs at 50 percent off on-demand rates, with results written to Amazon S3 within 24 hours.
6. **Model evaluation and fine-tuning.** Built-in evaluation runs and fine-tuning for teams that need a model tuned to their own data.

## Use cases

1. **Customer support replies.** An app drafts answers from a knowledge base and a human approves them before they go out.
2. **Document summarisation.** A law firm feeds a contract to Claude on Bedrock and gets a plain-language summary with the key clauses flagged.
3. **Code assistance.** A developer tool sends code and an error message to a model, and gets the cause and a fix.
4. **Data extraction.** A finance team pulls invoice numbers, dates and totals from thousands of PDFs into a table.
5. **Chatbots.** A website embeds a chat widget that answers product questions from the company's own documents.
6. **Content generation.** A marketing app writes product descriptions in a brand voice, one per product, at scale.
7. **Agents.** A research agent plans a task, searches sources, reads documents and returns a structured report with citations.
8. **Translation.** An app translates user content into many languages, with the model keeping tone and context.

## Best for

1. **Teams already on AWS.** Anyone with an AWS account gets Bedrock with the same billing, IAM controls and regions they already use.
2. **Enterprises.** Private networking, IAM roles, audit logs and data residency suit regulated workloads.
3. **Developers who want choice.** One API for many providers means you can switch models without rewriting your app.
4. **Production apps.** Batch inference, Provisioned Throughput, guardrails and evaluation cover the full path from test to production.

## How to use Amazon Bedrock

1. **Create an AWS account.** Sign up at aws.amazon.com. New accounts can try Bedrock through the AWS Free Tier.
2. **Enable models.** Open the Bedrock console, go to model access, and enable the models you want. Some models need a request before they work.
3. **Install the SDK.** Run `pip install boto3` for Python, then import the Bedrock runtime client in your code.
4. **Make your first call.** Send a short prompt to Amazon Nova Micro through the Converse API and print the reply, as in the code sample below.
5. **Set limits and watch usage.** Turn on AWS Budgets alerts, and check the Bedrock usage page after your first day of traffic.

```python
import boto3

client = boto3.client("bedrock-runtime", region_name="us-east-1")

response = client.converse(
    modelId="amazon.nova-micro-v1:0",
    messages=[
        {"role": "user", "content": [{"text": "Explain what a foundation model is in one sentence, for a beginner."}]}
    ],
    inferenceConfig={"maxTokens": 200, "temperature": 0.5},
)

print(response["output"]["message"]["content"][0]["text"])
```

## How to get the best results

1. **Pick the cheapest model that works.** Test Nova Micro and Nova Lite first. Only move to Claude Sonnet or Opus when the cheap model fails.
2. **Use Knowledge Bases for facts.** Grounding answers in your own documents beats a bigger model for accuracy on company questions.
3. **Use Batch for bulk work.** If a job can wait, batch inference costs half the on-demand rate. It is ideal for classifying or labelling large sets.
4. **Cache repeated prompts.** Prompt caching cuts the cost of long system prompts and documents that you send again and again.
5. **Set max tokens.** An uncapped call can run long and cost far more than planned. A cap keeps both cost and latency under control.

## Prompts to try

These three prompts work well through the Bedrock Converse API. Send them as the user message with a short system prompt that sets the role.

1. **Summarise a document.** System: "You summarise documents in plain English." User: "Summarise this report in 5 bullet points: the main finding, the key numbers, the biggest risk, and what happens next. [paste text]." Good for testing extraction and structure.
2. **Classify support tickets.** System: "You classify support tickets." User: "Classify this ticket as billing, technical, account or other, and give one line of reasoning: [paste ticket]. Reply in JSON with keys category and reason." Good for testing structured outputs.
3. **Draft a reply.** System: "You write short, polite customer replies." User: "A customer says their delivery is three days late. Draft a 60 word reply that apologises, explains the delay, and offers a new date or a refund." Good for testing tone and length control.

## Pros and cons

**Pros:** the widest model choice of any single API, one endpoint for 18 providers, agents, knowledge bases and guardrails built in, batch inference at half price, and the same IAM, billing and regions as the rest of AWS.

**Cons:** no free tier beyond the AWS Free Tier trial, so every test costs money after that. Prices vary a lot across models, from $0.035 to $8.00 per million input tokens, so a wrong model choice can cost far more than planned. Some models need manual access approval before they work. The console and IAM setup take longer than a simple API key service, and Provisioned Throughput bills by the hour whether or not traffic arrives.

## Pricing

Amazon Bedrock has no platform fee and no monthly fee. You pay per million tokens, with rates that vary by model and region. Prices below are Standard on-demand rates in US East, checked 4 to 6 December 2026 against AWS's Bedrock pricing page as reported by independent price guides.

- **Amazon Nova Micro, $0.035 in / $0.14 out.** The cheapest model on Bedrock, 128K context.
- **Amazon Nova Lite, $0.06 in / $0.24 out.** A cheap multimodal model, 300K context.
- **Amazon Nova 2 Lite, $0.30 in / $2.50 out.** The newer Nova model, with Flex at $0.15 in and $1.25 out.
- **Amazon Nova Pro, $0.80 in / $3.20 out.** The balanced Amazon workhorse, 300K context.
- **Claude Haiku 5.5, $0.10 in / $0.50 out.** The fast, cheap Claude, 200K context.
- **Llama 4 Maverick, $0.24 in / $0.97 out.** Meta's open model on Bedrock.
- **Mistral Large 3, $0.50 in / $1.50 out.** Mistral's flagship on Bedrock.
- **Claude Sonnet 5.5, $2.00 in / $10.00 out.** The popular Claude model, 1M context.
- **Amazon Nova Premier, $2.50 in / $12.50 out.** Amazon's flagship, 1M context.
- **Claude Opus 5.5, $4.00 in / $20.00 out.** The premium Claude for hard reasoning.
- **Claude Fable 5.2, $8.00 in / $40.00 out.** The most expensive current model on Bedrock.
- **Batch inference, 50 percent off.** Supported models cost half the on-demand rate for offline jobs.
- **Provisioned Throughput.** Reserved capacity billed per Model Unit per hour, from about $4.11 an hour, whether or not traffic arrives.

A short chat reply of about 1,200 input tokens and 300 output tokens costs around $0.00008 on Nova Micro, $0.00039 on Claude Haiku 5.5, and $0.0054 on Claude Sonnet 5.5 at standard rates.

### Input price at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of Amazon Bedrock input prices per million tokens: Nova Micro 0.035 dollars, Claude Haiku 5.5 0.10 dollars, Nova 2 Lite 0.30 dollars, Claude Sonnet 5.5 2.00 dollars, Claude Fable 5.2 8.00 dollars">
<title>Amazon Bedrock input prices per million tokens</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">Nova Micro</text>
<rect x="140" y="10" width="4" height="18" fill="#2563eb" />
<text x="150" y="22" font-size="14" fill="#0f1e3d">$0.035</text>
<text x="0" y="52" font-size="14" fill="#0f1e3d">Claude Haiku 5.5</text>
<rect x="140" y="40" width="4" height="18" fill="#2563eb" />
<text x="150" y="52" font-size="14" fill="#0f1e3d">$0.10</text>
<text x="0" y="82" font-size="14" fill="#0f1e3d">Nova 2 Lite</text>
<rect x="140" y="70" width="11" height="18" fill="#2563eb" />
<text x="157" y="82" font-size="14" fill="#0f1e3d">$0.30</text>
<text x="0" y="112" font-size="14" fill="#0f1e3d">Claude Sonnet 5.5</text>
<rect x="140" y="100" width="75" height="18" fill="#2563eb" />
<text x="221" y="112" font-size="14" fill="#0f1e3d">$2.00</text>
<text x="0" y="142" font-size="14" fill="#0f1e3d">Claude Fable 5.2</text>
<rect x="140" y="130" width="300" height="18" fill="#7c3aed" />
<text x="446" y="142" font-size="14" fill="#0f1e3d">$8.00</text>
<text x="0" y="170" font-size="12" fill="#64748b">Input price in US dollars per million tokens, US East, checked 6 December 2026.</text>
</svg>

## Responsible use

> **Note:** Your AWS credentials are like a password with a credit card attached. Never paste access keys into code, a chat message or a public repo. Use IAM roles with the smallest permissions your app needs, and delete any key that leaks at once.

Do not send passwords, private customer data or trade secrets through Bedrock unless your data agreement covers it. Check model output before it reaches customers, especially facts, prices and legal claims. Turn on Guardrails for user-facing apps, and set AWS Budgets alerts before launch, because a bug in a loop can burn through credits in minutes. Remember that Claude on Bedrock costs exactly the same as Claude on Anthropic's own API, so pick the platform for its controls, not for a price difference.

## Amazon Bedrock vs alternatives

**Azure AI Foundry** is the closest rival. It is Microsoft's unified platform for the same job, with more than 10,000 models and agent tools. Bedrock wins on model choice per dollar and on the depth of AWS integration, while Foundry wins for teams already on Microsoft 365 and Azure.

**OpenAI API** is the direct-model rival. Its GPT-6 models beat most Bedrock models on hard reasoning, and its tool set is broader. Bedrock wins on choice: you can switch between Claude, Llama, Mistral and Nova without changing platforms, and you keep AWS controls.

**Anthropic API** is the same Claude models, sold directly. Prices match Bedrock dollar for dollar on Claude. Pick Bedrock when you want Claude inside AWS with IAM, Guardrails and Knowledge Bases, and the direct API when you want the simplest possible setup.

### Compare at a glance

| | Amazon Bedrock | Azure AI Foundry | OpenAI API | Anthropic API |
|---|---|---|---|---|
| Free plan | Yes, AWS Free Tier | Yes, platform free, $200 credit | No | $5 free credit for new accounts |
| Input price from | $0.035 per million tokens | $0.10 per million tokens | $0.10 per million tokens | $0.10 per million tokens |
| Flagship input price | $8.00 (Claude Fable 5.2) | $10.00 (GPT-6 Astra) | $8.00 (GPT-6.2 Astra) | $8.00 (Claude Fable 5.2) |
| Best for | Widest model choice on AWS | Microsoft shops | Agents and broad tooling | Long documents, careful writing |
| Batch discount | 50 percent off | 50 percent off | 50 percent off | 50 percent off |
| Knowledge base | Yes, built in | Yes, Foundry IQ | File search | No |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: Amazon Bedrock in action

Two videos, both checked 6 December 2026:

- **Amazon Bedrock for Beginners - From First Prompt to AI Agent (Full Tutorial)** (YouTube, 44 minutes). A full walkthrough from setup to a working agent, covering the playground, the Converse API, tools, RAG, guardrails and the Strands Agents SDK. [Watch on YouTube](https://www.youtube.com/watch?v=FAgmR9VV0GQ)
- **Build Your Own AI Chatbot with Amazon Bedrock Agents (Step-by-Step)** (YouTube). A hands-on build of a product recommendation chatbot with Bedrock Agents, action groups, DynamoDB and a knowledge base. [Watch on YouTube](https://www.youtube.com/watch?v=teXKU9f4JH8)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, cost, what Bedrock is, getting started, models, batch inference, Provisioned Throughput, Agents, Knowledge Bases and Guardrails.

## Source

Facts and prices checked 6 December 2026 against AWS's Bedrock pricing page as reported by independent price guides dated 4 December 2026, and AWS's official Bedrock docs for agents, knowledge bases and guardrails. Re-check on the official site before buying: https://aws.amazon.com/bedrock/pricing/
