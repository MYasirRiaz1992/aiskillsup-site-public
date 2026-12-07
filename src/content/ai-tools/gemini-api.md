---
id: AIT-0212
title: Gemini API
slug: gemini-api
description: "The Gemini API gives developers access to Google Gemini 4 models with a free tier. Pay per token, with Batch at half price."
category: ai-coding-tools
topics: [api, coding, llm]
entities: [gemini-api, google]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: Is the Gemini API free?
    a: "Yes, in part. Google AI Studio is free to use, and the Gemini API has a free tier for Hydrogen and Flash models, with rate limits. Carbon and Neon are paid only."
  - q: How much does the Gemini API cost?
    a: "Hydrogen costs $1.50 per million input tokens, Neon costs $3, and Carbon costs $4. Output costs five times input on every model."
  - q: What happened to Gemini 4 Argon?
    a: "Google deprecated Argon on 1 December 2026. From 15 December, Argon requests route to Carbon and are billed at Carbon rates."
  - q: How do I get a Gemini API key?
    a: "Open Google AI Studio, sign in with a Google account, click Get API key, and create a key. No credit card is needed for the free tier."
  - q: What is the difference between Google AI Studio and the Gemini API?
    a: "AI Studio is the free browser playground for testing prompts. The API is the same models called from your code, billed per token on the paid tier."
  - q: What is the Batch API?
    a: "The Batch API runs non-urgent requests asynchronously at 50 percent off. Flex offers the same discount for flexible timing."
  - q: Does Google train on my Gemini API data?
    a: "On the free tier, Google may use your content to improve its products. On the paid tier, it does not. That is a key reason to upgrade for production work."
  - q: What can the Gemini API do besides text?
    a: "It takes text, images, video and audio as input, and it can generate images, video and speech. It also offers grounding with Google Search and Maps."
  - q: What is Grounding with Google Search?
    a: "Grounding lets Gemini search Google for current facts before answering. You get 5,000 free searches a month, then pay $14 per 1,000 requests."
  - q: Which Gemini model should I use?
    a: "Hydrogen for free-tier work and light tasks, Flash for fast cheap production work, Neon for frontier quality, and Carbon for the hardest reasoning."
vendor: Google
officialUrl: https://ai.google.dev/gemini-api
pricing:
  free: true
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-06
alternatives: [openai-api, anthropic-api, mistral-ai]
kind: tool
---

## Summary

The Gemini API is Google's developer service for its Gemini models. You get a key from Google AI Studio, call the models from your code, and pay per token. Several models are free within rate limits, which makes it the cheapest way to start building with a frontier model.

## Key facts

| | |
|---|---|
| What it does | Developer API for Google Gemini 4 models, plus image, video and search tools |
| Vendor | Google |
| Free plan | Yes, free tier on Hydrogen and Flash models |
| Paid plans from | $0.75 per million input tokens (Gemini 3.8 Flash) |
| Current models | Gemini 4 Carbon, Neon, Hydrogen, Gemini 3.8 Flash |
| Context window | 1 million tokens |
| Platforms | Web, Python and JavaScript SDKs |
| Official site | https://ai.google.dev/gemini-api |
| Facts checked on | 6 December 2026 |

## What is the Gemini API?

The Gemini API is how developers use Google's Gemini models inside their own software. Gemini is the chat app you open in a browser. The API is the same family of models, reached through code, so your app can write, code, analyse images and video, and answer questions with live Google Search results.

Google AI Studio is the free browser playground where you test prompts and get your key. The API is what your code calls. On the free tier you pay nothing for selected models, within rate limits. When you need higher limits and the top models, you link a billing account and pay per token.

Gemini models are multimodal by design. They take text, images, video and audio as input in the same call, and they can generate images and video too. That makes the API a good fit for apps that work with files, not just text. Every current model has a 1 million token context window.

One warning matters: on the free tier, Google may use your content to improve its products. On the paid tier, it does not. If you handle customer or business data, upgrade to the paid tier before you ship.

> **Tip:** Start on the free tier with Gemini 4 Hydrogen. It costs nothing, it handles most everyday jobs well, and you only pay when you need higher limits or the Carbon and Neon models.

## Features

1. **Gemini 4 model family.** Carbon, Neon and Hydrogen cover the range from $1.50 to $4 per million input tokens, plus the cheaper Flash models.
2. **Free tier.** Hydrogen and Flash models are free within rate limits, with no credit card needed, so you can build and test at zero cost.
3. **Multimodal input.** Send text, images, video and audio in one call, and get text, images or speech back.
4. **Grounding with Google Search.** Gemini can search Google for current facts before answering, with 5,000 free searches a month.
5. **Batch and Flex.** Non-urgent requests cost half price, which suits bulk jobs like classification and data processing.
6. **Live API.** A low-latency API for realtime voice and video conversations, with native audio input and output.

## Use cases

1. **Free prototypes.** A student builds a working AI app with a free key and no card, then upgrades only when it gains users.
2. **Document analysis.** A team sends scanned invoices and contracts to the API and gets structured data back.
3. **Video understanding.** An app watches a video and returns a summary, a list of steps, or answers about what happened in it.
4. **Customer support.** A shop answers product questions with Gemini, grounded in its own help pages and live web search.
5. **Content generation.** A marketing team writes product copy and generates images for a campaign from one API key.
6. **Coding help.** A developer tool explains errors, writes functions and reviews code with Gemini 4 Carbon.
7. **Translation.** An app translates user content into many languages, keeping tone and context across long texts.
8. **Research agents.** An agent plans a task, searches Google, reads sources and returns a report with citations.

## Best for

1. **Beginners and students.** The free tier and free AI Studio make Gemini the easiest frontier API to start with.
2. **Google shops.** Teams already on Google Cloud and Workspace get the smoothest setup and billing.
3. **Multimodal apps.** Apps that work with images, video and audio get native support in one API.
4. **Budget-conscious teams.** Free-tier models and Batch at half price keep the bill low for high-volume simple work.

## How to use the Gemini API

1. **Open Google AI Studio.** Go to aistudio.google.com and sign in with a Google account. No card is needed.
2. **Create an API key.** Click Get API key, then Create API key. Copy it at once and treat it like a password.
3. **Store the key safely.** Save it as an environment variable, for example `GEMINI_API_KEY`, and never paste it into code or a public repo.
4. **Install the SDK.** Run `pip install google-genai` for Python or `npm install @google/genai` for JavaScript.
5. **Make your first call.** Send a short prompt to Gemini 4 Hydrogen and print the reply, as in the code sample below.

```python
import os
from google import genai

client = genai.Client(api_key=os.environ["GEMINI_API_KEY"])

response = client.models.generate_content(
    model="gemini-4-hydrogen",
    contents="Explain what an API key is in one sentence, for a beginner.",
)

print(response.text)
```

## How to get the best results

1. **Use the free tier first.** Hydrogen and Flash handle most jobs well. Only pay for Carbon or Neon when the free models fail the task.
2. **Ground factual answers.** Turn on Grounding with Google Search for anything current. The first 5,000 searches a month are free.
3. **Use Batch for bulk work.** If a job can wait, Batch and Flex cut prices in half. They suit labelling, extraction and evaluation runs.
4. **Cache repeated context.** Gemini caches repeated prompt prefixes implicitly at 10 percent of the input price, so reuse long instructions instead of rewriting them.
5. **Watch the model dates.** Argon was deprecated on 1 December 2026 and Flash prices double on 1 January 2027. Check the pricing page before you lock in a model.

## Prompts to try

These three prompts work well through the API. Send them as the user message with a short system instruction that sets the role.

1. **Watch a video and list steps.** "Watch this video and list the steps it walks through as a checklist, each with its timestamp. Then list anything the video leaves unclear. [attach video]." Good for testing video understanding.
2. **Read text from scans.** "Read the text in these scans and return a table with date, amount and payee for each one. [attach images]." Good for testing image reading and structured output.
3. **Summarise with search.** "Use Google Search to check the latest news about [topic], then summarise it in 5 bullet points with the date of each fact." Good for testing grounding and current facts.

## Pros and cons

**Pros:** a genuinely free tier on several models, no card needed to start, native multimodal input, grounding with Google Search built in, Batch at half price, and a 1 million token context on every current model.

**Cons:** Carbon and Neon are paid only, with no free tier. Free-tier content may be used to improve Google's products. Flash prices double on 1 January 2027, and Argon was deprecated on 1 December 2026, so the lineup changes often. Since March 2026, Gemini API usage is excluded from the $300 Google Cloud free trial.

## Pricing

The Gemini API has a free tier and a paid tier. Google AI Studio is free to use. Prices below are paid-tier standard rates per million tokens, checked 6 December 2026 on Google's official pricing page.

- **Gemini 3.8 Flash, $0.75 in / $3.75 out.** Free tier available. Prices double to $1.50 and $7.50 on 1 January 2027.
- **Gemini 4 Hydrogen, $1.50 in / $7.50 out.** Free tier available. Cache read $0.075 per million tokens.
- **Gemini 4 Neon, $3.00 in / $15.00 out.** Paid tier only. Cache read $0.15 per million tokens.
- **Gemini 4 Carbon, $4.00 in / $20.00 out.** Paid tier only, the most capable model. Cache read $0.20 per million tokens.
- **Gemini 4 Argon, deprecated.** Argon cost $4 in and $20 out from 1 December 2026, and requests route to Carbon from 15 December.
- **Batch and Flex, 50 percent off.** All four models cost half price on batch and flex requests.
- **Priority, 1.8 times.** Faster processing costs 1.8 times standard rates.
- **Grounding.** Google Search and Maps grounding give 5,000 free requests a month, then $14 per 1,000, with a daily cap of 1,500.

The paid tier uses prepaid credits, with a $5 minimum and a $5,000 maximum balance. New paid projects start at Tier 1 with a $250 billing cap.

### Input price at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of Gemini API input prices per million tokens: Flash 0.75 dollars, Hydrogen 1.50 dollars, Neon 3 dollars, Carbon 4 dollars">
<title>Gemini API input prices per million tokens</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">Flash</text>
<rect x="70" y="10" width="56" height="18" fill="#2563eb" />
<text x="132" y="22" font-size="14" fill="#0f1e3d">$0.75</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">Hydrogen</text>
<rect x="70" y="50" width="112" height="18" fill="#2563eb" />
<text x="188" y="62" font-size="14" fill="#0f1e3d">$1.50</text>
<text x="0" y="102" font-size="14" fill="#0f1e3d">Neon</text>
<rect x="70" y="90" width="225" height="18" fill="#2563eb" />
<text x="301" y="102" font-size="14" fill="#0f1e3d">$3.00</text>
<text x="0" y="142" font-size="14" fill="#0f1e3d">Carbon</text>
<rect x="70" y="130" width="300" height="18" fill="#7c3aed" />
<text x="376" y="142" font-size="14" fill="#0f1e3d">$4.00</text>
<text x="0" y="170" font-size="12" fill="#64748b">Input price in US dollars per million tokens, standard rates, checked 6 December 2026.</text>
</svg>

## Responsible use

> **Note:** On the free tier, Google may use your content to improve its products. Do not send private customer data, medical records or trade secrets through a free-tier key. Upgrade to the paid tier before you ship.

Do not send passwords or private data through the API unless your data agreement covers it. Check model output before it reaches customers, especially facts, prices and legal claims. Set billing caps before launch, because a bug in a loop can burn through prepaid credits fast. Check the pricing page often: Google changes Gemini prices and retires models several times a year.

## Gemini API vs alternatives

**OpenAI API** is the closest rival. It offers image generation, realtime voice and the widest tool set. Gemini wins on price: a free tier on several models and cheaper flagship rates.

**Anthropic API** is the writing and coding specialist. Claude models are often preferred for long documents and careful editing. Gemini wins on multimodal work and on grounding with live Google Search.

**Mistral AI** is the open-weight option. Its models are cheaper per token and can be self-hosted. Gemini wins on the free tier, on video understanding, and on Google's infrastructure and support.

### Compare at a glance

| | Gemini API | OpenAI API | Anthropic API | Mistral AI |
|---|---|---|---|---|
| Free plan | Yes, free tier on some models | No | $5 free credit for new accounts | Yes, free Experiment mode |
| Input price from | $0.25 per million tokens | $0.10 per million tokens | $0.10 per million tokens | $0.10 per million tokens |
| Flagship input price | $4.00 (Gemini 4 Carbon) | $8.00 (GPT-6.2 Astra) | $8.00 (Claude Fable 5.2) | $0.70 (Mistral Large 4) |
| Best for | Free tier and Google apps | Agents and broad tooling | Long documents, careful writing | Low cost and open weights |
| Batch discount | 50 percent off | 50 percent off | 50 percent off | 50 percent off |
| Live search grounding | Yes, Google Search | Yes, web search tool | No | No |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: Gemini API in action

Two videos, both checked 6 December 2026:

- **How to Get a Free Gemini API Key (2026) + First Python Test** (YouTube, AstradaCodes). Create a free key in Google AI Studio, fix the three errors that stop most beginners, and run a first Python test. [Watch on YouTube](https://www.youtube.com/watch?v=Nt7wZXDt25U)
- **Google AI Studio Will Finally Make Sense After This** (YouTube, Cloud Explainers). A clear walkthrough of Google AI Studio and the Gemini API for beginners. [Watch on YouTube](https://www.youtube.com/watch?v=j7BVIQWSzYA)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free tier, cost, Argon, API keys, AI Studio, Batch, training data, multimodal work, grounding and model choice.

## Source

Facts and prices checked 6 December 2026 against Google's official Gemini API pricing page and independent price guides dated November to December 2026. Re-check on the official site before buying: https://ai.google.dev/gemini-api/docs/pricing
