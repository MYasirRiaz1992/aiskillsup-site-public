---
id: AIT-0221
title: Fireworks AI
slug: fireworks-ai
description: "Fireworks AI runs, fine-tunes and deploys open models on one platform. Serverless inference from $0.05 per million tokens, paid from prepaid credits."
category: ai-coding-tools
topics: [api, coding, llm]
entities: [fireworks-ai]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: Is Fireworks AI free?
    a: "New accounts get a small free credit to test the API. After that you buy prepaid credits and pay per token, with no monthly fee."
  - q: How much does Fireworks AI cost?
    a: "Serverless inference starts at $0.05 per million input tokens. GPT-OSS 120B costs $0.15 input and $0.60 output, and Kimi K3 costs $3.00 and $15.00."
  - q: What is Fireworks AI?
    a: "Fireworks AI is a platform for running, fine-tuning and deploying open-weight models. It offers serverless inference, dedicated GPUs and managed training."
  - q: How do I get a Fireworks AI API key?
    a: "Create an account at fireworks.ai, open API Keys under account settings, and create a key. Store it as an environment variable, never in code."
  - q: Is the Fireworks AI API OpenAI compatible?
    a: "Yes. Fireworks mirrors the OpenAI chat completions format at its own base URL, so most OpenAI SDK code works after a base URL and key swap."
  - q: Can I fine-tune a model on Fireworks AI?
    a: "Yes. Fireworks offers managed training, a training agent, and LoRA adapters that run on serverless GPUs, billed at the base model's price."
  - q: What are Fireworks AI serverless modes?
    a: "Standard, Priority, Fast, Spot and Flex. Priority costs more for lower latency, Spot and Flex cost about half of Standard for work that can wait."
  - q: What models does Fireworks AI run?
    a: "A catalog of 332 models, including DeepSeek, Kimi, GLM, Qwen, GPT-OSS and NVIDIA Nemotron, plus image, audio, embedding and vision models."
  - q: Does Fireworks AI rent GPUs?
    a: "Yes. On-demand dedicated GPUs are billed per GPU second, from $8.00 an hour for an H100 or H200 up to $20.00 an hour for a GB300."
  - q: Was Fireworks AI hacked in 2026?
    a: "Yes. Fireworks disclosed two security incidents in late 2026 in which attackers reached customer account details, billing data, stored secrets and some datasets. Rotate any key that was live at the time."
vendor: Fireworks AI
officialUrl: https://fireworks.ai
pricing:
  free: true
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-06
alternatives: [groq, together-ai, openai-api]
kind: tool
---

## Summary

Fireworks AI is a platform for running, fine-tuning and deploying open-weight models. Its serverless API serves 332 models, its FireAttention engine keeps inference fast, and its training tools let you customise a model and serve it in the same place. Prices start at $0.05 per million input tokens, paid from prepaid credits, with a small free credit for new accounts.

## Key facts

| | |
|---|---|
| What it does | Serverless inference, fine-tuning and deployment for open-weight models |
| Vendor | Fireworks AI |
| Free plan | Small free credit for new accounts, then prepaid credits |
| Paid plans from | $0.05 per million input tokens (small models) |
| Current models | DeepSeek V4, Kimi K3, GLM 5.3, Qwen, GPT-OSS 120B, NVIDIA Nemotron |
| Platforms | Web, Python and JavaScript SDKs |
| Official site | https://fireworks.ai |
| Facts checked on | 6 December 2026 |

## What is Fireworks AI?

Fireworks AI is an inference and training platform for open-weight models. It runs models on its own inference engine, called FireAttention, built with custom CUDA kernels, speculative decoding and workload-specific tuning. The company says it serves about 30 trillion tokens, supports more than 10,000 companies, and processes about 200,000 requests per second.

The main product is serverless inference. You send a request to the API, Fireworks runs the model on shared GPUs, and you pay per token from a prepaid credit balance. The catalog lists 332 models across chat, vision, image, audio and embeddings, including DeepSeek, Kimi, GLM, Qwen, GPT-OSS and NVIDIA Nemotron.

What sets Fireworks apart is the training loop. You can fine-tune a model with managed training or a training agent, then serve the result as a LoRA adapter on the same serverless pool, billed at the base model's price, with no deployment to manage. Hot-loading swaps weights without downtime, and training and serving on one platform avoids the differences that appear when a model is trained in one place and served in another.

Fireworks also sells Reserved Throughput for guaranteed capacity and on-demand dedicated GPUs billed per GPU second. Fireworks Sovereign, a private preview, runs Fireworks-managed inference on GPUs in your own cloud account or data center.

The API mirrors OpenAI's chat completions format at the base URL `https://api.fireworks.ai/inference/v1`, so most OpenAI SDK code works after a base URL and key swap. Fireworks also ships its own Python client and a command-line tool, firectl, for deployments.

Fireworks is not a chatbot app. It is infrastructure for developers: you bring the prompts and the data, it runs and trains the models, and you pay for what you use.

> **Tip:** Start on the cheapest models, such as NVIDIA Nemotron 3.5 Lightning at $0.05 per million input tokens. They handle most everyday jobs, and you only pay more when the task needs a bigger model.

## Features

1. **Serverless inference.** Pay-per-token access to 332 models, with no servers to manage and no monthly fee.
2. **FireAttention engine.** Custom CUDA kernels, speculative decoding and workload-specific tuning for fast, high-throughput serving.
3. **Fine-tuning and LoRA adapters.** Managed training, a training agent, and adapters that run on serverless GPUs at the base model's price.
4. **Serverless modes.** Standard, Priority, Fast, Spot and Flex modes, switchable per request on the same endpoint.
5. **On-demand GPUs.** Dedicated GPUs billed per GPU second, from $8.00 an hour for an H100 or H200 up to $20.00 for a GB300.
6. **Reserved Throughput.** Reserved serverless capacity by the minute, with a throughput SLA and 99.9 percent uptime terms.

## Use cases

1. **Chatbots on open models.** A startup serves customer chats on DeepSeek or GLM through one API, without paying for a closed model.
2. **Fine-tuned support replies.** A company trains a model on its own help articles, then serves answers in its own voice and facts.
3. **Code assistance.** A developer tool calls Kimi or Qwen coder models for completions and explanations inside an editor.
4. **Multimodal apps.** An app reads images with a vision model, generates images, or transcribes audio, all from the same account.
5. **High-volume classification.** A data team labels tickets, reviews or messages in bulk, using Spot or Flex modes at half price.
6. **Agent backends.** An agent platform runs many model calls per task, using Priority mode for the steps where latency matters.
7. **Custom model deployment.** A team trains a LoRA adapter, loads it on serverless in under five minutes, and serves it at the base model's price.
8. **Enterprise inference.** A company with strict data rules runs Fireworks Sovereign on GPUs in its own cloud account.

## Best for

1. **Teams that train and serve.** Shops that want fine-tuning and inference on one platform, with no gap between training and serving.
2. **Developers on open models.** Anyone who wants DeepSeek, Kimi, GLM or Qwen behind a simple API, without managing GPUs.
3. **High-volume apps.** Cheap models and half-price Spot and Flex modes keep the bill low for bulk work.
4. **Production teams.** Reserved Throughput and dedicated GPUs suit workloads that need steady latency and capacity.

## How to use Fireworks AI

1. **Create an account.** Sign up at fireworks.ai and open API Keys under account settings to create a key.
2. **Store the key safely.** Save it as an environment variable, for example `FIREWORKS_API_KEY`, and never paste it into code or commit it to a public repo.
3. **Add credits.** Serverless billing draws down a prepaid credit balance. Turn on Auto Reload so requests do not fail when the balance hits zero.
4. **Make your first call.** Send a short prompt to a cheap model such as `accounts/fireworks/models/gpt-oss-120b` and print the reply, as in the code sample below.
5. **Pick a mode per request.** Use Standard by default, Priority when latency matters, and Spot or Flex when the job can wait and you want half price.

```python
import os
from openai import OpenAI

client = OpenAI(
    api_key=os.environ["FIREWORKS_API_KEY"],
    base_url="https://api.fireworks.ai/inference/v1",
)

response = client.chat.completions.create(
    model="accounts/fireworks/models/gpt-oss-120b",
    messages=[
        {"role": "user", "content": "Explain what a LoRA adapter is in one sentence, for a beginner."}
    ],
    temperature=0.5,
    max_tokens=200,
)

print(response.choices[0].message.content)
```

## How to get the best results

1. **Pick the cheapest model that works.** Test the small models first. Only move to a flagship model such as Kimi K3 when the cheap model fails the task.
2. **Use Spot or Flex for bulk work.** They cost about half of Standard. Save Priority for the steps where latency matters.
3. **Reuse prompts to hit the cache.** Cached input costs half price or less on most models, with no cache write fee, so keep system prompts stable.
4. **Fine-tune when prompts get long.** If you keep pasting the same examples into every prompt, a LoRA adapter can be cheaper and more accurate than a long prompt.
5. **Turn on Auto Reload.** Without it, API requests simply fail when your prepaid balance hits zero. Set a reload amount and a low-balance threshold in the dashboard.

## Prompts to try

These three prompts work well through the Fireworks AI API. Send them as the user message with a short system prompt that sets the role.

1. **Summarise a document.** System: "You summarise documents in plain English." User: "Summarise this article in 5 bullet points: the main finding, the key numbers, the biggest risk, and what happens next. [paste text]." Good for testing extraction and structure.
2. **Classify support tickets.** System: "You classify support tickets." User: "Classify this ticket as billing, technical, account or other, and give one line of reasoning: [paste ticket]. Reply in JSON with keys category and reason." Good for testing structured outputs.
3. **Draft a reply.** System: "You write short, polite customer replies." User: "A customer says their delivery is three days late. Draft a 60 word reply that apologises, explains the delay, and offers a new date or a refund." Good for testing tone and length control.

## Pros and cons

**Pros:** a very wide model catalog in one place, fine-tuning and serving on the same platform, per-request mode switching with half-price Spot and Flex, cached input at half price or less with no write fee, and on-demand GPUs for teams that need dedicated capacity.

**Cons:** no flagship closed model, so the hardest reasoning work still belongs to GPT-6 or Claude. Billing is prepaid, and requests fail at a zero balance unless Auto Reload is on. The Batch API is listed at 50 percent off on the pricing page, but the docs currently say Batch is paused, so do not plan around it. Fireworks disclosed two security incidents in late 2026, so key hygiene matters more here than on most platforms.

## Pricing

Fireworks AI has no monthly fee. You buy prepaid credits and pay per million tokens on serverless, or per GPU second on dedicated deployments. Prices below are Standard serverless rates, checked 6 December 2026 against Fireworks AI's pricing page as reported by independent price guides dated 27 and 28 November 2026.

- **NVIDIA Nemotron 3.5 Lightning, $0.05 in / $0.20 out.** The cheapest highlighted model, cached input $0.01.
- **GPT-OSS 120B, $0.15 in / $0.60 out.** A strong open model at a low price, cached input $0.015.
- **DeepSeek V4.1 Flash, $0.30 in / $1.20 out.** Cached input $0.006, a 98 percent discount.
- **GLM 5.3, $1.40 in / $4.40 out.** Cached input $0.26.
- **Kimi K3, $3.00 in / $15.00 out.** The most expensive highlighted model, cached input $0.30.
- **Modes.** Priority runs about 1.25 to 1.5 times Standard. Spot and Flex run about half of Standard. US-only serving costs a 50 percent premium on select models.
- **On-demand GPUs.** H100 80GB and H200 141GB at $8.00 an hour, B200 180GB at $13.00 an hour, GB300 at $20.00 an hour, billed per GPU second.
- **Embeddings.** From $0.008 per million tokens for small models, and $0.10 for Qwen3 8B.

A short chat reply of about 1,200 input tokens and 300 output tokens costs around $0.00024 on GPT-OSS 120B, $0.00072 on DeepSeek V4.1 Flash, and $0.0081 on Kimi K3 at standard rates.

### Input price at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of Fireworks AI input prices per million tokens: Nemotron Lightning 0.05 dollars, GPT-OSS 120B 0.15 dollars, DeepSeek V4.1 Flash 0.30 dollars, GLM 5.3 1.40 dollars, Kimi K3 3.00 dollars">
<title>Fireworks AI input prices per million tokens</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">Nemotron Lightning</text>
<rect x="150" y="10" width="5" height="18" fill="#2563eb" />
<text x="161" y="22" font-size="14" fill="#0f1e3d">$0.05</text>
<text x="0" y="52" font-size="14" fill="#0f1e3d">GPT-OSS 120B</text>
<rect x="150" y="40" width="15" height="18" fill="#2563eb" />
<text x="171" y="52" font-size="14" fill="#0f1e3d">$0.15</text>
<text x="0" y="82" font-size="14" fill="#0f1e3d">DeepSeek V4.1 Flash</text>
<rect x="150" y="70" width="30" height="18" fill="#2563eb" />
<text x="186" y="82" font-size="14" fill="#0f1e3d">$0.30</text>
<text x="0" y="112" font-size="14" fill="#0f1e3d">GLM 5.3</text>
<rect x="150" y="100" width="140" height="18" fill="#2563eb" />
<text x="296" y="112" font-size="14" fill="#0f1e3d">$1.40</text>
<text x="0" y="142" font-size="14" fill="#0f1e3d">Kimi K3</text>
<rect x="150" y="130" width="300" height="18" fill="#7c3aed" />
<text x="456" y="142" font-size="14" fill="#0f1e3d">$3.00</text>
<text x="0" y="170" font-size="12" fill="#64748b">Input price in US dollars per million tokens, standard rates, checked 6 December 2026.</text>
</svg>

## Responsible use

> **Note:** Fireworks disclosed two security incidents in late 2026 in which attackers reached customer account details, billing data, stored secrets and some datasets and model weights. Rotate any key that was live at the time, and never paste a key into a prompt, a chat message or a public repo.

Do not send passwords, private customer data or trade secrets through the API unless your data agreement covers it. Check model output before it reaches customers, especially facts, prices and legal claims. Open models can hallucinate with confidence, so verify anything that matters. When you fine-tune, check your training data first: a model trained on biased or private data will repeat both. Set spend limits before launch, because a bug in a loop can burn through credits in minutes.

## Fireworks AI vs alternatives

**Groq** is the speed rival. It runs open models on its own LPU chips at hundreds of tokens per second, far faster than Fireworks' shared GPUs. Pick Groq when latency is the product, and Fireworks when you need fine-tuning, LoRA adapters or dedicated capacity.

**Together AI** is the other full-stack open-model cloud. It has the wider model catalog and the deeper cache discounts, while Fireworks has the stronger training loop and its own inference engine. Together AI suits teams that want the most models, Fireworks suits teams that want to train and serve in one place.

**OpenAI API** is the closed-model rival. Its GPT-6 models beat every open model on hard reasoning, and its tool set is broader. Fireworks wins on price for everyday work, on open weights you can fine-tune, and on the freedom to move your workload to another host.

### Compare at a glance

| | Fireworks AI | Groq | Together AI | OpenAI API |
|---|---|---|---|---|
| Free plan | Yes, small free credit | Yes, free tier, no card | Yes, trial credit and free models | No |
| Input price from | $0.05 per million tokens | $0.05 per million tokens | $0.05 per million tokens | $0.10 per million tokens |
| Flagship input price | $3.00 (Kimi K3) | $0.59 (Llama 3.3 70B) | $3.00 (Kimi K3) | $8.00 (GPT-6.2 Astra) |
| Best for | Training and serving | Fastest inference | Fine-tuning and catalog | Agents and broad tooling |
| Batch discount | Batch listed at 50 percent off | 50 percent off | Up to 50 percent off | 50 percent off |
| Fine-tuning | Yes, LoRA on serverless | No | Yes | Closed to new users |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: Fireworks AI in action

One video, checked 6 December 2026:

- **Best Modal Alternatives for LLM Inference in 2026 | Applied Compute Ranked #1** (YouTube). A walkthrough of six platforms for production LLM serving, including Fireworks AI for running, combining and training open models backed by an in-house research team. [Watch on YouTube](https://www.youtube.com/watch?v=CQjtkGEilFE)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, cost, what Fireworks AI is, API keys, OpenAI compatibility, fine-tuning, serverless modes, models, GPU rental and the 2026 security incidents.

## Source

Facts and prices checked 6 December 2026 against Fireworks AI's pricing page as reported by independent price guides dated 27 and 28 November 2026, and Fireworks AI's official docs for the API and serverless modes. The 2026 security incidents are reported by independent security coverage dated November 2026. Re-check on the official site before buying: https://fireworks.ai/pricing
