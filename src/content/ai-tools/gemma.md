---
id: AIT-0250
title: Gemma
slug: gemma
description: "Gemma is Google's family of open-weight AI models for chat, coding and vision. Free to download, runs on one GPU, with sizes from 270M to 27B."
category: ai-coding-tools
subcategory: ""
topics: [open-weight models, chat, vision]
entities: [gemma, google]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: "Is Gemma free to use?"
    a: "Yes. Google publishes the Gemma 3 weights free to download under the Gemma Terms of Use. You pay only for the computer or cloud service you run them on."
  - q: "Is Gemma open source?"
    a: "Not in the strict sense. The weights are free to download, but they use Google's Gemma Terms of Use, not an OSI approved open-source license. Commercial use is permitted under those terms."
  - q: "Which Gemma size should I pick?"
    a: "Pick 4B for a laptop with 8 GB of memory. Pick 12B for a stronger answer on a 16 GB machine. Pick 27B only if you have 32 GB of memory or a GPU with 16 GB or more of VRAM."
  - q: "Does Gemma understand images?"
    a: "Yes, the 4B, 12B and 27B models take text and images as input. The 1B model is text only. Gemma reads a photo, a chart or a screenshot and answers questions about it."
  - q: "How long is Gemma's context window?"
    a: "The 4B, 12B and 27B models read up to 128,000 tokens. The 270M and 1B models read up to 32,000 tokens."
  - q: "Can I run Gemma on my laptop?"
    a: "Yes. The 4B model downloads as about 3.4 GB and runs on a laptop with 8 GB of memory. The 12B model needs about 16 GB, and the 27B model needs about 32 GB."
  - q: "How many languages does Gemma speak?"
    a: "Google says Gemma 3 supports more than 140 languages, including English, Spanish, French, German, Hindi, Arabic, Chinese and Japanese."
  - q: "Can I use Gemma in a commercial product?"
    a: "Yes. Commercial use is permitted under the Gemma Terms of Use, as long as you follow Google's Prohibited Use Policy and the other conditions in the terms."
  - q: "What is the difference between Gemma and Gemini?"
    a: "Gemini is Google's closed flagship model, available through Google's apps and API. Gemma is Google's open-weight family, with weights you download and run yourself."
  - q: "Does Gemma need an internet connection?"
    a: "No. Once you download the weights, Gemma runs fully offline on your own computer. You need the internet only to download the model the first time."
vendor: Google
officialUrl: https://ai.google.dev/gemma
pricing:
  free: true
platforms: [web, linux, macos, windows]
factsCheckedOn: 2026-12-06
alternatives: [llama, deepseek, qwen]
kind: tool
---

## Summary

Gemma is Google's family of open-weight AI models. You download the weights free and run them on your own computer for chat, coding and image questions. Sizes run from a tiny 270M model to the strong 27B model, and the 4B model is the sweet spot for most laptops.

## Key facts

| | |
|---|---|
| What it does | Open-weight AI models for chat, coding and vision |
| Vendor | Google |
| Free plan | Yes, weights are free to download |
| Paid plans from | No paid plan; you pay only for your own hardware or hosting |
| Current models | Gemma 3, released 12 March 2025, sizes 270M to 27B |
| Platforms | Web, Linux, macOS, Windows |
| Official site | https://ai.google.dev/gemma |
| Facts checked on | 6 December 2026 |

## What is Gemma?

Gemma is Google's family of lightweight, open-weight AI models. Google builds them from the same research that powers Gemini, then publishes the weights so anyone can download and run them. You get a capable assistant on your own machine, with no account, no per-message bill and no data sent to Google.

The current generation is Gemma 3, released on 12 March 2025. It comes in five sizes: 270M, 1B, 4B, 12B and 27B. The 4B, 12B and 27B models read text and images, with a 128,000 token context window. The 1B model is text only with a 32,000 token window, and the 270M model is a tiny model for constrained devices, also with a 32,000 token window.

Gemma is open-weight, not open source in the strict sense. The weights are free to download under Google's Gemma Terms of Use, which permit commercial use but require you to follow Google's Prohibited Use Policy. One web page claims Gemma 3 moved to the Apache 2.0 license in August 2026, but that page lists model sizes that do not exist, and Google's own terms page still shows the Gemma Terms of Use, so this page follows Google's terms.

> **Tip:** Start with Gemma 3 4B. It is the smallest model that sees images, it downloads as about 3.4 GB, and it runs well on a laptop with 8 GB of memory.

## Features

1. **Downloadable weights.** The model files are free to download from Google AI for Developers and Hugging Face. You run them on hardware you control.
2. **Vision built in.** The 4B, 12B and 27B models take images as input. Ask about a photo, a chart or a screenshot and get an answer in plain words.
3. **128,000 token context.** The three larger models read up to 128,000 tokens, enough for long reports, big code files and long conversations.
4. **Five sizes for five budgets.** From 270M to 27B, you pick the model that fits your hardware instead of paying for power you cannot run.
5. **More than 140 languages.** Google says Gemma 3 supports over 140 languages, so it works for users far beyond English.
6. **Function calling and structured output.** Gemma 3 can call tools and return structured data, which makes it usable as the brain of a small agent or app.

## Use cases

1. **A private laptop assistant.** A student runs Gemma 3 4B on a laptop for study help, with no account and no data leaving the machine.
2. **Explaining a chart.** A teacher uploads a graph and asks Gemma to explain it in simple words for a class.
3. **Coding help offline.** A developer runs Gemma in their editor for code completion and explanations, with no code sent to a vendor.
4. **Reading long documents.** A researcher feeds a long report into the 128,000 token window and asks questions across the whole text.
5. **A multilingual helper.** A small business answers customer questions in several languages using one local model.
6. **Building a product on open weights.** A startup ships an app powered by Gemma through a cloud host, avoiding per-token API lock-in.
7. **Edge and embedded work.** A developer runs the tiny 270M model on a constrained device where a big model cannot fit.
8. **Learning how AI models work.** A learner studies, measures and fine-tunes a real model locally, which closed models do not allow.

## Best for

1. **Laptop users.** The 4B model runs well on an ordinary laptop, which larger open models cannot do.
2. **Privacy-first users.** Your prompts stay on your own hardware. Nothing is sent to Google when you run the weights locally.
3. **Developers building products.** Open weights mean no API rate limits from Google and no vendor deciding your pricing.
4. **Beginners in local AI.** Gemma is the friendliest first open model: small downloads, simple setup, clear size choices.

## How to use Gemma

1. **Install Ollama.** Download Ollama from ollama.com. It is free and runs on Windows, macOS and Linux. It downloads models, runs them and offers a local API.
2. **Pick a size.** For a laptop with 8 GB of memory, pick 4B. For 16 GB, pick 12B. For 32 GB or a strong GPU, pick 27B.
3. **Download the model.** In a terminal, run `ollama run gemma3:4b`. The download is about 3.4 GB. For 12B, run `ollama run gemma3:12b`. For 27B, run `ollama run gemma3:27b`.
4. **Chat with it.** Once the download finishes, Ollama opens a chat in the same terminal. Type a question. To test vision, attach an image in a chat app that supports it, such as Open WebUI.
5. **Use the local API.** Ollama serves an API at `http://localhost:11434`. Point your app at it with a normal HTTP request, and your app talks to Gemma without any cloud account.

## How to get the best results

1. **Use the recommended sampler.** Google recommends a temperature of 1.0, top-k 64, top-p 0.95 and no repetition penalty. Ollama and llama.cpp handle this for you, but hand-built prompts should follow it.
2. **Raise the context for long inputs.** Ollama's default context is short. Set `num_ctx` in a Modelfile to 32768 or more when you work with long documents, or long chats will forget earlier messages.
3. **Add the beginning token only once.** Gemma's chat template adds a beginning-of-sequence token. If your client adds one too, you get two, and the output gets worse. Use a client that handles the template for you.
4. **Give it the image and the question together.** For vision tasks, upload the image and ask a specific question about it, such as "What does this chart show?" instead of "Describe this".
5. **Use tools for current facts.** Gemma's knowledge has a cutoff date. For news, prices or anything recent, connect a search tool or paste fresh text.

## Prompts to try

These three prompts are ready to paste. Replace the bracketed parts with your own details.

1. **Explain a chart.** "Look at this chart and explain what it shows in three short sentences, in plain words, for someone who has never seen it." Good for testing vision. Attach a chart image with the prompt.
2. **Summarise a document.** "Read this text and give me a 5 bullet summary. Each bullet must be one sentence: [paste text]." Good for testing the long context window.
3. **Fix my code.** "This Python code gives an error. Explain the bug in plain words and show the fixed code: [paste code]." Good for coding help on a local model.

## Pros and cons

**Pros:** weights are free to download, runs on a normal laptop, vision built in from 4B up, 128,000 token context, more than 140 languages, commercial use permitted, fully offline after download.

**Cons:** the license is not a standard open-source license, with a prohibited-use policy to follow. The 1B model is text only. Coding scores are weaker than larger open models, with LiveCodeBench around 24.6 for the 12B model in independent reads. The full 128,000 token window needs a lot of memory, about 4.3 GB of cache alone, so it is effectively a 24 GB machine feature.

## Pricing

Gemma has no price. The weights are free to download under the Gemma Terms of Use, and there is no paid plan from Google. Your costs are the hardware you run it on, or the cloud host you choose.

- **Download, $0.** Gemma 3 weights on Google AI for Developers and Hugging Face, under the Gemma Terms of Use.
- **Run locally, $0 plus hardware.** The 4B model runs on a laptop with 8 GB of memory. The 27B model needs about 32 GB of memory or a GPU with 16 GB or more of VRAM.
- **Hosted inference, varies.** Cloud providers charge per token. Google AI Studio and Vertex AI also host Gemma, with their own pricing. Check the host's price page before you commit.

Commercial use is permitted under the Gemma Terms of Use, as long as you follow Google's Prohibited Use Policy and the other conditions in the terms.

### Context window at a glance

<svg width="100%" height="220" viewBox="0 0 480 220" role="img" aria-label="Bar chart of Gemma 3 context windows in tokens: 270M 32 thousand, 1B 32 thousand, 4B 128 thousand, 12B 128 thousand, 27B 128 thousand">
<title>Gemma 3 context windows</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">Gemma 3 270M</text>
<rect x="130" y="10" width="75" height="18" fill="#2563eb" />
<text x="211" y="22" font-size="14" fill="#0f1e3d">32K</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">Gemma 3 1B</text>
<rect x="130" y="50" width="75" height="18" fill="#2563eb" />
<text x="211" y="62" font-size="14" fill="#0f1e3d">32K</text>
<text x="0" y="102" font-size="14" fill="#0f1e3d">Gemma 3 4B</text>
<rect x="130" y="90" width="300" height="18" fill="#2563eb" />
<text x="436" y="102" font-size="14" fill="#0f1e3d">128K</text>
<text x="0" y="142" font-size="14" fill="#0f1e3d">Gemma 3 12B</text>
<rect x="130" y="130" width="300" height="18" fill="#2563eb" />
<text x="436" y="142" font-size="14" fill="#0f1e3d">128K</text>
<text x="0" y="182" font-size="14" fill="#0f1e3d">Gemma 3 27B</text>
<rect x="130" y="170" width="300" height="18" fill="#7c3aed" />
<text x="436" y="182" font-size="14" fill="#0f1e3d">128K</text>
<text x="0" y="210" font-size="12" fill="#64748b">Context window in tokens, checked 6 December 2026.</text>
</svg>

## Responsible use

> **Note:** Gemma runs on your hardware, so you are responsible for what it produces. Do not use it to generate misleading content, spam or harmful instructions, and check its output before publishing, especially facts, quotes and numbers.

The Gemma Terms of Use include a Prohibited Use Policy. Do not use the models for illegal activity, deception or harm. The models can be confidently wrong, so verify anything that matters. If you ship a product on Gemma, follow the terms on attribution and prohibited uses.

## Gemma vs alternatives

**Llama** is Meta's open-weight family. Its top models are stronger than Gemma's, and Scout's 10 million token window is far longer. But Llama 4 needs a workstation, while Gemma 4B runs on a laptop, so Gemma is the better first local model.

**DeepSeek** is the closest open-weight rival. Its V4 models are open under Apache 2.0, a simpler license than Gemma's terms, and DeepSeek is often stronger at coding. Gemma wins on ease of use, with small downloads and vision built in from 4B up.

**Qwen** is Alibaba's open-weight family. It is also easy to run locally and strong at coding, with a large model catalogue. Gemma wins on vision at small sizes and on Google's documentation, while Qwen offers more model choices.

### Compare at a glance

| | Gemma | Llama | DeepSeek | Qwen |
|---|---|---|---|---|
| What it is | Open-weight model family | Open-weight model family | Open-weight model family | Open-weight model family |
| Free plan | Yes, weights free | Yes, weights free | Yes, weights free | Yes, weights free |
| Paid plans from | No paid plan | No paid plan | No paid plan | No paid plan |
| Best for | Running on a laptop | Long documents, private chat | Coding, research | Coding, model choice |
| Smallest useful size | 4B, about 3.4 GB | 3B, about 2 GB | 8B distill, about 5 GB | 4B, about 2.5 GB |
| Longest context | 128K tokens | 10M tokens (Scout) | 1M tokens | 128K tokens |
| License | Gemma Terms of Use | Llama 4 Community License | Apache 2.0 | Apache 2.0 |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: Gemma in action

Two videos, both checked 6 December 2026:

- **Install Ollama with GUI on Windows: Run LLMs Locally for Free** (YouTube). A step-by-step install of Ollama on Windows, the same setup you use to run Gemma 3 locally. [Watch on YouTube](https://www.youtube.com/watch?v=Q7c8S1hHeRw)
- **No Cloud. No Internet. No Problem. Two Commands for Local LLM on Jetson Orin Nano** (YouTube, TopTechBoy). Runs Gemma 3 1B on a small Jetson board with two commands, a good demo of how light Gemma is. [Watch on YouTube](https://www.youtube.com/watch?v=QniCkNPsfRU)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, the license, which size to pick, image input, context length, running on a laptop, languages, commercial use, Gemini and offline use.

## Source

Facts checked 6 December 2026 against Google's Gemma pages and model cards, as reported by independent roundups dated October and November 2026. Re-check on the official site before publishing: https://ai.google.dev/gemma
