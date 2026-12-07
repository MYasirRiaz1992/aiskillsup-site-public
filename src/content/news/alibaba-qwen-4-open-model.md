---
id: NWS-0010
title: "Alibaba Releases Qwen 4, a 35B Open Model for Devices"
slug: alibaba-qwen-4-open-model
description: "Alibaba released Qwen4-35B-A3B, an open-weight multimodal model with a 1 million token context window, built to run on devices as well as servers."
category: ai-model-news
subcategory: ""
topics: [qwen, open-weight-models, multimodal, on-device-ai]
entities: [qwen]
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
sourceName: Hugging Face
sourceUrl: https://huggingface.co/blog/qwen4
newsCategory: AI Model News
---

## Summary

Alibaba released Qwen4-35B-A3B on 4 December, an open-weight model that reads text, images and video with a 1 million token context window. Only 3.8 billion of its 56 billion parameters run per token. It is free under Apache 2.0, and day-one support covers transformers, llama.cpp, vLLM, SGLang and MLX.

## Key facts

- **What:** Qwen4-35B-A3B, a multimodal model from Alibaba.
- **When:** released 4 December 2026, with day-one Hugging Face support.
- **Size:** 35 billion parameters, 3.8 billion active per token.
- **Context:** 1 million tokens, with text, image and video inputs.
- **Licence:** Apache 2.0, free to use and build on.

## What happened

Alibaba released Qwen4-35B-A3B on 4 December, with Hugging Face support the same day. It reads text, images and video, and answers in text. It is a mixture-of-experts model with 256 routed experts. Only 3.8 billion of its 56 billion parameters run per token.

The design is new. The decoder repeats a four-layer pattern ten times. Three layers use Gated DeltaNet, and the fourth uses Qwen Sparse Attention. A second layer holds a 20.5 billion parameter embedding table, and each token reads 16 rows of it.

The team says Qwen 4 matches the larger Qwen 3.8 Flash Next on community tests, and beats it on some. Reasoning effort takes four values, xhigh, high, low or off, and defaults to high. Day-one support covers transformers, llama.cpp, vLLM, SGLang and MLX. On one Nvidia H200, vLLM serves about 330 tokens a second, and SGLang about 260.

The vision side reads images as 16 by 16 patches and merges each 2 by 2 group into one visual token. For video it samples 2 frames a second and groups frames in pairs. The model also supports tool calling and exposes an OpenAI-compatible API, so existing code can point at it with small changes. Three quant versions ship for local use: 4-bit, 6-bit and 8-bit GGUF.

### Qwen 4 at a glance

| Fact | Number |
|---|---|
| Main parameters | 35 billion |
| Active per token | 3.8 billion |
| Embedding parameters | 20.5 billion |
| Total parameters | 56 billion |
| Context window | 1 million tokens |
| Licence | Apache 2.0 |
| MTP gain | 22 percent faster on Apple M5 |

### How to run it

1. Pick BF16 or FP8 for servers, GGUF for local use.
2. Load it in transformers, llama.cpp or vLLM.
3. Set reasoning effort: xhigh, high, low or off.
4. Send text, an image or a video.

## What it means

Qwen 4 suits anyone who wants a strong open model without a data centre. Its 1 million token context reads whole books and codebases, and it still runs on a laptop. The Apache 2.0 licence lets companies build products on it. Wait for independent benchmarks before you switch a production system.

On-device AI is the bigger story. A model this strong on a laptop or a phone changes who can build with AI. Small teams no longer need a rented GPU cluster.

> **Tip:** Start with the 4-bit GGUF quant and llama.cpp to try Qwen 4 on your own machine.

## Frequently asked questions

**Is Qwen 4 free?**
Yes. Apache 2.0 lets you use it and build products on it.

**Can it run on my laptop?**
Yes, with a quant. The 4-bit GGUF quant runs in llama.cpp, and MLX runs on Apple Silicon.

**What can it read?**
Text, images and video. It answers in text, and it can call tools.

## Source

Hugging Face blog, [huggingface.co/blog/qwen4](https://huggingface.co/blog/qwen4).
