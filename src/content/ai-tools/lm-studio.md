---
id: AIT-0243
title: LM Studio
slug: lm-studio
description: "LM Studio is a free desktop app for running large language models on your own computer, with a chat window and a local OpenAI compatible server."
category: ai-coding-tools
topics: [local-llm, llm, api]
entities: [lm-studio]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: Is LM Studio free?
    a: "Yes. The desktop app is free for home and work use since July 2025, with no account needed and no paid version of the app itself. Paid plans start at $20 a month for the Bionic cloud agent."
  - q: What does LM Studio do?
    a: "It lets you download open weight language models and chat with them on your own computer, offline. It also starts a local server on localhost port 1234 so other apps can call the model."
  - q: Which models can LM Studio run?
    a: "Any model in the GGUF format or a Hugging Face preset, including Llama, Qwen, Gemma, Mistral, DeepSeek and gpt-oss. It also supports MLX models on Apple Silicon and vision, embedding and diffusion models."
  - q: What hardware do I need?
    a: "A model quantized to 4 bits needs roughly 0.5 to 0.7 GB of memory per billion parameters, plus overhead. LM Studio recommends at least 16 GB of RAM. Small models run on a laptop; big ones need a GPU."
  - q: Does LM Studio work on my computer?
    a: "It runs on macOS 14 or newer on Apple Silicon only, there is no Intel Mac build, plus Windows and Linux as an AppImage. A headless Linux server is available for a small team to share a GPU."
  - q: What is LM Studio Bionic?
    a: "Bionic is an AI agent app from LM Studio that does real work on your computer, such as running the terminal and editing files. It costs $20 a month, with a free trial, and is a separate paid plan."
  - q: Can I use LM Studio with my own code?
    a: "Yes. Start the local server and it behaves like the OpenAI API at localhost port 1234. Official SDKs exist for Python and TypeScript, and most OpenAI compatible tools work with a one line change."
  - q: What is the difference between LM Studio and Ollama?
    a: "LM Studio is a desktop app with a chat window and a model browser, best for people who want no terminal. Ollama is a command line tool and server, best for developers and scripts. Both run the same open models locally."
  - q: Does LM Studio send my data to the cloud?
    a: "No. Models run locally on your machine, and LM Studio states that it does not collect or send your data or prompts. Internet is only needed once, to download a model."
  - q: What are LM Studio Pro and Enterprise?
    a: "Pro costs $100 a month and adds team administration, shared storage and a private model registry. Enterprise has custom pricing and adds single sign on, support and security review."
vendor: LM Studio
officialUrl: https://lmstudio.ai
pricing:
  free: true
  from: 20
  currency: USD
platforms: [macos, windows, linux]
factsCheckedOn: 2026-12-06
alternatives: [ollama, jan, hugging-face]
kind: tool
---

## Summary

LM Studio is a free desktop app for running large language models on your own computer. Download a model, chat with it in a window, and use a built-in local server to connect your own apps. Everything runs offline, and your prompts never leave your machine.

## Key facts

| | |
|---|---|
| What it does | Desktop app to download, chat with and serve open weight LLMs locally |
| Vendor | LM Studio |
| Free plan | Yes, desktop app free for home and work use, no account needed |
| Paid plans from | $20 a month (Bionic+ cloud agent) |
| Local server | localhost:1234, OpenAI and Anthropic compatible |
| Platforms | macOS (Apple Silicon only), Windows, Linux AppImage |
| Official site | https://lmstudio.ai |
| Facts checked on | 6 December 2026 |

## What is LM Studio?

LM Studio is a desktop app that makes running an AI model on your own computer as easy as installing an app. You open it, search for a model, click download, and start chatting. There is no terminal, no configuration file and no cloud account. When the download finishes, the model runs on your own hardware, and you can unplug the internet and keep going.

Under the surface, LM Studio runs two engines: llama.cpp for most machines and MLX on Apple Silicon, which is faster on a Mac. It supports models in the GGUF format, Hugging Face presets, and MLX models, plus vision models, embeddings and even diffusion models for image generation. A chat can use several models at once, so you can compare answers side by side.

LM Studio is also a server. One click starts a local server on port 1234 that behaves like the OpenAI API, so any tool that talks to OpenAI can talk to your local model instead. Official SDKs exist for Python and TypeScript, and there is a command line tool called `lms` for loading models and starting the server from a terminal.

The app itself is free, and the licence is proprietary, though the CLI and SDKs are MIT open source. The paid side is the cloud: Bionic, an agent app that runs on your computer and does real work like editing files, and Pro and Enterprise plans for teams that want cloud compute and shared model registries.

> **Tip:** Use the model browser's filters before you download. Filter by size, then pick a model that fits your memory. A 7 billion parameter model in 4 bit is about 4 to 5 GB, and it will feel far faster than a 30 billion parameter model that has to swap to disk.

## Features

1. **One click model downloads.** Search and download models from Hugging Face, with a recommended model for your hardware shown next to each one.
2. **Chat window.** Talk to one model, or load several and compare their answers in the same window, with support for vision and image input.
3. **Local server.** An OpenAI and Anthropic compatible API on localhost:1234, plus a native LM Studio endpoint, so your apps can call the model.
4. **Command line tool.** The `lms` CLI loads models, starts the server and runs models from scripts, for people who want automation.
5. **Model presets and prompts.** Save presets for sampling settings and system prompts, and reuse them across models.
6. **Bionic agent app.** A paid agent that works on your computer, running the terminal and editing files, with chat and multi-agent support.

## Use cases

1. **Private chat.** A writer chats with a local model about a draft they cannot upload to a cloud service.
2. **Offline AI.** A student uses a downloaded model on a train, with no internet at all.
3. **Trying many models.** A hobbyist downloads five models and compares their answers on the same questions, side by side.
4. **Coding help.** A developer asks a local model to explain and fix code, without a subscription or a cloud bill.
5. **App development.** A developer points an app at localhost:1234 and tests it against a local model before paying for a cloud API.
6. **Document search.** A team generates embeddings locally to search their own files without sending them anywhere.
7. **Vision tasks.** A user asks a vision model to describe an image or read text from a screenshot, on their own machine.
8. **Team model registry.** A team on Pro shares a private model registry and storage, so everyone runs the same approved models.

## Best for

1. **People who want no terminal.** The desktop app does everything with clicks, from download to chat to server.
2. **Privacy conscious users.** Prompts and data stay on your machine, with no account needed for the app.
3. **Model comparison.** Side by side chat makes it easy to see which model answers best for your task.
4. **Developers testing locally.** The local server drops into any OpenAI compatible tool with a one line change.

## How to use LM Studio

1. **Download the app.** Get it from lmstudio.ai for macOS 14 or newer on Apple Silicon, Windows, or Linux as an AppImage. There is no Intel Mac build.
2. **Pick a model.** Open the Discover tab, search for a model, and check the recommended size for your machine. Click Download and wait for it to finish.
3. **Start a chat.** Go to the Chat tab, load the model, and type your question. You can load a second model and compare answers in the same window.
4. **Start the local server.** Open the Developer tab and click Start Server. It runs on localhost:1234 and behaves like the OpenAI API.
5. **Connect your tools.** Point any OpenAI compatible app at `http://localhost:1234/v1`, or use the Python or TypeScript SDK, and your own apps can call the model.

## How to get the best results

1. **Download a model that fits.** A 4 bit model needs roughly 0.5 to 0.7 GB per billion parameters. If a model is slow, drop to a smaller size instead of waiting.
2. **Use presets for repeat work.** Save your system prompt and sampling settings as a preset once, then every new chat starts the same way.
3. **Check the context window.** The default is 4,096 tokens. Raise it for long documents, if you have the memory, or the model will forget the start.
4. **Keep the server and chat separate.** A model loaded for chat and a model loaded for the server use memory twice. Unload one before you load the other on a small machine.
5. **Try MLX on a Mac.** MLX models run faster on Apple Silicon than the same model in GGUF. Look for MLX in the model browser if you use a Mac.

## Prompts to try

These three prompts are ready to paste into a local LM Studio chat. Replace the bracketed parts with your own details.

1. **Explain code simply.** "Explain this function in plain words, line by line, as if I am a beginner. Then say what could break: [paste code]." Good for learning a codebase with a small local model.
2. **Summarise a document.** "Summarise this text in 5 bullet points. Keep each point under 20 words and do not add anything that is not in the text: [paste text]." Good for a quick private summary that never leaves your machine.
3. **Draft a reply.** "Draft a short, polite reply to this email. Keep it under 80 words and keep the tone professional: [paste email]." Good for everyday writing with no cloud involved.

## Pros and cons

**Pros:** free desktop app with no account needed, runs fully offline after download, chat with several models side by side, local OpenAI compatible server, MLX engine is fast on Apple Silicon.

**Cons:** proprietary app, not open source, and there is no Intel Mac build. Big models need a lot of memory, and small local models are weaker than frontier cloud models. Paid cloud plans start at $20 a month, and the terms forbid running the app as a service for third parties.

## Pricing

The LM Studio desktop app is free. The paid plans cover cloud compute and teams. Prices checked 6 December 2026.

- **Free, $0.** The desktop app, free for home and work use, no account needed. Includes the chat window, model browser, local server and CLI.
- **Bionic+, $20 a month.** The Bionic agent app with a $20 monthly credit for cloud compute, plus cloud credits that can also be used in the app. Pay as you go credits run about $0.13 to $3.00 per 1 million input tokens, depending on the model.
- **Pro, $100 a month.** Team administration, shared storage, a private model registry and more cloud credits, for teams that share models.
- **Enterprise, custom pricing.** Single sign on, support, security review and custom terms for larger organisations.

Pay as you go cloud credits are sold in blocks from $5 to $5,000, and prices differ by model: a small model like Qwen3 0.6B costs about $0.13 per million input tokens, while a large one like Kimi K2 Thinking costs about $3.00.

### Monthly subscription at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of LM Studio monthly subscriptions: Free 0 dollars, Bionic+ 20 dollars, Pro 100 dollars">
<title>LM Studio monthly subscriptions</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">Free</text>
<rect x="70" y="10" width="4" height="18" fill="#2563eb" />
<text x="80" y="22" font-size="14" fill="#0f1e3d">$0</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">Bionic+</text>
<rect x="70" y="50" width="60" height="18" fill="#2563eb" />
<text x="136" y="62" font-size="14" fill="#0f1e3d">$20</text>
<text x="0" y="102" font-size="14" fill="#0f1e3d">Pro</text>
<rect x="70" y="90" width="300" height="18" fill="#7c3aed" />
<text x="376" y="102" font-size="14" fill="#0f1e3d">$100</text>
<text x="0" y="170" font-size="12" fill="#64748b">Monthly subscription in US dollars, checked 6 December 2026. The desktop app is free.</text>
</svg>

## Responsible use

> **Note:** Local models are only as safe as the prompts you give them. A small open model will happily write misleading text or repeat a bias in your data. Check anything it produces before you publish it, and never use a local model to hide work that should be checked by a person.

Do not use LM Studio to generate spam, phishing text or misleading content, and do not feed it personal data about other people. Remember that a local model has no content filter by default, so it can produce harmful text if you ask for it. Keep the app updated, and remember the terms forbid running it as a service for third parties, so do not host it for other people.

## LM Studio vs alternatives

**Ollama** is the command line version of the same idea. It is free, open source and scriptable, with a local API on port 11434 and support for coding agents. Pick Ollama if you live in the terminal. Pick LM Studio if you want a graphical app with a chat window and a model browser.

**Jan** is another open source desktop app for local models, with a similar chat window and a local server. LM Studio has a larger model browser, MLX support on Mac and the Bionic agent. Jan is fully open source and lighter. Both are free, so the choice is about interface and features.

**Hugging Face** is where the models come from. LM Studio downloads models, many of which are hosted on Hugging Face, and Hugging Face also runs models in the cloud. Use Hugging Face to find and compare models, and LM Studio to run the ones you pick on your own machine.

### Compare at a glance

| | LM Studio | Ollama | Jan | Hugging Face |
|---|---|---|---|---|
| Free plan | Yes, desktop app free | Yes, local free forever | Yes, desktop app free | Yes, free tier |
| Paid plans from | $20 a month (Bionic+) | $20 a month (Cloud Pro) | None | $9 a month (PRO) |
| Best for | Desktop users, no terminal | Developers, scripts, agents | Open source desktop | Finding models |
| Interface | Desktop app with chat | Command line and API | Desktop app with chat | Web hub and API |
| Local server | Yes, localhost:1234 | Yes, localhost:11434 | Yes, localhost:1337 | Cloud inference |
| Cloud option | Yes, Bionic cloud | Yes, Ollama Cloud | No | Yes, Inference Endpoints |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: LM Studio in action

Two videos, both checked 6 December 2026:

- **LM Studio Tutorial, Run LLMs Locally (100% Free, Private and Offline)** (YouTube). A step by step tutorial: install, download a model, chat locally, use the local server and the MCP integration. [Watch on YouTube](https://www.youtube.com/watch?v=vsb-6I7y7Aw)
- **LM Studio Tutorial (Mac) in 2026** (YouTube). A Mac focused walkthrough: install on Apple Silicon, pick a model that fits, chat, and connect the local server to other apps. [Watch on YouTube](https://www.youtube.com/watch?v=EJRqjDezTWc)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, what it does, available models, hardware needs, supported computers, Bionic, using it with code, Ollama, privacy and Pro and Enterprise.

## Source

Facts and prices checked 6 December 2026 against LM Studio's official site and pricing page as reported by independent pricing guides dated November and December 2026. Re-check on the official site before publishing: https://lmstudio.ai
