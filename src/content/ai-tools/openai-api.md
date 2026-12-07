---
id: AIT-0210
title: OpenAI API
slug: openai-api
description: "The OpenAI API lets developers build apps with GPT-6 models through code. Pay per token, with no monthly fee, plus Batch and Fast modes."
category: ai-coding-tools
topics: [api, coding, llm]
entities: [openai-api, openai]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: Is the OpenAI API free?
    a: "No. The API is pay as you go. You buy credits and pay per token, with no monthly fee and no standing free plan."
  - q: How much does the OpenAI API cost?
    a: "It depends on the model. GPT-6 Luna costs $0.10 per million input tokens, GPT-6.2 Sol costs $2, and GPT-6.2 Astra costs $8. Output costs more than input."
  - q: What is the difference between the OpenAI API and ChatGPT?
    a: "ChatGPT is a chat app with monthly plans. The API is a developer service that lets your own app call the same models, billed per token."
  - q: How do I get an OpenAI API key?
    a: "Create an account at platform.openai.com, add a payment method, buy credits, then create a key under API keys and store it as an environment variable."
  - q: What is the Batch API?
    a: "The Batch API runs non-urgent requests asynchronously at 50 percent off standard prices. It suits bulk jobs like classification and data processing."
  - q: What is Fast mode?
    a: "Fast mode is OpenAI's priority processing tier, renamed from Priority on 30 July 2026. It doubles standard rates in exchange for faster responses."
  - q: Does OpenAI train on my API data?
    a: "No. OpenAI states that data sent through the API is not used to train its models by default, which is a key reason teams choose the API over the chat app."
  - q: What is the Responses API?
    a: "The Responses API is OpenAI's main API for building agents. It combines chat, built-in tools like web search and file search, and multi-step reasoning in one call."
  - q: What happens when a prompt passes 272,000 tokens?
    a: "Long-context pricing applies. Input and cache rates double and output rates rise 1.5 times for the whole request, so keep prompts under that line when you can."
  - q: Can I use the OpenAI API for images and voice?
    a: "Yes. The same platform offers image generation, realtime voice, transcription and translation, each billed at its own per-token or per-minute rate."
vendor: OpenAI
officialUrl: https://platform.openai.com
pricing:
  free: false
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-06
alternatives: [anthropic-api, gemini-api, deepseek]
kind: tool
---

## Summary

The OpenAI API is the developer service behind ChatGPT's models. It lets your own app send prompts to GPT-6 models and get answers back, through code. You pay per token, with no monthly fee, and you pick the model that fits each job, from the cheapest Luna to the flagship Astra.

## Key facts

| | |
|---|---|
| What it does | Developer API for GPT-6 models, plus image, voice and search tools |
| Vendor | OpenAI |
| Free plan | No, pay as you go with prepaid credits |
| Paid plans from | $0.10 per million input tokens (GPT-6 Luna) |
| Current models | GPT-6.2 Astra, GPT-6.2 Sol, GPT-6.1 Terra, GPT-6 Luna |
| Platforms | Web, Python and JavaScript SDKs |
| Official site | https://platform.openai.com |
| Facts checked on | 6 December 2026 |

## What is the OpenAI API?

The OpenAI API is how developers use OpenAI's models inside their own software. ChatGPT is the chat app you open in a browser. The API is the same intelligence, reached through code, so your app can summarise documents, answer customers, write code, or run agents on its own.

You send a request with a prompt, a model name and settings, and the API returns a completion. Your app can also use built-in tools: web search for current facts, file search over your documents, code execution in a hosted container, and image generation. The Responses API ties these together, so one call can reason, search and act.

Billing is per token. A token is roughly three quarters of a word in English. Input tokens are what you send, output tokens are what the model writes, and output costs far more than input on every model. There is no monthly fee. You buy credits, set spend limits, and get email alerts at 80 and 100 percent of your limit.

The API is not the chat app. It has no memory between calls unless your app stores the conversation. It has no interface of its own. And your API data is not used to train OpenAI's models by default, which matters for teams handling customer or business data.

> **Tip:** Start every project on GPT-6 Luna or GPT-6.1 Terra. They cost a fraction of Astra, and most everyday jobs, such as classification, extraction and short summaries, do not need the flagship model at all.

## Features

1. **Responses API.** The main API for building agents. One call can reason, call tools, search the web and search your files, with state handled across steps.
2. **Chat Completions.** The classic chat endpoint. Send a list of messages with roles and get a reply, with streaming for live responses.
3. **GPT-6 model family.** Four tiers from Luna at $0.10 per million input tokens to Astra at $8, so you can match cost to the job.
4. **Built-in tools.** Web search at $10 per 1,000 calls, file search with 1 GB of storage free, code interpreter and hosted shell containers.
5. **Realtime voice.** The Realtime API runs live voice conversations, with transcription and translation billed per minute.
6. **Agents SDK.** A framework for building multi-agent workflows with handoffs, guardrails and tracing, on top of the Responses API.

## Use cases

1. **Customer support replies.** An app drafts answers from a knowledge base and a human approves them before they go out.
2. **Document summarisation.** A law firm feeds a contract to the API and gets a plain-language summary with the key clauses flagged.
3. **Code assistance.** A developer tool sends code and an error message, and the API explains the bug and suggests a fix.
4. **Data extraction.** A finance team pulls invoice numbers, dates and totals from thousands of PDFs into a table.
5. **Content generation.** A marketing app writes product descriptions in a brand voice, one per product, at scale.
6. **Chatbots.** A website embeds a chat widget that answers product questions from the company's own documents.
7. **Translation.** An app translates user content into many languages, with the model keeping tone and context.
8. **Agents.** A research agent plans a task, searches the web, reads sources and returns a structured report with citations.

## Best for

1. **Developers building AI features.** Anyone adding chat, summarisation or generation to an app, without training a model.
2. **Startups.** Pay as you go means a small team can ship an AI feature with a few dollars of credits.
3. **Enterprises.** Usage tiers, spend limits, data residency options and a no-training default suit production workloads.
4. **Agent builders.** The Responses API and Agents SDK are built for multi-step work, not just one-shot chat.

## How to use the OpenAI API

1. **Create an account.** Sign up at platform.openai.com, add a payment method and buy credits. Then create an API key under API keys.
2. **Store the key safely.** Save it as an environment variable, for example `OPENAI_API_KEY`, and never paste it into code or commit it to a public repo.
3. **Install the SDK.** Run `pip install openai` for Python or `npm install openai` for JavaScript, then import the client in your code.
4. **Make your first call.** Send a short prompt to the cheapest model and print the reply, as in the code sample below.
5. **Set limits and watch usage.** Turn on spend limits and email alerts in the dashboard, and check the usage page after your first day of traffic.

```python
import os
from openai import OpenAI

client = OpenAI(api_key=os.environ["OPENAI_API_KEY"])

response = client.responses.create(
    model="gpt-6.1-terra",
    input="Explain what an API is in one sentence, for a beginner."
)

print(response.output_text)
```

## How to get the best results

1. **Pick the cheapest model that works.** Test Luna and Terra first. Only move to Sol or Astra when the cheaper model fails the task.
2. **Cache repeated prompts.** Cached input costs 90 percent less than fresh input, so reuse system prompts and long documents instead of resending them.
3. **Use Batch for bulk work.** If a job can wait, the Batch API cuts prices in half. It is ideal for classifying or labelling large sets of data.
4. **Keep prompts under 272,000 tokens.** Crossing that line doubles input rates and raises output rates 1.5 times for the whole request.
5. **Set max output tokens.** An uncapped call can run long and cost far more than planned. A cap keeps both cost and latency under control.

## Prompts to try

These three prompts work well through the API. Send them as the user message with a short system prompt that sets the role.

1. **Summarise a document.** System: "You summarise documents in plain English." User: "Summarise this contract in 5 bullet points: the parties, the term, the price, the termination clause, and the biggest risk for the buyer. [paste text]." Good for testing extraction and structure.
2. **Classify support tickets.** System: "You classify support tickets." User: "Classify this ticket as billing, technical, account or other, and give one line of reasoning: [paste ticket]. Reply in JSON with keys category and reason." Good for testing structured outputs.
3. **Draft a reply.** System: "You write short, polite customer replies." User: "A customer says their delivery is three days late. Draft a 60 word reply that apologises, explains the delay, and offers a new date or a refund." Good for testing tone and length control.

## Pros and cons

**Pros:** the strongest general models in wide use, a mature platform with clear per-token pricing, Batch at half price, cached input at a tenth of the cost, a full tool set in one place, and API data not used for training by default.

**Cons:** no free plan, so every test costs money. Prices rise sharply above 272,000 input tokens. Fast mode doubles rates. Fine-tuning is closed to new users, so you cannot train a custom model any more. Output tokens cost five times input on most models, which punishes long answers.

## Pricing

The OpenAI API has no monthly fee and no free plan. You prepay credits and pay per million tokens. Prices below are standard rates for short prompts, checked 6 December 2026 on OpenAI's official pricing page.

- **GPT-6 Luna, $0.10 in / $0.50 out.** The cheapest current model. Cached input $0.01 per million tokens.
- **GPT-6.1 Terra, $1.00 in / $5.00 out.** The mid-tier model. Cached input $0.05 per million tokens.
- **GPT-6.2 Sol, $2.00 in / $10.00 out.** The everyday workhorse for coding and agents. Cached input $0.10 per million tokens.
- **GPT-6.2 Astra, $8.00 in / $40.00 out.** The flagship. Cached input $0.40 per million tokens. The older GPT-6 Astra costs $10 in and $50 out.
- **Batch and Flex, 50 percent off.** Non-urgent and flexible jobs cost half the standard rates.
- **Fast mode, double.** Priority processing, renamed from Priority on 30 July 2026, doubles standard rates.
- **Long context, over 272,000 tokens.** Input and cache rates double and output rates rise 1.5 times for the whole request.
- **Tools.** Web search $10 per 1,000 calls. File search storage $0.10 per GB per day, with 1 GB free, and $2.50 per 1,000 tool calls.

A short chat reply of about 1,200 input tokens and 300 output tokens costs around $0.00027 on Luna, $0.0027 on Terra, $0.0054 on Sol and $0.027 on Astra at standard rates.

### Input price at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of OpenAI API input prices per million tokens: Luna 0.10 dollars, Terra 1 dollar, Sol 2 dollars, Astra 8 dollars">
<title>OpenAI API input prices per million tokens</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">Luna</text>
<rect x="70" y="10" width="4" height="18" fill="#2563eb" />
<text x="80" y="22" font-size="14" fill="#0f1e3d">$0.10</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">Terra</text>
<rect x="70" y="50" width="38" height="18" fill="#2563eb" />
<text x="114" y="62" font-size="14" fill="#0f1e3d">$1.00</text>
<text x="0" y="102" font-size="14" fill="#0f1e3d">Sol</text>
<rect x="70" y="90" width="75" height="18" fill="#2563eb" />
<text x="151" y="102" font-size="14" fill="#0f1e3d">$2.00</text>
<text x="0" y="142" font-size="14" fill="#0f1e3d">Astra</text>
<rect x="70" y="130" width="300" height="18" fill="#7c3aed" />
<text x="376" y="142" font-size="14" fill="#0f1e3d">$8.00</text>
<text x="0" y="170" font-size="12" fill="#64748b">Input price in US dollars per million tokens, standard rates, checked 6 December 2026.</text>
</svg>

## Responsible use

> **Note:** Your API key is like a password with a credit card attached. Never paste it into code, a chat message or a public repo. If a key leaks, delete it in the dashboard and create a new one at once.

Do not send passwords, private customer data or trade secrets through the API unless your data agreement covers it. Check model output before it reaches customers, especially facts, prices and legal claims. Set spend limits before launch, because a bug in a loop can burn through credits in minutes. Keep an eye on the long-context line: a single huge prompt can cost many times more than a short one.

## OpenAI API vs alternatives

**Anthropic API** is the closest rival. Claude models are often preferred for long documents and careful writing, and Haiku matches Luna on price. OpenAI wins on breadth: image generation, realtime voice and the widest tool set.

**Gemini API** is Google's answer. Its free tier covers several models, which makes it the cheapest way to start. OpenAI's platform is more mature for agents, with the Responses API and the Agents SDK.

**DeepSeek** is the budget option. Its API costs far less than OpenAI's flagship models and its weights are open. OpenAI wins on reliability, tooling and support, and on models that handle the hardest reasoning work.

### Compare at a glance

| | OpenAI API | Anthropic API | Gemini API | DeepSeek |
|---|---|---|---|---|
| Free plan | No | $5 free credit for new accounts | Yes, free tier on some models | No |
| Input price from | $0.10 per million tokens | $0.10 per million tokens | $0.25 per million tokens | $0.15 per million tokens |
| Flagship input price | $8.00 (GPT-6.2 Astra) | $8.00 (Claude Fable 5.2) | $4.00 (Gemini 4 Carbon) | $0.66 (V4-Pro) |
| Best for | Agents and broad tooling | Long documents, careful writing | Free tier and Google apps | Lowest cost at scale |
| Batch discount | 50 percent off | 50 percent off | 50 percent off | Off-peak pricing |
| Image generation | Yes | No | Yes | No |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: OpenAI API in action

Two videos, both checked 6 December 2026:

- **OpenAI Platform Tutorial (2027): Playground, Projects, API Usage and Logs** (YouTube, TechTrapture). A walkthrough of the dashboard, the Playground, projects, API keys, usage and limits before your first call. [Watch on YouTube](https://www.youtube.com/watch?v=hMZKaOOXkNU)
- **Build a Stateful AI Chatbot with Python and OpenAI** (YouTube, IT Solutions Pro). A hands-on tutorial that builds a chatbot with memory on the OpenAI API. [Watch on YouTube](https://www.youtube.com/watch?v=yelLBd-FPB8)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, cost, ChatGPT, API keys, Batch, Fast mode, training data, the Responses API, long-context pricing and images and voice.

## Source

Facts and prices checked 6 December 2026 against OpenAI's official pricing page and independent price guides dated 1 to 4 December 2026. Re-check on the official site before buying: https://platform.openai.com/docs/pricing
