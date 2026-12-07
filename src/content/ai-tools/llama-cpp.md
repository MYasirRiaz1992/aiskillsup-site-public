---
id: AIT-0247
title: llama.cpp
slug: llama-cpp
description: "llama.cpp is the free open-source C++ engine behind most local AI tools. It runs GGUF models on almost any hardware, from a laptop CPU to a GPU server."
category: ai-coding-tools
topics: [local-llm, inference, open-source]
entities: [llama-cpp, ggml]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: Is llama.cpp free?
    a: "Yes. llama.cpp is free and open source under the MIT licence. There is no paid plan, no account and no cost. It is a command-line engine, not a product you buy."
  - q: What is llama.cpp?
    a: "llama.cpp is a C and C++ inference engine that runs large language models on your own hardware. It loads models in GGUF format, quantizes them to fit smaller machines, and serves them through a command line or an HTTP server."
  - q: Is llama.cpp a chat app?
    a: "No. llama.cpp is the engine, not the app. It has a terminal chat tool and a built-in web chat page on its server, but most people use it through other tools such as Ollama, LM Studio, Jan or GPT4All, which all build on it."
  - q: What is GGUF?
    a: "GGUF is the model file format llama.cpp uses. One file holds the model weights plus metadata such as the architecture, tokenizer and chat template, so a model is a single download you can copy between machines."
  - q: What does quantization mean in llama.cpp?
    a: "Quantization stores model weights at lower precision, such as 4 bits instead of 16, so a model needs less memory and runs on smaller hardware, at some cost in answer quality. Q4_K_M is the usual recommended balance."
  - q: What hardware does llama.cpp run on?
    a: "Almost anything: CPUs with AVX, AVX2 or AVX512, Apple Metal, NVIDIA CUDA, AMD HIP, Vulkan, SYCL, OpenCL, OpenVINO, WebGPU and more. The same model file runs on a laptop CPU or a GPU server."
  - q: How do I run a model with llama.cpp?
    a: "Install it with the official script from llama.app or a pre-built binary, then run llama cli -hf user/model to chat in the terminal, or llama serve -hf user/model to start an HTTP server with an OpenAI-compatible API."
  - q: What is the difference between llama.cpp and Ollama?
    a: "llama.cpp is the engine; Ollama is a friendly server built on top of it. Ollama hides the flags and manages models for you. llama.cpp gives you every flag, every backend and the newest model support, at the cost of a steeper learning curve."
  - q: Who maintains llama.cpp now?
    a: "The project is developed under the ggml-org organization. In February 2026 Georgi Gerganov's ggml.ai team joined Hugging Face, while the project stayed MIT-licensed and community-governed."
  - q: What is new in llama.cpp v1.0.0?
    a: "Version 1.0.0 shipped on 13 November 2026 with semantic versioning, so breaking changes to the public C API bring a new major version. It also unified the command line into a single llama command with subcommands such as cli and serve."
vendor: ggml-org
officialUrl: https://github.com/ggml-org/llama.cpp
pricing:
  free: true
platforms: [linux, macos, windows, docker]
factsCheckedOn: 2026-12-06
alternatives: [vllm, ollama, hugging-face]
kind: tool
---


## Summary

llama.cpp is the free open-source C++ engine that made running large language models on ordinary hardware practical. It loads GGUF models, squeezes them with quantization so they fit on a laptop, and serves them through a terminal or an HTTP server. Most local AI tools build on it.

## Key facts

| | |
|---|---|
| What it does | C and C++ inference engine for running large language models on your own hardware |
| Vendor | ggml-org, started by Georgi Gerganov |
| Free plan | Yes, the whole project is free, MIT licence, no paid plan |
| Paid plans from | None |
| Current version | v1.0.0, released 13 November 2026 |
| Model support | More than 150 model architecture variants |
| Platforms | Linux, macOS, Windows, Docker |
| Official site | https://github.com/ggml-org/llama.cpp |
| Facts checked on | 6 December 2026 |

## What is llama.cpp?

llama.cpp is an open-source inference engine, written in C and C++, that runs large language models on your own hardware. Georgi Gerganov started it in March 2023 to run Meta's Llama weights on a MacBook CPU, ten days after the LLaMA weights leaked. It sits on top of ggml, a tensor library from the same organization, and it is released under the MIT licence.

Three ideas explain most of its popularity. First, GGUF: llama.cpp loads models in GGUF, a binary file format built for fast loading, where one file holds both the model weights and standard metadata such as the architecture, tokenizer and chat template. Second, quantization: weights are stored at lower precision, such as 4 bits instead of 16, so a model needs less memory and runs on smaller hardware, at some cost in quality. Third, backends: ggml backends target CPUs, Apple Metal, NVIDIA CUDA, AMD HIP, Vulkan, Intel SYCL and more, so the same model file runs on almost any machine.

llama.cpp is not a model and it is not a chat app. It is an inference runtime: it loads weights, manages the KV cache, samples tokens, and optionally exposes an HTTP server. In February 2026, Gerganov's ggml.ai team joined Hugging Face, while the project stayed MIT-licensed and community-governed. The repository has more than 100,000 GitHub stars, and the project supports more than 150 model architecture variants.

Version 1.0.0, released on 13 November 2026, changed how the project ships. The libraries now follow semantic versioning, so breaking changes to the public C API bring a new major version. The command line is now a single `llama` command with subcommands, and the team's site offers Llama, a small desktop app for macOS and Windows built on the same engine.

> **Tip:** Start with Q4_K_M quantization. It is the recommended default sweet spot for most models: much smaller than full precision, with a small quality loss that most users never notice. Only go lower, to Q2_K, when the model will not fit in your memory at all.

## Features

1. **GGUF model loading.** Loads a model from a single GGUF file, or downloads one straight from Hugging Face with the `-hf` flag, defaulting to Q4_K_M quantization.
2. **Quantization.** Stores weights at 2 to 8 bits with k-quants and importance-matrix quantization, so a 7B model can drop from about 14 GB to about 4 GB.
3. **Backends for almost everything.** CPU builds with SIMD, Apple Metal, NVIDIA CUDA, AMD HIP, Vulkan, SYCL, OpenCL, OpenVINO, WebGPU, Huawei CANN and Moore Threads MUSA, so the same computation runs on nearly any hardware.
4. **llama serve.** A lightweight HTTP server with OpenAI-compatible chat completions, completions, responses and embeddings routes, an Anthropic-compatible Messages route, a reranking endpoint, schema-constrained JSON output, function calling and a built-in web chat app.
5. **Router mode.** Start the server without a model and it loads and unloads models on demand from a models directory, with a cap on how many stay loaded at once.
6. **Multimodal support.** Vision models load their projector file automatically when you use `-hf`, and the server accepts images through the OpenAI-compatible API.

## Use cases

1. **Running a model on a laptop CPU.** A user with no graphics card chats with a 7B model on an ordinary laptop, because llama.cpp is built for CPU inference first.
2. **A private local API.** A developer starts llama serve and points scripts, agents and other apps at its OpenAI-compatible endpoint, with no cloud involved.
3. **Testing a new model the same day it ships.** A researcher downloads the newest GGUF from Hugging Face, because llama.cpp supports new architectures faster than most wrappers.
4. **Splitting a model across GPU and CPU.** A user with a small graphics card sets how many layers go to VRAM, and the rest runs on the CPU, so a model larger than the GPU memory still runs.
5. **Embedding and reranking.** A developer uses the server's embeddings and reranking endpoints to build a retrieval pipeline on one server.
6. **Edge and cloud deployment.** A team runs the same engine on a small edge device and on a GPU cloud instance, using the official Docker images.
7. **Structured output.** A developer asks for schema-constrained JSON with grammar-based sampling, so the model returns data a program can parse.
8. **Building on top.** A tool author links libllama and libggml, the versioned C libraries, into their own app instead of writing an inference engine from scratch.

## Best for

1. **Terminal users.** People who are comfortable with a command line and want every flag, backend and model option exposed.
2. **Developers building tools.** Anyone who needs a fast, portable inference engine inside their own app or server.
3. **Hardware tinkerers.** People running models on unusual hardware, from Apple Silicon to old CPUs to multi-GPU servers.
4. **Early adopters.** Users who want new model architectures the day they appear, before the friendly wrappers add support.

## How to use llama.cpp

1. **Install it.** Use the official install script from llama.app, a package manager, a pre-built binary from the GitHub releases page, or the official Docker image. No account is needed.
2. **Pick a model.** Choose a GGUF model on Hugging Face. A small model such as Qwen3.5-0.8B is a good first test; a 7B model at Q4_K_M is a good everyday pick.
3. **Chat in the terminal.** Run `llama cli -hf user/model` to download the model and start a terminal chat. The `-hf` flag pulls the GGUF file straight from Hugging Face.
4. **Start the server.** Run `llama serve -hf user/model` to start an HTTP server with an OpenAI-compatible API and a built-in web chat page. The older `llama-server` binary works the same way.
5. **Point your apps at it.** Send requests to the server's `/v1/chat/completions` endpoint from any OpenAI client, or open the built-in chat page in a browser.

```bash
# Chat with a model in the terminal
llama cli -hf ggml-org/Qwen3.5-0.8B-GGUF

# Serve the same model as an OpenAI-compatible API
llama serve -hf ggml-org/Qwen3.5-0.8B-GGUF --port 8080
```

## How to get the best results

1. **Use Q4_K_M unless you have a reason not to.** It is the recommended default: a good balance of size and quality. Go higher only when you have RAM to spare, and lower only when the model will not fit.
2. **Set the context size on purpose.** The `-c` flag sets the context size. A bigger context holds longer conversations, but it eats memory fast, because the KV cache grows with context length.
3. **Offload layers to the GPU with -ngl.** Set how many layers go to VRAM. The default is auto, but setting it yourself lets a model larger than your GPU memory split between GPU and CPU.
4. **Use the server for apps, the CLI for tests.** The CLI is fastest for a quick check. The server is the right choice the moment another program needs to call the model.
5. **Keep the binary current.** llama.cpp ships often, and new releases add model support and fix bugs. Pin a version for production, but do not run a year-old build and wonder why a new model fails.

## Prompts to try

These three prompts are ready to paste. Replace the bracketed parts with your own details.

1. **Explain a bug.** "This Python function returns the wrong total. Explain the bug in plain English, then show the fixed function: [paste code]." Good for a fast second pair of eyes on code.
2. **Summarise a long text.** "Summarise this text in five bullet points, in plain English, and say which point matters most: [paste text]." Good for turning a long page into a quick read.
3. **Write a test.** "Write three unit tests for this function, covering the normal case, an empty input and a bad input: [paste function]." Good for checking code with a local model.

## Pros and cons

**Pros:** completely free and open source under MIT, runs on almost any hardware, supports more than 150 model architectures, quantization makes big models fit small machines, a real server with OpenAI and Anthropic-compatible APIs, structured output and function calling, the engine underneath most local AI tools, actively maintained with a stable v1.0.0 release.

**Cons:** no graphical app, so beginners face a command line and a long list of flags. Setup takes more work than a desktop app, and the project ships often, so flags and defaults move between versions. It is built for one user or one server, not for high-concurrency serving, where vLLM is the better choice.

## Pricing

llama.cpp is free. There is no paid plan, no subscription and no per-token charge. The engine, the libraries and the server are all free under the MIT licence. Your only costs are the machine you run it on and the electricity it uses. Models from Hugging Face are free to download when their licence allows it, and the GGUF files you already have cost nothing to run.

### Model size at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of approximate file size of a 7B model by quantization: F16 14 GB, Q8_0 7.2 GB, Q6_K 5.5 GB, Q4_K_M 4.1 GB, Q2_K 2.8 GB">
<title>Approximate size of a 7B model by quantization</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">F16</text>
<rect x="90" y="10" width="168" height="18" fill="#2563eb" />
<text x="264" y="22" font-size="14" fill="#0f1e3d">14 GB</text>
<text x="0" y="52" font-size="14" fill="#0f1e3d">Q8_0</text>
<rect x="90" y="40" width="86" height="18" fill="#2563eb" />
<text x="182" y="52" font-size="14" fill="#0f1e3d">7.2 GB</text>
<text x="0" y="82" font-size="14" fill="#0f1e3d">Q6_K</text>
<rect x="90" y="70" width="66" height="18" fill="#2563eb" />
<text x="162" y="82" font-size="14" fill="#0f1e3d">5.5 GB</text>
<text x="0" y="112" font-size="14" fill="#0f1e3d">Q4_K_M</text>
<rect x="90" y="100" width="49" height="18" fill="#2563eb" />
<text x="145" y="112" font-size="14" fill="#0f1e3d">4.1 GB</text>
<text x="0" y="142" font-size="14" fill="#0f1e3d">Q2_K</text>
<rect x="90" y="130" width="34" height="18" fill="#7c3aed" />
<text x="130" y="142" font-size="14" fill="#0f1e3d">2.8 GB</text>
<text x="0" y="170" font-size="12" fill="#64748b">Approximate file sizes for a 7B model. Q4_K_M is the recommended default.</text>
</svg>

## Responsible use

> **Note:** An engine does not check what you ask it to do. A local model can still produce confident wrong answers, biased text and unsafe advice. Check important facts before you act on them, and do not use llama.cpp to generate misleading content, spam or anything that harms others.

Do not expose llama serve to the public internet without authentication, because anyone who can reach it can use your hardware and read your prompts. Keep the server on localhost or behind a password and a firewall. Do not feed passwords, private customer data or medical records into a model on a shared machine. Remember that a model is only as good as its training data, and small quantized models are weaker than cloud models at reasoning, coding and long documents.

## llama.cpp vs alternatives

**vLLM** is the production serving engine. It is built for many concurrent users on GPUs, with PagedAttention and continuous batching, and it wins when dozens of people hit one server at once. llama.cpp wins for one user, edge devices, Apple Silicon and CPU inference, where its portability matters more than raw throughput.

**Ollama** is a friendly server built on top of llama.cpp. It hides the flags, manages models with simple commands, and is the easier install. Pick Ollama when you want a server that just works; pick llama.cpp when you need the newest models, exact control over offloading, or the embedding and reranking endpoints.

**Hugging Face** is where most GGUF models live. It is a model hub, not an engine: you download models from it and run them with llama.cpp. The two work together, and llama.cpp's `-hf` flag downloads straight from Hugging Face.

### Compare at a glance

| | llama.cpp | vLLM | Ollama | Hugging Face |
|---|---|---|---|---|
| Free plan | Yes, fully free | Yes, fully free | Yes, fully free | Yes, free accounts |
| Paid plans from | None | None | None | $9 a month (PRO) |
| Best for | Terminal users, newest models | High-concurrency serving | Simple local server | Finding models |
| Graphical app | No, command line | No, command line | No, command line | Yes, web hub |
| Runs the model | Yes | Yes | Yes | No, hosts models |
| Hardware | CPU, GPU, almost anything | GPU servers | CPU and GPU | Cloud |

Prices checked 6 December 2026. llama.cpp, vLLM and Ollama are free; Hugging Face PRO is $9 a month. Check the official site before you install.

## Watch: llama.cpp in action

Two videos, both checked 6 December 2026:

- **llama.cpp 0.9 Ubuntu Install: FP8, 4 New Models + Voice** (YouTube). Installs llama.cpp 0.9 on Ubuntu 24.04 with one official binary, starts llama-server with a small model on port 8080, and proves the OpenAI-compatible endpoint answers. [Watch on YouTube](https://www.youtube.com/watch?v=RaHl9x7AUIo)
- **llama.cpp Install on Windows: Run GGUF Models Fast** (YouTube, localhosted). Sets up llama.cpp on Windows 10 or 11, checks GPU detection, loads a model from Hugging Face and starts the browser chat and API. [Watch on YouTube](https://www.youtube.com/watch?v=OrmcJ7cLRn8)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, what llama.cpp is, whether it is a chat app, GGUF, quantization, hardware, how to run a model, Ollama, who maintains it and v1.0.0.

## Source note

Facts checked 6 December 2026 against the llama.cpp project on GitHub and the official install site llama.app, and against independent technical references dated October to November 2026. Re-check on the official site before installing: https://github.com/ggml-org/llama.cpp
