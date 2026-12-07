---
id: AIT-0246
title: Open WebUI
slug: open-webui
description: "Open WebUI is a free self-hosted web interface that turns Ollama or any OpenAI-compatible API into a ChatGPT-style chat app for your team."
category: ai-coding-tools
topics: [local-llm, self-hosted, rag]
entities: [open-webui, ollama]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: Is Open WebUI free?
    a: "Yes. Open WebUI is free to self-host, with no paid plan for the software itself. It is open source, but under a custom Open WebUI Licence, not an OSI-approved licence, which matters if you deploy it for a team."
  - q: Does Open WebUI run the AI model itself?
    a: "No. Open WebUI is the interface, not the engine. It connects to Ollama, OpenAI, Anthropic or any OpenAI-compatible API such as vLLM or LM Studio, and the model runs there."
  - q: How do I install Open WebUI?
    a: "Docker is the recommended path: one docker run command with the ghcr.io/open-webui/open-webui image, then open localhost port 3000 in a browser. There is also a pip install and a desktop app that bundles Ollama inside."
  - q: What can Open WebUI do besides chat?
    a: "A lot. It has a Knowledge Base for chatting with your documents, web search with cited sources, voice input and output, image generation, multi-user accounts with roles, MCP servers, Python tools and model presets."
  - q: Can my team use Open WebUI?
    a: "Yes, that is one of its main uses. It supports multiple user accounts with admin and user roles, model access control, shared conversations and groups, so a whole team can share one local AI setup."
  - q: Does Open WebUI work offline?
    a: "Yes, when it points at a local engine such as Ollama. The project describes itself as designed to operate entirely offline. Cloud models need the internet and send your messages to that provider."
  - q: What is RAG in Open WebUI?
    a: "RAG, retrieval-augmented generation, lets you upload documents and ask questions about them. Open WebUI indexes your files and pulls the relevant passages into the model's context, with hybrid keyword and semantic search."
  - q: What is the difference between Open WebUI and Jan?
    a: "Jan is a desktop app that runs local models itself. Open WebUI is a web interface that sits in front of a separate engine such as Ollama or vLLM, and it is built for teams, with accounts, roles and a shared server."
  - q: Which models work with Open WebUI?
    a: "Any model your engine serves. With Ollama you get its whole local library. With OpenAI-compatible endpoints you can use cloud models too, including OpenAI, Anthropic and vLLM servers."
  - q: Is Open WebUI hard to set up?
    a: "No, if Docker and Ollama are already running. The standard install is one Docker command and takes about three minutes to reach the first chat. Without Docker, the pip route or the desktop app are simpler starting points."
vendor: Open WebUI Inc.
officialUrl: https://openwebui.com
pricing:
  free: true
platforms: [docker, linux, macos, windows, web]
factsCheckedOn: 2026-12-06
alternatives: [ollama, jan, lm-studio]
kind: tool
---


## Summary

Open WebUI is a free self-hosted web interface that turns a local model engine into a ChatGPT-style chat app for you or your whole team. It does not run the model itself: it sits in front of Ollama, vLLM or any OpenAI-compatible API, and adds document chat, web search, voice, image generation, accounts and roles.

## Key facts

| | |
|---|---|
| What it does | Self-hosted web interface for chatting with local or cloud AI models |
| Vendor | Open WebUI Inc. |
| Free plan | Yes, the software is free to self-host, no paid plan for the software |
| Paid plans from | None found for the software itself |
| Current version | v0.12.5, October 2026 |
| Licence | Custom Open WebUI Licence, not OSI-approved |
| Platforms | Docker, Linux, macOS, Windows, web browser |
| Official site | https://openwebui.com |
| Facts checked on | 6 December 2026 |

## What is Open WebUI?

Open WebUI started in late 2023 as Ollama WebUI, a community project that wrapped a ChatGPT-style interface around Ollama. It has grown far past a basic front end. Today it is a full local AI platform: conversations, document search, tools, voice, images and team spaces in one browser page. It is published by Open WebUI Inc., founded by Timothy Jaeryang Baek, and its code is publicly available on GitHub.

The key fact to understand is that Open WebUI does not run the AI itself. Three parts work together: your browser, Open WebUI for accounts, history, documents and tools, and the engine, Ollama or vLLM, which runs the model on a graphics card. Open WebUI is the middle layer. That is why it works with so many engines: point it at Ollama for local models, at OpenAI for cloud models, or at any OpenAI-compatible API, and the interface stays the same.

Open WebUI is free to self-host, and that is its main appeal. The honest catch is its licence. The project moved to a custom Open WebUI Licence that is not OSI-approved, which matters if you deploy it for a team or build a product on top of it. The software itself is free to use, but read the licence before you rely on it commercially.

> **Tip:** Install Open WebUI with Docker and keep Ollama on the same machine first. The standard command connects them automatically, and you can move Ollama to a bigger server later without changing the interface your users see.

## Features

1. **ChatGPT-style chat.** Conversations in a sidebar, message editing, regeneration, branching, folders, labels, pinned chats and memory, in a familiar layout.
2. **Knowledge Base (RAG).** Upload PDFs, Word documents and spreadsheets, then ask questions about them. Hybrid keyword and semantic search, with a choice of extraction engines and vector databases.
3. **Multiple models.** Switch models on the fly, or ask the same question to several models side by side to compare their answers.
4. **Web search.** The model searches the internet and cites its sources, with more than twenty providers to choose from, including SearXNG, which you can self-host.
5. **Multi-user accounts and roles.** Admin and user roles, model access control, shared conversations and groups, so a team can share one setup safely.
6. **Voice and images.** Dictation, text-to-speech and voice calls, with transcription by local Whisper by default. Images can be generated and edited in the conversation, locally through ComfyUI or AUTOMATIC1111, or through an online API.

## Use cases

1. **A family AI chat page.** A household runs Ollama and Open WebUI on an old gaming PC, and everyone gets their own account on a private ChatGPT-style page.
2. **A team AI workspace.** A small company gives every employee access to local models through one server, with admin control over who can use which model.
3. **Chatting with company documents.** A team uploads handbooks, contracts and reports to the Knowledge Base and asks questions that are answered from those files.
4. **Private coding help.** A developer asks a local model about code without sending the code to a cloud service, using the same interface they use for everything else.
5. **A local API front end.** A team puts Open WebUI in front of a vLLM server, so non-technical staff get a chat page while developers use the same server through its API.
6. **Research with cited sources.** A researcher turns on web search and gets answers with sources they can check, instead of bare claims.
7. **Voice-first use.** A user dictates questions and listens to answers while working with their hands, using local Whisper for transcription.
8. **Learning local AI.** A student sets up the whole stack once and learns how models, interfaces and document search fit together.

## Best for

1. **Teams and families.** Anyone who wants one shared AI chat page with accounts, instead of a separate desktop app per person.
2. **Self-hosters.** People who already run Docker and Ollama and want a polished interface on top, with no cloud involved.
3. **Privacy-first workplaces.** Teams that need AI help on sensitive documents without sending them to a cloud provider.
4. **Developers.** People who want one interface for many backends: Ollama for local work, vLLM for serving, and cloud APIs when a bigger model is needed.

## How to use Open WebUI

1. **Install Docker and Ollama.** Docker runs Open WebUI, and Ollama runs the models. Install Ollama with its official install script, then pull a model, for example `ollama pull llama3.2`.
2. **Start Open WebUI.** Run the standard Docker command, which maps port 3000 on your machine to the app inside the container and points it at Ollama on the host.
3. **Create the admin account.** Open http://localhost:3000 in a browser. The first visitor creates the admin account. Setup takes about three minutes if Ollama is already running.
4. **Pick a model and chat.** Your Ollama models appear in the dropdown automatically. Pick one, type your question, and chat. Everything runs on your own hardware.
5. **Add documents and users.** Upload files to the Knowledge Base to chat with them, and create user accounts in the admin panel so your team can sign in.

```bash
docker run -d -p 3000:8080 \
  --add-host=host.docker.internal:host-gateway \
  -v open-webui:/app/backend/data \
  --name open-webui \
  --restart always \
  ghcr.io/open-webui/open-webui:main
```

## How to get the best results

1. **Put the model on a machine with a good GPU.** Open WebUI is only as fast as the engine behind it. A weak CPU server will answer slowly no matter how good the interface is.
2. **Use the Knowledge Base for facts.** Upload the documents you want answers from, and ask questions that point at them, instead of asking a small model to recall facts from training.
3. **Set model presets.** Save system prompts, temperature and parameters as reusable profiles, so each repeated job starts with the right settings.
4. **Use temporary conversations for sensitive chats.** Temporary conversations are never recorded, which is the right choice for one-off private questions.
5. **Keep the stack updated.** Open WebUI ships often. Update the Docker image and your Ollama models regularly, and read the release notes, because features move between versions.

## Prompts to try

These three prompts are ready to paste. Replace the bracketed parts with your own details.

1. **Ask about a document.** "Based only on the uploaded document, list the five key dates and what happens on each, in plain English." Good for pulling facts out of a file you just uploaded.
2. **Compare two models.** "Explain how a mortgage works, as if I am 15 years old, in 150 words." Good for asking the same question to two models side by side and seeing which explains better.
3. **Draft a reply.** "Draft a polite reply to this customer email, warm and direct, under 100 words: [paste email]." Good for everyday writing inside a team chat page.

## Pros and cons

**Pros:** free to self-host with no paid plan for the software, a polished ChatGPT-style interface, works with Ollama, vLLM and any OpenAI-compatible API, strong document chat with hybrid search, multi-user accounts with roles, voice and image support, MCP and Python tools for developers, active development.

**Cons:** it does not run a model by itself, so you must set up Ollama or another engine first. The custom licence is not OSI-approved, which matters for commercial use. Docker setup is easy but still more work than a desktop app, and the project ships often, so features and settings move between versions.

## Pricing

Open WebUI is free to self-host. There is no paid plan for the software itself in the sources checked, and the Docker image, the pip package and the desktop app are all free. Your only costs are the machine you run it on and the electricity it uses. Cloud models are a separate matter: if you point Open WebUI at OpenAI or Anthropic, that provider bills you under its own terms. Local models through Ollama cost nothing to run once downloaded.

### RAM at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of RAM needed to run local models behind Open WebUI: 3B model 8 GB, 7B model 16 GB, 13B model 32 GB">
<title>RAM needed for local models behind Open WebUI</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">3B model</text>
<rect x="90" y="10" width="48" height="18" fill="#2563eb" />
<text x="144" y="22" font-size="14" fill="#0f1e3d">8 GB</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">7B model</text>
<rect x="90" y="50" width="96" height="18" fill="#2563eb" />
<text x="192" y="62" font-size="14" fill="#0f1e3d">16 GB</text>
<text x="0" y="102" font-size="14" fill="#0f1e3d">13B model</text>
<rect x="90" y="90" width="192" height="18" fill="#7c3aed" />
<text x="288" y="102" font-size="14" fill="#0f1e3d">32 GB</text>
<text x="0" y="142" font-size="14" fill="#0f1e3d">System RAM on the machine that runs the model.</text>
<text x="0" y="170" font-size="12" fill="#64748b">Rough guide for local models, December 2026. Open WebUI itself is free.</text>
</svg>

## Responsible use

> **Note:** Self-hosted does not mean safe by itself. Anyone with access to your Open WebUI server can read the chats stored on it, and a small local model can still produce confident wrong answers. Check important facts before you act on them, and do not use the tool to generate misleading content, spam or anything that harms others.

Protect the server: put it behind a password, keep it off the public internet unless you know how to secure it, and give users only the model access they need. Do not upload passwords, private customer data or medical records into the Knowledge Base if other users can read it. Remember that cloud models see your messages, so local privacy only applies to local engines. Keep Docker, Open WebUI and Ollama updated, because security fixes ship often.

## Open WebUI vs alternatives

**Ollama** is the engine Open WebUI usually sits in front of. Ollama runs the models and has no chat window of its own. Use Ollama alone when a terminal is enough; add Open WebUI when you want a browser interface, document chat and accounts for a team.

**Jan** is a desktop app that runs local models itself, with a built-in Hub and a local API server. It is simpler for one person on one computer. Open WebUI is the better pick when several people share one server and need accounts and roles.

**LM Studio** is another desktop app for local models, with a large model catalogue and its own local server. It is a one-person tool like Jan. Open WebUI wins when the goal is a shared web page that a whole team opens in a browser.

### Compare at a glance

| | Open WebUI | Ollama | Jan | LM Studio |
|---|---|---|---|---|
| Free plan | Yes, fully free | Yes, fully free | Yes, fully free | Yes, fully free |
| Paid plans from | None | None | None | None |
| Best for | Shared team chat page | Simple local server | Everyday local chat | Model catalogue |
| Runs the model | No, needs an engine | Yes | Yes | Yes |
| Multi-user accounts | Yes, with roles | No | No | No |
| Document chat | Yes, Knowledge Base | No, needs extra tools | Yes, Projects | Yes |

Prices checked 6 December 2026. All four tools are free, so check the official site for the current version before you install.

## Watch: Open WebUI in action

Two videos, both checked 6 December 2026:

- **Self-Hosted LLM Chatbot with Ollama and Open WebUI (No GPU Required)** (YouTube, Easy Self Host). Runs Ollama and Open WebUI with Docker Compose on a modest Pentium server with 8 GB of memory, and shows how usable a small local model can be. [Watch on YouTube](https://www.youtube.com/watch?v=VcJCUMpp_hw)
- **Your Family's Own ChatGPT on an Old Gaming PC** (YouTube, Aillex). Builds a family ChatGPT on an old gaming PC with Ollama and Open WebUI, and keeps going for a week after setup, with the lessons that showed up. [Watch on YouTube](https://www.youtube.com/watch?v=6EsSpme2yMI)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, whether it runs models, installation, features beyond chat, team use, offline use, RAG, Jan, supported models and setup difficulty.

## Source note

Facts checked 6 December 2026 against the Open WebUI documentation and GitHub project, and against independent guides dated May to November 2026. No paid plan for the software itself was found in the sources checked. Re-check on the official site before installing: https://openwebui.com
