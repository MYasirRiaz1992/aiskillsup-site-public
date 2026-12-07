---
id: AIT-0248
title: vLLM
slug: vllm
description: "vLLM is a free open-source serving engine from UC Berkeley's Sky Computing Lab that runs large language models fast for many users at once."
category: ai-coding-tools
topics: [local-llm, inference, serving]
entities: [vllm, uc-berkeley]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: Is vLLM free?
    a: "Yes. vLLM is free and open source under the Apache 2.0 licence. There is no paid plan. There is also a commercial hosted option, vLLM Cloud, with pay-as-you-go pricing from about $0.60 per million input tokens."
  - q: What is vLLM?
    a: "vLLM is a high-throughput serving engine for large language models, from UC Berkeley's Sky Computing Lab. It runs a model on GPUs and serves many users at once, with an OpenAI-compatible API and very fast token generation."
  - q: What makes vLLM fast?
    a: "Its key idea is PagedAttention: the attention key-value cache is stored in blocks like virtual memory, so almost no GPU memory is wasted. That lets vLLM run 24 times more requests per second than older servers in its own published benchmark."
  - q: Is vLLM a chat app?
    a: "No. vLLM is a server, not a chat app. You run it on a GPU machine and talk to it through its OpenAI-compatible API, or put a chat interface such as Open WebUI in front of it."
  - q: What hardware does vLLM need?
    a: "GPUs. It supports NVIDIA, AMD, Intel Gaudi and TPU accelerators. It is built for servers with graphics cards, not for a laptop CPU, which is where llama.cpp and Ollama are the better choices."
  - q: How do I run a model with vLLM?
    a: "Install it with pip install vllm, then run vllm serve with a model name from Hugging Face. The server starts on port 8000 with an OpenAI-compatible API, ready for your apps."
  - q: What is the difference between vLLM and llama.cpp?
    a: "Both are free inference engines. vLLM is built for serving many users at once on GPUs, with PagedAttention and continuous batching. llama.cpp is built for one user on almost any hardware, including CPUs and Apple Silicon."
  - q: What is vLLM Cloud?
    a: "vLLM Cloud is the hosted version run by the vLLM team. It is pay-as-you-go from about $0.60 per million input tokens, with no free trial as of December 2026. The open-source engine stays free and self-hosted."
  - q: What is the PyTorch Foundation's role in vLLM?
    a: "Since May 2025 vLLM is hosted by the PyTorch Foundation, a neutral home that covers infrastructure and governance. The project stays open source and community-run, with a steering committee from member companies."
  - q: What is new in vLLM v0.33.0?
    a: "Version 0.33.0 shipped on 2 November 2026 and added GPU model runners, grouped context splitting, an agentic tool-calling API and a new benchmarking toolkit. Version 0.34.0 followed on 16 November 2026."
vendor: UC Berkeley Sky Computing Lab
officialUrl: https://vllm.ai
pricing:
  free: true
  from: 0.6
platforms: [linux, docker]
factsCheckedOn: 2026-12-06
alternatives: [llama-cpp, ollama, hugging-face]
kind: tool
---


## Summary

vLLM is a free open-source serving engine from UC Berkeley's Sky Computing Lab that runs large language models fast for many users at once. Its PagedAttention design wastes almost no GPU memory, so one server can handle far more requests than older engines.

## Key facts

| | |
|---|---|
| What it does | High-throughput serving engine for large language models, with an OpenAI-compatible API |
| Vendor | UC Berkeley Sky Computing Lab, hosted by the PyTorch Foundation since May 2025 |
| Free plan | Yes, the open-source engine is free, Apache 2.0, no paid plan |
| Hosted cloud from | About $0.60 per million input tokens, pay as you go, no free trial |
| Current version | v0.33.0, released 2 November 2026 (v0.34.0 followed 16 November 2026) |
| Platforms | Linux, Docker |
| Official site | https://vllm.ai |
| Facts checked on | 6 December 2026 |

## What is vLLM?

vLLM is an open-source serving engine for large language models, built by the Sky Computing Lab at UC Berkeley and released under the Apache 2.0 licence. It is not a chat app and it is not a model. It is the server that sits between your users and a model: it loads the weights onto GPUs, schedules requests, and returns tokens as fast as the hardware allows.

Its key idea is PagedAttention, a design that stores the attention key-value cache in blocks, the way an operating system stores memory in pages. Older servers reserved one long block of memory per request and wasted what was left over, which capped how many requests could run at once. vLLM's block design wastes almost nothing, so the same GPU serves many more users. In the project's published benchmark on an NVIDIA A100, vLLM served up to 24 times more requests per second than Hugging Face Transformers on the LLaMA-13B model, without changing accuracy.

vLLM runs on NVIDIA, AMD, Intel Gaudi and TPU accelerators, and it ships with Docker images. It exposes an OpenAI-compatible API, plus a Chat, Responses and Messages API, so apps written for OpenAI can point at a local vLLM server with almost no changes. Since May 2025 the project has been hosted by the PyTorch Foundation, which provides a neutral home, infrastructure and governance, while the project stays community-run.

Version 0.33.0 shipped on 2 November 2026 with GPU model runners, grouped context splitting, an agentic tool-calling API and a new benchmarking toolkit. Version 0.34.0 followed on 16 November 2026. There is also a hosted option, vLLM Cloud, run by the vLLM team, which is pay as you go from about $0.60 per million input tokens and has no free trial as of December 2026.

> **Tip:** vLLM is a serving engine, not a desktop app. If you want to chat with a model on your own laptop, use Ollama or Jan instead. Pick vLLM when several people, or several apps, need the same model at the same time.

## Features

1. **PagedAttention.** The key-value cache is stored in blocks like virtual memory, so almost no GPU memory is wasted, and many requests can run together.
2. **Continuous batching.** Requests are batched at the token level and new requests join mid-generation, instead of waiting for a whole batch to finish, which keeps the GPU busy.
3. **OpenAI-compatible API.** Chat completions, responses, completions and embeddings endpoints match the OpenAI API, so existing apps can point at vLLM with a one-line change.
4. **Prefix caching and chunked prefill.** Repeated prompt prefixes are cached and long prompts are processed in chunks, so common prompts run much faster and long inputs do not stall the server.
5. **Multi-modal and structured output.** Vision models, structured JSON output, tool calling and guided decoding are built in, so vLLM fits agent and data-extraction workloads.
6. **Disaggregated serving and distribution.** Prefill and decode can be split across machines, and a model can be split across GPUs or replicated for scale, with a router and a router API.

## Use cases

1. **A team API server.** A company serves an open model to its whole engineering team through one vLLM server, instead of paying per token to a cloud provider.
2. **A product backend.** A startup puts vLLM behind its app, so thousands of users can chat with the same model at once without a per-token bill.
3. **Batch generation.** A team generates labels, summaries or translations for a large dataset overnight, using the offline batch API to keep the GPU fully busy.
4. **Agent workloads.** A developer builds an agent that calls tools in a loop, using vLLM's tool-calling API and structured output to keep responses parseable.
5. **Cost control.** A team that already owns GPUs moves a heavy workload from a pay-per-token cloud API to its own vLLM server, trading a fixed hardware cost for a variable API bill.
6. **A research lab.** A lab serves several models from one cluster, with a router choosing the model per request, and researchers calling the same OpenAI-compatible API.
7. **Evaluation at scale.** A team runs thousands of benchmark prompts through vLLM's offline batching, because it is far faster than generating one prompt at a time.
8. **Private serving.** A company with strict data rules serves models on its own hardware, so no prompt ever leaves its network.

## Best for

1. **Teams serving many users.** Anyone who needs one model to answer dozens or hundreds of requests at once, fast.
2. **GPU owners.** People who already have NVIDIA or AMD GPUs and want to get the most tokens per second out of them.
3. **Developers with OpenAI apps.** Teams who wrote against the OpenAI API and want to swap in an open model without rewriting their code.
4. **Cost-sensitive workloads.** Anyone with a heavy, steady workload where a fixed GPU cost beats a per-token cloud bill.

## How to use vLLM

1. **Get a Linux GPU machine.** vLLM is built for servers with graphics cards, NVIDIA, AMD, Intel Gaudi or TPU. A laptop CPU will not do; that is what llama.cpp and Ollama are for.
2. **Install it.** The simplest install is `pip install vllm` on Linux with a recent NVIDIA driver and CUDA. Docker images are published on Docker Hub for a clean, repeatable setup.
3. **Pick a model.** Choose a model on Hugging Face. vLLM loads models in their original format, so you do not need GGUF files; a small model such as Qwen3.5-0.8B is a good first test.
4. **Start the server.** Run `vllm serve` with the model name. The server starts on port 8000 with an OpenAI-compatible API, and it downloads the model from Hugging Face on first run.
5. **Call the API.** Send a chat completion request to http://localhost:8000/v1/chat/completions from any OpenAI client, or put a chat interface such as Open WebUI in front of it.

```bash
# Install vLLM on a Linux GPU machine
pip install vllm

# Serve a model on port 8000, OpenAI-compatible API
vllm serve Qwen/Qwen3.5-0.8B
```

## How to get the best results

1. **Use the right GPU for the model.** A 7B model fits comfortably on a single 24 GB card; a 70B model needs several cards or tensor parallelism across a server. Match the model to the memory you have.
2. **Turn on prefix caching.** If your prompts share a long system prompt or the same document, prefix caching reuses that work and cuts latency sharply.
3. **Set the GPU memory target.** vLLM uses 90 percent of GPU memory by default. Lower it with the memory flag when you need to share the card with another process.
4. **Use offline batching for bulk work.** For thousands of prompts, the offline batch API is far faster than sending one request at a time, because it keeps the GPU saturated.
5. **Test with your real prompts.** vLLM is fast at everything, but throughput depends on prompt length and output length. Measure with your own workload before you size a server.

## Prompts to try

These three prompts are ready to paste. Replace the bracketed parts with your own details.

1. **Test the server.** "Write a haiku about a server room." Good for a first smoke test that the model and the API both answer.
2. **Summarise a long text.** "Summarise this text in five bullet points, in plain English, and say which point matters most: [paste text]." Good for checking that a served model handles long input well.
3. **Draft an email.** "Draft a polite reply to this customer email, warm and direct, under 100 words: [paste email]." Good for everyday writing through an API-served model.

## Pros and cons

**Pros:** completely free and open source under Apache 2.0, the fastest way to serve open models to many users, PagedAttention wastes almost no GPU memory, OpenAI-compatible API means existing apps work with one change, supports vision, structured output and tool calling, hosted by the PyTorch Foundation since May 2025, actively maintained with frequent releases.

**Cons:** needs a GPU server, so it is not a laptop tool. Setup takes more work than a desktop app, and the project ships often, so flags and defaults move between versions. It is built for serving, not for chatting: you need another app in front of it to get a chat window. The hosted cloud option has no free trial.

## Pricing

The open-source vLLM engine is free, Apache 2.0, with no paid plan and no per-token charge. Your only costs are the GPU machine you run it on and the electricity it uses. The hosted option, vLLM Cloud, is separate: it is pay as you go from about $0.60 per million input tokens, with no free trial as of December 2026. Local models through the open-source engine cost nothing to run once downloaded.

### Token price at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of vLLM Cloud pay-as-you-go prices per million tokens: input 0.60 dollars, output 2.20 dollars">
<title>vLLM Cloud prices per million tokens</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">Input</text>
<rect x="90" y="10" width="36" height="18" fill="#2563eb" />
<text x="132" y="22" font-size="14" fill="#0f1e3d">$0.60</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">Output</text>
<rect x="90" y="50" width="132" height="18" fill="#7c3aed" />
<text x="228" y="62" font-size="14" fill="#0f1e3d">$2.20</text>
<text x="0" y="102" font-size="14" fill="#0f1e3d">Per million tokens, vLLM Cloud.</text>
<text x="0" y="130" font-size="14" fill="#0f1e3d">Self-hosted open-source vLLM: free.</text>
<text x="0" y="170" font-size="12" fill="#64748b">Prices checked 6 December 2026. No free trial for the cloud option.</text>
</svg>

## Responsible use

> **Note:** A fast server can do harm at scale if it is used badly. A served model can still produce confident wrong answers, biased text and unsafe advice. Check important facts before you act on them, and do not use vLLM to generate misleading content, spam or anything that harms others.

Do not expose a vLLM server to the public internet without authentication, because anyone who can reach it can use your GPUs and read your prompts. Keep the server on a private network or behind a password and a firewall, and give each user or app only the model access it needs. Do not feed passwords, private customer data or medical records into a model on a shared server. Keep vLLM updated, because security fixes ship often.

## vLLM vs alternatives

**llama.cpp** is the engine underneath most local AI tools. It runs on almost any hardware, including CPUs and Apple Silicon, and it is the better choice for one user on a laptop. vLLM wins when many users hit one GPU server at once, where its PagedAttention and continuous batching make the difference.

**Ollama** is a friendly server for local models, built on llama.cpp, with a simple model library and a small command set. It is the easier install for one person. vLLM is the better pick when you need to serve a model to a whole team or product, with real concurrency and an OpenAI-compatible API.

**Hugging Face** is where most models live. It is a model hub, not an engine: you download models from it and run them with vLLM. The two work together, and vLLM loads models straight from Hugging Face by name.

### Compare at a glance

| | vLLM | llama.cpp | Ollama | Hugging Face |
|---|---|---|---|---|
| Free plan | Yes, fully free | Yes, fully free | Yes, fully free | Yes, free accounts |
| Paid plans from | $0.60 per 1M input tokens (cloud) | None | None | $9 a month (PRO) |
| Best for | High-concurrency serving | Terminal users, newest models | Simple local server | Finding models |
| Graphical app | No, command line | No, command line | No, command line | Yes, web hub |
| Runs the model | Yes | Yes | Yes | No, hosts models |
| Hardware | GPU servers | CPU, GPU, almost anything | CPU and GPU | Cloud |

Prices checked 6 December 2026. vLLM Cloud starts at about $0.60 per million input tokens; Hugging Face PRO is $9 a month. Check the official site before you install.

## Watch: vLLM in action

One video, checked 6 December 2026:

- **Why Everyone's Talking About vLLM (And Why It Matters)** (YouTube). Explains vLLM's PagedAttention in simple terms, in a clear English voice, and covers why it changed how open models are served. [Watch on YouTube](https://www.youtube.com/watch?v=q5IF2PHA5SA)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, what vLLM is, PagedAttention, whether it is a chat app, hardware, how to run a model, llama.cpp, vLLM Cloud, the PyTorch Foundation and v0.33.0.

## Source note

Facts checked 6 December 2026 against the vLLM documentation and GitHub project, and against independent technical references dated May to November 2026. Re-check on the official site before installing: https://vllm.ai
