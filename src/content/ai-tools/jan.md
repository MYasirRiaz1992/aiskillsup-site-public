---
id: AIT-0245
title: Jan
slug: jan
description: "Jan is Menlo Research's free desktop app for running AI models on your own computer, fully offline. No account, no subscription, no cloud."
category: ai-coding-tools
topics: [local-llm, privacy, desktop]
entities: [jan, menlo-research]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: Is Jan free?
    a: "Yes. Jan is free and open source under the Apache 2.0 licence. There is no paid plan, no account and no subscription. Cloud models cost whatever your own API key costs with that provider."
  - q: Does Jan work offline?
    a: "Yes, with local models. Download a model from the Hub once, and your chats run entirely on your computer with no internet needed. Cloud models need the internet and send your messages to that provider."
  - q: What models can Jan run?
    a: "Local models in GGUF format, including Llama, Gemma, Qwen, GPT-oss and Jan's own Jan-v3-4B. It also connects to cloud models from OpenAI, Anthropic, Google, Mistral, Groq, OpenRouter and xAI with your own API key."
  - q: Does Jan work on Intel Macs?
    a: "Only as a cloud client. Local models do not run on Intel Macs since v0.8.5, because the bundled engine is built for Apple Silicon only. Intel Mac users who need local models are told to stay on v0.8.4."
  - q: How much RAM does Jan need?
    a: "About 8 GB of RAM for 3B models, 16 GB for 7B models and 32 GB for 13B models, plus 10 GB of free disk. A GPU with at least 6 GB of VRAM is recommended for faster answers."
  - q: What is the Jan Hub?
    a: "The Hub is Jan's built-in model browser. Each download carries a fit label, Fits, May be slow or Won't fit, computed from your hardware before you download anything, so you do not waste time on a model your machine cannot run."
  - q: Can other apps use Jan's models?
    a: "Yes. Jan runs a local OpenAI-compatible server on 127.0.0.1 port 1337, and the jan command-line tool can serve a model with jan serve or start an agent with jan launch. Scripts and coding agents can point at it like any OpenAI endpoint."
  - q: Does Jan sync my chats between computers?
    a: "No. Jan has no account and no cloud sync. Each computer keeps its own chats, saved as files in Jan's local data folder. There is no phone app either; Jan is a desktop app only."
  - q: What is the difference between Jan and GPT4All?
    a: "Both are free desktop apps for local models. Jan is actively maintained, ships current versions, runs the same llama.cpp engine, and adds an MLX engine on Apple Silicon, MCP support and a local API server. GPT4All has not shipped a release since February 2025."
  - q: Is Jan safe for private work?
    a: "Local chats stay on your computer, analytics are off unless you opt in, and your API keys are stored in the operating system keyring since v0.8.4. Cloud models are the exception: they see your messages and attached files."
vendor: Menlo Research
officialUrl: https://jan.ai
pricing:
  free: true
platforms: [windows, macos, linux]
factsCheckedOn: 2026-12-06
alternatives: [gpt4all, lm-studio, ollama]
kind: tool
---


## Summary

Jan is a free desktop app from Menlo Research that runs large language models on your own computer, fully offline. You download a model from its Hub, chat with it in a clean window, and nothing leaves your machine. The same app can also talk to cloud models with your own API key.

## Key facts

| | |
|---|---|
| What it does | Desktop app for running AI models locally, fully offline, with optional cloud models |
| Vendor | Menlo Research |
| Free plan | Yes, the whole app is free, Apache 2.0, no paid plan |
| Paid plans from | None |
| Current version | v0.8.8, released 28 October 2026 |
| Platforms | Windows, macOS (Apple Silicon for local models), Linux |
| Official site | https://jan.ai |
| Facts checked on | 6 December 2026 |

## What is Jan?

Jan is an open-source desktop app that calls itself an open-source ChatGPT replacement. It is built by Menlo Research and released under the Apache 2.0 licence. You install it on Windows, macOS or Linux, download an open model such as Llama, Gemma, Qwen or GPT-oss from its Hub, and the conversation happens on your machine, with no account and no subscription.

Under the surface Jan is a Tauri app, a Rust core with a web front end, built around llama.cpp, the C++ engine that runs quantized GGUF models on ordinary CPUs and GPUs. On Apple Silicon Macs there is also an MLX engine. Jan publishes its own small models too, such as Jan-v3-4B with a 262k-token context, Jan-Code-4B and the vision model Jan-v2-VL.

Jan is not only a local chat app. When a local model is not enough, the same window can talk to OpenAI, Anthropic, Google, Mistral, Groq, OpenRouter, xAI and other providers through your own API key. It also bundles a local OpenAI-compatible server, an MCP host and a command-line tool, so developers can use it as a private endpoint for scripts and coding agents.

Jan is not a cloud service and it does not sync. Your chats are saved as files in Jan's data folder on your computer, and there is no phone app and no team version. Menlo Research's team backend, Tokamak, is invite only. The current stable line is v0.8.x, and v0.8.8 from 28 October 2026 was a security release that moved chat links to open in your browser and added origin checks to the local server.

> **Tip:** Before you download a model, look at the Hub's fit label. Fits, May be slow and Won't fit are computed from your hardware without downloading anything, so you can skip a 13B model your laptop cannot run and pick a 7B model that will actually answer fast.

## Features

1. **Fully offline chat.** Local models run entirely on your computer. No account, no subscription, and no internet needed after the model is downloaded.
2. **Model Hub with fit labels.** The Hub lists open models with a fit label for your hardware, and groups quantizations as Small, Balanced and Large, with one marked Recommended.
3. **Cloud models with your key.** The same window talks to OpenAI, Anthropic, Google, Mistral, Groq, OpenRouter, Azure and Hugging Face through your own API key, plus any custom OpenAI or Anthropic-compatible endpoint.
4. **Local API server.** Jan serves its models on 127.0.0.1 port 1337 in OpenAI format, with an optional API key and a trusted-hosts list, so scripts and agents can use a local model like a cloud API.
5. **Projects and assistants.** Projects group conversations with a shared set of files that Jan splits and indexes, so every chat in the project can draw on them. Assistants carry custom instructions for repeated jobs.
6. **MCP and web search.** Jan connects MCP servers for tools, and includes built-in web search and web fetch for models that support tool use. Each tool call asks for approval unless you allow all.

## Use cases

1. **Private drafting.** A writer drafts confidential proposals on a laptop, knowing the text never leaves the machine.
2. **Offline travel work.** A traveller chats with a local model on a plane, because the model is already downloaded and needs no connection.
3. **Sensitive code review.** A developer asks a local model about proprietary code without sending the code to a cloud service.
4. **Learning to prompt.** A student tries prompts on a free local model, making mistakes that cost nothing.
5. **Local API for scripts.** A developer points scripts and coding agents at Jan's local server instead of paying for a cloud API during development.
6. **Document projects.** A researcher builds a Project around a set of PDFs and code files, and asks questions that draw on the whole set.
7. **Comparing models side by side.** A user switches between a local model and a cloud model in the same window to see which answers better for a given job.
8. **Classroom demos.** A teacher shows students how a language model runs on an ordinary computer, with no account and no data leaving the room.

## Best for

1. **Privacy-first users.** Anyone who wants AI help without sending prompts to a company server, and who is happy with a smaller local model.
2. **Developers.** People who want a private local endpoint for scripts and coding agents, plus a clean chat window for the same models.
3. **Offline workers.** People who work without reliable internet and need an AI assistant that runs entirely on the device.
4. **Beginners in local AI.** People trying local models for the first time, who want a polished app with a model browser that tells them what fits their hardware.

## How to use Jan

1. **Download the installer.** Go to jan.ai and pick the installer for your system: Windows, macOS or Linux. Jan needs about 10 GB of free disk, and 8 GB of RAM for small models. On a Mac you need Apple Silicon for local models.
2. **Install and open Jan.** Run the installer and open the app. There is no account to create. On first launch Jan downloads a default model, so you can chat right away.
3. **Pick a model from the Hub.** Open the Hub, check the fit label for your hardware, and download a model. Small models around 3B to 4B, such as Jan-v3-4B or Qwen3.5-2B, are the fastest first step.
4. **Start a chat.** Click New Chat, pick your downloaded model from the model selector, and type your question. The conversation runs on your computer.
5. **Try the local server.** Open Settings and turn on the local API server, then point a script at 127.0.0.1 port 1337. Or run `jan serve` in a terminal to serve a model without the interface.

```bash
# Serve a local model through Jan's command-line tool
jan serve

# Start an agent wired to a local model
jan launch
```

## How to get the best results

1. **Match the model to your RAM.** A model that barely fits will answer slowly and forget context. Use the Hub's fit label, and step down a quantization before you blame the model.
2. **Give local models short, clear jobs.** Small local models are weaker at long reasoning than cloud models. Break a big task into steps and check each one.
3. **Use Projects for document work.** Put the files in a Project once, and every conversation in it can draw on them, instead of pasting the same text into every chat.
4. **Switch to a cloud model for hard jobs.** When a local model struggles, switch to a cloud model in the same window with your own API key. You pay only for what you use.
5. **Keep your data folder safe.** Chats are saved as plain files on your laptop. Turn on disk encryption and lock your laptop, because anyone with the machine can read them.

## Prompts to try

These three prompts are ready to paste. Replace the bracketed parts with your own details.

1. **Summarise a file.** "Summarise this document in five bullet points, in plain English, and quote the one sentence that matters most: [paste text]." Good for a quick read of a long page.
2. **Explain it simply.** "Explain how a mortgage works, as if I am 15 years old, in 150 words." Good for learning a topic fast with a small local model.
3. **Plan my week.** "I work 9 to 5, want to exercise three times and finish a report by Friday. Make a day-by-day plan with times." Good for turning a busy week into a schedule.

## Pros and cons

**Pros:** completely free and open source under Apache 2.0, fully offline with local models, actively maintained with a current release, the Hub tells you what fits your hardware before you download, local API server and MCP support for developers, API keys stored in the operating system keyring, no account and no cloud sync.

**Cons:** local models need a strong computer and are weaker than cloud models at hard reasoning, there is no phone app and no sync between computers, Intel Macs cannot run local models at all, cloud models see your messages and files, and small models can be confidently wrong, so check anything important.

## Pricing

Jan is free. There is no paid plan, no subscription and no per-token charge for the app itself. Local models cost nothing to run once downloaded. Cloud models are billed by the provider whose API key you use, under that provider's own terms, so your cost depends on which cloud model you pick and how much you use it. There is no team version of Jan Desktop to buy; Menlo Research's team backend, Tokamak, is invite only.

### RAM at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of RAM needed to run local models in Jan: 3B model 8 GB, 7B model 16 GB, 13B model 32 GB">
<title>RAM needed for local models in Jan</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">3B model</text>
<rect x="90" y="10" width="48" height="18" fill="#2563eb" />
<text x="144" y="22" font-size="14" fill="#0f1e3d">8 GB</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">7B model</text>
<rect x="90" y="50" width="96" height="18" fill="#2563eb" />
<text x="192" y="62" font-size="14" fill="#0f1e3d">16 GB</text>
<text x="0" y="102" font-size="14" fill="#0f1e3d">13B model</text>
<rect x="90" y="90" width="192" height="18" fill="#7c3aed" />
<text x="288" y="102" font-size="14" fill="#0f1e3d">32 GB</text>
<text x="0" y="142" font-size="14" fill="#0f1e3d">System RAM, not GPU memory.</text>
<text x="0" y="170" font-size="12" fill="#64748b">Rough guide from Jan's docs, December 2026. A GPU with 6 GB of VRAM helps.</text>
</svg>

## Responsible use

> **Note:** Local does not mean safe by itself. A small local model can still produce confident wrong answers, biased text and unsafe advice. Check important facts before you act on them, and do not use a local model to generate misleading content, spam or anything that harms others.

Do not paste passwords, private customer data or medical records into any AI tool, even a local one, if the machine is shared or backed up to a cloud. Remember that cloud models inside Jan see your messages and attached files, so local privacy only applies to local models. Keep your chats safe by turning on disk encryption and locking your laptop, because Jan saves chats as plain files on your computer. Do not use Jan to write school work you submit as your own.

## Jan vs alternatives

**GPT4All** is the older free desktop app for local models. It is simpler to start with, but it has not shipped a release since February 2025 and is moving to non-maintained maintenance mode, so it cannot open current model architectures. Jan is the better install today.

**LM Studio** is the other popular desktop app for local models. It also runs models offline with a graphical interface and a local server, and it has a larger model catalogue. Jan's edge is its Hub fit labels, its Projects, and its built-in cloud providers in the same window.

**Ollama** is a command-line server for local models with a simple model library and a large community. It has no built-in chat window, so you drive it from a terminal or another app such as Open WebUI. Pick Ollama when you want a server; pick Jan when you want a chat app with the same models.

### Compare at a glance

| | Jan | GPT4All | LM Studio | Ollama |
|---|---|---|---|---|
| Free plan | Yes, fully free | Yes, fully free | Yes, fully free | Yes, fully free |
| Paid plans from | None | None | None | None |
| Best for | Everyday local chat | First try at local AI | Model catalogue | Simple local server |
| Graphical app | Yes | Yes | Yes | No, command line |
| Cloud models in app | Yes, with your key | Yes, with your key | No | No |
| Actively maintained | Yes | No, stalled since Feb 2025 | Yes | Yes |

Prices checked 6 December 2026. All four tools are free, so check the official site for the current version before you install.

## Watch: Jan in action

Two videos, both checked 6 December 2026:

- **How to Run Local AI on Your PC for FREE (Full Beginner's Guide) | 100% Offline AI** (YouTube, Jishan Ahmed). Installs Jan, moves its data folder off the C: drive, downloads a small Qwen model and chats fully offline, in nine minutes. [Watch on YouTube](https://www.youtube.com/watch?v=w8i5U98H_yk)
- **Jan 0.8.4 is INSANE (free, offline, business-safe)** (YouTube, Stewart Vickers AI). Walks through Jan 0.8.4, the API keys in the operating system keyring, and the two-lane setup that keeps sensitive prompts local. [Watch on YouTube](https://www.youtube.com/watch?v=hj3VVEuXlyc)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, offline use, supported models, Intel Macs, RAM needs, the Hub, the local server, sync, GPT4All and safety.

## Source note

Facts checked 6 December 2026 against the Jan documentation and GitHub project, and against independent roundups dated October to December 2026. Re-check on the official site before installing: https://jan.ai
