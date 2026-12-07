---
id: AIT-0227
title: LangChain
slug: langchain
description: "LangChain is a free open-source framework for building LLM apps and agents in Python and TypeScript, with LangSmith for tracing and deployment."
category: ai-coding-tools
topics: [api, coding, llm]
entities: [langchain, langgraph]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: Is LangChain free?
    a: "Yes. The LangChain and LangGraph frameworks are free and open source under the MIT licence. You pay only for LangSmith, the hosted tracing and deployment platform, and for model tokens."
  - q: What is the difference between LangChain and LangGraph?
    a: "LangChain is the framework for building LLM apps and agents. LangGraph is the runtime underneath it, built for stateful, multi-step agents with persistence, streaming and human-in-the-loop control."
  - q: How do I build an agent with LangChain?
    a: "Use create_agent from the langchain package, pass a model and a list of tools, then call agent.invoke with your messages. That is the standard path since LangChain 1.0."
  - q: What happened to LangChain chains?
    a: "LangChain 1.0 rebuilt the framework on LangGraph. Legacy chains moved to the langchain-classic package, which still ships free alongside the new code."
  - q: Do I need LangSmith to use LangChain?
    a: "No. LangSmith is optional. It adds tracing, evaluation, prompt management and hosted deployment. The framework works fully without it."
  - q: How much does LangSmith cost?
    a: "Developer is free for one seat with 5,000 base traces a month. Plus costs $39 per seat a month with 10,000 base traces. Enterprise is custom priced."
  - q: What is a LangChain Standard Unit?
    a: "An LSU is LangSmith's billing unit, worth $1. Extra base traces cost 0.005 LSU each, about $5 per 1,000, and deployment resources are billed in LSUs too."
  - q: Which languages does LangChain support?
    a: "Python and TypeScript. Python is the main language, with the most examples and integrations. TypeScript covers the same agent patterns in JavaScript."
  - q: Can I self-host LangGraph agents?
    a: "Yes. The LangGraph library is free to run anywhere, including your own servers. You only pay LangChain when you use the hosted LangSmith platform."
  - q: What is LangSmith Agent Server?
    a: "Agent Server is the managed runtime for deploying LangGraph agents, formerly called LangGraph Platform and then LangSmith Deployment. It was renamed in November 2026."
vendor: LangChain
officialUrl: https://www.langchain.com
pricing:
  free: true
  from: 39
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-06
alternatives: [llamaindex, langflow, dify]
kind: tool
---

## Summary

LangChain is a free, open-source framework for building applications and agents with large language models, in Python and TypeScript. It connects a model to tools, memory and your own data, and runs multi-step agents that reason, act and check their work. LangSmith, its hosted platform, adds tracing, evaluation and deployment.

## Key facts

| | |
|---|---|
| What it does | Open-source framework for building LLM apps and agents |
| Vendor | LangChain |
| Free plan | Yes, framework free under the MIT licence. LangSmith Developer free for one seat |
| Paid plans from | $39 a seat a month (LangSmith Plus) |
| Current version | LangChain 1.0, rebuilt on LangGraph |
| Platforms | Web, Python and TypeScript SDKs |
| Official site | https://www.langchain.com |
| Facts checked on | 6 December 2026 |

## What is LangChain?

LangChain is the framework developers reach for when a chatbot is not enough. A chatbot answers one question at a time. A LangChain agent plans a task, calls tools, reads the results, and keeps going until the job is done. LangChain supplies the wiring: model connections, tool definitions, memory, retrieval from your documents, and the agent loop that ties them together.

Since LangChain 1.0, the framework is built on LangGraph, a runtime for stateful agents. The standard way to build an agent is now `create_agent`, which runs on the LangGraph runtime with durable execution, persistence, streaming and human-in-the-loop control by default. The older chains and retrievers still exist in the `langchain-classic` package, so old code keeps working.

LangChain is not a model and it does not run models itself. You bring your own model key from OpenAI, Anthropic, Google or another provider, and LangChain calls it for you. That is why the framework is free: the bill comes from the model provider and, if you use it, from LangSmith.

> **Tip:** Start with `create_agent` and one tool, not a full graph. A single agent with a search tool teaches you the whole pattern, and you only reach for a custom LangGraph graph when the agent needs branching logic or human approval steps.

## Features

1. **create_agent.** The standard path to an agent: pass a model, a list of tools and a system prompt, and get a working agent in a few lines.
2. **LangGraph runtime.** Durable execution, persistence, streaming and human-in-the-loop control, so agents survive restarts and wait for approval.
3. **Tools.** Turn any Python function into a tool with the `@tool` decorator, and let the agent decide when to call it.
4. **Retrieval.** Connect agents to your documents with retrievers and vector stores, so answers come from your data, not from memory.
5. **Memory.** Built-in memory that summarises long conversations, so agents keep context without blowing up the token bill.
6. **LangSmith.** Optional tracing, evaluation, prompt management and hosted deployment, with SDKs for Python, TypeScript, Go and Java.

## Use cases

1. **Support triage agents.** An agent reads a ticket, searches the knowledge base, checks the order status, and drafts a reply for a human to send.
2. **Research agents.** An agent plans a research question, searches the web, reads sources, and returns a report with citations.
3. **Document Q and A.** A team asks questions over its own contracts and manuals, with answers grounded in the documents.
4. **Data agents.** An agent turns a plain-English question into a database query, runs it, and explains the result in words.
5. **Multi-agent teams.** A research team of sub-agents splits a job, works in parallel, and merges the results into one report.
6. **Compliance checks.** An agent reads a document against a checklist, flags the gaps, and quotes the exact lines that fail.
7. **Coding assistants.** An agent reads a codebase, finds the bug, writes a fix, and runs the tests before showing the result.
8. **Evaluation pipelines.** A team runs its prompts against a test set in LangSmith and scores the answers before shipping a change.

## Best for

1. **Python teams building agents.** If your stack is Python, LangChain is the most documented path from a first agent to a production system.
2. **Teams that need observability.** LangSmith tracing shows every model call, tool call and token, which makes debugging agents possible.
3. **RAG builders.** Retrieval, chunking and vector stores are first-class, so document-grounded apps are quick to build.
4. **Enterprises with complex agents.** LangGraph graphs handle branching, approval steps and long-running work that a simple chain cannot.

## How to use LangChain

1. **Install Python 3.10 or newer.** LangChain needs a recent Python, and `uv` is the recommended package manager.
2. **Install the packages.** Run `pip install -U langchain langchain-openai`, or `uv add langchain langchain-openai`.
3. **Set your model key.** Save your provider key as an environment variable, for example `OPENAI_API_KEY`, and never paste it into code.
4. **Define a tool.** Write a function and mark it with `@tool`, so the agent can call it when the job needs it.
5. **Create and run the agent.** Call `create_agent` with a model and your tools, then run it with `agent.invoke`, as in the code sample below.

```python
from langchain.agents import create_agent
from langchain.tools import tool


@tool
def check_order_status(order_id: str) -> str:
    """Look up the status of an order by its ID."""
    return f"Order {order_id} shipped yesterday and arrives Friday."


agent = create_agent(
    model="openai:gpt-4o-mini",
    tools=[check_order_status],
    system_prompt="You are a helpful support assistant.",
)

result = agent.invoke(
    {"messages": [{"role": "user", "content": "Where is order 1042?"}]}
)
print(result["messages"][-1].content)
```

## How to get the best results

1. **Give the agent one clear job.** Agents fail when the task is vague. A narrow job with a clear success check beats a broad instruction every time.
2. **Write good tool descriptions.** The agent picks tools from their descriptions, so say what the tool does, what it needs, and what it returns.
3. **Turn on LangSmith tracing early.** Tracing is free on the Developer plan, and it is the only way to see why an agent took a wrong turn.
4. **Cap the steps.** Set a step limit so a confused agent stops instead of looping and burning tokens. Human-in-the-loop approval catches the rest.
5. **Evaluate before you ship.** Build a small test set of real questions, run it in LangSmith, and fix the failures before users find them.

## Prompts to try

These three prompts work well through LangChain. Send them as the user message with a short system instruction that sets the role.

1. **Summarise an earnings report.** "Summarise this earnings report in 5 bullet points: revenue, profit, growth, risks and outlook. Quote the numbers. [attach report]." Good for testing document agents.
2. **Triage a ticket.** "Read this support ticket, search the knowledge base for the answer, and draft a reply. If you cannot find the answer, say so. [paste ticket]." Good for testing tool-using agents.
3. **Check compliance.** "Check this document against the checklist below and list every item that fails, with the exact line that fails it. [paste document and checklist]." Good for testing careful, grounded agents.

## Pros and cons

**Pros:** free and open source, the most documented agent framework, a huge integration library, LangGraph durability and human-in-the-loop control, and LangSmith tracing that makes agents debuggable.

**Cons:** the framework changed fast, and LangChain 1.0 moved old code to `langchain-classic`, so old tutorials break. LangSmith pricing is hard to predict, because usage bills in LSUs on top of seat fees. The framework is big, and beginners can drown in abstractions before they ship anything.

## Pricing

The LangChain and LangGraph frameworks are free under the MIT licence, with no seat fees and no usage meters. You pay for LangSmith, the hosted platform, and for the model tokens you use. Prices below are from LangChain's official pricing page, checked 6 December 2026.

- **LangSmith Developer, $0.** One seat, 5,000 base traces a month, community support. Enough for one developer to build with tracing on.
- **LangSmith Plus, $39 a seat a month.** Unlimited seats, 10,000 base traces a month, access to Agent Server and Engine, one small serverless Agent Server at no charge.
- **LangSmith Enterprise, custom.** Self-hosted or hybrid deployment, custom SSO, access controls, and a support SLA.
- **Usage, $1 per LSU.** Extra base traces cost 0.005 LSU each, about $5 per 1,000. Deployment resources are billed in LSUs by the vCPU and memory requested, since 1 October 2026.
- **Model tokens, provider prices.** You pay your model provider separately, at that provider's own rates.

A solo developer can stay at $0 end to end: the framework plus LangSmith Developer covers a one-person build with tracing switched on. A five-person team on Plus pays $195 a month before usage charges.

### Base traces at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of LangSmith base traces included per month: Developer 5,000 traces, Plus 10,000 traces">
<title>LangSmith base traces included per month</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">Developer</text>
<rect x="95" y="10" width="150" height="18" fill="#2563eb" />
<text x="251" y="22" font-size="14" fill="#0f1e3d">5,000</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">Plus</text>
<rect x="95" y="50" width="300" height="18" fill="#7c3aed" />
<text x="401" y="62" font-size="14" fill="#0f1e3d">10,000</text>
<text x="0" y="100" font-size="12" fill="#64748b">Base traces included per month on each LangSmith plan, checked 6 December 2026.</text>
<text x="0" y="120" font-size="12" fill="#64748b">Extra traces cost 0.005 LSU each, about $5 per 1,000. Enterprise is custom.</text>
</svg>

## Responsible use

> **Note:** An agent with tools can spend money, send messages and change data. Never give an agent a tool you would not trust a new hire with, and require human approval for anything irreversible.

Do not send passwords or private customer data to any model unless your data agreement covers it. Check agent output before it reaches customers, especially facts, prices and legal claims. Set a step limit and a token budget, because a confused agent can loop and burn through credits. Keep API keys on the server side, and turn on LangSmith tracing so you can see what the agent actually did.

## LangChain vs alternatives

**LlamaIndex** is the data framework for connecting LLMs to your documents, with parsing, extraction and indexing built in. LangChain wins for general agents, tool use and multi-agent workflows, where documents are only part of the job.

**Langflow** is a visual builder for LangChain agents, with a drag-and-drop canvas instead of code. LangChain wins when you need full control, custom tools and production deployment, where a canvas gets in the way.

**Dify** is a low-code platform for building AI apps and agents with a visual interface and hosted deployment. LangChain wins for developers who want open-source code they own, instead of a hosted platform.

### Compare at a glance

| | LangChain | LlamaIndex | Langflow | Dify |
|---|---|---|---|---|
| Free plan | Yes, framework free, MIT licence | Yes, framework free, MIT licence | Yes, free and open source | Yes, free Sandbox plan |
| Language | Python and TypeScript | Python and TypeScript | Python, visual builder | Visual builder, API |
| Paid plans from | $39 a seat a month (LangSmith Plus) | $500 a month (LlamaParse Pro) | Managed cloud discontinued | $59 a month (Professional) |
| Best for | General agents, RAG, teams | Connecting LLMs to documents | Visual agent building | Low-code AI apps |
| Tracing built in | Yes, LangSmith | No | No | Yes, built in |
| Human in the loop | Yes, LangGraph | No | Limited | Yes |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: LangChain in action

Two videos, both checked 6 December 2026:

- **Build modern AI Agents & Multi-Agent Workflows in 2 hours - Full Crash Course 2027** (YouTube). Build real agents with LangChain, LangGraph and LangSmith: an earnings summariser, a compliance checker, a support triage agent and a multi-agent research team. [Watch on YouTube](https://www.youtube.com/watch?v=SFAe9COBu7I)
- **LangChain Crash Course: Build a Generative UI AI Agent with MCP** (YouTube, LearnWithSumit). Build a generative UI agent from scratch with LangChain JS, MCP, guardrails and React. [Watch on YouTube](https://www.youtube.com/watch?v=ooq1k_y_Zco)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, LangGraph, create_agent, legacy chains, LangSmith, Plus pricing, LSUs, languages, self-hosting and Agent Server.

## Source

Facts and prices checked 6 December 2026 against LangChain's official pricing page and independent reviews dated September to December 2026. Re-check on the official site before buying: https://www.langchain.com/pricing
