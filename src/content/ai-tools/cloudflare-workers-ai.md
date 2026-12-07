---
id: AIT-0225
title: Cloudflare Workers AI
slug: cloudflare-workers-ai
description: "Cloudflare Workers AI runs open AI models on Cloudflare's global edge network. Free 10,000 Neurons a day, then pay as you go."
category: ai-coding-tools
topics: [api, coding, llm]
entities: [cloudflare-workers-ai, cloudflare]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: Is Cloudflare Workers AI free?
    a: "Yes, up to 10,000 Neurons a day, on every plan, reset at midnight UTC. On the free Workers plan, requests stop when the allowance runs out. On Workers Paid, you keep going at $0.011 per 1,000 Neurons."
  - q: What is a Neuron?
    a: "A Neuron is Cloudflare's unit of GPU work. Each model has a coefficient, so the same tokens cost a different number of Neurons on different models. Llama 3.1 8B uses about 0.8 Neurons per token."
  - q: How much does Workers AI cost beyond the free tier?
    a: "Workers Paid costs $5 a month, and usage above the daily free allowance costs $0.011 per 1,000 Neurons. Llama 3.1 8B costs $0.045 per million input tokens and $0.384 per million output tokens."
  - q: Which models run on Workers AI?
    a: "Open models including Llama, Gemma, Qwen, Mistral, DeepSeek, Kimi, GLM, gpt-oss and Whisper, plus FLUX image models. You call each one by its model ID, like @cf/meta/llama-3.1-8b-instruct."
  - q: Do I need an API key for Workers AI?
    a: "No separate key is needed if you call it from a Worker, because access is bound to your Cloudflare account. For calls from outside, use a Cloudflare API token and your account ID."
  - q: How do I call Workers AI from code?
    a: "Inside a Worker, bind the AI service in wrangler.toml and call env.AI.run with a model ID. From anywhere else, use the REST API or the OpenAI-compatible endpoint."
  - q: What is the difference between Workers AI and AI Gateway?
    a: "Workers AI runs the models. AI Gateway sits in front of any provider, including Workers AI, and adds caching, rate limits, retries and analytics."
  - q: Can Workers AI generate images and audio?
    a: "Yes. It runs FLUX image models for text to image, and Whisper for speech recognition, alongside the text models."
  - q: Is Workers AI fast?
    a: "It runs on Cloudflare's edge network, so the model runs close to your users. Small models answer in well under a second for short prompts."
  - q: What happens when I hit the daily limit?
    a: "On the free plan, requests fail with error 3036 until the allowance resets at midnight UTC. On Workers Paid, usage continues and is billed."
vendor: Cloudflare
officialUrl: https://developers.cloudflare.com/workers-ai/
pricing:
  free: true
  from: 5
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-06
alternatives: [openai-api, anthropic-api, gemini-api]
kind: tool
---

## Summary

Cloudflare Workers AI is a serverless inference service that runs open AI models on Cloudflare's global edge network. You call a model from a Worker, a REST request, or any OpenAI-compatible SDK, and you pay in Neurons, Cloudflare's unit of GPU work. Every account gets 10,000 Neurons a day free.

## Key facts

| | |
|---|---|
| What it does | Serverless AI inference on Cloudflare's edge network |
| Vendor | Cloudflare |
| Free plan | Yes, 10,000 Neurons a day on every plan |
| Paid plans from | $5 a month (Workers Paid), then $0.011 per 1,000 Neurons |
| Current models | Llama, Gemma, Qwen, Mistral, DeepSeek, Kimi, GLM, gpt-oss, Whisper, FLUX |
| Platforms | Web, REST API, OpenAI-compatible endpoint, Wrangler CLI |
| Official site | https://developers.cloudflare.com/workers-ai/ |
| Facts checked on | 6 December 2026 |

## What is Cloudflare Workers AI?

Workers AI is Cloudflare's way to run AI models without buying GPUs or managing servers. Cloudflare hosts open models on GPUs across its network, and your code calls them through a Worker or a REST API. The model runs close to your users, which keeps latency low.

You do not pick a server or a region. You write a Worker, bind the AI service, and call a model by its ID, for example `@cf/meta/llama-3.1-8b-instruct`. The same Worker can also serve your website, store data in KV or D1, and cache results, so a whole AI app can live on Cloudflare alone.

Workers AI is not a chatbot app and it does not train models. It runs inference on open models that other teams trained. If you need a frontier model like GPT-6 or Claude, use that vendor's API instead, or route to it through Cloudflare AI Gateway.

> **Tip:** Start with Llama 3.1 8B. It is fast, it costs about 0.8 Neurons per token, and the free 10,000 Neurons a day covers roughly 80 short answers, which is enough to build and test a real chatbot for free.

## Features

1. **Open model catalogue.** Llama, Gemma, Qwen, Mistral, DeepSeek, Kimi, GLM and gpt-oss for text, FLUX for images, and Whisper for speech, all behind one API.
2. **Edge inference.** Models run on GPUs across Cloudflare's global network, close to your users, with no region to pick.
3. **Worker binding.** Bind the AI service in `wrangler.toml` and call `env.AI.run` from your Worker, with no API key in your code.
4. **OpenAI-compatible endpoint.** Point any OpenAI SDK at the Workers AI endpoint and it works, so you can move an existing app with one config change.
5. **Streaming.** Responses stream token by token, so a chat UI feels instant instead of waiting for the whole answer.
6. **AI Gateway support.** Route Workers AI through AI Gateway for caching, rate limits, retries and analytics across all your providers.

## Use cases

1. **Website chatbots.** A small business adds a support chatbot to its site that answers from its help pages, running entirely on the free tier.
2. **Content moderation.** A forum checks new posts for spam and abuse before publishing, with a small model that costs almost nothing per check.
3. **Image generation.** An app generates product images with FLUX from a text prompt, without a separate image service.
4. **Speech transcription.** A meeting tool transcribes audio with Whisper and returns a summary, all inside one Worker.
5. **Translation.** A site translates user content on the fly with a small multilingual model, close to the reader.
6. **Classification.** A support inbox sorts incoming tickets by topic and urgency, so agents see the urgent ones first.
7. **Summaries.** A newsletter tool condenses long articles into three bullet points for readers in a hurry.
8. **Code helpers.** A docs site answers coding questions from its own documentation, grounded in the pages it serves.

## Best for

1. **Developers already on Cloudflare.** If your site already runs on Workers, Workers AI adds AI with no new account, key or region.
2. **Side projects and startups.** The free 10,000 Neurons a day covers real traffic, and the paid tier starts at $5 a month.
3. **Low-latency apps.** Edge inference suits chat, moderation and translation, where every millisecond shows.
4. **Budget-conscious teams.** Open models at $0.011 per 1,000 Neurons beat frontier APIs on price for simple jobs.

## How to use Cloudflare Workers AI

1. **Create a free Cloudflare account.** Sign up at dash.cloudflare.com. No card is needed for the free tier.
2. **Create a Worker project.** Run `npm create cloudflare@latest my-ai-worker` and enter the project folder.
3. **Bind the AI service.** Add an `[ai]` binding called `AI` to your `wrangler.toml` file, so your Worker can call the models.
4. **Write the Worker code.** Call `env.AI.run` with a model ID and a messages array, as in the code sample below.
5. **Deploy and test.** Run `wrangler deploy`, open your Worker URL, and send it a message to check the answer.

```javascript
export default {
  async fetch(request, env) {
    const response = await env.AI.run("@cf/meta/llama-3.1-8b-instruct", {
      messages: [
        { role: "user", content: "Explain what an edge network is in one sentence." },
      ],
    });
    return Response.json(response);
  },
};
```

## How to get the best results

1. **Pick the smallest model that works.** Llama 3.1 8B handles most chat and classification well. Only move to a 70B model when the small one fails.
2. **Keep prompts short.** Neurons scale with tokens, so a tight prompt costs less and answers faster than a long one.
3. **Stream the answer.** Set `stream: true` so users see words appear at once instead of waiting for the whole reply.
4. **Cache repeated answers.** Put AI Gateway in front of Workers AI and turn on caching, so common questions cost nothing after the first answer.
5. **Watch the daily allowance.** The free 10,000 Neurons reset at midnight UTC and do not roll over. Check your usage in the dashboard before a launch.

## Prompts to try

These three prompts work well through Workers AI. Send them as the user message with a short system instruction that sets the role.

1. **Answer from a help page.** "Answer this question using only the help page below. If the page does not cover it, say so. [paste help page and question]." Good for testing grounded support answers.
2. **Classify a ticket.** "Classify this support ticket as billing, bug, or feature request, and give one line of reasoning. [paste ticket]." Good for testing cheap classification.
3. **Summarise an article.** "Summarise this article in three bullet points, each under 15 words. [paste article]." Good for testing concise summaries on a small model.

## Pros and cons

**Pros:** a genuinely free tier of 10,000 Neurons a day, no GPU or server to manage, edge latency, an OpenAI-compatible endpoint, and very low prices for simple work.

**Cons:** only open models, so it cannot match frontier models on hard reasoning or writing. The Neuron unit makes costs hard to predict until you measure your own traffic. The free plan stops hard at the daily limit, and there is no model fine-tuning.

## Pricing

Workers AI bills in Neurons. Every account, free or paid, gets 10,000 Neurons a day free, reset at midnight UTC. Prices below are from Cloudflare's official pricing page, checked 6 December 2026.

- **Workers Free, $0.** 10,000 Neurons a day. Requests beyond the allowance fail with error 3036 until the reset.
- **Workers Paid, $5 a month.** The same 10,000 free Neurons a day, then $0.011 per 1,000 Neurons for usage above the allowance.
- **Llama 3.1 8B fp8-fast, $0.045 in / $0.384 out per million tokens.** The most popular text model on the platform.
- **Llama 3.2 1B, $0.027 in / $0.201 out per million tokens.** The cheapest text model, for simple classification and short answers.
- **Llama 3.3 70B fast, 26,668 Neurons in / 204,805 out per million tokens.** The strongest open model on the platform, priced in Neurons.
- **Enterprise, custom.** Higher limits and support through Cloudflare sales.

A small chatbot answering about 80 short questions a day stays inside the free tier. A site doing a few hundred answers a day pays only a few dollars a month.

### Token price at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of Cloudflare Workers AI token prices per million tokens: Llama 3.2 1B input 0.027 dollars, Llama 3.1 8B input 0.045 dollars, Llama 3.2 1B output 0.201 dollars, Llama 3.1 8B output 0.384 dollars">
<title>Cloudflare Workers AI token prices per million tokens</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">1B in</text>
<rect x="70" y="10" width="21" height="18" fill="#2563eb" />
<text x="97" y="22" font-size="14" fill="#0f1e3d">$0.027</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">8B in</text>
<rect x="70" y="50" width="35" height="18" fill="#2563eb" />
<text x="111" y="62" font-size="14" fill="#0f1e3d">$0.045</text>
<text x="0" y="102" font-size="14" fill="#0f1e3d">1B out</text>
<rect x="70" y="90" width="157" height="18" fill="#2563eb" />
<text x="233" y="102" font-size="14" fill="#0f1e3d">$0.201</text>
<text x="0" y="142" font-size="14" fill="#0f1e3d">8B out</text>
<rect x="70" y="130" width="300" height="18" fill="#7c3aed" />
<text x="376" y="142" font-size="14" fill="#0f1e3d">$0.384</text>
<text x="0" y="170" font-size="12" fill="#64748b">US dollars per million tokens. Free tier covers 10,000 Neurons a day, checked 6 December 2026.</text>
</svg>

## Responsible use

> **Note:** Your API token is a password. Never put it in client-side code or a public repo. Call Workers AI from a Worker, where the token stays on the server side.

Do not send passwords or private customer data to any model unless your data agreement covers it. Check model output before it reaches customers, especially facts, prices and legal claims. Open models hallucinate more than frontier models, so ground answers in your own documents for anything factual. Set a usage alert in the dashboard before launch, because a traffic spike can burn through the free allowance in hours.

## Cloudflare Workers AI vs alternatives

**OpenAI API** is the broadest developer platform, with frontier models, image generation and realtime voice. Workers AI wins on price and on edge latency for simple jobs, but it cannot match GPT-6 on hard reasoning.

**Anthropic API** is the writing and coding specialist. Claude models are often preferred for long documents and careful editing. Workers AI wins on cost and on running inside your existing Cloudflare stack.

**Gemini API** offers a free tier on several models and the cheapest frontier rates. Workers AI wins when your app already runs on Cloudflare Workers and you want AI with no extra account or key.

### Compare at a glance

| | Cloudflare Workers AI | OpenAI API | Anthropic API | Gemini API |
|---|---|---|---|---|
| Free plan | Yes, 10,000 Neurons a day | No | $5 free credit for new accounts | Yes, free tier on some models |
| Paid plans from | $5 a month (Workers Paid) | Pay per token | Pay per token | Pay per token |
| Input price from | $0.027 per million tokens | $0.10 per million tokens | $0.10 per million tokens | $0.75 per million tokens |
| Best for | Cheap edge inference, Cloudflare apps | Agents and broad tooling | Long documents, careful writing | Free tier and Google apps |
| Frontier models | No, open models only | Yes | Yes | Yes |
| OpenAI-compatible API | Yes | Yes | No | No |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: Cloudflare Workers AI in action

Two videos, both checked 6 December 2026:

- **Cloudflare Workers AI: Build a "Hello, World" AI App!** (YouTube, Cloudflare Developers). Build the simplest AI app on Workers AI in under five minutes, from project setup to a live deployment. [Watch on YouTube](https://www.youtube.com/watch?v=cK_leoJsBWY)
- **How to Build a Private AI Chatbot with Llama 3.1 and Deploy on Cloudflare Workers** (YouTube, Cloudflare Developers). Set up a private chat powered by Llama 3.1 and deploy it on Cloudflare's network with Workers AI. [Watch on YouTube](https://www.youtube.com/watch?v=10-kiyJNr8s)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free tier, Neurons, costs, models, API keys, code, AI Gateway, images and audio, speed and the daily limit.

## Source

Facts and prices checked 6 December 2026 against Cloudflare's official Workers AI pricing page and independent price guides dated September to December 2026. Re-check on the official site before buying: https://developers.cloudflare.com/workers-ai/platform/pricing/
