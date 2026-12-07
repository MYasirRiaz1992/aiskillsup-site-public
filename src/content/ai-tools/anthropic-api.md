---
id: AIT-0211
title: Anthropic API
slug: anthropic-api
description: "The Anthropic API gives developers access to Claude models Fable, Opus, Sonnet and Haiku. Pay per token, with prompt caching and Batch."
category: ai-coding-tools
topics: [api, coding, llm]
entities: [anthropic-api, anthropic]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: Is the Anthropic API free?
    a: "There is no standing free plan, but new accounts get $5 in free API credits to try it. After that you pay per token."
  - q: How much does the Anthropic API cost?
    a: "Haiku 5.5 costs $0.10 per million input tokens, Sonnet 5.5 costs $2, Opus 5.5 costs $4 and Fable 5.2 costs $8. Output costs more than input."
  - q: What is the difference between the Anthropic API and Claude?
    a: "Claude is the chat app with monthly plans. The API is a developer service that lets your own app call Claude models, billed per token."
  - q: How do I get an Anthropic API key?
    a: "Create an account at platform.claude.com, add credit on the Billing page, then create a key under API Keys and store it as an environment variable."
  - q: Which Claude model should I use?
    a: "Haiku 5.5 for high-volume simple work, Sonnet 5.5 for everyday coding and writing, Opus 5.5 for long agentic work, and Fable 5.2 for the hardest reasoning."
  - q: What is prompt caching?
    a: "Prompt caching stores a repeated prompt prefix so later calls read it at a tenth of the price. It suits long documents and system prompts you send often."
  - q: What is the Batch API?
    a: "The Batch API runs non-urgent requests asynchronously at 50 percent off. It suits bulk jobs like labelling, extraction and evaluation."
  - q: Why does Haiku 5.5 have two prices?
    a: "Haiku 5.5 costs $0.10 per million input tokens for prompts up to 100,000 tokens, and $0.50 above that line. Long prompts cost five times more."
  - q: Does Anthropic train on my API data?
    a: "No. Anthropic states that inputs and outputs sent through the API are not used to train its models by default."
  - q: What is Claude Code?
    a: "Claude Code is Anthropic's coding agent. It runs in the terminal, reads your codebase, makes changes and runs tests, and it is included in paid Claude plans."
vendor: Anthropic
officialUrl: https://platform.claude.com
pricing:
  free: false
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-06
alternatives: [openai-api, gemini-api, mistral-ai]
kind: tool
---

## Summary

The Anthropic API is the developer service behind Claude. It lets your own app call Claude models, from the tiny Haiku to the flagship Fable, and pay per token. It is known for careful writing, long documents and coding, with prompt caching that cuts the cost of repeated prompts.

## Key facts

| | |
|---|---|
| What it does | Developer API for Claude models, plus Claude Code and agent tools |
| Vendor | Anthropic |
| Free plan | No, but new accounts get $5 in free credit |
| Paid plans from | $0.10 per million input tokens (Haiku 5.5) |
| Current models | Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5 |
| Context window | Up to 1 million tokens, 128,000 max output |
| Platforms | Web, Python and TypeScript SDKs |
| Official site | https://platform.claude.com |
| Facts checked on | 6 December 2026 |

## What is the Anthropic API?

The Anthropic API is how developers use Claude inside their own software. Claude is the chat app you open in a browser. The API is the same family of models, reached through code, so your app can write, code, summarise, classify and run agents on its own.

Every call goes through the Messages API. You send a model name, a maximum output length, a system prompt and a list of messages. The reply comes back as a list of content blocks, not a single string, so your code reads the text block it needs. The API is stateless: it remembers nothing between calls unless your app stores the conversation and sends it back.

Four models cover the range. Haiku 5.5 is the fastest and cheapest, for high-volume work. Sonnet 5.5 is the everyday pick for coding and writing. Opus 5.5 handles long-running agentic work. Fable 5.2, released 9 November 2026, is the top model for demanding reasoning. All four share a 1 million token context window and a 128,000 token maximum output.

The API also powers Claude Code, Anthropic's coding agent, which runs in your terminal and works across a codebase. And your API data is not used to train Anthropic's models by default, which matters for teams handling private material.

> **Tip:** Start on Sonnet 5.5 for most work. It is the best balance of speed, cost and quality in the Claude family, and it handles coding, writing and analysis without the flagship price.

## Features

1. **Messages API.** A simple, stable API for chat. Send a model, a token limit and messages, and get structured content blocks back.
2. **Four-model range.** Haiku, Sonnet, Opus and Fable cover a hundredfold price range, from $0.10 to $8 per million input tokens.
3. **Prompt caching.** Repeated prompt prefixes are cached and read back at a tenth of the input price, which suits long documents and system prompts.
4. **Batch API.** Non-urgent requests run asynchronously at 50 percent off, ideal for bulk labelling, extraction and evaluation.
5. **Tool use and computer use.** Claude can call your functions, use a computer interface, and work through multi-step tasks on its own.
6. **Claude Code.** A coding agent in the terminal that reads code, makes changes, runs tests and opens pull requests, included in paid Claude plans.

## Use cases

1. **Long document work.** A legal team feeds a 200,000 token contract to Claude and gets a summary, with prompt caching keeping the cost low.
2. **Coding assistance.** A developer asks Claude to explain a bug, write a function, or review a pull request with a terse senior reviewer voice.
3. **Customer support drafts.** A support app drafts replies from a knowledge base, and a human approves them before sending.
4. **Content editing.** An editor sends a draft and gets line edits, tone fixes and a shorter version, with reasons for each change.
5. **Data extraction.** A research team pulls names, dates and figures from thousands of PDFs into structured tables.
6. **Classification at scale.** A moderation team labels millions of short texts with Haiku, using the Batch API at half price.
7. **Agents.** A research agent plans a task, searches sources, reads documents and returns a structured report with citations.
8. **Code review.** A team runs Claude Code over pull requests to catch bugs, security issues and style problems before merge.

## Best for

1. **Developers who write long-form apps.** Claude's careful writing and long context suit documents, editing and research tools.
2. **Coding teams.** Claude Code and Sonnet 5.5 are strong picks for everyday development work.
3. **High-volume apps.** Haiku 5.5 and the Batch API keep the cost of millions of small calls very low.
4. **Privacy-conscious teams.** API data is not used for training by default, and Anthropic publishes clear data terms.

## How to use the Anthropic API

1. **Create an account.** Sign up at platform.claude.com, then check the Billing page and add credit. New accounts get $5 in free credit.
2. **Create an API key.** Go to API Keys, create a key, and copy it at once. The console shows it only once.
3. **Store the key safely.** Save it as an environment variable, for example `ANTHROPIC_API_KEY`, and never paste it into code or a public repo.
4. **Install the SDK.** Run `pip install anthropic` for Python or `npm install @anthropic-ai/sdk` for TypeScript.
5. **Make your first call.** Send a short prompt to Sonnet 5.5 and print the text block, as in the code sample below.

```python
import os
import anthropic

client = anthropic.Anthropic(api_key=os.environ["ANTHROPIC_API_KEY"])

response = client.messages.create(
    model="claude-sonnet-5-5",
    max_tokens=256,
    system="You are a terse senior code reviewer.",
    messages=[{"role": "user", "content": "Review this function in one paragraph: def add(a, b): return a - b"}],
)

print(response.content[0].text)
```

## How to get the best results

1. **Use a system prompt.** The system prompt sets the persona and the rules. A terse reviewer prompt gives terse reviews, and a teacher prompt gives explanations.
2. **Cache long prompts.** Put stable content such as documents and instructions at the start of the prompt, and mark it cacheable, so later calls read it at a tenth of the price.
3. **Keep Haiku prompts under 100,000 tokens.** Haiku 5.5 costs five times more above that line, so split long documents or switch to Sonnet for the long ones.
4. **Use Batch for bulk work.** If a job can wait hours, the Batch API halves the cost. It is ideal for labelling and evaluation runs.
5. **Set max_tokens on every call.** An uncapped call can run to 128,000 output tokens. A cap keeps cost and latency under control.

## Prompts to try

These three prompts work well through the API. Send them as the user message with a short system prompt that sets the role.

1. **Review buggy code.** System: "You are a terse senior reviewer. One paragraph, no flattery." User: "Review this function and name the bug: [paste code]." Good for testing direct, useful criticism.
2. **Summarise a long document.** System: "You summarise long documents in plain English." User: "Summarise this report in 5 bullet points: the decision, the evidence, the cost, the risk, and the next step. [paste text]." Good for testing structure and compression.
3. **Extract data as JSON.** System: "You extract data and reply in JSON only." User: "Extract the invoice number, date, vendor and total from this invoice. Reply in JSON with keys invoice_number, date, vendor and total. [paste text]." Good for testing structured outputs.

## Pros and cons

**Pros:** excellent writing and long-document handling, a 1 million token context on every current model, prompt caching at a tenth of the price, Batch at half price, Claude Code included in paid plans, and API data not used for training by default.

**Cons:** no standing free plan, so every test costs money after the $5 credit. Haiku's price jumps fivefold above 100,000 tokens, which can surprise you. There is no image generation and no built-in web search on the API. Fable 5.2 is the most expensive model per token in the Claude family.

## Pricing

The Anthropic API has no monthly fee and no standing free plan. New accounts get $5 in free API credits. After that you pay per million tokens. Prices below are standard rates, checked 6 December 2026 against Anthropic's pricing and models pages as reported by independent guides dated October to December 2026.

- **Haiku 5.5, $0.10 in / $0.50 out.** For prompts up to 100,000 tokens. Above that line it costs $0.50 in and $2.50 out. Cache read $0.01 per million tokens.
- **Sonnet 5.5, $2.00 in / $10.00 out.** The everyday model. Cache read $0.10 per million tokens.
- **Opus 5.5, $4.00 in / $20.00 out.** For long-running agentic coding and knowledge work. Cache read $0.20 per million tokens.
- **Fable 5.2, $8.00 in / $40.00 out.** The flagship, released 9 November 2026. Cache read $0.20 per million tokens.
- **Batch API, 50 percent off.** All four models cost half price on batch requests.
- **Cache writes.** Writing a 5-minute cache costs 1.25 times the input rate, and a 1-hour cache costs twice the input rate.

Claude Max at $100 a month and Ultra at $200 a month include $100 and $200 in monthly API credits. Enterprise plans cost $20 per seat per month plus usage at API rates.

### Input price at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of Anthropic API input prices per million tokens: Haiku 0.10 dollars, Sonnet 2 dollars, Opus 4 dollars, Fable 8 dollars">
<title>Anthropic API input prices per million tokens</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">Haiku</text>
<rect x="70" y="10" width="4" height="18" fill="#2563eb" />
<text x="80" y="22" font-size="14" fill="#0f1e3d">$0.10</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">Sonnet</text>
<rect x="70" y="50" width="75" height="18" fill="#2563eb" />
<text x="100" y="62" font-size="14" fill="#0f1e3d">$2.00</text>
<text x="0" y="102" font-size="14" fill="#0f1e3d">Opus</text>
<rect x="70" y="90" width="150" height="18" fill="#2563eb" />
<text x="226" y="102" font-size="14" fill="#0f1e3d">$4.00</text>
<text x="0" y="142" font-size="14" fill="#0f1e3d">Fable</text>
<rect x="70" y="130" width="300" height="18" fill="#7c3aed" />
<text x="376" y="142" font-size="14" fill="#0f1e3d">$8.00</text>
<text x="0" y="170" font-size="12" fill="#64748b">Input price in US dollars per million tokens, standard rates, checked 6 December 2026.</text>
</svg>

## Responsible use

> **Note:** Your API key is shown only once when you create it. Copy it at once, store it as an environment variable, and never paste it into code, a chat message or a public repo.

Do not send passwords, private customer data or trade secrets through the API unless your data agreement covers it. Check model output before it reaches customers, especially facts, prices and legal claims. Watch the Haiku 100,000 token line, because a long prompt costs five times more without warning. Set spend limits before launch, because a bug in a loop can burn through credits in minutes.

## Anthropic API vs alternatives

**OpenAI API** is the closest rival. It offers image generation, realtime voice and the widest tool set. Claude wins on long documents, careful writing and coding, and its prompt caching is simpler to use well.

**Gemini API** is Google's answer. Its free tier covers several models, which makes it the cheapest way to start. Claude's API is stronger for writing and coding, and its Batch and caching discounts are clearer.

**Mistral AI** is the open-weight option. Its models are cheaper per token and can be self-hosted. Claude wins on reasoning quality and on Claude Code, which has no equal in the Mistral lineup.

### Compare at a glance

| | Anthropic API | OpenAI API | Gemini API | Mistral AI |
|---|---|---|---|---|
| Free plan | $5 free credit for new accounts | No | Yes, free tier on some models | Yes, free Experiment mode |
| Input price from | $0.10 per million tokens | $0.10 per million tokens | $0.25 per million tokens | $0.10 per million tokens |
| Flagship input price | $8.00 (Fable 5.2) | $8.00 (GPT-6.2 Astra) | $4.00 (Gemini 4 Carbon) | $0.70 (Mistral Large 4) |
| Best for | Long documents, careful writing | Agents and broad tooling | Free tier and Google apps | Low cost and open weights |
| Batch discount | 50 percent off | 50 percent off | 50 percent off | 50 percent off |
| Coding agent | Claude Code | Codex | Antigravity | Vibe |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: Anthropic API in action

Two videos, both checked 6 December 2026:

- **Mastering Claude AI: Day 2 | Anthropic API, SDKs and Streaming** (YouTube, Clever Corner). A full masterclass on API keys, the Messages API, system prompts, streaming and prompt caching. [Watch on YouTube](https://www.youtube.com/watch?v=JMQgJMyw_zY)
- **LLM API Tutorial 4: Streaming, Sampling Parameters** (YouTube, iTV). Streaming and sampling across OpenAI, Claude and Gemini, with the official SDKs in Python. [Watch on YouTube](https://www.youtube.com/watch?v=u_GC0UMM5UI)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, cost, Claude, API keys, model choice, prompt caching, Batch, Haiku pricing, training data and Claude Code.

## Source

Facts and prices checked 6 December 2026 against Anthropic's pricing page and independent price guides dated October to December 2026. API rates are per Anthropic's published rate card. Re-check on the official site before buying: https://platform.claude.com/docs
