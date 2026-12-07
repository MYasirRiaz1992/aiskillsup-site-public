---
id: AIT-0219
title: Groq
slug: groq
description: "Groq runs open models on its own LPU chips for very fast inference. Free tier available, pay per token from $0.05 per million input tokens."
category: ai-coding-tools
topics: [api, coding, llm]
entities: [groq]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: Is Groq free?
    a: "Yes, Groq has a free tier. You sign up, get a free API key with no credit card, and call the free-tier models within published rate limits."
  - q: How much does the Groq API cost?
    a: "It depends on the model. Llama 3.1 8B Instant costs $0.05 per million input tokens and $0.08 output. Llama 4 Scout costs $0.11 input and $0.34 output."
  - q: What is an LPU?
    a: "An LPU is Groq's Language Processing Unit, a chip designed for running language models. It uses a tensor streaming design that keeps inference fast and steady."
  - q: How fast is Groq?
    a: "Very fast. Groq's published speeds run from about 394 tokens per second on Llama 3.3 70B to about 840 tokens per second on Llama 3.1 8B Instant."
  - q: How do I get a Groq API key?
    a: "Create an account at console.groq.com, open the API Keys page, and create a key. No credit card is needed for the free tier."
  - q: What models does Groq run?
    a: "Open-weight models, including Llama 4 Maverick and Scout, Llama 3.3 70B, Llama 3.1 8B Instant, GPT-OSS 120B and 20B, and Qwen3 32B."
  - q: Is the Groq API OpenAI compatible?
    a: "Yes. Groq mirrors the OpenAI chat completions format at its own base URL, so most OpenAI SDK code works after you swap the key and the base URL."
  - q: What is the Groq Batch API?
    a: "The Batch API runs non-urgent requests asynchronously at 50 percent off standard per-token rates. It is for bulk jobs that can wait."
  - q: Does Groq offer speech models?
    a: "Yes. Groq hosts Whisper models for transcription and text-to-speech models, billed per hour of audio and per million characters."
  - q: What happened to Mistral models on Groq?
    a: "Groq deprecated all Mistral models by July 2025. Use Llama 4 Scout, Llama 3.3 70B or GPT-OSS 120B for similar work instead."
vendor: Groq
officialUrl: https://groq.com
pricing:
  free: true
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-06
alternatives: [together-ai, fireworks-ai, deepseek]
kind: tool
---

## Summary

Groq is an inference cloud that runs open-weight language models on its own LPU chips instead of on general-purpose GPUs. The result is fast text generation, from about 394 to 840 tokens per second. You call it through an OpenAI-compatible API, pay per token from $0.05 per million input tokens, and start free with no credit card.

## Key facts

| | |
|---|---|
| What it does | Fast API inference for open-weight language models on LPU chips |
| Vendor | Groq |
| Free plan | Yes, free API key with no credit card, within rate limits |
| Paid plans from | $0.05 per million input tokens (Llama 3.1 8B Instant) |
| Current models | Llama 4 Maverick and Scout, Llama 3.3 70B, Llama 3.1 8B, GPT-OSS 120B |
| Platforms | Web, Python and JavaScript SDKs |
| Official site | https://groq.com |
| Facts checked on | 6 December 2026 |

## What is Groq?

Groq is a company that designs its own AI chips and sells access to them as a cloud API. The chip is called the LPU, short for Language Processing Unit. It uses a tensor streaming design built for one job: running large language models fast, with low delay between your request and the first word of the reply.

You do not buy hardware from Groq. You send requests to the GroqCloud API, and Groq runs open-weight models on its LPUs for you. The catalog is open models only: Meta's Llama family, OpenAI's GPT-OSS family, Qwen, and a few others. There is no Groq-built chat model of its own.

The API mirrors OpenAI's chat completions format. If you already call OpenAI from code, you can point the same SDK at Groq's base URL, swap in a Groq key, and most of your code works unchanged. Groq also ships its own Python and JavaScript SDKs, plus a console at console.groq.com where you manage keys, watch usage and check the model list.

Groq is not a chatbot app and it does not train models for you. It is a fast lane for inference: you bring the prompts, it returns the text, and you pay for the tokens you use.

> **Tip:** Start on Llama 3.1 8B Instant. At $0.05 per million input tokens and about 840 tokens per second, it is the cheapest way to test an idea on Groq, and it handles most everyday jobs well.

## Features

1. **LPU inference.** Custom silicon built for language models, with published speeds of about 394 tokens per second on Llama 3.3 70B and about 840 on Llama 3.1 8B Instant.
2. **OpenAI-compatible API.** The chat completions endpoint matches OpenAI's shape, so existing code, SDKs and tools work after a base URL and key swap.
3. **Open-weight model catalog.** Llama 4 Maverick and Scout, Llama 3.3 70B, Llama 3.1 8B Instant, GPT-OSS 120B and 20B, Qwen3 32B, and more, all behind one key.
4. **Streaming responses.** Token-by-token streaming for live chat interfaces, with the first token arriving in well under a second on small models.
5. **Tool use and structured outputs.** Function calling, JSON mode and vision input on supported models, so agents and apps can act on model output.
6. **Speech models.** Whisper models for transcription and text-to-speech models, billed per hour of audio and per million characters.

## Use cases

1. **Real-time chatbots.** A support widget answers customers in a live conversation, where fast first tokens matter more than anything else.
2. **Coding assistants.** A developer tool streams code completions and explanations as the user types, without the lag of a slower API.
3. **Document summarisation.** An app feeds long documents to Llama 4 Scout and returns short summaries in seconds.
4. **Voice agents.** A phone agent transcribes speech with Whisper, reasons with a Llama model, and speaks the reply back, all through Groq.
5. **Bulk classification.** A data team runs thousands of short texts through the Batch API at half price, labelling tickets, reviews or messages.
6. **Prototyping.** A solo developer tests a product idea on the free tier, with no card and no bill, before committing to a paid plan.
7. **Live translation.** An app translates chat messages as they arrive, using the fast models to keep up with a real conversation.
8. **Agent loops.** A multi-step agent calls the model many times per task, and the speed keeps each loop short enough to feel instant.

## Best for

1. **Developers who need speed.** Anyone building chat, voice or live tools where latency is the product, not a detail.
2. **Prototypers and students.** The free tier needs no card, so a new idea can be tested the same day it appears.
3. **Teams on open models.** Shops that want Llama, GPT-OSS or Qwen behind a simple API, without managing GPUs.
4. **High-volume apps.** Bulk jobs on cheap models, especially through the Batch API at 50 percent off, keep the bill small.

## How to use Groq

1. **Create an account.** Sign up at console.groq.com. No credit card is needed for the free tier.
2. **Create an API key.** Open API Keys in the console, create a key, and store it as an environment variable, for example `GROQ_API_KEY`.
3. **Install the SDK.** Run `pip install groq` for Python or `npm install groq-sdk` for JavaScript.
4. **Make your first call.** Send a short prompt to `llama-3.1-8b-instant` and print the reply, as in the code sample below.
5. **Watch your limits.** Check the rate limits page in the console. Free-tier calls are capped per minute, and the paid Developer tier raises those caps about tenfold.

```python
import os
from groq import Groq

client = Groq(api_key=os.environ["GROQ_API_KEY"])

completion = client.chat.completions.create(
    model="llama-3.1-8b-instant",
    messages=[
        {"role": "user", "content": "Explain what an LPU is in one sentence, for a beginner."}
    ],
    temperature=0.5,
    max_tokens=200,
)

print(completion.choices[0].message.content)
```

## How to get the best results

1. **Match the model to the job.** Use Llama 3.1 8B Instant for fast, cheap work. Move to Llama 4 Scout or Llama 3.3 70B only when the small model fails.
2. **Stream everything user-facing.** Streaming shows the first words fast, which makes the whole app feel instant even on a longer answer.
3. **Keep prompts short.** Input tokens cost money on every call, so trim system prompts and reuse them instead of resending long instructions each time.
4. **Use Batch for bulk work.** If a job can wait, the Batch API cuts prices in half. It is ideal for labelling, classifying or summarising large sets.
5. **Set max tokens.** An uncapped call on a fast model can run long and cost more than planned. A cap keeps cost and latency under control.

## Prompts to try

These three prompts work well through the Groq API. Send them as the user message with a short system prompt that sets the role.

1. **Summarise a document.** System: "You summarise documents in plain English." User: "Summarise this report in 5 bullet points: the main finding, the key numbers, the biggest risk, and what happens next. [paste text]." Good for testing speed and structure.
2. **Explain an error.** System: "You explain programming errors in plain words." User: "This Python error appeared when I ran my script. Explain what caused it and how to fix it: [paste error]." Good for testing reasoning on a small model.
3. **Draft a reply.** System: "You write short, polite customer replies." User: "A customer asks for a refund on a late order. Draft a 60 word reply that apologises and offers a refund or a replacement." Good for testing tone and length control.

## Pros and cons

**Pros:** the fastest public inference speeds on open models, a genuinely free tier with no card, simple per-token pricing from $0.05 per million input tokens, an OpenAI-compatible API that makes migration easy, and a Batch API at half price.

**Cons:** open models only, so there is no flagship model to match GPT-6 or Claude on the hardest reasoning work. Free-tier rate limits are tight, about 30 requests a minute on the small models. Model choice is narrower than the big multi-model clouds, and Mistral models were removed in 2025. Speeds vary by model and load, so the headline token rate is not a guarantee.

## Pricing

Groq has no monthly fee. You pay per million tokens, and the free tier needs no card. Prices below are standard rates, checked 6 December 2026 against Groq's pricing page as reported by independent price guides dated June to August 2026.

- **Llama 3.1 8B Instant, $0.05 in / $0.08 out.** The cheapest and fastest model, about 840 tokens per second, 128K context.
- **Llama 4 Scout, $0.11 in / $0.34 out.** A mid-size multimodal model, about 594 tokens per second, 131K context.
- **GPT-OSS 120B, $0.15 in / $0.60 out.** OpenAI's open-weight flagship, 131K context.
- **GPT-OSS 20B, $0.075 in / $0.30 out.** The smaller GPT-OSS model, 131K context.
- **Llama 4 Maverick, $0.20 in / $0.60 out.** The larger Llama 4 model, 131K context.
- **Qwen3 32B, $0.29 in / $0.59 out.** A strong open model for coding and reasoning.
- **Llama 3.3 70B Versatile, $0.59 in / $0.79 out.** The most capable Llama 3 model on Groq, about 394 tokens per second, 128K context.
- **Batch API, 50 percent off.** Non-urgent jobs cost half the standard rates.
- **Developer tier.** Pay as you go with a credit card, about ten times the free-tier limits and roughly 25 percent lower prices than the free-tier rate card.

A short chat reply of about 1,200 input tokens and 300 output tokens costs around $0.00008 on Llama 3.1 8B Instant, $0.00023 on Llama 4 Scout, and $0.00095 on Llama 3.3 70B at standard rates.

### Input price at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of Groq input prices per million tokens: Llama 3.1 8B Instant 0.05 dollars, Llama 4 Scout 0.11 dollars, GPT-OSS 120B 0.15 dollars, Llama 3.3 70B 0.59 dollars">
<title>Groq input prices per million tokens</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">Llama 3.1 8B</text>
<rect x="130" y="10" width="25" height="18" fill="#2563eb" />
<text x="161" y="22" font-size="14" fill="#0f1e3d">$0.05</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">Llama 4 Scout</text>
<rect x="130" y="50" width="56" height="18" fill="#2563eb" />
<text x="192" y="62" font-size="14" fill="#0f1e3d">$0.11</text>
<text x="0" y="102" font-size="14" fill="#0f1e3d">GPT-OSS 120B</text>
<rect x="130" y="90" width="76" height="18" fill="#2563eb" />
<text x="212" y="102" font-size="14" fill="#0f1e3d">$0.15</text>
<text x="0" y="142" font-size="14" fill="#0f1e3d">Llama 3.3 70B</text>
<rect x="130" y="130" width="300" height="18" fill="#7c3aed" />
<text x="436" y="142" font-size="14" fill="#0f1e3d">$0.59</text>
<text x="0" y="170" font-size="12" fill="#64748b">Input price in US dollars per million tokens, standard rates, checked 6 December 2026.</text>
</svg>

## Responsible use

> **Note:** Your API key is like a password with a credit card attached. Never paste it into code, a chat message or a public repo. If a key leaks, delete it in the console and create a new one at once.

Do not send passwords, private customer data or trade secrets through the API unless your data agreement covers it. Check model output before it reaches customers, especially facts, prices and legal claims. Open models can hallucinate with confidence, so verify anything that matters. Set spend limits before launch, because a bug in a loop can burn through credits fast, and respect the free-tier rate limits instead of working around them.

## Groq vs alternatives

**Together AI** is the closest rival for open models. It offers a wider catalog, fine-tuning and GPU clusters, while Groq wins on raw speed. Pick Together AI when you need to train or customise a model, and Groq when latency is the priority.

**Fireworks AI** is another open-model inference cloud. It adds fine-tuning, dedicated deployments and its own training loop. Groq is simpler and faster for plain chat completions, while Fireworks suits teams that want to train and serve on one platform.

**DeepSeek** is the budget option. Its own API costs far less than most providers and its weights are open. Groq wins on speed and on the range of models served, while DeepSeek wins on price for its own models.

### Compare at a glance

| | Groq | Together AI | Fireworks AI | DeepSeek |
|---|---|---|---|---|
| Free plan | Yes, free tier, no card | Yes, trial credit and free models | Yes, small free credit | No |
| Input price from | $0.05 per million tokens | $0.05 per million tokens | $0.05 per million tokens | $0.15 per million tokens |
| Flagship input price | $0.59 (Llama 3.3 70B) | $3.00 (Kimi K3) | $3.00 (Kimi K3) | $0.66 (V4-Pro) |
| Best for | Fastest inference | Fine-tuning and catalog | Training and serving | Lowest cost on own models |
| Batch discount | 50 percent off | 50 percent off | Batch listed at 50 percent off | Off-peak pricing |
| Speech models | Yes, Whisper and TTS | Yes | Yes | No |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: Groq in action

Two videos, both checked 6 December 2026:

- **Build AI Chatbot with Spring Boot | Java + Spring AI + Groq** (YouTube). A hands-on project that builds a chatbot with Spring Boot, Spring AI and Groq, including setup, the REST API and a web interface. [Watch on YouTube](https://www.youtube.com/watch?v=rGfSyQoJHC0)
- **Stop Writing Emails Manually! Build your Own AI Email Assistant using LangChain** (YouTube). A step-by-step build of an email assistant in Python with LangChain and the Groq API. [Watch on YouTube](https://www.youtube.com/watch?v=YZiSxbI9E8M)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, cost, the LPU, speed, API keys, models, OpenAI compatibility, the Batch API, speech models and Mistral models.

## Source

Facts and prices checked 6 December 2026 against Groq's pricing page as reported by independent price guides dated June to August 2026, and Groq's official docs for the API and rate limits. Re-check on the official site before buying: https://groq.com/pricing
