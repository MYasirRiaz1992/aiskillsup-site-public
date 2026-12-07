---
id: AIT-0229
title: LangSmith
slug: langsmith
description: "LangSmith is LangChain's platform for tracing, evaluating and deploying LLM apps and agents. Free Developer plan, Plus from $39 a seat a month."
category: ai-coding-tools
topics: [llm-observability, evaluation, agents, rag]
entities: [langsmith, langchain]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: Is LangSmith free?
    a: "Yes. The Developer plan is free for one seat with 5,000 base traces a month. Paid plans start at $39 a seat a month on Plus."
  - q: Do I need LangChain to use LangSmith?
    a: "No. LangSmith is framework agnostic. It traces apps built with the OpenAI SDK, the Anthropic SDK, the Vercel AI SDK, LlamaIndex, LangChain, LangGraph and custom code."
  - q: What is a trace in LangSmith?
    a: "A trace is one full run of your application, from the first input to the final answer. Inside it, each step is a run: a model call, a tool call, a retrieval step or a prompt."
  - q: How much do extra traces cost?
    a: "Base traces beyond the included allowance cost $5 per 1,000. Usage for deployed agents is billed in LangChain Standard Units, where 1 LSU costs $1."
  - q: Can I self-host LangSmith?
    a: "Only on Enterprise. Developer and Plus run on LangChain's cloud only, in the US or the EU. Self-hosted and hybrid deployment need a custom Enterprise contract."
  - q: What is an LSU?
    a: "LSU stands for LangChain Standard Unit. It is the usage unit for agent deployment, Fleet, Engine and Sandboxes. One LSU costs $1."
  - q: How long are traces kept?
    a: "Base traces are kept for 14 days. Extended retention is available for an extra fee, up to 180 days for new SaaS traces."
  - q: Does LangSmith work with the OpenAI SDK?
    a: "Yes. LangSmith lists tracing for apps built on the OpenAI SDK, the Anthropic SDK, the Vercel AI SDK and LlamaIndex, as well as LangChain and LangGraph."
  - q: What is the difference between LangSmith and LangChain?
    a: "LangChain is the open-source framework for building LLM apps. LangSmith is the commercial platform for tracing, evaluating, monitoring and deploying those apps."
  - q: Can I deploy an agent from LangSmith?
    a: "Yes, on Plus and Enterprise. LangSmith Agent Server deploys long-running agents, and Fleet runs no-code agents. One small serverless deployment is free on Plus."
vendor: LangChain
officialUrl: https://smith.langchain.com
pricing:
  free: true
  from: 39
  currency: USD
platforms: [web, python, typescript]
factsCheckedOn: 2026-12-06
alternatives: [langchain, weights-and-biases, mlflow]
kind: tool
---

## Summary

LangSmith is LangChain's platform for tracing, evaluating and deploying LLM applications and agents. It records every model call, tool call and retrieval step, so you can see why an agent did what it did. It is built for developers who ship AI apps and need to debug and improve them in production.

## Key facts

| | |
|---|---|
| What it does | Observability, evaluation and deployment platform for LLM apps and agents |
| Vendor | LangChain |
| Free plan | Yes, Developer, 1 seat, 5,000 base traces a month |
| Paid plans from | $39 a seat a month (Plus) |
| Extra traces | $5 per 1,000 base traces |
| Platforms | Web, Python, TypeScript |
| Official site | https://smith.langchain.com |
| Facts checked on | 6 December 2026 |

## What is LangSmith?

LangSmith is the commercial platform from LangChain, the company behind the open-source LangChain and LangGraph frameworks. It answers one question that every team shipping LLM apps runs into: what did the model actually do?

An LLM app is hard to debug because it is not deterministic. The same prompt can give a different answer, an agent can call tools in a different order, and a retrieval step can return different context. LangSmith records a trace of every run, so you can open a failing conversation and see each step, its inputs and outputs, its latency, its token use and its cost.

LangSmith is not only a debugger. It is also an evaluation platform, a prompt manager and a deployment platform. You can build datasets from real production traces, score your app with evaluators, version your prompts, and deploy agents to LangSmith Agent Server, all in one place.

It works with or without LangChain's frameworks. Tracing is available for apps built on the OpenAI SDK, the Anthropic SDK, the Vercel AI SDK, LlamaIndex and custom code, in Python and TypeScript, with OpenTelemetry support.

LangSmith is not a model provider and it is not a chatbot. It does not answer questions itself. It watches your app answer them, and helps you make the answers better.

> **Tip:** Turn tracing on from the first day you build. A trace history is most useful when it covers the whole life of a project, not only the week something broke.

## Features

1. **Tracing.** Every run is recorded with inputs, outputs, latency, token counts and errors. A trace view shows the full chain of steps, so you can find the exact step where an answer went wrong.
2. **Evaluations.** Score your app offline against datasets, or online in production with LLM-as-judge evaluators, custom code evaluators and thread-level evaluators that check whole conversations.
3. **Datasets.** Curate golden datasets from production traces. Filter for the good and bad runs, add them to a dataset, and re-run them after every change to catch regressions.
4. **Prompt Hub and Playground.** Version prompts with a commit history and pull them into your app by name. The Playground replays a failing trace with a different model or prompt to test a fix fast.
5. **Monitoring and automations.** Watch latency, errors, usage and cost in production. Automations route traces into annotation queues or datasets, for example when a user gives a thumbs down.
6. **Deployment.** LangSmith Agent Server deploys long-running agents, Fleet runs no-code agents, and Engine diagnoses failures automatically. Sandboxes run agent-generated code safely.

## Use cases

1. **Debugging a failing agent.** A developer opens a trace where the agent gave a wrong answer and sees that the retriever returned the wrong document, not that the model reasoned badly.
2. **Evaluating a RAG pipeline before release.** A team scores a new retriever against a golden dataset and sees that accuracy rose from 71 percent to 84 percent before shipping.
3. **Comparing two prompts.** A prompt engineer runs the same dataset through two prompt versions and picks the one with fewer hallucinations.
4. **Monitoring production cost.** A platform team watches token use per trace and finds one agent loop that burns ten times the tokens of every other feature.
5. **Building a golden dataset.** A support team turns real user conversations into a dataset, so every model change is tested against real questions.
6. **Catching regressions in CI.** A team runs evaluations on every pull request and blocks a merge when answer quality drops.
7. **Deploying a LangGraph agent.** A developer ships an agent to Agent Server and watches its traces in the same place where it was tested.
8. **Sharing traces with a team.** A support engineer sends a trace link to a developer, who sees the exact inputs and tool calls behind a customer complaint.

## Best for

1. **Teams shipping LLM agents.** Tracing, evals and deployment in one place beats stitching three tools together.
2. **RAG builders.** Traces show the retrieved context next to the answer, which is where most RAG bugs live.
3. **Solo developers debugging a chain.** The free Developer plan covers 5,000 traces a month, enough for a serious side project.
4. **Platform teams running many AI apps.** One observability layer across every app, framework and model.

## How to use LangSmith

1. **Create an account and get an API key.** Sign up at smith.langchain.com. The Developer plan is free and needs no card.
2. **Install the SDK and set three environment variables.** Install `langsmith` for Python or TypeScript, then set your API key, turn tracing on and name your project.
3. **Mark your functions as traceable.** Add the `@traceable` decorator to the functions you want to watch, or use the LangChain integration, which traces automatically.
4. **Run your app and open the trace.** Every run appears in your project in LangSmith. Click a trace to see each step, its inputs, outputs, latency and token use.
5. **Add an evaluator and run an experiment.** Build a small dataset, pick an evaluator, and run your app against it. Repeat after every change to see if quality improved.

```python
import os

os.environ["LANGSMITH_API_KEY"] = "your-api-key"
os.environ["LANGSMITH_TRACING"] = "true"
os.environ["LANGSMITH_PROJECT"] = "support-bot"

from langsmith import traceable

@traceable
def answer_question(question: str) -> str:
    # Your model call, retrieval step or tool call goes here
    return "Your answer here"
```

## How to get the best results

1. **Name your runs and add tags and metadata.** A trace named `support-bot` with a `user-tier` tag is easy to find later. An unnamed trace is not.
2. **Keep datasets small and golden.** Fifty real questions, carefully checked, beat five thousand noisy ones. A small dataset runs fast and gives a clear signal.
3. **Sample online evals instead of scoring everything.** Scoring 10 percent of production traces gives the same signal as scoring all of them, at a tenth of the cost.
4. **Replay failing traces in the Playground.** Swap the model or the prompt on a real failing trace before you change any code. If the fix works there, it usually works in production.
5. **Set sampling in high-traffic apps.** A busy app can generate millions of traces. Sample a fixed share so the bill stays predictable and the traces you keep are still useful.

## Prompts to try

These three prompts are ready to test in the LangSmith Playground. Each one is a prompt you would evaluate, not a prompt for LangSmith itself.

1. **Grounded support answer.** "You are a support agent. Answer using only the context below. If the answer is not in the context, say you do not know. Context: [retrieved passages] Question: [user question]" Good for testing whether your RAG app hallucinates.
2. **Summarise a thread.** "Summarise this support thread in three bullet points: what the user asked, what was tried, and what fixed it. Thread: [thread text]" Good for testing summarisation quality against a golden dataset.
3. **Classify a message.** "Classify this user message as billing, bug or feature request. Reply with one word only. Message: [message]" Good for testing a classifier, because the answer is easy to score automatically.

## Pros and cons

**Pros:** two environment variables turn tracing on; framework agnostic, so it works with the OpenAI SDK, LangChain, LlamaIndex and more; evals, datasets, prompts and deployment in one place; a free Developer plan that is genuinely useful for a solo developer.

**Cons:** the seat price is only the floor of the bill, because traces and deployed agents add usage charges in LSUs. Self-hosted and hybrid deployment need an Enterprise contract. Base traces are kept only 14 days, so history needs the extended retention upgrade. The usage units take time to understand, and a busy app can generate a surprising bill if sampling is not set.

## Pricing

LangSmith has three plans, in US dollars. Prices checked 6 December 2026.

- **Developer, $0.** One seat, 5,000 base traces a month, tracing, evals, datasets, annotation queues, Prompt Hub and Playground, community support, Google or GitHub sign-in.
- **Plus, $39 a seat a month.** Unlimited seats at $39 each, 10,000 base traces a month shared by the organisation, one free small serverless Agent Server, access to Agent Server, Engine and Tuned Evaluators, email support, Google and GitHub SSO.
- **Enterprise, custom.** Custom seats, workspaces and trace volume, cloud, hybrid or self-hosted deployment, custom SSO, ABAC and RBAC, bulk data export, a support SLA, Slack support and deployed engineers. Annual invoice.

Beyond the included allowance, base traces cost $5 per 1,000. Agent deployment, Fleet, Engine and Sandboxes are billed in LangChain Standard Units, where 1 LSU costs $1. Deployment moved from per-run pricing to usage-based LSU billing on 1 October 2026. Base traces are kept 14 days; extended retention runs up to 180 days for new SaaS traces, for an extra fee.

### Monthly price at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of LangSmith monthly prices: Developer 0 dollars, Plus 39 dollars, extra traces 5 dollars per 1000">
<title>LangSmith monthly prices</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">Developer</text>
<rect x="90" y="10" width="4" height="18" fill="#2563eb" />
<text x="100" y="22" font-size="14" fill="#0f1e3d">$0</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">Plus</text>
<rect x="90" y="50" width="117" height="18" fill="#2563eb" />
<text x="213" y="62" font-size="14" fill="#0f1e3d">$39</text>
<text x="0" y="102" font-size="14" fill="#0f1e3d">Extra</text>
<rect x="90" y="90" width="15" height="18" fill="#7c3aed" />
<text x="111" y="102" font-size="14" fill="#0f1e3d">$5</text>
<text x="0" y="150" font-size="12" fill="#64748b">Monthly price in US dollars, checked 6 December 2026.</text>
<text x="0" y="168" font-size="12" fill="#64748b">Extra traces cost $5 per 1,000 beyond the included allowance.</text>
</svg>

## Responsible use

> **Note:** Traces can hold real user data: questions, documents, tool outputs and sometimes passwords pasted by users. Treat LangSmith like production data. Check the data region, the retention period and who on your team can see traces before you turn tracing on.

Do not log secrets, passwords or API keys into traces. Keep personal data out of datasets unless you have a reason to keep it. Remember that a trace is a record of what a real person asked, so handle it with the same care as a database backup. For regulated work, check whether the cloud-only Developer and Plus plans meet your rules, because self-hosting needs Enterprise.

## LangSmith vs alternatives

**LangChain** is not a rival, it is the partner. LangChain is the open-source framework for building LLM apps, and LangSmith is the platform for watching and improving them. Most teams use both together.

**Weights and Biases** is the closest rival for observability. Its Weave product traces LLM apps and its experiment tracking is stronger for model training work. LangSmith is deeper on LLM-specific evaluation, datasets and agent deployment.

**MLflow** is the open-source option. It tracks experiments and models for free on your own servers, and it has added LLM tracing. It is weaker than LangSmith on evaluations, prompt management and hosted agent deployment, and it needs more setup.

### Compare at a glance

| | LangSmith | LangChain | Weights and Biases | MLflow |
|---|---|---|---|---|
| Free plan | Yes | Yes, open source | Yes | Yes, open source |
| Paid plans from | $39 a seat a month (Plus) | No paid plan | Custom | No paid plan |
| Best for | Tracing, evals and agent deployment | Building LLM apps | LLM observability and experiment tracking | Self-hosted experiment tracking |
| Self-hosting | Enterprise only | Yes, open source | Enterprise | Yes, open source |
| LLM evaluations | Yes, offline and online | No | Yes | Basic |
| Agent deployment | Yes, Agent Server and Fleet | No | No | No |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: LangSmith in action

Two videos, both checked 6 December 2026:

- **Getting Started with LangSmith (1/8): Tracing** (YouTube, LangChain). The first video in LangChain's own series, showing how to turn tracing on and read a trace. [Watch on YouTube](https://www.youtube.com/watch?v=fA9b4D8IsPQ)
- **LangSmith Studio: Debug and Trace AI Agent Errors** (YouTube). A walkthrough of setting up LangSmith, connecting it to a LangGraph agent and inspecting traces in LangSmith Studio. [Watch on YouTube](https://www.youtube.com/watch?v=n2vblKconQ4)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, using LangSmith without LangChain, what a trace is, extra trace costs, self-hosting, LSUs, trace retention, the OpenAI SDK, the difference from LangChain, and deploying agents.

## Source

Facts and prices checked 6 December 2026 against LangChain's pricing page as reported by independent roundups dated November and December 2026. Re-check on the official site before publishing: https://smith.langchain.com
