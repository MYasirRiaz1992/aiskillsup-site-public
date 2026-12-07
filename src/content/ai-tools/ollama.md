---
id: AIT-0242
title: Ollama
slug: ollama
description: "Ollama is a free open source tool for running large language models on your own computer, with an OpenAI compatible API. Cloud plans from $20 a month."
category: ai-coding-tools
topics: [local-llm, llm, api]
entities: [ollama]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: Is Ollama free?
    a: "Yes. The local runtime is free and open source under the MIT licence, with unlimited use on your own hardware and no account needed. Ollama Cloud is a separate paid service for models too big for your machine."
  - q: How do I run a model with Ollama?
    a: "Install Ollama, then run ollama run gemma4 in a terminal. Ollama downloads the model once, then you chat with it on your own computer, offline and free. Use ollama pull to download without starting a chat."
  - q: What models can Ollama run?
    a: "Open weight models such as Llama, Qwen, Gemma, Mistral, DeepSeek-R1 and gpt-oss. Small models start around 2 GB, like llama3.2:3b, while gpt-oss:20b is a 14 GB download that needs about 16 GB of memory."
  - q: Does Ollama send my prompts to the cloud?
    a: "No. Ollama runs locally, and its FAQ states that it does not see your prompts or data when you run locally. Internet is only needed once, to download the model."
  - q: How much does Ollama Cloud cost?
    a: "Pay as you go costs $0 a month and bills per token. Pro costs $20 a month, or $200 a year, and includes $60 of monthly usage credits. Max costs $100 a month for $300 of credits, and Team costs $500 a month for $1,000 of shared credits."
  - q: What is ollama launch?
    a: "A command added in January 2026 that sets up a coding agent against a local model. Running ollama launch claude configures Claude Code, prompts you to pick a model, and you are in."
  - q: Can Ollama work with Claude Code?
    a: "Yes. Since version 0.14.0 in January 2026, Ollama exposes a native Anthropic style /v1/messages endpoint, so Anthropic native tools such as Claude Code can talk to a local model directly."
  - q: What hardware do I need for Ollama?
    a: "A model quantized to 4 bits needs roughly 0.5 to 0.7 GB of memory per billion parameters, plus overhead. An 8 GB laptop runs 3 to 8 billion parameter models. Bigger models need more RAM or a GPU."
  - q: What is the Ollama API?
    a: "Ollama serves a local API at localhost port 11434, including an OpenAI compatible endpoint. Most apps built for the OpenAI API work with a one line change to the base URL."
  - q: What is the difference between Ollama and LM Studio?
    a: "Ollama is a command line tool and server, best for developers and scripts. LM Studio is a desktop app with a chat window and a model browser, best for people who want no terminal. Both run the same open models locally."
vendor: Ollama
officialUrl: https://ollama.com
pricing:
  free: true
  from: 20
  currency: USD
platforms: [macos, windows, linux]
factsCheckedOn: 2026-12-06
alternatives: [lm-studio, hugging-face, llama-cpp]
kind: tool
---

## Summary

Ollama is a free open source tool for running large language models on your own computer. One command downloads a model and starts a chat, and a local API lets your own apps call it. Your prompts never leave your machine, and there is no per-token bill for local use.

## Key facts

| | |
|---|---|
| What it does | Downloads and runs open weight LLMs locally, with a local API server |
| Vendor | Ollama |
| Free plan | Yes, local runtime free and open source, MIT licence, unlimited use |
| Paid plans from | $20 a month (Ollama Cloud Pro) |
| Local API | localhost:11434, OpenAI and Anthropic compatible |
| Platforms | macOS, Windows, Linux |
| Official site | https://ollama.com |
| Facts checked on | 6 December 2026 |

## What is Ollama?

Ollama is the simplest way to run a large language model on hardware you already own. You install one program, type `ollama run gemma4`, and you are chatting with an AI that lives on your disk. The model file downloads once, inference happens on your own CPU or GPU, and nothing is sent to a server. When the download finishes, you can unplug the internet and keep chatting.

Under the surface, Ollama is a friendly layer over fast C++ runtimes, mainly llama.cpp, with Apple's MLX framework on Apple Silicon since the June 2026 release. It handles the hard parts: finding the model, picking the right quantization, loading it into memory, and serving it through an API. Models are stored as content-addressed files, each layer hashed, so a download is verifiable.

Ollama is also a backend, not just a chat app. It starts a local server on port 11434 with an OpenAI compatible API, so tools you already use can point at it instead of a cloud API. In January 2026, version 0.14.0 added a native Anthropic style `/v1/messages` endpoint, so Claude Code can talk to a local model directly, and `ollama launch` sets up a coding agent against a local model in one command.

Ollama is not a model maker. It does not train models or host them for you. It runs open weight models that other people publish, and for models too big for your machine there is Ollama Cloud, a paid hosted service that uses the same commands.

> **Tip:** Start with a small model. A 3 billion parameter model like llama3.2:3b is a 2 GB download and runs on an ordinary laptop. It will feel fast and teach you the workflow, and you can move to bigger models once you know your hardware limits.

## Features

1. **One command models.** `ollama pull` downloads a model, `ollama run` starts a chat, `ollama list` shows what you have, `ollama rm` frees disk space.
2. **Local API server.** A REST API on localhost:11434, with OpenAI compatible chat completions and an Anthropic compatible messages endpoint, plus official libraries for Python and JavaScript.
3. **Quantization handled for you.** Models ship in 4, 5, 8 and 16 bit versions, so a large model fits in limited memory with a small quality trade-off.
4. **Custom models with Modelfiles.** Write a short Modelfile to set a system prompt, temperature and base model, then build your own named model from it.
5. **Coding agent support.** `ollama launch` configures Claude Code, Codex CLI or OpenCode against a local model, turning Ollama into the backend for agentic tools.
6. **Ollama Cloud.** The same commands run bigger models on Ollama's servers, tagged `-cloud`, with context windows up to 1 million tokens and per-token billing.

## Use cases

1. **Private chat.** A developer chats with a local model about code they cannot upload to a cloud service.
2. **Offline work.** A traveller uses a downloaded model on a plane, with no internet at all.
3. **Coding help without a subscription.** A student runs a coding model locally and asks it to explain and fix code, for free.
4. **App development.** A developer points an app at localhost:11434 and tests it against a local model before paying for a cloud API.
5. **Embedding and search.** A team generates embeddings locally to search their own documents without sending them anywhere.
6. **Trying many models.** A researcher pulls five small models and compares their answers on the same prompts, on one machine.
7. **Big models in the cloud.** A user runs gpt-oss:120b through Ollama Cloud when the model will not fit on their GPU, with the same CLI.
8. **Custom assistant.** A support team builds a Modelfile with their tone and rules, and ships a named model the whole team can run.

## Best for

1. **Developers.** A command line tool and a local API that drops into existing code with a one line change.
2. **Privacy conscious users.** Prompts and data stay on your machine, with no account needed for local use.
3. **High volume repetitive work.** No per-token bill locally, so a job that runs a thousand prompts a day costs nothing after the hardware.
4. **Agent builders.** The Anthropic compatible endpoint and `ollama launch` make it the local backend for Claude Code and other coding agents.

## How to use Ollama

1. **Install it.** On macOS or Linux, run the official install script from ollama.com. On Windows, download the installer. macOS needs Big Sur 11 or later.
2. **Pull a model.** Run `ollama pull gemma4` in a terminal. The download is a few gigabytes for a small model, so give it a minute.
3. **Start a chat.** Run `ollama run gemma4` and type your question. Type `/bye` to leave, or `/help` to see in-session commands.
4. **Call the API.** Ollama serves on localhost:11434. Send a POST to `/api/chat` or use the OpenAI compatible endpoint, and point your app at `http://localhost:11434/v1`.
5. **Manage your models.** Use `ollama ls` to see installed models, `ollama ps` to see what is loaded, and `ollama rm <model>` to free disk space when a model is too big to keep.

## How to get the best results

1. **Match the model to your memory.** A 4 bit model needs roughly 0.5 to 0.7 GB per billion parameters. If a model is slow or crashes, drop to a smaller size or a lower quantization.
2. **Raise the context window when needed.** The default is 4,096 tokens. If the model forgets long documents, raise it with the OLLAMA_CONTEXT_LENGTH setting, if you have the memory.
3. **Write a Modelfile for repeat work.** Put your system prompt and settings in a Modelfile once, then every chat with that model starts the same way.
4. **Use the GPU when you have one.** Ollama uses NVIDIA cards with compute capability 5.0 or newer, AMD cards through ROCm, and Apple Silicon through Metal. CPU only is much slower.
5. **Keep local and cloud separate in your head.** Local models are free and private. Cloud models cost per token and send prompts to Ollama's servers. Use local first, and cloud only for models that will not fit.

## Prompts to try

These three prompts are ready to paste into a local Ollama chat. Replace the bracketed parts with your own details.

1. **Explain code simply.** "Explain this function in plain words, line by line, as if I am a beginner. Then say what could break: [paste code]." Good for learning a codebase with a small local model.
2. **Summarise a document.** "Summarise this text in 5 bullet points. Keep each point under 20 words and do not add anything that is not in the text: [paste text]." Good for a quick private summary that never leaves your machine.
3. **Draft a reply.** "Draft a short, polite reply to this email. Keep it under 80 words and keep the tone professional: [paste email]." Good for everyday writing with no cloud involved.

## Pros and cons

**Pros:** free and open source with no per-token bill locally, runs fully offline after download, one command to start, OpenAI and Anthropic compatible API, works as the backend for coding agents like Claude Code.

**Cons:** you need your own hardware, and big models need a lot of memory. Small local models are weaker than frontier cloud models at reasoning and coding. Cloud models cost per token, allow only 3 concurrent requests on Pay as you go and Pro, and do not support structured outputs.

## Pricing

Ollama has two sides: the local runtime is free, and Ollama Cloud is paid. Prices checked 6 December 2026.

- **Local, $0.** Free forever, MIT licence, unlimited use on your own hardware, no account required, no per-token charge.
- **Pay as you go, $0 a month.** Cloud access with no subscription. You buy usage credits and pay per token for every cloud model. Allows 3 concurrent requests.
- **Pro, $20 a month.** Or $200 a year billed upfront, about $16.67 a month. Includes $60 of monthly usage credits, larger Pro models, and 3 concurrent requests. Fast mode is coming soon.
- **Max, $100 a month.** Includes $300 of monthly usage credits, early access to the newest models, and 10 concurrent requests.
- **Team, $500 a month.** Early access. Unlimited users, $1,000 of shared monthly credits, centralised billing, and 10 concurrent requests.
- **Enterprise, custom pricing.** Model access controls, cost budgets for users and API keys, private Slack support and custom security questionnaires.

Cloud pricing changed on 31 August 2026 from time based limits to per-token billing. Rates run from $0.07 per million input tokens and $0.30 output on gpt-oss:20b, up to $3.00 and $15.00 on kimi-k3.

### Monthly cloud subscription at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of Ollama Cloud monthly subscriptions: Pay as you go 0 dollars, Pro 20 dollars, Max 100 dollars, Team 500 dollars">
<title>Ollama Cloud monthly subscriptions</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">PAYG</text>
<rect x="70" y="10" width="4" height="18" fill="#2563eb" />
<text x="80" y="22" font-size="14" fill="#0f1e3d">$0</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">Pro</text>
<rect x="70" y="50" width="12" height="18" fill="#2563eb" />
<text x="88" y="62" font-size="14" fill="#0f1e3d">$20</text>
<text x="0" y="102" font-size="14" fill="#0f1e3d">Max</text>
<rect x="70" y="90" width="60" height="18" fill="#2563eb" />
<text x="136" y="102" font-size="14" fill="#0f1e3d">$100</text>
<text x="0" y="142" font-size="14" fill="#0f1e3d">Team</text>
<rect x="70" y="130" width="300" height="18" fill="#7c3aed" />
<text x="376" y="142" font-size="14" fill="#0f1e3d">$500</text>
<text x="0" y="170" font-size="12" fill="#64748b">Monthly subscription in US dollars, checked 6 December 2026. Local use is free.</text>
</svg>

## Responsible use

> **Note:** Local models are only as safe as the prompts you give them. A small open model will happily write misleading text or repeat a bias in your data. Check anything it produces before you publish it, and never use a local model to hide work that should be checked by a person.

Do not use Ollama to generate spam, phishing text or misleading content, and do not feed it personal data about other people. Remember that a local model has no content filter by default, so it can produce harmful text if you ask for it. Keep your models and your Ollama install updated, and if you use Ollama Cloud, treat your API key like a password.

## Ollama vs alternatives

**LM Studio** is the desktop version of the same idea. It has a chat window, a model browser and a local server at localhost:1234, and you never touch a terminal. Pick LM Studio if you want a graphical app. Pick Ollama if you live in the terminal, want a scriptable server, or need the Anthropic endpoint for Claude Code.

**Hugging Face** is where the models come from. Ollama downloads open models, many of which are hosted on Hugging Face, and Hugging Face also runs models in the cloud. Use Hugging Face to find and compare models, and Ollama to run the ones you pick on your own machine.

**llama.cpp** is the engine under Ollama. It gives you maximum control: compile flags, exact quantization, custom builds and embedding support. Ollama trades that control for convenience. Pick llama.cpp when a specific build flag matters, and Ollama when you just want a model running in a minute.

### Compare at a glance

| | Ollama | LM Studio | Hugging Face | llama.cpp |
|---|---|---|---|---|
| Free plan | Yes, local free forever | Yes, desktop app free | Yes, free tier | Yes, open source |
| Paid plans from | $20 a month (Cloud Pro) | $20 a month (Bionic+) | $9 a month (PRO) | None |
| Best for | Developers, scripts, agents | Desktop users, no terminal | Finding models | Maximum control |
| Interface | Command line and API | Desktop app with chat | Web hub and API | Command line, compile it |
| Local API | Yes, localhost:11434 | Yes, localhost:1234 | Cloud inference | No server by default |
| Cloud option | Yes, Ollama Cloud | Yes, Bionic cloud | Yes, Inference Endpoints | No |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: Ollama in action

Two videos, both checked 6 December 2026:

- **Learn Ollama in 10 Minutes, Run LLMs Locally for FREE** (YouTube). A fast complete tutorial: install, pull a model, chat, use the CLI and the Python library, and try Ollama Cloud. [Watch on YouTube](https://www.youtube.com/watch?v=AGAETsxjg0o)
- **Your Own AI Assistant Without the Cloud, Here's How** (YouTube). A step by step guide to installing Ollama, running models like LLaMA 2, using the HTTP API and creating custom models. [Watch on YouTube](https://www.youtube.com/watch?v=pWkyAPMvRfU)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, running a model, available models, privacy, Ollama Cloud pricing, ollama launch, Claude Code, hardware needs, the API and LM Studio.

## Source

Facts and prices checked 6 December 2026 against Ollama's official site and pricing page as reported by independent pricing guides dated November and December 2026. Re-check on the official site before publishing: https://ollama.com
