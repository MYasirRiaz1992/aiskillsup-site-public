---
id: AIT-0056
title: Dify
slug: dify
description: "Dify is an open-source platform for building AI apps, agents and RAG workflows on a visual canvas. Free Sandbox and self-hosted plans."
category: ai-productivity-tools
subcategory: ""
topics: [agents, rag, llm-apps]
entities: [dify, langgenius]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: "Is Dify free?"
    a: "Yes. The Sandbox cloud plan is free with 200 one-time message credits, and the Community Edition is free to self-host on your own server."
  - q: "What is the difference between Dify Cloud and the Community Edition?"
    a: "Dify Cloud is the managed service with a free Sandbox and paid plans from $59 a month per workspace. The Community Edition is the same core platform, free and open source, which you host yourself with Docker."
  - q: "Do I need to code to use Dify?"
    a: "No. You build apps on a visual canvas by dragging blocks and connecting them. Developers can add code blocks and call the API when they need custom logic."
  - q: "Which AI models does Dify support?"
    a: "Dify works with models from OpenAI, Anthropic, Google, xAI, Tongyi and more. You can switch models without rebuilding your app."
  - q: "What are message credits?"
    a: "Message credits pay for model calls inside Dify Cloud. Sandbox gives you 200 credits once. Professional includes 5,000 credits a month. When credits run out, switch to your own API key."
  - q: "Can I use my own API key with Dify?"
    a: "Yes. You can add your own API keys for your model providers and pay those providers directly instead of using Dify message credits."
  - q: "Can Dify answer questions from my own documents?"
    a: "Yes. Upload documents to a knowledge base and Dify retrieves the relevant parts before answering. This is the RAG feature, and it works with PDFs, web pages and other sources."
  - q: "Can I self-host Dify?"
    a: "Yes. The Community Edition runs on your own server with Docker Compose. It needs at least 2 CPU cores and 4 GiB of RAM, and it is limited to a single workspace."
  - q: "What happens when my Sandbox credits run out?"
    a: "Your apps stop answering until you add your own API key or upgrade to a paid plan. Your apps and knowledge bases stay in place."
  - q: "Is Dify good for production apps?"
    a: "Yes, for small and medium apps. The Professional and Team plans add more credits, members and apps, plus unlimited log history. Large deployments use the Enterprise plan or self-hosting."
vendor: LangGenius
officialUrl: https://dify.ai
pricing:
  free: true
  from: 59
  currency: USD
platforms: [web, docker]
factsCheckedOn: 2026-12-06
alternatives: [langflow, crewai, chatgpt]
kind: tool
---

## Summary

Dify is an open-source platform for building AI apps. You design chatbots, agents and workflows on a visual canvas, connect your own documents, and publish the result as a web app or an API. It is built by LangGenius and it is free to start, with a free Sandbox cloud plan and a free self-hosted Community Edition.

## Key facts

| | |
|---|---|
| What it does | Visual platform for building LLM apps, agents and RAG workflows |
| Vendor | LangGenius |
| Free plan | Yes, Sandbox cloud plan and free self-hosted Community Edition |
| Paid plans from | $59 a month per workspace (Professional) |
| Platforms | Web, Docker (self-hosted) |
| Official site | https://dify.ai |
| Facts checked on | 6 December 2026 |

## What is Dify?

Dify is an open-source LLMOps platform. It gives teams one place to build, test and run AI applications without stitching together ten separate tools. You start with a blank canvas, drag in blocks for prompts, models, tools and knowledge, and connect them into a working app.

Dify supports four kinds of app: a chatbot that answers from your documents, an agent that plans and uses tools, a workflow that runs a fixed series of steps, and a text generator that turns inputs into finished text. Every app can be published as a web app your users open in a browser, or as an API your own product calls.

Dify is not a chatbot and it is not a model. It is the platform your AI apps run on. You bring the model, through Dify message credits or your own API key, and Dify handles the workflow, the retrieval and the interface.

> **Tip:** Start on the free Sandbox plan and use the 200 message credits to test models and build your first app. When the credits run out, add your own API key and keep working. You only pay when the app proves useful.

## Features

1. **Visual workflow builder.** Drag blocks onto a canvas and connect them. No code is needed for most apps, and developers can drop in code blocks when they need custom logic.
2. **RAG and knowledge bases.** Upload PDFs, web pages and other documents. Dify chunks and indexes them, then retrieves the relevant parts before the model answers.
3. **Agents with tools.** Build agents that plan steps, call tools and search the web. Give each agent a role, instructions and the tools it may use.
4. **Prompt IDE.** Write and test prompts in a dedicated editor with variables, model settings and instant previews, before the prompt goes live.
5. **Many model providers.** Use models from OpenAI, Anthropic, Google, xAI, Tongyi and more. Switch models without rebuilding the app.
6. **Publish as web app or API.** Ship the finished app as a hosted web page, embed it on your site, or call it through the API and MCP from your own product.

## Use cases

1. **Support chatbot on company docs.** A support team uploads help articles and manuals, and customers get answers grounded in those documents instead of guesses.
2. **Internal knowledge assistant.** An employee asks questions about HR policy, IT setup or product specs and gets an answer with the source document attached.
3. **Document question and answer.** A lawyer uploads contracts and asks for the key clauses, deadlines and risks, without reading every page by hand.
4. **Content generation.** A marketer builds a text generator that turns a product name and three bullet points into a finished product description.
5. **Research agent.** An analyst gives an agent a topic and a web search tool, and it returns a summary with sources.
6. **Data questions.** A manager uploads a spreadsheet and asks plain questions about sales, costs or trends, and the app answers from the data.
7. **Customer facing AI app.** A business puts a Dify web app on its own site so visitors can try the product, get a quote or book a call.
8. **Prototype before building.** A founder builds a working AI app in a day to test an idea with real users, before paying engineers to build a full product.

## Best for

1. **Small product teams.** A team of two or three can ship a real AI app without hiring ML engineers or building infrastructure.
2. **Developers who want control.** Self-host the Community Edition on your own server when data cannot leave your network.
3. **Non-technical builders.** The visual canvas lets product managers and marketers build apps without writing code.
4. **Companies with private data.** Keep documents on your own infrastructure and point Dify at your own models, so sensitive data never leaves your control.

## How to use Dify

1. **Sign up or self-host.** Create a free account on Dify Cloud, or run the Community Edition yourself with Docker Compose.
2. **Add a model.** Use the included message credits to try models, or add your own API key for OpenAI, Anthropic, Google or another provider.
3. **Create an app.** Pick a chatbot, agent, workflow or text generator. Start from a template or a blank canvas.
4. **Add knowledge.** Upload your documents to a knowledge base, or connect a web source, so the app answers from your own data.
5. **Test and publish.** Try the app in the playground, fix the weak answers, then publish it as a web app or call it through the API.

## How to get the best results

1. **Start with one small app.** A single chatbot that answers from five documents teaches you more than a big agent that tries to do everything.
2. **Chunk documents well.** Split long documents into small pieces with overlap, so retrieval finds the exact paragraph instead of a whole chapter.
3. **Test retrieval before adding an agent.** Ask the knowledge base questions first. If retrieval is weak, fix the documents and the chunking before you add tools and planning.
4. **Write clear system prompts.** Tell the app who it is, what it may and may not do, and how to say it does not know. Short rules beat long essays.
5. **Watch your message credits.** Sandbox credits do not refill. Move to your own API key early if you test heavily, so work never stops mid-test.

## Prompts to try

These three prompts are ready to paste into a Dify app. Replace the bracketed parts with your own details.

1. **Support bot.** "You are the support assistant for [company]. Answer only from the documents in the knowledge base. If the answer is not in the documents, say so and suggest contacting support. Keep answers under 120 words." Good for a chatbot grounded in your own docs.
2. **Document question and answer.** "Read the uploaded contract and list: the parties, the start and end dates, the payment terms, and any clause about ending the contract early. Quote the exact line for each point." Good for pulling facts out of long documents.
3. **Content draft.** "Write a product description for [product], for [audience], in a friendly tone. Use the three facts below and nothing else: [fact 1], [fact 2], [fact 3]. Keep it under 150 words." Good for a text generator that stays on the facts.

## Pros and cons

**Pros:** open source and free to self-host, a visual builder that needs no code, RAG built in, many model providers, publish as a web app or API, and a free Sandbox to start.

**Cons:** Sandbox message credits run out fast and do not refill. Cloud pricing is per workspace, so costs add up as teams grow. Self-hosting needs someone to run Docker and keep it updated. The free Sandbox caps you at 5 apps and 50 knowledge documents. Dify says Cloud plan features and limits change on 14 December 2026, so check the pricing page before you buy.

## Pricing

Dify Cloud prices are per workspace and exclude taxes. Prices checked 6 December 2026.

- **Sandbox, $0.** 200 one-time message credits, 1 member, 5 apps, 50 knowledge documents, 50MB knowledge storage, 3,000 trigger events a month, 30 days log history.
- **Professional, $59 a month or $590 a year per workspace.** 5,000 message credits a month, 3 members, 50 apps, 500 knowledge documents, 5GB knowledge storage, 20,000 trigger events a month, unlimited log history, no Dify API rate limit.
- **Team, $159 a month or $1,590 a year per workspace.** 10,000 message credits a month, 50 members, 200 apps, 1,000 knowledge documents, 20GB knowledge storage, unlimited trigger events.
- **Enterprise, custom.** Advanced security, compliance, SSO, multiple workspaces, dedicated support and a commercial licence.
- **Community Edition, $0 self-hosted.** All core features from the public repository, single workspace, under the Dify Open Source Licence. You pay for your own server and model calls.

### Monthly price at a glance

<svg width="100%" height="140" viewBox="0 0 480 140" role="img" aria-label="Bar chart of Dify Cloud monthly prices: Sandbox 0 dollars, Professional 59 dollars, Team 159 dollars">
<title>Dify Cloud monthly prices</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">Sandbox</text>
<rect x="110" y="10" width="4" height="18" fill="#2563eb" />
<text x="120" y="22" font-size="14" fill="#0f1e3d">$0</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">Professional</text>
<rect x="110" y="50" width="111" height="18" fill="#2563eb" />
<text x="227" y="62" font-size="14" fill="#0f1e3d">$59</text>
<text x="0" y="102" font-size="14" fill="#0f1e3d">Team</text>
<rect x="110" y="90" width="300" height="18" fill="#7c3aed" />
<text x="416" y="102" font-size="14" fill="#0f1e3d">$159</text>
<text x="0" y="130" font-size="12" fill="#64748b">Monthly price per workspace in US dollars, checked 6 December 2026. Professional is $590 a year, Team $1,590 a year.</text>
</svg>

## Responsible use

> **Note:** Documents you upload are sent to the model provider you choose, so do not upload passwords, customer data or trade secrets unless you trust that provider. Self-host the Community Edition when data must stay on your own servers.

Do not use Dify to build apps that mislead people, generate spam or collect data without consent. Check the app's answers before they reach customers, especially facts, prices and legal claims. Keep your API keys private and rotate them if they leak. The Community Edition licence is a modified Apache 2.0 licence: running a multi-tenant service or removing the Dify logo needs a commercial licence from Dify.

## Dify vs alternatives

**Langflow** is the closest visual rival. It is also free and open source, with a drag-and-drop canvas for agents and RAG. Dify is the fuller platform: it adds hosted cloud plans, a prompt IDE, knowledge management and publishing as a web app, while Langflow is now self-host only after its managed cloud shut down in April 2026.

**CrewAI** is code first. You define agents, roles and tasks in Python and run them as code. Dify suits builders who want a visual canvas and a hosted app; CrewAI suits engineers who want full control in code.

**ChatGPT** is a chatbot, not a platform. It answers questions in chat. Dify lets you build your own chatbot, grounded in your own documents, with your own rules, and publish it as your own app.

### Compare at a glance

| | Dify | Langflow | CrewAI | ChatGPT |
|---|---|---|---|---|
| Free plan | Yes | Yes | Yes | Yes |
| Paid plans from | $59 a month (Professional) | No paid plan | No paid self-serve plan | $8 a month (Go) |
| Best for | Teams building LLM apps visually | Developers building agents and RAG visually | Teams building multi-agent systems in Python | Everyday work, drafting, coding |
| Coding agent | None | None | None | Codex |
| Image creation | Yes, through image models in workflows | Not stated | Not stated | Yes |
| Web search | Yes, through search tools | Yes, through search tools | Yes, through search tools | Yes |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: Dify in action

One video, checked 6 December 2026:

- **Build AI Agents without Coding using Open Source Dify AI** (YouTube, AI Anytime). A walkthrough of the Dify interface: the Explore tab, the Studio canvas, the Knowledge tab, and building an agent with tools and a knowledge base. [Watch on YouTube](https://www.youtube.com/watch?v=3FC3h6zaceQ)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, Cloud versus Community Edition, coding, models, message credits, API keys, documents, self-hosting, Sandbox credits and production use.

## Source

Facts and prices checked 6 December 2026 against the official Dify pricing page at https://dify.ai/pricing and the Dify homepage at https://dify.ai
