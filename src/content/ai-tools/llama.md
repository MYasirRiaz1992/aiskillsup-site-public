---
id: AIT-0249
title: Llama
slug: llama
description: "Llama is Meta's family of open-weight AI models for chat, coding and research. Download the weights free and run them on your own computer."
category: ai-coding-tools
subcategory: ""
topics: [open-weight models, chat, coding]
entities: [llama, meta]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: "Is Llama free to use?"
    a: "Yes. Meta publishes the Llama 4 weights free to download under the Llama 4 Community License. You pay only for the computer or cloud service you run them on."
  - q: "What is the difference between Llama 4 Scout and Maverick?"
    a: "Scout is the long-context model with a 10 million token window and 109 billion total parameters. Maverick is the stronger general model with 400 billion total parameters and a 1 million token window."
  - q: "Can I run Llama on my own computer?"
    a: "Scout needs about 96 GB of memory in its standard 4-bit form, so it suits a workstation or a high-end Mac. Smaller Llama models such as Llama 3.2 3B run on an ordinary laptop."
  - q: "Is Llama open source?"
    a: "Not in the strict sense. The weights are free to download, but they use Meta's custom Llama 4 Community License, not an OSI approved open-source license. It adds attribution, acceptable-use and naming conditions."
  - q: "What is the 700 million user rule in the Llama license?"
    a: "If your product or service has more than 700 million monthly active users, you need a separate license from Meta before using Llama 4. Ordinary apps and companies are far below that line."
  - q: "Does Llama understand images?"
    a: "Yes. Llama 4 is natively multimodal. It takes text and images as input and produces text or code. It does not generate images."
  - q: "How many languages does Llama support?"
    a: "Meta lists 12 officially supported languages for Llama 4, including English, Spanish, French, German, Portuguese, Hindi, Italian, Arabic, Thai, Indonesian, Vietnamese and Chinese."
  - q: "What happened to Llama 4 Behemoth?"
    a: "Behemoth was the largest Llama 4 model, with about 2 trillion total parameters. Meta used it as an internal teacher model and never released its weights."
  - q: "Is Llama still Meta's main model in 2026?"
    a: "Meta's own assistant moved to the closed Muse Spark model in April 2026, and Meta released the open Muse Glimmer model in August 2026. Llama 4 weights remain available and widely hosted."
  - q: "Can I fine-tune Llama?"
    a: "Yes. You can fine-tune the released weights with standard tools, as long as you follow the Llama 4 Community License, including its acceptable-use rules."
vendor: Meta
officialUrl: https://www.llama.com
pricing:
  free: true
platforms: [web, linux, macos, windows]
factsCheckedOn: 2026-12-06
alternatives: [deepseek, gemma, hugging-face]
kind: tool
---

## Summary

Llama is Meta's family of open-weight AI models. You download the model weights free, run them on your own computer or server, and use them for chat, coding, research and building apps. The current generation is Llama 4, with Scout for very long documents and Maverick for stronger general work.

## Key facts

| | |
|---|---|
| What it does | Open-weight AI models for chat, coding, vision and research |
| Vendor | Meta |
| Free plan | Yes, weights are free to download |
| Paid plans from | No paid plan; you pay only for your own hardware or hosting |
| Current models | Llama 4 Scout and Llama 4 Maverick, released 5 April 2025 |
| Platforms | Web, Linux, macOS, Windows |
| Official site | https://www.llama.com |
| Facts checked on | 6 December 2026 |

## What is Llama?

Llama is Meta's line of large language models with downloadable weights. Instead of paying per message to a chatbot company, you download the model files and run them yourself, on your own computer, on a server, or through a cloud host. Your prompts stay on hardware you control, which matters for private data and for apps that must work offline.

The current generation is Llama 4, released on 5 April 2025. It was Meta's first natively multimodal generation, which means it reads text and images together, and it uses a mixture-of-experts design, where only a small part of the model works on each token. Two models shipped as open weights: Scout and Maverick. A third, Behemoth, was used only inside Meta as a teacher model and never released.

Llama 4 is open-weight, not open source in the strict sense. The weights are free to download, but they sit under Meta's custom Llama 4 Community License, which adds attribution, acceptable-use, naming and redistribution conditions, plus a separate license requirement above 700 million monthly users.

One change to know about: Meta's own assistant moved to the closed Muse Spark model in April 2026, and Meta released the open Muse Glimmer model in August 2026. Llama 4 weights remain available on llama.com and Hugging Face, and many cloud providers still host them.

> **Tip:** If you are new to local models, start with a small Llama 3.2 model, not Llama 4. A 3B model runs on an ordinary laptop and teaches you the whole workflow, while Scout needs a workstation.

## Features

1. **Downloadable weights.** The model files are free to download from llama.com and Hugging Face. You own the deployment, and there is no per-message bill from Meta.
2. **Natively multimodal input.** Llama 4 reads text and images together, so you can ask questions about a photo, a chart or a screenshot, not just about text.
3. **Very long context.** Scout reads up to 10 million tokens in one prompt, the largest context window Meta has published. Maverick reads up to 1 million tokens.
4. **Mixture-of-experts design.** Only 17 billion parameters activate per token, so the models run faster than their total size suggests. Scout has 109 billion total parameters across 16 experts; Maverick has 400 billion across 128 experts.
5. **Multilingual support.** Meta lists 12 officially supported languages, including English, Spanish, French, German, Hindi, Arabic and Chinese.
6. **Tool use and function calling.** Llama 4 models can call tools and functions, which makes them usable as the brain of an agent that searches, fetches data or runs code.

## Use cases

1. **A private local chatbot.** A person runs Llama on their own computer so chats never leave the house, useful for journals, health notes and personal planning.
2. **Coding help without a subscription.** A developer runs a local model in their editor for code completion and explanations, with no monthly fee and no code sent to a vendor.
3. **Reading very long documents.** A lawyer feeds a whole case file into Scout's 10 million token window and asks questions across the full text.
4. **Building a product on open weights.** A startup ships an app powered by Llama through a cloud host, avoiding per-token API lock-in.
5. **Research on model behaviour.** A researcher studies, fine-tunes and measures an open model, which is impossible with a closed API-only model.
6. **Offline work.** A field team runs a model on a laptop with no internet, for example on a ship, in a remote clinic or at a conference with bad wifi.
7. **Image understanding.** A teacher uploads a diagram and asks the model to explain it in simple words for a class.
8. **Multilingual support.** A small business answers customer questions in several languages using one local model instead of many paid services.

## Best for

1. **Privacy-first users.** Your prompts stay on your own hardware. Nothing is sent to Meta when you run the weights locally.
2. **Developers building products.** Open weights mean no API rate limits from Meta and no vendor deciding your pricing.
3. **Researchers and students.** The weights are free to study, measure and fine-tune, which closed models do not allow.
4. **Teams with long documents.** Scout's 10 million token window suits legal, medical and research work where the whole file matters.

## How to use Llama

1. **Pick a model for your hardware.** Scout needs about 96 GB of memory in 4-bit form. For a normal laptop, pick Llama 3.2 3B instead. Check your free RAM before downloading anything.
2. **Install a runner.** Install Ollama from ollama.com. It is free and runs on Windows, macOS and Linux. LM Studio is a friendly alternative with a graphical interface.
3. **Download the model.** In a terminal, run `ollama run llama4:scout`. The download is about 67 GB, so it takes a while. For Maverick, run `ollama run llama4:maverick`, which downloads about 245 GB.
4. **Chat with it.** Once the download finishes, Ollama opens a chat in the same terminal. Type a question and get an answer. Try an image question too, since Llama 4 sees images.
5. **Use the local API.** Ollama serves an API at `http://localhost:11434`. Point your app at it with a normal HTTP request, and your app talks to the model without any cloud account.

## How to get the best results

1. **Match the model to the job.** Use Maverick for hard reasoning and Scout for very long documents. A small Llama 3.2 model is better than a big model you cannot fit in memory.
2. **Give it the full context.** Scout's long window is its main strength. Paste the whole document, not a summary, when you need answers grounded in that document.
3. **Set a clear system prompt.** Tell the model its role in one or two sentences, for example "You are a careful editor. Flag every claim you cannot verify." It follows instructions better than it guesses intent.
4. **Use tools for current facts.** Llama 4's knowledge stops at August 2024. For news, prices or anything after that date, connect a search tool or paste fresh text.
5. **Test recall on your own data.** A 10 million token window is a published maximum, not a promise of perfect recall. Test with your own long documents before you depend on it.

## Prompts to try

These three prompts are ready to paste. Replace the bracketed parts with your own details.

1. **Summarise a long document.** "Read this document and give me a 10 bullet summary. For each bullet, quote the sentence it comes from: [paste document]." Good for testing Scout's long context.
2. **Explain code.** "Explain what this Python function does, line by line, in plain words. Then list two ways it could break: [paste code]." Good for learning a codebase.
3. **Describe an image.** "Look at this image and describe it in detail. List every object you can see and say what the scene is about." Good for testing multimodal input. Attach an image with the prompt.

## Pros and cons

**Pros:** weights are free to download, no per-message cost, your data stays on your own hardware, very long context on Scout, multimodal input, fine-tuning allowed, wide cloud support.

**Cons:** Scout needs about 96 GB of memory, so most people cannot run the current models at home. The license is not a standard open-source license, with a 700 million user threshold and naming rules. Knowledge stops at August 2024. Meta's own assistant has moved on to newer models, so Llama 4 gets less attention than it did at launch. Maverick scores 43.4 on LiveCodeBench in Meta's own figures, well behind newer open models for coding.

## Pricing

Llama has no price. The weights are free to download under the Llama 4 Community License, and there is no paid plan from Meta. Your costs are the hardware you run it on, or the cloud host you choose.

- **Download, $0.** Scout and Maverick weights on llama.com and Hugging Face, under the Llama 4 Community License.
- **Run locally, $0 plus hardware.** A laptop runs small Llama 3.2 models free. Scout needs a workstation with about 96 GB of memory.
- **Hosted inference, varies.** Cloud providers charge per token. Meta's own estimate for Maverick is about $0.19 per million tokens blended, at a 3 to 1 input to output ratio. Check the host's price page before you commit.

Commercial use is allowed under the license, with conditions. Above 700 million monthly active users you need a separate license from Meta.

### Download size at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of Llama model download sizes in gigabytes: Llama 3.2 3B 2 GB, Llama 3.3 70B 40 GB, Llama 4 Scout 67 GB, Llama 4 Maverick 245 GB">
<title>Llama download sizes</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">Llama 3.2 3B</text>
<rect x="130" y="10" width="4" height="18" fill="#2563eb" />
<text x="140" y="22" font-size="14" fill="#0f1e3d">2 GB</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">Llama 3.3 70B</text>
<rect x="130" y="50" width="48" height="18" fill="#2563eb" />
<text x="184" y="62" font-size="14" fill="#0f1e3d">40 GB</text>
<text x="0" y="102" font-size="14" fill="#0f1e3d">Llama 4 Scout</text>
<rect x="130" y="90" width="80" height="18" fill="#2563eb" />
<text x="216" y="102" font-size="14" fill="#0f1e3d">67 GB</text>
<text x="0" y="142" font-size="14" fill="#0f1e3d">Llama 4 Maverick</text>
<rect x="130" y="130" width="294" height="18" fill="#7c3aed" />
<text x="430" y="142" font-size="14" fill="#0f1e3d">245 GB</text>
<text x="0" y="170" font-size="12" fill="#64748b">Download size in gigabytes, 4-bit quantised form, checked 6 December 2026.</text>
</svg>

## Responsible use

> **Note:** Llama runs on your hardware, so you are responsible for what it produces. Do not use it to generate misleading content, spam or harmful instructions, and check its output before publishing, especially facts, quotes and numbers.

The Llama 4 Community License has an acceptable-use policy. Do not use the models for illegal activity, deception or harm. The models can be confidently wrong, and their knowledge stops at August 2024, so verify anything that matters. If you ship a product on Llama, follow the license rules on attribution and naming, and remember the 700 million user threshold.

## Llama vs alternatives

**DeepSeek** is the closest open-weight rival. Its V4 models are open under Apache 2.0, a simpler license than Llama's custom one, and DeepSeek is often stronger at coding. Llama wins on long context, with Scout's 10 million token window far ahead of DeepSeek's 1 million.

**Gemma** is Google's open-weight family. It is smaller and much easier to run at home, with sizes from 270M to 27B, and it is also multimodal. Llama is stronger at the top end, but Gemma is the better choice on a normal laptop.

**Hugging Face** is not a single model. It is the platform where Llama weights, Gemma, DeepSeek and thousands of other open models live. You will use Hugging Face to download Llama, not instead of it.

### Compare at a glance

| | Llama | DeepSeek | Gemma | Hugging Face |
|---|---|---|---|---|
| What it is | Open-weight model family | Open-weight model family | Open-weight model family | Model hosting platform |
| Free plan | Yes, weights free | Yes, weights free | Yes, weights free | Yes, free account |
| Paid plans from | No paid plan | No paid plan | No paid plan | $9 a month (PRO) |
| Best for | Long documents, private chat | Coding, research | Running on a laptop | Finding and hosting models |
| Longest context | 10M tokens (Scout) | 1M tokens | 128K tokens | Depends on the model |
| License | Llama 4 Community License | Apache 2.0 | Gemma Terms of Use | Depends on the model |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: Llama in action

One video, checked 6 December 2026. No second suitable verified Llama video was found, so the page lists one:

- **Learn Ollama in 15 Minutes: Run LLM Models Locally for FREE** (YouTube). A fast walkthrough of installing Ollama and running local models such as Llama on your own computer. [Watch on YouTube](https://www.youtube.com/watch?v=UtSSMs6ObqY)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, Scout versus Maverick, running Llama locally, the license, the 700 million user rule, image input, languages, Behemoth, Meta's newer models and fine-tuning.

## Source

Facts checked 6 December 2026 against Meta's Llama pages and model cards, as reported by independent roundups dated November and December 2026. Re-check on the official site before publishing: https://www.llama.com
