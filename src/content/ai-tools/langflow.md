---
id: AIT-0057
title: Langflow
slug: langflow
description: "Langflow is a free, open-source visual builder for AI agents and RAG apps. Drag components onto a canvas, connect any model, and deploy an API."
category: ai-productivity-tools
subcategory: ""
topics: [agents, rag, low-code]
entities: [langflow, datastax]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: "Is Langflow free?"
    a: "Yes. Langflow is free and open source under the MIT licence. You can self-host it or use the free Desktop app. You pay only for hosting and model calls."
  - q: "What happened to Langflow Cloud?"
    a: "DataStax shut down the managed Langflow Cloud on 9 April 2026. Langflow remains free to self-host and as a desktop app. Enterprise support is available through IBM."
  - q: "How do I install Langflow?"
    a: "Install it with pip by running pip install langflow, then start it with python -m langflow. Or download the free Desktop app for macOS or Windows."
  - q: "Do I need to code to use Langflow?"
    a: "No. You build flows by dragging components onto a canvas and connecting them. If you know Python, you can write custom components and use the Python API."
  - q: "Which models work with Langflow?"
    a: "Langflow works with models from OpenAI, Anthropic, Google, Mistral, Meta and more, plus local models through Ollama. You bring your own API keys."
  - q: "What is a flow in Langflow?"
    a: "A flow is a chain of components on a canvas: an input, a prompt, a model, a vector store, tools and an output. The flow runs when you send it a message."
  - q: "Can Langflow build AI agents?"
    a: "Yes. Add an agent component, give it tools such as web search or a calculator, and it plans steps and calls tools to finish the task."
  - q: "How do I deploy a Langflow flow?"
    a: "Every flow gets an API endpoint you can call from your own app. You can also publish a flow as an MCP server so other AI tools can use it."
  - q: "Does Langflow work with local models?"
    a: "Yes. Langflow connects to local models through Ollama and to local vector stores, so you can run a flow without sending data to a cloud provider."
  - q: "Is Langflow still maintained?"
    a: "Yes. Langflow is open source and actively maintained. DataStax acquired its maker Logspace in April 2024, and IBM now presents Langflow in its portfolio."
vendor: DataStax
officialUrl: https://www.langflow.org
pricing:
  free: true
platforms: [web, macos, windows, docker]
factsCheckedOn: 2026-12-06
alternatives: [dify, crewai, chatgpt]
kind: tool
---

## Summary

Langflow is a free, open-source visual builder for AI agents and RAG apps. You drag components onto a canvas, connect them, and get a working AI app without writing a full program. It runs on your own machine or server, works with any major model, and turns every flow into an API you can call from your own product.

## Key facts

| | |
|---|---|
| What it does | Visual low-code builder for AI agents and RAG applications |
| Vendor | DataStax |
| Free plan | Yes, open source under the MIT licence, plus a free Desktop app |
| Paid plans from | No paid plan. Enterprise support through IBM is custom priced |
| Platforms | Web, macOS, Windows, Docker |
| Official site | https://www.langflow.org |
| Facts checked on | 6 December 2026 |

## What is Langflow?

Langflow is a low-code tool for building AI apps on a canvas. Each flow is a chain of components: a chat input, a prompt, a language model, a vector store, tools and a chat output. You connect the components with lines, press run, and test the result in the built-in Playground.

Langflow started as an open-source project in 2023 from Logspace. DataStax acquired Logspace in April 2024, and IBM announced in February 2025 that it would acquire DataStax. The software itself stayed free and open source under the MIT licence.

One change matters. DataStax shut down the managed Langflow Cloud on 9 April 2026. There is no hosted cloud plan any more. You run Langflow yourself, on your own machine with the Desktop app, or on your own server with pip or Docker. That is the trade-off for a free tool: you own the hosting, the updates and the security.

> **Tip:** Start with the free Desktop app and the Simple Agent template. It already has the building blocks connected, so you can chat with a working agent in minutes, then swap in your own model and tools.

## Features

1. **Drag-and-drop canvas.** Arrange components visually and connect them with lines. You see the whole flow at a glance instead of reading code.
2. **Hundreds of components.** Pick from models, vector stores, document loaders, prompts, agents and tools. The library covers the parts most AI apps need.
3. **Any model, any vector store.** Use OpenAI, Anthropic, Google, Mistral, Meta or local models through Ollama, with vector stores such as Astra DB, Pinecone, Qdrant or Chroma.
4. **Agents with tools.** Add an agent component, give it tools such as web search, a calculator or a database, and it plans steps to finish the task.
5. **MCP servers.** Publish a flow as an MCP server, so Claude, Cursor and other AI tools can call it as a tool.
6. **API endpoints and Playground.** Every flow gets an API endpoint for your own app, and the Playground lets you test the flow in chat before you deploy it.

## Use cases

1. **RAG chatbot on company docs.** A team loads PDFs and web pages into a vector store, and staff ask questions in chat instead of searching folders.
2. **Research agent.** An analyst gives an agent web search tools and a topic, and it returns a summary with sources.
3. **Multi-agent customer support.** A support team builds specialist agents for orders, refunds and product questions, coordinated through one flow.
4. **Document summariser.** A manager drops a long report into a flow and gets a one-page summary with the key numbers.
5. **Data question and answer.** A user asks plain questions about a spreadsheet or database, and the flow turns the question into a query and answers in words.
6. **Prototype an AI feature.** A developer builds a working AI feature in an afternoon to show the team, before writing production code.
7. **Local model chat.** A privacy-minded user runs a flow against a local model through Ollama, so no data leaves the machine.
8. **API for your product.** A product team builds a flow once, then calls its API endpoint from their own app whenever a user needs an AI answer.

## Best for

1. **Developers and AI engineers.** The canvas is fast for people who know how models, prompts and vector stores fit together.
2. **Teams prototyping RAG.** You can test a retrieval app in hours, with your own documents and your own model.
3. **Builders who want local models.** Run flows against Ollama and local vector stores when data must stay on your own machines.
4. **Learners.** The visual canvas shows how an AI app works, step by step, which makes it a good way to learn agents and RAG.

## How to use Langflow

1. **Install Langflow.** Run pip install langflow and start it with python -m langflow, or download the free Desktop app for macOS or Windows.
2. **Add your API key.** Paste a key from OpenAI, Anthropic, Google or another provider into the model component. Local models need no key.
3. **Pick a template.** Start with the Simple Agent template. It already has the building blocks connected.
4. **Connect your components.** Add a vector store with your documents, or tools such as web search, and connect them to the agent.
5. **Test and deploy.** Chat with the flow in the Playground, fix the weak answers, then call the flow through its API endpoint from your own app.

## How to get the best results

1. **Start from a template.** The Simple Agent template already works. Change one part at a time instead of building from a blank canvas.
2. **Test one component at a time.** Run the flow after each change, so you know which component broke it when the answer goes wrong.
3. **Chunk documents small.** Split long documents into small pieces with overlap, so retrieval finds the exact paragraph.
4. **Keep prompts short.** A short prompt with a clear job beats a long prompt that tries to cover every case.
5. **Use local models to keep costs at zero.** Test with Ollama while you build, then switch to a paid model only when the flow works.

## Prompts to try

These three prompts are ready to paste into a Langflow flow. Replace the bracketed parts with your own details.

1. **RAG chatbot.** "You are the assistant for [company]. Answer only from the retrieved documents below. If the answer is not in the documents, say you do not know. Keep answers under 120 words." Good for a chatbot grounded in your own docs.
2. **Research agent.** "Research [topic] using web search. Return: three key facts, two different views on the topic, and the source for each fact. Keep the whole answer under 250 words." Good for an agent with search tools.
3. **Summariser.** "Summarise the document below in five bullet points: the main point, the two most important numbers, and the two actions the reader should take." Good for turning long documents into short briefs.

## Pros and cons

**Pros:** free and open source, a visual canvas that shows the whole flow, works with any major model and vector store, Python under the hood for custom work, and a free Desktop app.

**Cons:** the managed cloud is gone, so you host and maintain it yourself. The interface takes learning and is less friendly than simpler tools. There is no paid support plan unless you buy enterprise support through IBM. You pay for hosting and for every model call.

## Pricing

Langflow has no paid plan. Prices checked 6 December 2026.

- **Open source, $0.** The full software under the MIT licence. Install with pip or Docker and host it yourself. You pay for the server and for model calls.
- **Langflow Desktop, $0.** The free local app for macOS and Windows. Run flows on your own machine.
- **IBM Elite Support, custom.** Professional support for Langflow users through IBM. No published price, contact sales.
- **Langflow Cloud, closed.** The managed hosted service was discontinued on 9 April 2026. Do not look for its old plan tiers, they no longer exist.

### Monthly price at a glance

<svg width="100%" height="100" viewBox="0 0 480 100" role="img" aria-label="Bar chart of Langflow prices: open source 0 dollars, desktop 0 dollars">
<title>Langflow prices</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">Open source</text>
<rect x="110" y="10" width="4" height="18" fill="#2563eb" />
<text x="120" y="22" font-size="14" fill="#0f1e3d">$0</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">Desktop</text>
<rect x="110" y="50" width="4" height="18" fill="#2563eb" />
<text x="120" y="62" font-size="14" fill="#0f1e3d">$0</text>
<text x="0" y="90" font-size="12" fill="#64748b">Langflow is free. You pay for hosting and for the model calls your flows make.</text>
</svg>

## Responsible use

> **Note:** Langflow runs on your server, so you own its security. Update it often. A critical flaw was disclosed and patched in March 2026, which is a reminder that self-hosted tools need regular updates.

Do not expose a Langflow instance to the internet without a password and HTTPS. Never paste API keys into a shared flow file, and never put customer data or secrets into a flow you share. Check the flow's answers before they reach users, especially facts and numbers. Keep your model API keys private and rotate them if they leak.

## Langflow vs alternatives

**Dify** is the fuller platform. It adds hosted cloud plans, a prompt IDE, knowledge management and publishing as a web app. Langflow is the lighter, free option for developers who are happy to self-host and want a canvas for agents and RAG.

**CrewAI** is code first. You define agents and tasks in Python. Langflow suits builders who prefer a visual canvas; CrewAI suits engineers who want the whole system in code.

**ChatGPT** is a chatbot, not a builder. It answers questions in chat. Langflow lets you build your own AI app, grounded in your own documents, with your own tools, and call it through an API.

### Compare at a glance

| | Langflow | Dify | CrewAI | ChatGPT |
|---|---|---|---|---|
| Free plan | Yes | Yes | Yes | Yes |
| Paid plans from | No paid plan | $59 a month (Professional) | No paid self-serve plan | $8 a month (Go) |
| Best for | Developers building agents and RAG visually | Teams building LLM apps visually | Teams building multi-agent systems in Python | Everyday work, drafting, coding |
| Coding agent | None | None | None | Codex |
| Image creation | Not stated | Yes, through image models in workflows | Not stated | Yes |
| Web search | Yes, through search tools | Yes, through search tools | Yes, through search tools | Yes |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: Langflow in action

Two videos, both checked 6 December 2026:

- **Build a RAG Based LLM App in 20 Minutes! | Full Langflow Tutorial** (YouTube, Tech With Tim). Builds a restaurant chatbot that answers from a PDF, from install to a working app, with a vector store and a language model. [Watch on YouTube](https://www.youtube.com/watch?v=rz40ukZ3krQ)
- **How to build with Langchain 10x easier | LangFlow and Flowise** (YouTube, AI Jason). A step-by-step walkthrough of the Langflow canvas, from install to a working chatbot on company documents. [Watch on YouTube](https://www.youtube.com/watch?v=Ya1oGL7ZTvU)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, the Cloud shutdown, install, coding, models, flows, agents, deployment, local models and maintenance.

## Source

Facts and prices checked 6 December 2026 against the official Langflow homepage at https://www.langflow.org and the Langflow pricing record on the same site.
