---
id: AIT-0215
title: xAI API
slug: xai-api
description: "The xAI API gives developers Grok models through one OpenAI-compatible endpoint, with live X data, low per-token prices and $25 of signup credit."
category: ai-coding-tools
topics: [api, llm, agents]
entities: [xai-api, grok]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
vendor: xAI
officialUrl: https://x.ai
pricing:
  free: false
platforms: [web, api]
factsCheckedOn: 2026-12-06
alternatives: [openai-api, anthropic-api, gemini-api]
kind: tool
faq:
  - q: Is the xAI API free?
    a: "There is no permanent free plan. New accounts get $25 in promotional credits at signup. After that you pay per token, and credits are prepaid."
  - q: How much does the Grok API cost?
    a: "Grok 4.7 costs $2 per million input tokens and $6 per million output tokens. Grok 4.1 Fast costs $0.20 in and $0.50 out, with cached input at $0.05."
  - q: What is the current flagship Grok model?
    a: "Grok 4.7, released 21 September 2026. It powers the Grok Build coding agent and is available on the API at $2 in and $6 out per million tokens."
  - q: How do I get a Grok API key?
    a: "Create an account at console.x.ai, open the API Keys page, create a key, and load prepaid credits. Then call https://api.x.ai/v1 with the key."
  - q: Does the xAI API work with the OpenAI SDK?
    a: "Yes. The API is OpenAI-compatible, so you point the OpenAI SDK at https://api.x.ai/v1 and change the model name. The Anthropic SDK works too."
  - q: What is special about Grok?
    a: "Grok can read live data from X, the social platform, so it can answer questions about events happening right now. It also has a 2 million token context window on Grok 4.1 Fast."
  - q: Can the xAI API generate images and video?
    a: "Yes. The image endpoint uses grok-imagine-image at $0.02 per image, and the video endpoint uses grok-imagine-video from $0.05 per second at 480p."
  - q: What is Grok Code Fast?
    a: "Grok Code Fast 1 is xAI's coding model, at $0.20 in and $1.50 out per million tokens, with a 2 million token context window for large codebases."
  - q: Does xAI offer free credits through data sharing?
    a: "Some guides from early 2026 describe $150 a month in credits for opting into data sharing. That program should be treated as ended unless your console shows it as active."
  - q: Who owns xAI now?
    a: "xAI is the company behind Grok. Its docs now sit under the SpaceXSI name, and the API is documented at docs.grok.com. Check the console for the current company details."
---

## Summary

The xAI API gives developers access to Grok through one OpenAI-compatible endpoint. It is one of the cheapest ways to call a frontier model: the flagship Grok 4.7 costs $2 per million input tokens, and Grok 4.1 Fast costs $0.20. Grok can also read live data from X, so it answers questions about events happening right now.

## Key facts

| | |
|---|---|
| What it does | API access to Grok models for chat, coding, images and video |
| Vendor | xAI |
| Free plan | No, $25 in signup credits for new accounts |
| Paid plans from | Pay per token, Grok 4.1 Fast $0.20 in and $0.50 out per 1M tokens |
| Current model | Grok 4.7, released 21 September 2026 |
| Platforms | Web console, API |
| Official site | https://x.ai |
| Facts checked on | 6 December 2026 |

## What is the xAI API?

The xAI API is the developer route into Grok. xAI is the company behind Grok, the AI assistant built into X, the social platform. The API serves the same models to developers, so you can put Grok inside your own app, agent or workflow.

The API is OpenAI-compatible. If your code already calls OpenAI, you change the base URL to https://api.x.ai/v1, swap the key, and change the model name. The Anthropic SDK works too. That makes switching cheap: most integrations need no other changes.

Grok's edge is live data. Because xAI sits close to X, Grok can pull in posts and events as they happen, so it answers questions about breaking news and live topics better than a model that only knows its training data. Grok 4.1 Fast also has a 2 million token context window, the largest available at its price, which suits long documents and large codebases.

The API covers more than chat. There are image and video generation endpoints, a coding model in Grok Code Fast, and a batch API at half price. The docs now sit under the SpaceXSI name at docs.grok.com, after xAI's reorganisation, but the API itself works the same way.

The xAI API is not a chatbot app and it is not free forever. New accounts get $25 in promotional credits, then you pay per token from prepaid credits.

> **Tip:** Start with Grok 4.1 Fast. At $0.20 in and $0.50 out per million tokens, it costs about one tenth of the flagship, and it handles most everyday work. Move to Grok 4.7 only when the cheaper model fails your tests.

## Features

1. **OpenAI-compatible API.** One endpoint at https://api.x.ai/v1, with the same request shape as OpenAI, so existing code needs only a base URL and key change.
2. **Live X data.** Grok can search live posts and events on X, so answers about current topics are fresh, not frozen at training time.
3. **2 million token context.** Grok 4.1 Fast and Grok Code Fast accept up to 2 million tokens, enough for a whole codebase or a long document set.
4. **Grok Code Fast.** A dedicated coding model at $0.20 in and $1.50 out per million tokens, built for agentic coding work.
5. **Image and video generation.** The image endpoint makes pictures at $0.02 each, and the video endpoint makes clips from $0.05 per second at 480p.
6. **Batch API.** Batch requests run at half price, which suits large jobs that do not need an instant answer.

## Use cases

1. **Chatbots with fresh answers.** A news app answers questions about events today, using Grok's live X data instead of a frozen knowledge cut-off.
2. **Coding agents.** A developer wires Grok Code Fast into an agent that reads a large codebase, makes changes and runs tests, at a low per-token price.
3. **Long document analysis.** A researcher feeds a 2 million token document set into Grok 4.1 Fast and asks questions across the whole set.
4. **Social listening.** A brand monitors X for mentions and sentiment, with Grok summarising what people are saying right now.
5. **Content generation.** A marketing team drafts posts, replies and summaries at scale, where the low token price keeps the bill small.
6. **High-volume automation.** A support team routes thousands of routine tickets through Grok 4.1 Fast, where $0.20 per million input tokens makes the maths work.
7. **Image and video features.** An app adds AI image and short video generation through the same API key, without a second vendor.
8. **Model comparison.** A team tests the same prompt across Grok, GPT and Claude from one codebase, because the API shape is the same.

## Best for

1. **Budget-conscious developers.** Grok 4.1 Fast is one of the cheapest frontier-adjacent APIs, at $0.20 in and $0.50 out per million tokens.
2. **Apps that need live data.** If your answers must reflect what is happening on X right now, Grok is the only model family with that feed built in.
3. **Long-context work.** A 2 million token window on the cheap model suits codebases and document sets that other models cannot hold.
4. **Teams switching from OpenAI.** The OpenAI-compatible shape means a two-line change, not a rewrite, to try Grok.

## How to use the xAI API

1. **Create an account at console.x.ai.** Sign up with email, Google or X. New accounts get $25 in promotional credits.
2. **Create an API key.** Open the API Keys page in the console and create a key. Name it after where it will run.
3. **Load prepaid credits.** Add a payment method and buy credits. Usage is deducted from your balance.
4. **Point your SDK at the API.** Set the base URL to https://api.x.ai/v1 and use your key. The OpenAI Python SDK works as-is.
5. **Pick a model and send a request.** Use `grok-4.7` for the flagship or `grok-4-1-fast` for cheap high-volume work.

```python
import os
from openai import OpenAI

client = OpenAI(
    base_url="https://api.x.ai/v1",
    api_key=os.environ["XAI_API_KEY"],
)

response = client.chat.completions.create(
    model="grok-4-1-fast",
    messages=[
        {"role": "user", "content": "Summarise the latest posts about electric cars in three bullet points."}
    ],
)
print(response.choices[0].message.content)
```

## How to get the best results

1. **Use the cheap model first.** Run your evals on Grok 4.1 Fast before paying flagship prices. Most tasks do not need Grok 4.7.
2. **Use cached input.** Repeated prompts cost less: cached input on Grok 4.1 Fast drops to $0.05 per million tokens, a quarter of the standard rate.
3. **Use the batch API for big jobs.** If a job can wait, batch pricing cuts the price in half, to $0.10 in and $0.25 out per million tokens on Grok 4.1 Fast.
4. **Ask for live data explicitly.** Grok can search X, but say so in the prompt when you need fresh information, or it may answer from training data instead.
5. **Watch the credit balance.** Credits are prepaid and usage is deducted from your balance. Set a spending alert in the console so a runaway loop cannot drain the account.

## Prompts to try

These three prompts are ready to paste into the Playground or your own app. Replace the bracketed parts with your own details.

1. **Live news summary.** "Search X for the latest posts about [topic] from the last 24 hours. Summarise what happened in five bullet points, and quote the most shared post." Good for testing Grok's live data edge.
2. **Code review.** "Review this Python function for bugs, security issues and performance problems. List each issue with the line number and a fix: [paste code]." Good for Grok Code Fast on a real codebase.
3. **Long document questions.** "Read this document and answer three questions: what is the main argument, what evidence supports it, and what is missing? [paste document]." Good for the 2 million token context window.

## Pros and cons

**Pros:** one of the cheapest frontier APIs, live X data for fresh answers, 2 million token context on the cheap model, OpenAI-compatible so switching is a two-line change, $25 in signup credits, image and video endpoints on the same key.

**Cons:** no permanent free plan, only one-time credits. The $150 a month data-sharing credit program from early 2026 should be treated as ended unless your console shows it. Grok's live data is a strength and a risk: X posts can be wrong, so check claims before publishing. The company name and docs moved under SpaceXSI, which can confuse older guides. Rate limits depend on your spending tier, so heavy use needs a funded account.

## Pricing

The xAI API is pay per token, with prepaid credits and no monthly plan. Prices checked 6 December 2026 against the official pricing as reported by independent roundups dated November 2026.

- **Signup credits, $25.** New accounts get $25 in promotional credits. That buys about 125 million input tokens on Grok 4.1 Fast.
- **Grok 4.7, $2 in and $6 out per 1M tokens.** The current flagship, released 21 September 2026. Cached input $0.50.
- **Grok 4.3, $1.25 in and $2.50 out per 1M tokens.** The production sweet spot between price and quality.
- **Grok 4.1 Fast, $0.20 in and $0.50 out per 1M tokens.** The budget model, with a 2 million token context window. Cached input $0.05, batch $0.10 in and $0.25 out.
- **Grok Code Fast 1, $0.20 in and $1.50 out per 1M tokens.** The coding model, also with a 2 million token window.
- **Image generation, $0.02 per image.** Video generation from $0.05 per second at 480p.

There is no monthly fee. You buy credits, and the API deducts usage from your balance.

### Input price at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of Grok input prices per million tokens: Grok 4.1 Fast 0.20 dollars, Grok 4.3 1.25 dollars, Grok 4.7 2.00 dollars">
<title>Grok input prices per million tokens</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">Grok 4.1 Fast</text>
<rect x="110" y="10" width="12" height="18" fill="#2563eb" />
<text x="128" y="22" font-size="14" fill="#0f1e3d">$0.20</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">Grok 4.3</text>
<rect x="110" y="50" width="75" height="18" fill="#2563eb" />
<text x="191" y="62" font-size="14" fill="#0f1e3d">$1.25</text>
<text x="0" y="102" font-size="14" fill="#0f1e3d">Grok 4.7</text>
<rect x="110" y="90" width="120" height="18" fill="#7c3aed" />
<text x="236" y="102" font-size="14" fill="#0f1e3d">$2.00</text>
<text x="0" y="142" font-size="14" fill="#0f1e3d">Grok Code Fast</text>
<rect x="110" y="130" width="12" height="18" fill="#2563eb" />
<text x="128" y="142" font-size="14" fill="#0f1e3d">$0.20</text>
<text x="0" y="170" font-size="12" fill="#64748b">Input price in US dollars per million tokens, checked 6 December 2026. Output costs more.</text>
</svg>

## Responsible use

> **Note:** The data-sharing credit program lets xAI use your API prompts and outputs for model training, and the opt-in cannot be reversed once enabled. If you work with private material, do not opt in, and never send passwords or customer data through the API.

Do not send passwords, private customer data or trade secrets through the API unless you understand the data use rules. Do not present live X posts as verified fact: posts can be wrong, biased or fake, so check claims against a reliable source before publishing. For health, legal or financial decisions, treat Grok as a starting point and check with a qualified person. Keep your API key out of source control and rotate it if it leaks.

## xAI API vs alternatives

**OpenAI API** has the largest model range and the biggest ecosystem, with image, audio and video models plus the most third-party tooling. The xAI API is cheaper per token and has live X data, but OpenAI's models are stronger on some reasoning benchmarks.

**Anthropic API** is the pick for careful long-form writing and coding agents, with Claude models many developers prefer for reasoning. The xAI API undercuts it sharply on price, with Grok 4.1 Fast at $0.20 in against Sonnet 5.5 at $2, and adds live data.

**Gemini API** has a generous free tier and deep Google integration, with Gemini in AI Studio for testing. The xAI API has no free tier, but its cheapest model is cheaper than Gemini's paid rates, and its 2 million token window matches Google's long context.

### Compare at a glance

| | xAI API | OpenAI API | Anthropic API | Gemini API |
|---|---|---|---|---|
| Free plan | $25 signup credit only | $5 free credit for new accounts | $5 free credit for new accounts | Free tier on some models |
| Paid from | Pay per token, no monthly fee | Pay per token | Pay per token | Pay per token |
| Flagship input price | $2 per 1M (Grok 4.7) | $2 per 1M (GPT-6.2 Sol) | $2 per 1M (Sonnet 5.5) | $4 per 1M (Carbon) |
| Cheapest model input | $0.20 per 1M (Grok 4.1 Fast) | $0.10 per 1M (GPT-6 Luna) | $0.10 per 1M (Haiku 5.5) | $0.75 per 1M (Flash 3.8) |
| Largest context | 2M tokens (Grok 4.1 Fast) | 1M tokens | 1M tokens | 1M tokens |
| Live web data | Yes, from X | Yes, web search | Yes, web search | Yes, Google Search |
| OpenAI-compatible | Yes | Native | No | No |

Prices checked 6 December 2026. Check the official site before you build a budget, because prices change.

## Watch: xAI API in action

Two videos, both checked 6 December 2026:

- **How to Get Your Grok API Key (xAI Console) 2026** (YouTube). A short walkthrough of the console, where to find the API Keys page, and how to create a key. [Watch on YouTube](https://www.youtube.com/watch?v=bZuW0NVTE3I)
- **How to Get a Grok 3 API Key (Step-by-Step Tutorial)** (YouTube). The older model name is out of date, but the console steps for creating a key and loading credits still apply. [Watch on YouTube](https://www.youtube.com/watch?v=u91oj8N-B0M)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free credits, Grok prices, the flagship model, getting a key, OpenAI SDK compatibility, live data, image and video, Grok Code Fast, data sharing and ownership.

## Source

Facts and prices checked 6 December 2026 against the official Grok docs and pricing as reported by independent roundups dated November 2026. Re-check on the official site before building: https://x.ai
