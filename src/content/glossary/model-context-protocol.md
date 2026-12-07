---
id: GLS-0101
title: Model Context Protocol
slug: model-context-protocol
description: "Model Context Protocol is an open standard that lets AI tools share data and tools safely. Learn what it connects and see a simple example."
category: ai
topics: [model-context-protocol, ai, ai-agent]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Model Context Protocol
shortDefinition: "An open standard that lets AI apps connect to data and tools in the same way."
related: [ai-agent, prompt, api, rag]
faq:
  - q: "Who made the Model Context Protocol?"
    a: "Anthropic, the company behind Claude, released it as an open standard in late 2024. Anyone can use it, and many AI tools now support it."
  - q: "Do I need to know MCP to use AI?"
    a: "No. It works behind the scenes. You only meet it when you connect an AI app to your own files, apps, or data."
---

## What it means

Model Context Protocol, usually shortened to MCP, is an open standard that lets AI apps connect to data and tools in the same way. Before MCP, every AI app needed its own custom link to each tool. With MCP, one standard link works for many tools.

MCP has two sides. A server offers data or tools, such as files, a calendar, or a database. A client, such as a chatbot or an agent, connects to the server and uses what it offers. The user decides which servers the AI may use, so access stays under control.

MCP matters because it turns an AI from a closed chat box into a helper that can read your files and use your apps, without a custom link for each one.

## Example

A writer connects her notes app to her AI assistant through MCP. She asks: "Find my notes about gardening and turn them into a short plan." The assistant reads the notes through the MCP link, then writes the plan from her own material, without her copying any text.

## Common confusion

People mix the Model Context Protocol up with a model. MCP is not a model. It is a shared standard that lets an AI tool connect to outside data and tools in the same way. A model uses MCP to reach your files or apps, so the protocol is the plug, not the brain.

## Learn more

To learn how AI apps connect to other software, take {{link:CRS-0024}}.

## Related terms

- {{link:GLS-0084}}
- {{link:GLS-0076}}
- {{link:GLS-0001}}
- {{link:GLS-0083}}
