---
id: AIT-0055
title: Flowise
slug: flowise
description: "Flowise is an open source visual builder for AI chatbots and agents. Free to self-host, with cloud plans from $35 a month, but development has ended."
category: ai-productivity-tools
subcategory: ""
topics: [ai-agents, chatbots, llm-apps]
entities: [flowise]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
vendor: Flowise
officialUrl: https://flowiseai.com
pricing:
  free: true
  from: 35
  currency: USD
platforms: [web, macos, windows, linux]
factsCheckedOn: 2026-12-06
alternatives: [claude-code, openai-codex, github-copilot]
kind: tool
faq:
  - q: "Is Flowise free?"
    a: "Yes. The open source code is free to self-host under Apache 2.0, and the cloud Free plan costs $0 with 2 flows and 100 predictions a month."
  - q: "How much does Flowise cost?"
    a: "Cloud Starter is $35 a month and Pro is $65 a month. Enterprise is custom priced. Self-hosting the open source code costs nothing in licence fees."
  - q: "Is Flowise still being developed?"
    a: "No. Active feature development ceased on 29 July 2026, the repository was listed for archival on 10 August, and end of life was listed for 31 August 2026."
  - q: "What happened to Flowise?"
    a: "Workday acquired Flowise in August 2025. In 2026 the project was wound down, with a code freeze in July and end of life in August. The code stays open source."
  - q: "Should I start a new project with Flowise?"
    a: "No, not for new production work. Use it to learn, or fork the code and maintain it yourself. Existing users should plan a move to a supported platform."
  - q: "What can I build with Flowise?"
    a: "Chatbots, RAG apps that answer from your documents, AI agents, multi-agent teams and LLM workflows, all built by connecting nodes on a visual canvas."
  - q: "What is a chatflow?"
    a: "A chatflow is a visual flow of connected nodes that defines how a chatbot or agent works, from the model and memory to the tools and data it uses."
  - q: "What is a Document Store?"
    a: "A Document Store holds your uploaded documents so an agent can answer questions from them. This is retrieval-augmented generation, or RAG."
  - q: "Do I need to code to use Flowise?"
    a: "No. Flowise is visual, and you build by connecting nodes. You still need your own model API keys, and you pay the model provider for tokens."
  - q: "What are the alternatives to Flowise?"
    a: "Dify and Langflow are the closest visual alternatives. Code-based agent tools like Claude Code, OpenAI Codex and GitHub Copilot take a different approach."
---

## Summary

Flowise is an open source visual builder for AI chatbots, agents and LLM apps. You connect nodes on a canvas to build a chatbot that answers from your documents or an agent that uses tools. It is free to self-host, with cloud plans from $35 a month, but development has ended.

## Key facts

| | |
|---|---|
| What it does | Visual builder for AI chatbots, agents and LLM apps |
| Vendor | Flowise |
| Free plan | Yes, open source self-hosted and cloud Free plan |
| Paid plans from | $35 a month (Starter) |
| Status | End of life 31 August 2026, no active development |
| Platforms | Web, macOS, Windows, Linux |
| Official site | https://flowiseai.com |
| Facts checked on | 6 December 2026 |

## What is Flowise?

Flowise is an open source, low-code platform for building applications on top of large language models. You work on a visual canvas: drag in nodes for a model, memory, tools and data sources, connect them, and you have a working chatbot or agent. There is no boilerplate to write.

The classic Flowise build is a RAG chatbot. You upload documents to a Document Store, connect a text splitter and an embedding model, and the chatbot answers questions using your documents instead of guessing. Agentflows add agents that can use tools, search the web, run code and work in teams, and sequential agents pass work from one agent to the next.

Flowise runs two ways. Self-hosted, you install it with npm or Docker on your own machine and pay nothing in licence fees, only for servers and model API calls. On the cloud, Flowise hosts it for you on Free, Starter, Pro or Enterprise plans.

Read this before you build anything new: Flowise is winding down. Active feature development ceased on 29 July 2026. The repository was listed for archival on 10 August 2026, and end of life was listed for 31 August 2026. Workday acquired Flowise in August 2025, and the project was wound down the following year. The source code remains under Apache 2.0, and the notice encourages teams to fork it.

> **Tip:** If you already run Flowise, treat it as software you now maintain yourself. Fork the repository, pin your versions, and plan a move to a supported platform. Do not build new production work on it.

## Features

1. **Visual canvas.** Build chatflows and agentflows by connecting nodes. No boilerplate, and you can see the whole app at a glance.
2. **Document Stores.** Upload PDFs, Word files and web pages so your chatbot answers from your own documents.
3. **Agentflows.** Build agents that use tools, search the web, run code and hand work to other agents in a team.
4. **Embeddable chatbots.** Ship the chatbot as an HTML script, a React component or an iframe on any website.
5. **Model choice.** Connect OpenAI, Anthropic, Google and other models, or any API that follows the OpenAI format.
6. **Self-hosting.** Install with npm or Docker on your own server, with full source code under Apache 2.0 and no vendor lock-in.

## Use cases

1. **Answering from company docs.** A team uploads manuals and policies, and a chatbot answers staff questions from those documents.
2. **Teaching with a tutor bot.** A course creator builds a learning assistant that answers student questions from course material.
3. **Supporting customers.** A small business embeds a chatbot on its site that answers FAQs around the clock.
4. **Building a crypto price bot.** A developer connects CoinGecko data and a language model for a chatbot that answers price questions.
5. **Researching with RAG.** A researcher asks questions across a library of papers and gets answers with sources.
6. **Prototyping an agent.** A developer tests a multi-agent idea quickly on the canvas before writing production code.
7. **Running a private assistant.** A team self-hosts Flowise so its documents never leave its own servers.
8. **Learning LLM apps.** A student learns how RAG, memory, tools and agents fit together by building them visually.

## Best for

1. **Developers learning LLM apps.** People who want to see how RAG and agents work by building them visually.
2. **Teams with private data.** Organisations that self-host so documents stay on their own machines.
3. **Prototyping.** Developers who want a fast visual prototype before writing production code.
4. **Open source users.** Teams comfortable forking code and maintaining it themselves.

## How to use Flowise

1. **Install it locally.** Install Node.js, then run the Flowise install command, or start it with Docker. Open the dashboard in your browser.
2. **Create a Document Store.** Add a document loader, upload your files, pick a text splitter, and upsert the chunks to your vector store.
3. **Build a chatflow.** Add a chat model node, a memory node and a retrieval chain, and connect them to your Document Store.
4. **Add your API keys.** Flowise needs your own model API key, and a key for embeddings and your vector store. You pay those providers directly.
5. **Test, then embed.** Ask questions in the built-in chat preview. When answers are accurate, click Embed and put the chatbot on your site.

## Prompts to try

These three prompts are ready to paste into a Flowise chatflow or agent. Replace the bracketed parts with your own details.

1. **Document tutor.** "You are a tutor for [course name]. Answer only using the documents in the Document Store. If the answer is not in the documents, say so. Explain in simple words, give one example, and ask the student a follow-up question." Good for a learning assistant that stays honest about its sources.
2. **Support agent.** "You are a support agent for [company]. Answer customer questions using the knowledge base. Be short and friendly. If the question needs a human, say so and ask for the customer's email." Good for a website chatbot that handles common questions.
3. **Research assistant.** "You are a research assistant. Search the documents for [topic], list the three most important findings with their sources, and note anything the documents disagree on." Good for researchers working across a library of papers.

## Pros and cons

**Pros:** the code is free and open source under Apache 2.0, the visual canvas makes RAG and agents easy to learn, self-hosting keeps your data on your own machines, and embedding a chatbot takes minutes.

**Cons:** active development has ended, with end of life listed for 31 August 2026. The pricing page now requires a sign-in, so plan prices cannot be checked on the public site. Model tokens, vector storage and infrastructure cost extra, and there is no vendor support for new users.

## Pricing

Flowise prices are in US dollars. The pricing page now requires a sign-in, so the prices below are as listed on the official pricing page when last publicly readable in October 2026.

- **Free, $0.** 2 flows and assistants, 100 predictions a month, 5MB storage, evaluations and metrics, custom chatbot branding and community support.
- **Starter, $35 a month.** Everything in Free, plus unlimited flows and assistants, 10,000 predictions a month and 1GB storage.
- **Pro, $65 a month.** Everything in Starter, plus 50,000 predictions a month, 10GB storage, unlimited workspaces, 5 users with extra users at $15 each, admin roles and priority support.
- **Enterprise, custom price.** On-premises deployment, SSO, audit logs, SLA support and dedicated support.

Self-hosting the open source code costs nothing in licence fees. You pay for the server, the database and the model API calls.

## Responsible use

> **Note:** Flowise reached end of life on 31 August 2026. Do not put a new production system on it. If you run it today, you are responsible for security patches, updates and support, because the core team has moved on.

Do not trust a RAG chatbot blindly. Check its answers against the source documents, especially for facts, prices and policies. Keep API keys out of shared flows and screenshots. If your documents contain private data, self-host and keep the data on your own machines. For health, legal or financial questions, treat chatbot output as a starting point and check it with a qualified person.

## Flowise vs alternatives

**Claude Code** is a coding agent in the terminal. It is better for writing and changing code. Flowise is better for visual LLM apps, but it is no longer developed, so Claude Code is the safer choice for new work.

**OpenAI Codex** is a coding agent that works across a whole codebase. It is better for building software. Flowise is better for a visual chatbot or RAG app, but again, it is no longer developed.

**GitHub Copilot** is a coding assistant inside the editor, with completions, chat and agents. It is better for daily coding work. Flowise is a different kind of tool entirely: a visual builder for LLM apps, and it has reached end of life.

### Compare at a glance

| | Flowise | Claude Code | OpenAI Codex | GitHub Copilot |
|---|---|---|---|---|
| Free plan | Yes, open source and cloud Free | No, needs a paid plan | Yes, limited on Free | Yes |
| Paid plans from | $35 a month (Starter) | $17 a month (Pro, annual) | $8 a month (Go) | $10 a month (Pro) |
| Best for | Visual LLM apps and RAG | Terminal coding | Coding across a codebase | Coding in the editor |
| Coding agent | None | Claude Code | Codex | Agent mode |
| Image creation | Not stated | No | No | No |
| Web search | Yes, with search tools | Not stated | Not stated | Not stated |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Monthly price at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of Flowise monthly prices: Free 0 dollars, Starter 35 dollars, Pro 65 dollars">
<title>Flowise monthly prices</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">Free</text>
<rect x="70" y="10" width="4" height="18" fill="#2563eb" />
<text x="80" y="22" font-size="14" fill="#0f1e3d">$0</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">Starter</text>
<rect x="70" y="50" width="162" height="18" fill="#2563eb" />
<text x="238" y="62" font-size="14" fill="#0f1e3d">$35</text>
<text x="0" y="102" font-size="14" fill="#0f1e3d">Pro</text>
<rect x="70" y="90" width="300" height="18" fill="#7c3aed" />
<text x="376" y="102" font-size="14" fill="#0f1e3d">$65</text>
<text x="0" y="170" font-size="12" fill="#64748b">Monthly price in US dollars, checked 6 December 2026. Enterprise is custom priced. Active development ended 29 July 2026.</text>
</svg>

## How to get the best results

1. **Keep documents clean.** A RAG chatbot is only as good as its documents. Remove duplicates and outdated files before you upload.
2. **Chunk with care.** Small, focused chunks retrieve better than huge ones. Test different chunk sizes on real questions.
3. **Write a strict system prompt.** Tell the chatbot to answer only from the documents and to say when it does not know.
4. **Test with real questions.** Ask the questions your users actually ask, not the ones you hope they ask.
5. **Plan your exit.** If you run Flowise today, keep your flows and documents portable so you can move them to a supported platform.

## Watch: Flowise in action

Two videos, both checked 6 December 2026:

- **How to Build a No-Code AI Learning Assistant in Storyline 360: A Guide with Flowise, Pinecone and AWS** (YouTube, Instructional Design). Build a RAG chatbot in Flowise and embed it into an e-learning course, step by step. [Watch on YouTube](https://www.youtube.com/watch?v=1cdBjRpzKDg)
- **How to Connect Flowise with Regolo API to Build a Chatbot** (YouTube, Regolo). Connect Flowise to the Regolo API, index your content and deploy a privacy-first assistant on your website. [Watch on YouTube](https://www.youtube.com/watch?v=FUYQQzHFVKE)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, prices, end of development, the Workday acquisition, new projects, what you can build, chatflows, Document Stores, coding and alternatives.

## Source

Facts checked 6 December 2026 against the Flowise site (flowiseai.com, pricing page now behind sign-in) and the sunset notice published on flowiseai.com, as reported in October 2026 reads of the official pricing page. Re-check on the official site before publishing: https://flowiseai.com
