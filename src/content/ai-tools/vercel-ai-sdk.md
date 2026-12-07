---
id: AIT-0226
title: Vercel AI SDK
slug: vercel-ai-sdk
description: "The Vercel AI SDK is a free open-source TypeScript toolkit for building AI apps and agents, with one API for every model provider."
category: ai-coding-tools
topics: [api, coding, llm]
entities: [vercel-ai-sdk, vercel]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: Is the Vercel AI SDK free?
    a: "Yes. The SDK is free and open source under the Apache 2.0 licence. You pay only for the model tokens you use, at the provider's own list price."
  - q: Which languages does the Vercel AI SDK support?
    a: "TypeScript and JavaScript only. The ai package version 7 needs Node.js 22 or newer."
  - q: What is the Vercel AI Gateway?
    a: "AI Gateway is Vercel's single endpoint for more than 100 models. Model strings like anthropic/claude-sonnet-5.5 route through it by default, at provider list prices with no markup."
  - q: How do I install the Vercel AI SDK?
    a: "Run npm install ai. For a chat app, also install @ai-sdk/react and a provider package such as @ai-sdk/anthropic, plus zod for structured output."
  - q: Do I need a Vercel account to use the SDK?
    a: "No. The SDK runs anywhere Node.js runs. You only need a Vercel account if you use AI Gateway credits or deploy on Vercel."
  - q: How do I switch model providers?
    a: "Change the model string in one line, for example from openai/gpt-6-astra to anthropic/claude-sonnet-5.5. The rest of your code stays the same."
  - q: What is ToolLoopAgent?
    a: "ToolLoopAgent is the SDK's built-in agent loop. It calls the model, runs tools, and repeats until the job is done, up to 20 steps by default."
  - q: Does the Vercel AI SDK support MCP?
    a: "Yes. The @ai-sdk/mcp package is an MCP client with HTTP, SSE and stdio transports, OAuth and opt-in retries, so agents can use MCP tools."
  - q: Can I use my own API keys with the SDK?
    a: "Yes. Install a provider package such as @ai-sdk/openai and pass your own key. That is called bring-your-own-key, and Vercel adds no markup to the tokens."
  - q: What is the difference between AI SDK Core and AI SDK UI?
    a: "Core is the server-side API for text, structured data, tool calls and agents. UI is the client-side hooks, like useChat, that stream results into React, Vue, Svelte and Angular."
vendor: Vercel
officialUrl: https://ai-sdk.dev
pricing:
  free: true
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-06
alternatives: [langchain, llamaindex, google-ai-studio]
kind: tool
---

## Summary

The Vercel AI SDK is a free, open-source TypeScript toolkit for building AI apps and agents. One API covers text, structured data, tool calls and streaming chat across all providers, and swapping models takes one line of code. It ships with the Vercel AI Gateway, which routes calls to more than 100 models at list prices with no markup.

## Key facts

| | |
|---|---|
| What it does | TypeScript toolkit for building AI apps and agents with one API for every model |
| Vendor | Vercel |
| Free plan | Yes, free and open source, Apache 2.0 licence |
| Paid plans from | No paid plan for the SDK. AI Gateway gives $5 free credit every 30 days, then pay as you go |
| Current version | AI SDK 7, Node.js 22 or newer |
| Platforms | Web, Node.js, React, Next.js, Vue, Svelte, Angular |
| Official site | https://ai-sdk.dev |
| Facts checked on | 6 December 2026 |

## What is the Vercel AI SDK?

The Vercel AI SDK is the standard TypeScript library for adding AI to a web app. You install one package, `ai`, and you get functions like `generateText` and `streamText` that work the same way no matter which model sits behind them. Swap OpenAI for Anthropic or Google by changing the model string, and the rest of your code stays untouched.

The SDK has three parts. AI SDK Core is the server-side API for generating text, structured objects and tool calls, and for building agents. AI SDK UI is the client-side hooks, like `useChat`, that stream results into React, Vue, Svelte and Angular. AI Gateway is the default route for model strings, reaching more than 100 models through one endpoint with one API key.

The SDK is not a hosted service and it does not run models itself. It is a library that calls model providers for you. That is why it is free: you pay the provider for tokens, and Vercel adds no markup when you route through AI Gateway.

> **Tip:** Start with a model string and AI Gateway, not a provider package. It needs one API key, it works for every provider, and the $5 free credit every 30 days covers a real prototype before you pay anything.

## Features

1. **One API for every model.** `generateText` and `streamText` work the same for OpenAI, Anthropic, Google, xAI, Mistral and more.
2. **Streaming built in.** Responses stream token by token to the browser, with no custom parsing code to write.
3. **Structured output.** Generate typed JSON with Zod schemas, so the model returns data your code can trust.
4. **Tool calling and agents.** ToolLoopAgent runs the full agent loop: call the model, run tools, repeat until done, with human approval on sensitive tools.
5. **MCP client.** The `@ai-sdk/mcp` package connects agents to MCP tools over HTTP, SSE or stdio, with OAuth and retries.
6. **AI Gateway.** One endpoint for more than 100 models, with provider fallbacks, no markup on tokens, and bring-your-own-key on the paid tier.

## Use cases

1. **Chatbots.** A team builds a support chatbot in Next.js with `useChat`, streaming answers from Claude or GPT-6.
2. **AI features in a SaaS app.** A product adds a "summarise this" button that calls the cheapest model that does the job well.
3. **Agents.** A developer builds an agent that reads a ticket, checks a database with tools, and drafts a reply for a human to approve.
4. **Content tools.** A marketing app generates headlines and product copy as structured JSON, ready to save straight to a database.
5. **Multi-model comparison.** A team tests the same prompt on four models and picks the best one for each task, changing one string per test.
6. **Voice and video apps.** An app generates speech and transcribes audio through the same SDK, alongside text.
7. **Internal tools.** A company builds a dashboard where staff ask questions in plain English and get charts back.
8. **Migration between providers.** A startup moves from one model vendor to another without rewriting its app, because only the model string changes.

## Best for

1. **TypeScript and JavaScript teams.** If your stack is Next.js, React, Vue or Svelte, the SDK fits without a new language or runtime.
2. **Teams that compare models.** One API makes it cheap to test several providers and pick the best model per task.
3. **Production chat apps.** Streaming, tool approval and provider fallbacks cover the pieces a real product needs.
4. **Indie hackers and startups.** The SDK is free, the Gateway gives $5 of credit every 30 days, and bring-your-own-key adds no markup.

## How to use the Vercel AI SDK

1. **Install Node.js 22 or newer.** The `ai` package version 7 needs Node 22, so check your version first.
2. **Install the SDK.** Run `npm install ai`. For a chat app, also run `npm install @ai-sdk/react zod`.
3. **Get an AI Gateway key.** Create a free Vercel account, open AI Gateway, and copy your key. Or install a provider package and use your own key instead.
4. **Save the key safely.** Put it in `.env.local` as `AI_GATEWAY_API_KEY`, and never paste it into code or a public repo.
5. **Make your first call.** Call `generateText` with a model string and a prompt, as in the code sample below.

```typescript
import { generateText } from "ai";

const { text } = await generateText({
  model: "anthropic/claude-sonnet-5.5",
  prompt: "Explain what a streaming response is in one sentence.",
});

console.log(text);
```

## How to get the best results

1. **Use the right model for each job.** A small model handles summaries and classification. Save the flagship model for hard reasoning and long documents.
2. **Add a fallback.** AI Gateway supports provider fallbacks, so if one model fails, the next one answers. Set it up before launch, not after an outage.
3. **Validate structured output with Zod.** Never trust raw model JSON. A Zod schema turns a hopeful parse into a guaranteed shape.
4. **Ask for human approval on risky tools.** Use tool approval for anything that spends money, deletes data or sends a message. The SDK supports per-tool approval with HMAC-signed confirmations.
5. **Watch the major versions.** The SDK shipped three major versions in about a year, each with breaking changes. Pin your version in `package.json` and read the migration guide before upgrading.

## Prompts to try

These three prompts work well through the Vercel AI SDK. Send them as the user message with a short system instruction that sets the role.

1. **Explain a function.** "Explain what this function does in plain English, line by line, then list one edge case it misses. [paste function]." Good for testing code help through the SDK.
2. **Draft a reply.** "Draft a polite reply to this customer email in under 80 words, using a warm tone. [paste email]." Good for testing a support chatbot flow.
3. **Return JSON.** "Read this text and return JSON with fields title, author and three key points. [paste text]." Good for testing structured output with a Zod schema.

## Pros and cons

**Pros:** free and open source, one API for every provider, streaming and structured output built in, a real agent loop with tool approval, MCP support, and no markup on Gateway tokens.

**Cons:** TypeScript only, so Python teams need another tool. Three major versions in about a year means upgrades break code. Model strings route through AI Gateway by default, which needs a Vercel key, and the docs assume you already know TypeScript.

## Pricing

The Vercel AI SDK itself is free and open source. There is no paid plan for the library. What you pay for is model tokens, and the price depends on how you reach the model. Prices below were checked 6 December 2026.

- **AI SDK, $0.** Free, Apache 2.0 licence, install with `npm install ai`.
- **AI Gateway, $5 free credit every 30 days.** The credit ends after your first paid transaction. After that, tokens cost the provider's list price, with zero markup.
- **Bring-your-own-key, 0 percent markup.** Use your own provider keys and pay the provider directly, with no extra charge from Vercel.
- **Model tokens, provider list prices.** Flagship input prices per million tokens: Mistral Large 4 $0.70, Gemini 4 Carbon $4.00, GPT-6.2 Astra $8.00, Claude Fable 5.2 $8.00.
- **Vercel hosting, separate.** Deploying on Vercel has its own plans and is not part of the SDK price.

The cheapest way to start is the Gateway's $5 free credit. A small prototype that makes a few hundred calls a month can run for free.

### Flagship input price at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of flagship model input prices per million tokens through AI Gateway: Mistral 0.70 dollars, Gemini 4 dollars, GPT-6.2 8 dollars, Claude 8 dollars">
<title>Flagship model input prices per million tokens</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">Mistral</text>
<rect x="70" y="10" width="26" height="18" fill="#2563eb" />
<text x="102" y="22" font-size="14" fill="#0f1e3d">$0.70</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">Gemini</text>
<rect x="70" y="50" width="150" height="18" fill="#2563eb" />
<text x="226" y="62" font-size="14" fill="#0f1e3d">$4.00</text>
<text x="0" y="102" font-size="14" fill="#0f1e3d">GPT-6.2</text>
<rect x="70" y="90" width="300" height="18" fill="#2563eb" />
<text x="376" y="102" font-size="14" fill="#0f1e3d">$8.00</text>
<text x="0" y="142" font-size="14" fill="#0f1e3d">Claude</text>
<rect x="70" y="130" width="300" height="18" fill="#7c3aed" />
<text x="376" y="142" font-size="14" fill="#0f1e3d">$8.00</text>
<text x="0" y="170" font-size="12" fill="#64748b">Input price in US dollars per million tokens at provider list rates, zero markup, checked 6 December 2026.</text>
</svg>

## Responsible use

> **Note:** Your API key is a password. Never put it in client-side code or a public repo. Keep keys on the server side, and rotate them at once if one leaks.

Do not send passwords or private customer data to any model unless your data agreement covers it. Check model output before it reaches customers, especially facts, prices and legal claims. Use tool approval for any tool that spends money, deletes data or sends a message. Pin your SDK version in `package.json`, because major versions ship with breaking changes.

## Vercel AI SDK vs alternatives

**LangChain** is the Python-first framework for agents and RAG, with the LangSmith platform for tracing and deployment. The Vercel AI SDK wins for TypeScript teams that want one API and a light library instead of a full platform.

**LlamaIndex** is the data framework for connecting LLMs to your documents, with parsing and indexing built in. The Vercel AI SDK wins for general app building, chat UIs and provider switching, where data indexing is not the job.

**Google AI Studio** is Google's free playground for testing Gemini prompts and getting an API key. The Vercel AI SDK wins when you ship a real app, because it covers every provider, streaming, tools and agents in one library.

### Compare at a glance

| | Vercel AI SDK | LangChain | LlamaIndex | Google AI Studio |
|---|---|---|---|---|
| Free plan | Yes, free and open source | Yes, free and open source | Yes, free and open source | Yes, free playground |
| Language | TypeScript only | Python and TypeScript | Python and TypeScript | Browser, any language via API |
| Paid plans from | $0, Gateway pay as you go | $39 a seat a month (LangSmith Plus) | $500 a month (LlamaParse Pro) | Pay per token |
| Best for | TypeScript chat apps and agents | Python agents and RAG | Connecting LLMs to documents | Testing Gemini prompts free |
| MCP support | Yes, built-in client | Yes | Yes | No |
| Model switching | One line, any provider | Code change per provider | Code change per provider | Gemini only |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: Vercel AI SDK in action

One video, checked 6 December 2026:

- **Vercel AI SDK Crash Course: Build a Next.js AI Agent from Scratch** (YouTube, LearnWithSumit). Build a full Next.js AI customer support agent with the Google Gemini API, covering tool calling, streaming, structured output and deployment. [Watch on YouTube](https://www.youtube.com/watch?v=obim9ba6Vmg)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, languages, AI Gateway, installation, Vercel accounts, provider switching, ToolLoopAgent, MCP, API keys and Core versus UI.

## Source

Facts and prices checked 6 December 2026 against the official Vercel AI SDK docs and independent reviews dated October to December 2026. Re-check on the official site before buying: https://ai-sdk.dev/docs
