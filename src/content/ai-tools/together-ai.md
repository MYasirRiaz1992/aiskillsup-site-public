---
id: AIT-0220
title: Together AI
slug: together-ai
description: "Together AI is a cloud for running, fine-tuning and deploying open models. Serverless inference from $0.05 per million tokens, with a free trial."
category: ai-coding-tools
topics: [api, coding, llm]
entities: [together-ai]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: Is Together AI free?
    a: "New accounts get a small trial credit, and a set of models is free to use. After that you pay per token, with no monthly fee."
  - q: How much does Together AI cost?
    a: "Serverless inference starts at $0.05 per million input tokens on small models. GPT-OSS 120B costs $0.15 input and $0.60 output, and Kimi K3 costs $3.00 and $15.00."
  - q: What is Together AI?
    a: "Together AI is a cloud platform for running open-weight language models. It offers serverless inference, fine-tuning, dedicated endpoints and GPU clusters."
  - q: How do I get a Together AI API key?
    a: "Create an account at together.ai, open API Keys in the dashboard, and create a key. Store it as an environment variable, never in code."
  - q: Is the Together AI API OpenAI compatible?
    a: "Yes. Together AI mirrors the OpenAI chat completions format at its own base URL, so most OpenAI SDK code works after a base URL and key swap."
  - q: Can I fine-tune a model on Together AI?
    a: "Yes. Upload a JSONL training file, start a fine-tuning job, and call the fine-tuned model by name. Supervised fine-tuning starts at $0.34 per million tokens."
  - q: What is the Together AI Batch API?
    a: "The Batch API runs non-urgent requests at up to 50 percent off serverless rates, with a separate rate-limit pool, for jobs that can wait."
  - q: What models does Together AI run?
    a: "More than 200 open-weight models, including DeepSeek, Qwen, Kimi, GLM, Llama, GPT-OSS, Gemma and Mistral, plus image, video, audio and embedding models."
  - q: Does Together AI offer dedicated GPUs?
    a: "Yes. Dedicated endpoints give you single-tenant GPUs billed per hour, and GPU clusters can be rented by the hour for training and large jobs."
  - q: Who built Together AI?
    a: "Together AI was founded in 2022 in San Francisco by researchers behind FlashAttention, a widely used method for fast attention in language models."
vendor: Together AI
officialUrl: https://together.ai
pricing:
  free: true
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-06
alternatives: [groq, fireworks-ai, openai-api]
kind: tool
---

## Summary

Together AI is a cloud platform for running, fine-tuning and deploying open-weight models. It offers serverless inference on more than 200 models, fine-tuning, dedicated endpoints and GPU clusters, all behind an OpenAI-compatible API. Serverless prices start at $0.05 per million input tokens, new accounts get a small trial credit, and a set of models is free to use.

## Key facts

| | |
|---|---|
| What it does | Serverless inference, fine-tuning and GPU cloud for open-weight models |
| Vendor | Together AI |
| Free plan | Trial credit for new accounts, plus a set of no-cost models |
| Paid plans from | $0.05 per million input tokens (small models) |
| Current models | DeepSeek V4, Qwen, Kimi K3, GLM, Llama 3.3 70B, GPT-OSS 120B |
| Platforms | Web, Python and JavaScript SDKs |
| Official site | https://together.ai |
| Facts checked on | 6 December 2026 |

## What is Together AI?

Together AI is a cloud built for open-weight models. It was founded in 2022 in San Francisco by researchers behind FlashAttention, a method for making attention in language models faster. The platform lets you call, fine-tune and deploy models without managing your own GPUs.

The main product is serverless inference. You send a request to the API, Together AI runs the model on shared hardware, and you pay per token. The catalog holds more than 200 models across chat, vision, image, video, audio, embeddings and moderation. The best-known names are DeepSeek, Qwen, Kimi, GLM, Llama, GPT-OSS, Gemma and Mistral.

Beyond inference, Together AI sells three more things. Fine-tuning lets you train a model on your own data and then call it by name. Dedicated endpoints give you single-tenant GPUs with reserved capacity. GPU clusters can be rented by the hour for training and large jobs. All four sit behind one account and one API key.

The API mirrors OpenAI's chat completions format at the base URL `https://api.together.xyz/v1`, so most OpenAI SDK code works after a base URL and key swap. Together AI also ships its own Python and JavaScript SDKs.

Together AI is not a chatbot app. It is infrastructure for developers: you bring the prompts and the data, it runs the models, and you pay for what you use.

> **Tip:** Start on the no-cost models or a cheap flash model such as GLM-5.3 Flash at $0.15 per million input tokens. They handle most everyday jobs, and you only pay more when the task needs a bigger model.

## Features

1. **Serverless inference.** Pay-per-token access to more than 200 models, with no servers to manage and no monthly fee.
2. **Fine-tuning.** Train open models on your own JSONL data, with supervised fine-tuning from $0.34 per million tokens and DPO for preference tuning.
3. **OpenAI-compatible API.** The chat completions format matches OpenAI's, so existing code migrates with a base URL and key swap.
4. **Cached input discounts.** Repeated prompts cost far less on many models, with cache discounts of 80 to 98 percent on some, including DeepSeek V4.1 Flash.
5. **Dedicated endpoints and GPU clusters.** Single-tenant GPUs and rented clusters for teams that need steady capacity or training hardware.
6. **Batch API.** Non-urgent jobs run at up to 50 percent off serverless rates, with a separate rate-limit pool.

## Use cases

1. **Chatbots on open models.** A startup serves customer chats on Llama or Qwen through one API, without paying for a closed model.
2. **Fine-tuned support replies.** A company trains a model on its own help articles, then serves answers in its own voice and facts.
3. **Document processing.** A finance team runs thousands of invoices through a cheap model, extracting dates, totals and vendors.
4. **Code assistance.** A developer tool calls Kimi or Qwen coder models for completions and explanations inside an editor.
5. **Multimodal apps.** An app reads images with a vision model, generates images, or transcribes audio, all from the same account.
6. **Research and evaluation.** A lab compares several open models on the same prompts, switching models with one line of code.
7. **High-volume classification.** A data team labels tickets, reviews or messages in bulk through the Batch API at half price.
8. **Custom model deployment.** A team fine-tunes a model, deploys it on a dedicated endpoint, and serves it to its own users at a fixed rate.

## Best for

1. **Developers on open models.** Anyone who wants Llama, DeepSeek, Qwen or Kimi behind a simple API, without managing GPUs.
2. **Teams that fine-tune.** Shops that need a model trained on their own data, with hosting on the same platform.
3. **Startups and researchers.** A trial credit and free models let a small team test ideas before spending real money.
4. **High-volume apps.** Cheap flash models and batch discounts keep the bill low for bulk work.

## How to use Together AI

1. **Create an account.** Sign up at together.ai and open API Keys in the dashboard to create a key.
2. **Store the key safely.** Save it as an environment variable, for example `TOGETHER_API_KEY`, and never paste it into code or commit it to a public repo.
3. **Install the SDK.** Run `pip install together` for Python or `npm install together-ai` for JavaScript, or use the OpenAI SDK pointed at Together AI's base URL.
4. **Make your first call.** Send a short prompt to a cheap model such as `meta-llama/Llama-3.3-70B-Instruct-Turbo` and print the reply, as in the code sample below.
5. **Set limits and watch usage.** Turn on spend limits in the dashboard, and check the usage page after your first day of traffic.

```python
import os
from together import Together

client = Together(api_key=os.environ["TOGETHER_API_KEY"])

response = client.chat.completions.create(
    model="meta-llama/Llama-3.3-70B-Instruct-Turbo",
    messages=[
        {"role": "user", "content": "Explain what fine-tuning is in one sentence, for a beginner."}
    ],
    temperature=0.5,
    max_tokens=200,
)

print(response.choices[0].message.content)
```

## How to get the best results

1. **Pick the cheapest model that works.** Test the flash models first. Only move to a frontier model such as Kimi K3 when the cheap model fails the task.
2. **Reuse prompts to hit the cache.** Cached input costs up to 98 percent less on some models, so keep system prompts stable instead of rewriting them each call.
3. **Use Batch for bulk work.** If a job can wait, the Batch API cuts prices in half. It is ideal for classifying or labelling large sets of data.
4. **Fine-tune when prompts get long.** If you keep pasting the same examples into every prompt, a fine-tuned model can be cheaper and more accurate than a long prompt.
5. **Set max output tokens.** An uncapped call can run long and cost far more than planned. A cap keeps both cost and latency under control.

## Prompts to try

These three prompts work well through the Together AI API. Send them as the user message with a short system prompt that sets the role.

1. **Summarise a document.** System: "You summarise documents in plain English." User: "Summarise this article in 5 bullet points: the main finding, the key numbers, the biggest risk, and what happens next. [paste text]." Good for testing extraction and structure.
2. **Classify support tickets.** System: "You classify support tickets." User: "Classify this ticket as billing, technical, account or other, and give one line of reasoning: [paste ticket]. Reply in JSON with keys category and reason." Good for testing structured outputs.
3. **Draft a reply.** System: "You write short, polite customer replies." User: "A customer says their delivery is three days late. Draft a 60 word reply that apologises, explains the delay, and offers a new date or a refund." Good for testing tone and length control.

## Pros and cons

**Pros:** a very wide open-model catalog in one place, fine-tuning on the same platform, an OpenAI-compatible API, deep cache discounts on many models, a Batch API at half price, and a trial credit plus free models to start.

**Cons:** no flagship closed model, so the hardest reasoning work still belongs to GPT-6 or Claude. Serverless is best-effort, and the docs warn you may hit rate limits under heavy demand. Prices vary a lot across models, from $0.05 to $15.00 per million output tokens, so a wrong model choice can cost far more than planned. Fine-tuning jobs can take hours, and the model name you get back is only usable a few minutes after the job reports success.

## Pricing

Together AI has no monthly fee. You pay per million tokens on serverless, per training token on fine-tuning, and per GPU hour on dedicated capacity. Prices below are standard serverless rates, checked 6 December 2026 against Together AI's pricing page as reported by independent price guides dated October and November 2026.

- **GPT-OSS 120B, $0.15 in / $0.60 out.** A strong open model at a low price.
- **GLM-5.3 Flash, $0.15 in / $0.50 out.** A cheap flash model for everyday work, cached input $0.03.
- **DeepSeek V4.1 Flash, $0.30 in / $1.20 out.** Cached input $0.006, a 98 percent discount.
- **Llama 3.3 70B, $1.04 in / $1.04 out.** The popular Llama model, same price in and out.
- **DeepSeek V4 Pro, $1.32 in / $3.96 out.** A larger DeepSeek model, cached input $0.13.
- **Kimi K3, $3.00 in / $15.00 out.** The most expensive open model on the card, cached input $0.30.
- **Fine-tuning.** Supervised fine-tuning from $0.34 per million tokens on small models, up to $40.00 on the largest GLM models, with a minimum of $4 to $60 per job.
- **Batch API, up to 50 percent off.** Non-urgent jobs cost half the serverless rates.
- **Provisioned Throughput.** Reserved capacity priced at $0.05 per PTU per minute, for teams that need guaranteed throughput.

A short chat reply of about 1,200 input tokens and 300 output tokens costs around $0.00036 on GPT-OSS 120B, $0.0016 on Llama 3.3 70B, and $0.0081 on Kimi K3 at standard rates.

### Input price at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of Together AI input prices per million tokens: GPT-OSS 120B 0.15 dollars, DeepSeek V4.1 Flash 0.30 dollars, Llama 3.3 70B 1.04 dollars, DeepSeek V4 Pro 1.32 dollars, Kimi K3 3.00 dollars">
<title>Together AI input prices per million tokens</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">GPT-OSS 120B</text>
<rect x="140" y="10" width="15" height="18" fill="#2563eb" />
<text x="161" y="22" font-size="14" fill="#0f1e3d">$0.15</text>
<text x="0" y="52" font-size="14" fill="#0f1e3d">DeepSeek V4.1 Flash</text>
<rect x="140" y="40" width="30" height="18" fill="#2563eb" />
<text x="176" y="52" font-size="14" fill="#0f1e3d">$0.30</text>
<text x="0" y="82" font-size="14" fill="#0f1e3d">Llama 3.3 70B</text>
<rect x="140" y="70" width="104" height="18" fill="#2563eb" />
<text x="250" y="82" font-size="14" fill="#0f1e3d">$1.04</text>
<text x="0" y="112" font-size="14" fill="#0f1e3d">DeepSeek V4 Pro</text>
<rect x="140" y="100" width="132" height="18" fill="#2563eb" />
<text x="278" y="112" font-size="14" fill="#0f1e3d">$1.32</text>
<text x="0" y="142" font-size="14" fill="#0f1e3d">Kimi K3</text>
<rect x="140" y="130" width="300" height="18" fill="#7c3aed" />
<text x="446" y="142" font-size="14" fill="#0f1e3d">$3.00</text>
<text x="0" y="170" font-size="12" fill="#64748b">Input price in US dollars per million tokens, standard rates, checked 6 December 2026.</text>
</svg>

## Responsible use

> **Note:** Your API key is like a password with a credit card attached. Never paste it into code, a chat message or a public repo. If a key leaks, delete it in the dashboard and create a new one at once.

Do not send passwords, private customer data or trade secrets through the API unless your data agreement covers it. Check model output before it reaches customers, especially facts, prices and legal claims. Open models can hallucinate with confidence, so verify anything that matters. When you fine-tune, check your training data first: a model trained on biased or private data will repeat both. Set spend limits before launch, because a bug in a loop can burn through credits in minutes.

## Together AI vs alternatives

**Groq** is the speed rival. It runs open models on its own LPU chips at hundreds of tokens per second, far faster than Together AI's shared GPUs. Pick Groq when latency is the product, and Together AI when you need fine-tuning, a wider catalog or dedicated capacity.

**Fireworks AI** is the other full-stack open-model cloud. It adds training, LoRA adapters on serverless, and its own inference engine. Together AI has the wider model catalog and the deeper cache discounts, while Fireworks suits teams that want to train and serve on one platform.

**OpenAI API** is the closed-model rival. Its GPT-6 models beat every open model on hard reasoning, and its tool set is broader. Together AI wins on price for everyday work, on open weights you can fine-tune, and on the freedom to move your workload to another host.

### Compare at a glance

| | Together AI | Groq | Fireworks AI | OpenAI API |
|---|---|---|---|---|
| Free plan | Yes, trial credit and free models | Yes, free tier, no card | Yes, small free credit | No |
| Input price from | $0.05 per million tokens | $0.05 per million tokens | $0.05 per million tokens | $0.10 per million tokens |
| Flagship input price | $3.00 (Kimi K3) | $0.59 (Llama 3.3 70B) | $3.00 (Kimi K3) | $8.00 (GPT-6.2 Astra) |
| Best for | Fine-tuning and catalog | Fastest inference | Training and serving | Agents and broad tooling |
| Batch discount | Up to 50 percent off | 50 percent off | Batch listed at 50 percent off | 50 percent off |
| Fine-tuning | Yes | No | Yes | Closed to new users |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: Together AI in action

Two videos, both checked 6 December 2026:

- **How Adaption builds AI that keeps learning** (YouTube, Together AI). Together AI's CEO talks with Adaption's co-founder about open models, fine-tuning on Together AI's platform, and where model quality is heading. [Watch on YouTube](https://www.youtube.com/watch?v=oL8lpYtqmRo)
- **Self-Hosted AI vs Claude Code: When It Pays Off** (YouTube). A full cost comparison of Claude Code, self-hosted open models, and renting from Together AI, with a real case study of serving GLM 5.3 to hundreds of engineers. [Watch on YouTube](https://www.youtube.com/watch?v=twLKVQ8iUJQ)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, cost, what Together AI is, API keys, OpenAI compatibility, fine-tuning, the Batch API, models, dedicated GPUs and the founders.

## Source

Facts and prices checked 6 December 2026 against Together AI's pricing page as reported by independent price guides dated October and November 2026, and Together AI's official docs for the API and fine-tuning. Re-check on the official site before buying: https://www.together.ai/pricing
