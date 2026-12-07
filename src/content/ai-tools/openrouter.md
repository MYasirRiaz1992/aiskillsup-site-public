---
id: AIT-0218
title: OpenRouter
slug: openrouter
description: "OpenRouter puts 600 plus AI models from 80 plus providers behind one API key, at provider list price, with free models and no token markup."
category: ai-coding-tools
topics: [api, llm, routing]
entities: [openrouter]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
vendor: OpenRouter
officialUrl: https://openrouter.ai
pricing:
  free: true
platforms: [web, api]
factsCheckedOn: 2026-12-06
alternatives: [replicate, hugging-face, openai-api]
kind: tool
faq:
  - q: Is OpenRouter free?
    a: "Yes, for free models. Models ending in :free cost nothing per token, capped at 20 requests a minute and 50 a day, rising to 1,000 a day after you have bought $10 of credits in total."
  - q: How does OpenRouter make money?
    a: "It charges a fee when you buy credits: 5.5 percent on card top-ups with a $0.80 minimum, 5 percent on crypto, and 8 percent on the Business plan. Token prices pass through at the provider's list price with no markup."
  - q: How many models does OpenRouter have?
    a: "More than 600 models from more than 80 providers, including text, image, video, speech, transcription, embeddings and rerank routes, all behind one OpenAI-compatible endpoint."
  - q: How do I switch models on OpenRouter?
    a: "Change the model string. Every model is addressed as provider slash model name, so switching from openai/gpt-4o to anthropic/claude-opus-4 is a one-line change in the same code."
  - q: What is BYOK on OpenRouter?
    a: "Bring your own key. You connect your own provider keys through OpenRouter, and there is no fee up to $25,000 a month of list-price inference, then 5 percent above that."
  - q: Who owns OpenRouter?
    a: "OpenRouter was founded in 2023 by Alex Atallah, who left OpenSea to build it. Stripe agreed to buy the company on 19 August 2026, in a deal reported above $7 billion."
  - q: Do OpenRouter credits expire?
    a: "Unused credits can expire one year after purchase under OpenRouter's terms, and refunds are only available within 24 hours. Check the terms before you buy a large amount."
  - q: What are provider routing controls?
    a: "A provider block in your request pins which companies can serve it, sets a price ceiling and privacy rules, and adds fallbacks, so a failed provider hands over to the next one."
  - q: Does OpenRouter log my prompts?
    a: "OpenRouter keeps metadata, not prompt content, by default, unless you switch logging on. The company that actually serves a request has its own policy, so check it too."
  - q: What is the OpenRouter Business plan?
    a: "Business adds EU and US in-region routing, a 1,000-workspace cap and a signed DPA on request, with no monthly minimum or contract. The platform fee rises from 5.5 percent to 8 percent."
---

## Summary

OpenRouter puts more than 600 AI models from more than 80 providers behind one API key. You get one OpenAI-compatible endpoint, one bill and one set of keys, and you switch models by changing one string. Token prices pass through at the provider's list price with no markup, and OpenRouter charges a fee when you buy credits instead.

## Key facts

| | |
|---|---|
| What it does | One API key and endpoint for 600 plus AI models from 80 plus providers |
| Vendor | OpenRouter, founded 2023 by Alex Atallah |
| Free plan | Yes, free models, 20 requests a minute, 50 a day |
| Paid plans from | Pay per use, 5.5% fee on credit purchases, $0.80 minimum |
| Current offering | 600 plus models, BYOK, provider routing, fallbacks |
| Platforms | Web, API |
| Official site | https://openrouter.ai |
| Facts checked on | 6 December 2026 |

## What is OpenRouter?

OpenRouter is a hosted LLM gateway. It sits in front of models from every major vendor and a long tail of open-weight hosts, and gives developers one API key and one OpenAI-compatible endpoint for all of them. Change the model string, change the provider. Everything else stays the same.

The catalogue is the pitch: more than 600 models from more than 80 providers, covering text, image, video, speech, transcription, embeddings and rerank routes. A model ID ends in `:free` when it is a free variant of a specific model, served by a provider that offers it at no token price. As of late 2026 the free collection includes open-weight models such as NVIDIA Nemotron 3 variants, Google Gemma 4, Z.ai GLM 5.2 and OpenAI gpt-oss-20b, plus a rotating set of previews.

OpenRouter adds no markup to model tokens. Its fee lands when you buy credits: 5.5 percent with a $0.80 minimum on card top-ups through Stripe, 5 percent on crypto, and 8 percent on the Business plan. A $100 credit purchase therefore costs $105.50 and buys $100 of inference at provider list price.

OpenRouter is not a model maker. It is a routing layer, and its value is the switch: one integration instead of one per vendor, with fallbacks when a provider fails.

> **Tip:** Buy $10 of credits once, even if you only use free models. It lifts the free-model cap from 50 to 1,000 requests a day, and you keep the $10 of credits to spend on paid models later.

## Features

1. **One key, every model.** A single API key and endpoint, `https://openrouter.ai/api/v1`, in front of 600 plus models from 80 plus providers.
2. **No token markup.** Token prices pass through at the provider's published rate. The fee is charged on credit purchases, never on individual requests.
3. **Free models.** Models ending in `:free` cost nothing per token, with a daily cap that rises from 50 to 1,000 requests after a lifetime $10 credit purchase.
4. **Provider routing and fallbacks.** A provider block pins hosts, sets a price ceiling and privacy rules, and falls back to the next provider when one fails.
5. **Bring your own key.** Connect your own provider keys through OpenRouter, with no fee up to $25,000 a month of list-price inference, then 5 percent above that.
6. **Live rankings.** OpenRouter publishes live rankings across models for usage, latency and throughput, so you can see which models developers actually route traffic to.

## Use cases

1. **Trying many models fast.** A developer tests the same prompt across GPT, Claude, Gemini and DeepSeek from one codebase, changing only the model string.
2. **Prototyping with free models.** A startup builds a first version on free models, capped at 50 requests a day, and buys $10 of credits to lift the cap to 1,000.
3. **Fallbacks in production.** An app routes to a primary provider and falls back to the next one when the first fails, so one outage does not stop the product.
4. **Cost comparison.** A team compares provider prices for the same model, because OpenRouter shows the list price per provider on the model page.
5. **Multi-model apps.** A product uses a cheap model for routine work and a frontier model for hard tasks, switching per request through one key.
6. **BYOK for existing accounts.** A company routes its own provider keys through OpenRouter for one bill and one set of routing controls, with no fee up to $25,000 a month.
7. **Video and image work.** An app calls image, video and speech routes through the same endpoint as its text models, instead of a second integration.
8. **Batch jobs.** A team runs large batch jobs at about half price, which suits overnight processing that does not need an instant answer.

## Best for

1. **Developers who compare models.** One key and one code path for 600 plus models makes A/B testing cheap.
2. **Startups prototyping.** Free models with no card required, and a one-time $10 purchase that lifts the daily cap to 1,000 requests.
3. **Apps that need fallbacks.** Provider routing and failover keep a product running when one provider goes down.
4. **Teams with many provider keys.** BYOK puts existing keys behind one bill and one set of routing controls.

## How to use OpenRouter

1. **Browse the catalogue first.** The model list is public at openrouter.ai. Check prices and free models before you sign up.
2. **Create an account and a key.** Sign up, go to the API keys section, and generate a key. Copy it somewhere safe.
3. **Add a little credit, with auto top-up off.** $10 is plenty to experiment. With the $0.80 minimum fee on card purchases it costs $10.80, and it lifts free models from 50 to 1,000 requests a day.
4. **Point your SDK at OpenRouter.** Set the base URL to https://openrouter.ai/api/v1 and use your key. The OpenAI SDK works as-is.
5. **Pick a model and send a request.** Use the `provider/model-name` format, for example `openai/gpt-oss-120b:free` for a free model.

```python
from openai import OpenAI

client = OpenAI(
    base_url="https://openrouter.ai/api/v1",
    api_key="YOUR_OPENROUTER_API_KEY",
)

response = client.chat.completions.create(
    model="openai/gpt-oss-120b:free",
    messages=[
        {"role": "user", "content": "Explain what an API gateway does in two sentences."}
    ],
)
print(response.choices[0].message.content)
```

## How to get the best results

1. **Start on free models.** Test routing logic and model behaviour on `:free` models before you spend anything. The 20 requests a minute cap is the main limit.
2. **Buy $10 once for the higher cap.** The $10 is a lifetime purchase, not a balance. Buy it once, spend the credits, and the 1,000 a day cap stays.
3. **Pin providers when it matters.** Use a provider block to pin hosts, set a price ceiling and privacy rules, instead of letting the router pick any host.
4. **Top up in larger amounts.** The $0.80 minimum fee means small top-ups pay a higher effective rate: $10 costs $10.80, an 8 percent overhead, while $100 costs $105.50.
5. **Watch the expiry.** Unused credits can expire one year after purchase, and refunds are only available within 24 hours, so do not buy a large amount at once.

## Prompts to try

These three prompts are ready to paste into the Playground or your own app. Replace the bracketed parts with your own details.

1. **Compare models.** "Answer this question in three sentences, then rate your confidence from 1 to 10: [your question]." Run it on three models through OpenRouter and compare the answers and the cost.
2. **Summarise with a cap.** "Summarise this article in 100 words or less, keeping the three most important facts: [paste article]." Good for testing a free model on real text.
3. **Switch providers.** "Rewrite this product description for [audience], in a friendly tone, under 80 words: [paste description]." Run it on a cheap model first, then on a frontier model, and judge whether the extra cost is worth it.

## Pros and cons

**Pros:** one key for 600 plus models from 80 plus providers, no token markup, free models with no card required, provider routing and fallbacks, BYOK free up to $25,000 a month, live rankings that show what developers actually use.

**Cons:** the 5.5 percent fee on credit purchases adds up at high volume, and the $0.80 minimum makes small top-ups costly. Free models are capped at 20 requests a minute and 50 a day until you buy $10 of credits, and free models may have lower rate limits, variable availability and higher latency at peak. Credits can expire after a year, and refunds are only within 24 hours. Stripe agreed to buy the company in August 2026, so the product may change under new ownership.

## Pricing

OpenRouter charges nothing on inference and takes its fee when you buy credits. Prices checked 6 December 2026 against the pricing page as reported by independent roundups dated November 2026.

- **Free models, $0.** Models ending in `:free` cost nothing per token. Capped at 20 requests a minute and 50 a day, rising to 1,000 a day after a lifetime $10 credit purchase.
- **Standard, 5.5% fee on credit purchases.** Card top-ups through Stripe, $0.80 minimum, added on top. A $100 purchase costs $105.50 and buys $100 of inference. Crypto is 5 percent flat with no minimum.
- **Business, 8% fee on credit purchases.** Adds EU and US in-region routing, a 1,000-workspace cap and a signed DPA on request, with no monthly minimum or contract.
- **BYOK, free up to $25,000 a month.** No fee up to $25,000 a month of list-price inference through your own keys, then 5 percent above that.
- **Batch jobs, about half price.** Batch runs cost roughly half the standard token price, which suits overnight work.

Token prices pass through at the provider's list price on every plan. OpenRouter's fee is charged when you buy credits, never on individual requests.

### Free model requests at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of OpenRouter free model requests per day: before 10 dollars of credits 50 requests, after 10 dollars of credits 1000 requests">
<title>OpenRouter free model requests per day</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">Before $10 credits</text>
<rect x="150" y="10" width="15" height="18" fill="#2563eb" />
<text x="171" y="22" font-size="14" fill="#0f1e3d">50/day</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">After $10 credits</text>
<rect x="150" y="50" width="300" height="18" fill="#7c3aed" />
<text x="456" y="62" font-size="14" fill="#0f1e3d">1,000/day</text>
<text x="0" y="102" font-size="14" fill="#0f1e3d">Requests per minute</text>
<rect x="150" y="90" width="60" height="18" fill="#2563eb" />
<text x="216" y="102" font-size="14" fill="#0f1e3d">20/min</text>
<text x="0" y="142" font-size="14" fill="#0f1e3d">Fee on card top-ups</text>
<rect x="150" y="130" width="17" height="18" fill="#2563eb" />
<text x="173" y="142" font-size="14" fill="#0f1e3d">5.5%</text>
<text x="0" y="170" font-size="12" fill="#64748b">Free model limits and fees, checked 6 December 2026. The $10 purchase is once, for life.</text>
</svg>

## Responsible use

> **Note:** OpenRouter keeps metadata, not prompt content, by default, unless you switch logging on. The company that actually serves a request has its own policy, so check it before you send private material. Keep your API key out of source control and rotate it if it leaks.

Do not send passwords, private customer data or trade secrets through any API unless you understand the logging and retention rules of both OpenRouter and the serving provider. Do not present model output as verified fact: check names, dates and numbers before publishing. For health, legal or financial decisions, treat model output as a starting point and check with a qualified person. If your app serves other people, tell them an AI model is involved.

## OpenRouter vs alternatives

**Replicate** is the faster route for image and video models, with per-second billing and a playground on every model page. OpenRouter is the better gateway for chat models, with 600 plus models, provider fallbacks and BYOK, while Replicate is stronger on media and on deploying your own model.

**Hugging Face** is the home of open models, with the largest catalogue, datasets and free courses, and you can download a model and run it yourself. OpenRouter covers closed models too, and its one-key routing with fallbacks suits production apps better than the Hub's per-provider calls.

**OpenAI API** is the native route to GPT models, with the largest ecosystem and the most third-party tooling. OpenRouter adds the switch: the same code can call GPT, Claude, Gemini and DeepSeek, with fallbacks and BYOK, at the cost of a 5.5 percent fee on credits.

### Compare at a glance

| | OpenRouter | Replicate | Hugging Face | OpenAI API |
|---|---|---|---|---|
| Free plan | Yes, free models | A few free runs only | Yes, Hub and Spaces | $5 free credit for new accounts |
| Paid from | 5.5% fee on credit purchases | Pay per use, no monthly fee | $9 a month (PRO) | Pay per token |
| Catalogue | 600 plus models, 80 plus providers | Thousands of models | 2M plus open models | OpenAI models only |
| Token markup | None, provider list price | N/A, per second or per output | None on Inference Providers | Native rates |
| Fallbacks | Yes, provider routing | No | No | No |
| BYOK | Yes, free to $25,000 a month | No | No | No |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: OpenRouter in action

One video, checked 6 December 2026:

- **OpenRouter Explained: One API Key for Every AI Model** (YouTube). A clear walkthrough of the gateway: one key, one endpoint, provider routing, free models and the fee on credit purchases. [Watch on YouTube](https://www.youtube.com/watch?v=5XMkwyQnyQs)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free models, how OpenRouter makes money, the catalogue size, switching models, BYOK, ownership, credit expiry, routing controls, logging and the Business plan.

## Source

Facts and prices checked 6 December 2026 against the OpenRouter pricing page and docs as reported by independent roundups dated November 2026. Re-check on the official site before building: https://openrouter.ai
