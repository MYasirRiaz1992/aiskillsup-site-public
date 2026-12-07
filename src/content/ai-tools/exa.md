---
id: AIT-0347
title: Exa
slug: exa
description: "Exa is a neural search engine and API built for AI, finding pages by meaning, not keywords. Free $10 credits a month, search from $4 per 1,000 requests."
category: ai-productivity-tools
subcategory: ""
topics: [search, api, ai-agents, research]
entities: [exa]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: What is Exa?
    a: "Exa is a search engine and API built for AI applications. It runs its own crawler and web index, finds pages by meaning rather than keywords, and returns results, page content, answers and structured data to code, not to a human search page."
  - q: Is Exa free?
    a: "Exa has a free Starter plan with $10 in credits every month plus a one-time $10 onboarding bonus, and no card is needed. Paid use is pay as you go from $4 per 1,000 Lite searches."
  - q: How much does Exa search cost?
    a: "Lite search costs $4 per 1,000 requests, Auto $7, Deep $12, page contents $1 per 1,000 pages, answers $5 per 1,000 and monitors $2 per 1,000. Agent runs cost $0.012 to $1.00 each at fixed effort."
  - q: How is Exa different from Google search?
    a: "Google is built for humans clicking links. Exa is built for software: it returns structured results, highlights and page text that an AI agent can use directly, and it searches by meaning, so a natural language question finds the right pages."
  - q: Who uses Exa?
    a: "Exa powers search for Cursor, Cognition, HubSpot and OpenRouter, among others. Developers use it to give coding agents, research agents and chatbots live web access with verifiable sources."
  - q: What is Exa Websets?
    a: "Websets is the one part of Exa a non-engineer can use from a dashboard. It builds verified lists of companies and people with enrichment columns, billed at $0.10 per Agent Compute Unit plus $5 per 1,000 searches."
  - q: Does Exa have a rate limit?
    a: "Yes. Starter allows 10 search queries a second, Developer 25 and Growth 50, with deep search types running at half those numbers. Enterprise plans can agree custom limits."
  - q: What is Exa Agent?
    a: "Exa Agent is an asynchronous research and enrichment service. You give it a task and it runs multi-step research across the web, billed by effort from $0.012 per run at minimal effort to $1.00 at extra high effort."
  - q: Is Exa the same as Metaphor?
    a: "Yes. Exa started as Metaphor, founded in 2021 by Will Bryk and Jeff Wang. It raised $85 million in September 2025 and $250 million in May 2026, at a $2.2 billion valuation."
  - q: Do I need to write code to use Exa?
    a: "For most of Exa, yes. It is an API with Python and JavaScript SDKs, plus an MCP server for AI clients. Websets is the exception: it runs from a dashboard with no code."
vendor: Exa Labs
officialUrl: https://exa.ai
pricing:
  free: true
  from: 4
  currency: USD
platforms: [web, api]
factsCheckedOn: 2026-12-06
alternatives: [perplexity, openai-api, you-com]
kind: tool
---


## Summary

Exa is a search engine built for AI, not for humans. It runs its own crawler and web index, finds pages by meaning rather than keywords, and returns structured results that software can use directly. Where Google gives you ten blue links to click, Exa gives your code results, page text, highlights and answers, with citations you can check.

It is the search layer behind tools you may already use. Cursor, Cognition, HubSpot and OpenRouter all run on Exa, and it raised $250 million in May 2026 at a $2.2 billion valuation. Pricing is pay as you go from prepaid credits, with a free Starter plan that gives you $10 in credits every month and no card. The catch is that most of Exa needs code. If nobody on your team writes code, only Websets, the dashboard product, is usable.

## Key facts

| | |
|---|---|
| What it does | Neural search engine and API for AI, with search, contents, answers, deep search and monitoring |
| Vendor | Exa Labs |
| Free plan | Yes, $10 in credits every month plus a one-time $10 onboarding bonus, no card |
| Paid use from | $4 per 1,000 Lite searches, pay as you go from prepaid credits |
| Founded | 2021, as Metaphor, by Will Bryk and Jeff Wang |
| Valuation | $2.2 billion, after a $250 million Series C in May 2026 |
| Platforms | Web dashboard and API |
| Official site | https://exa.ai |
| Facts checked on | 6 December 2026 |

## What is Exa?

Exa is a search engine designed for software rather than for people. It started in 2021 as Metaphor, founded by Will Bryk and Jeff Wang, on a simple idea: search designed for humans is the wrong shape for AI. A person wants ten links to click. An agent wants the right pages, the relevant text and a source it can cite, delivered in a format code can read.

So Exa built its own crawler and index of the live web. You describe what you want in natural language, and Exa returns matching pages by meaning, not by keyword. Each result can carry query-dependent highlights, passages chosen at runtime that show why the page matches, without adding latency. That matters for agents, because highlights are token-efficient: the model reads the relevant passage, not the whole page.

Exa is an API first. You call it from Python, JavaScript or cURL, or through an MCP server from AI clients such as Claude, ChatGPT, Grok and Cursor. It also has a dashboard, and one dashboard product, Websets, that a non-engineer can use to build verified lists of companies and people. Everything else needs code.

Exa is not a general chatbot and it is not a research tool for humans. It does not write your report. It finds the sources your agent or your code needs, and it does it with a bill that tracks calls rather than seats.

> **Tip:** Start on the free Starter plan and run the same query through Lite and Auto. Lite costs $4 per 1,000 requests and returns cached content in about 200 milliseconds. Auto costs $7 and takes about a second. If Lite answers your question, you just cut your search bill nearly in half.

## Features

1. **Neural search.** Describe what you want in plain words and get pages that match by meaning, with up to 10 results in the base price and up to 1,000 on Enterprise.
2. **Page contents.** Fetch the full text of a page, plus highlights and an AI summary, at $1 per 1,000 pages per content type.
3. **Answer.** Get an LLM-written answer with citations from live search results, at $5 per 1,000 requests.
4. **Deep search.** Multi-step research that searches, reads and returns structured output, at $12 per 1,000 requests, with a deep-reasoning variant at $15.
5. **Monitors.** Watch the web on a schedule for new pages that match your query, at $2 per 1,000 requests.
6. **Websets and Exa Agent.** Websets builds verified lists of companies and people from a dashboard. Exa Agent runs asynchronous multi-step research and enrichment, billed by effort from $0.012 to $1.00 per run.

## Use cases

1. **Giving a coding agent live web access.** A developer wires Exa into a coding agent so it can look up current docs and library changes instead of guessing from old training data.
2. **Grounding a chatbot in sources.** A team builds a support bot that answers from live pages, with citations the user can check, instead of answers from memory.
3. **Researching a market.** An analyst runs deep search across a topic and gets a structured summary with sources, then checks the key claims by hand.
4. **Building a company list.** A sales team uses Websets to build a verified list of companies in a niche, with enrichment columns, and exports it to their CRM.
5. **Monitoring a competitor.** A founder sets a monitor on a competitor's name and gets new pages as they appear, without running the search by hand.
6. **Finding similar pages.** A researcher passes a URL to findSimilar and gets pages on the same topic, useful for finding sources and prior work.
7. **Enriching contacts.** A recruiter uses Exa Agent to enrich a list of people with current roles and contacts, at $0.02 per email and $0.07 per phone number found.
8. **Retrieval for RAG.** An engineer uses Exa as the retriever in a retrieval-augmented generation pipeline, so the model answers from live documents instead of its training data.

## Best for

1. **Developers building AI agents.** Anyone giving an application or an agent live web access, who wants the bill to track calls rather than seats.
2. **Teams doing retrieval for RAG.** Engineers who need clean, cited, token-efficient context for a language model.
3. **Researchers and analysts.** People who need structured, sourced web data at scale, with deep search and monitors.
4. **Sales and recruiting teams.** Users of Websets who want verified company and people lists without writing code.

## How to use Exa

1. **Sign up on exa.ai.** Create an account and get $10 in monthly credits plus a one-time $10 onboarding bonus. No card is needed.
2. **Get an API key.** Find it in the dashboard and store it in an environment variable, never hardcode it in your code or prompts.
3. **Install the SDK.** In Python, run pip install exa-py. JavaScript and cURL work too, and there is an official LangChain integration.
4. **Run your first search.** Send a natural language query to the search endpoint with the Lite type, and inspect the results, highlights and URLs it returns.
5. **Add contents or answers.** When a search result looks right, fetch its page text with the contents endpoint, or ask for an answer with citations, and log the sources so you can trace every claim.

## How to get the best results

1. **Ask in natural language.** Exa searches by meaning, so write the question the way you would ask a person, not a list of keywords.
2. **Pick the cheapest type that works.** Lite is $4 per 1,000 requests and fast. Auto is $7. Deep is $12. Test Lite first and move up only when the results are not good enough.
3. **Use highlights, not whole pages.** Highlights give the model the relevant passage at no extra latency. Fetch full page text only when you need the detail.
4. **Set a domain allowlist.** Check the domains in your results against a list you trust before you pass them into an agent's reasoning, so a bad source cannot steer a decision.
5. **Log every query and source.** Keep the query, sources and highlights in an audit trail, so you can trace any decision back to the page it came from.

## Prompts to try

These four prompts are ready to paste into your code as search queries. Replace the bracketed parts with your own details.

1. **Find current docs.** "Latest [library name] documentation on [feature], released after [date]." Good for giving a coding agent current facts instead of old training data.
2. **Research a topic.** "Recent research on [topic] with findings and methods, from papers and trusted sources." Good for deep search with structured output.
3. **Find similar pages.** Use findSimilar with the URL of a page you trust, and ask for pages on the same topic. Good for finding sources and prior work.
4. **Monitor a name.** "New pages mentioning [company or person] in the last week." Good for a monitor that watches the web on a schedule.

## Pros and cons

**Pros:** a real index built for AI, not a wrapper on someone else's search. Transparent pay-as-you-go pricing with a free monthly credit that never expires. Fast, token-efficient highlights. Powers search for major AI tools, so it is battle tested. MCP server and LangChain integration included.

**Cons:** most of Exa needs code, so non-technical teams can only use Websets. Zero Data Retention is a Growth feature at $1,000 a month billed annually, so small teams cannot get it. Costs scale with calls, so a careless loop can burn credits fast. Deep search is slower, at 4 to 15 seconds per request.

## Pricing

Exa bills pay as you go from prepaid credits, with no subscription and no minimum spend. Prices checked 6 December 2026.

- **Starter, $0.** $10 in credits every month plus a one-time $10 onboarding bonus, no card. All endpoints, MCP server, 10 search queries a second, 50 agent runs at once.
- **Developer, pay as you go from $4 per 1,000 requests.** Prepaid credits, no subscription or minimum spend. 25 search queries a second, SOC 2 Type II, usage alerts, standard email support and self-serve Exa Connect providers.
- **Growth, $1,000 a month billed annually.** Paid up front as prepaid credits. 50 search queries a second, Zero Data Retention, a Data Processing Addendum and priority support.
- **Enterprise, custom.** Volume discounts and postpaid invoicing, custom queries per second and indexes, up to 1,000 results per search, custom MSA and DPA, HIPAA with a BAA, single sign-on and SCIM, and EU data residency.
- **Websets, usage-based.** $0.10 per Agent Compute Unit plus $5 per 1,000 searches, drawn from the same credit balance. Contact enrichment adds $0.02 per email or $0.07 per phone number found.

Per-request rates: Lite search $4 per 1,000 requests, Auto $7, Deep $12, Deep Reasoning $15, Contents $1 per 1,000 pages per content type, Answer $5 per 1,000, Monitors $2 per 1,000, and Agent runs $0.012 to $1.00 each at fixed effort. The free $10 covers 2,500 Lite searches or about 1,428 Auto searches a month.

### Monthly price at a glance

<svg width="100%" height="200" viewBox="0 0 480 200" role="img" aria-label="Bar chart of Exa prices per 1,000 requests: Contents 1 dollar, Lite search 4 dollars, Answer 5 dollars, Auto search 7 dollars, Deep search 12 dollars">
<title>Exa prices per 1,000 requests</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">Contents</text>
<rect x="95" y="10" width="25" height="18" fill="#2563eb" />
<text x="126" y="22" font-size="14" fill="#0f1e3d">$1</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">Lite search</text>
<rect x="95" y="50" width="100" height="18" fill="#2563eb" />
<text x="201" y="62" font-size="14" fill="#0f1e3d">$4</text>
<text x="0" y="102" font-size="14" fill="#0f1e3d">Answer</text>
<rect x="95" y="90" width="125" height="18" fill="#2563eb" />
<text x="226" y="102" font-size="14" fill="#0f1e3d">$5</text>
<text x="0" y="142" font-size="14" fill="#0f1e3d">Auto search</text>
<rect x="95" y="130" width="175" height="18" fill="#2563eb" />
<text x="276" y="142" font-size="14" fill="#0f1e3d">$7</text>
<text x="0" y="182" font-size="14" fill="#0f1e3d">Deep search</text>
<rect x="95" y="170" width="300" height="18" fill="#7c3aed" />
<text x="401" y="182" font-size="14" fill="#0f1e3d">$12</text>
<text x="0" y="198" font-size="12" fill="#64748b">Price per 1,000 requests in US dollars, checked 6 December 2026.</text>
</svg>

## Responsible use

> **Note:** Exa returns live web pages, and the live web includes wrong, biased and malicious content. Never pass search results into an agent's reasoning without checking the source. Set a domain allowlist, log every query and source, and keep your API key in an environment variable, never in code or in a prompt.

Do not use Exa to collect personal data at scale without a lawful basis. Check any fact your agent reports before you publish it or act on it, because a search result is a source, not a guarantee. For health, legal or financial decisions, treat Exa's output as a starting point and check with a qualified person.

## Exa vs alternatives

**Perplexity** is the human-facing alternative. Its search and its API answer questions with cited sources, and its Pro plan is $20 a month. Exa is better when you need raw search as a building block for your own agent, with per-request pricing and structured output. Perplexity is better when a person needs the answer directly.

**OpenAI API** is the other route to search inside an agent. Its Responses API combines chat with built-in web search, and web search costs $10 per 1,000 calls, which is dearer than Exa Lite at $4. Exa is the cheaper retrieval layer when search is the job. OpenAI API is better when you already build on GPT models and want search inside the same call.

**You.com** is a consumer search assistant with an API for developers. It is easier to start with if you want a finished search product, but it is not built as a retrieval layer for agents the way Exa is. Exa wins on structured output, highlights and per-request control.

### Compare at a glance

| | Exa | Perplexity | OpenAI API | You.com |
|---|---|---|---|---|
| Free plan | Yes, $10 credits a month | Yes, limited | No, pay as you go | Yes, limited |
| Paid use from | $4 per 1,000 Lite searches | $20 a month, Pro | $10 per 1,000 web searches | Paid plans, price on site |
| Built for | AI agents and code | People and agents | Apps and agents on GPT models | People and developers |
| Deep research | Yes, Deep search | Yes, Deep Research | Yes, reasoning plus search | Yes |
| Monitoring | Yes, $2 per 1,000 | No | No | No |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: Exa in action

One video, checked 6 December 2026. No second suitable verified tutorial video was found, so this page lists one video only:

- **Your Coding Agent Is 6 Months Out of Date, Jakub Hojsan, Exa** (YouTube, AI Engineer). An Exa engineer explains why coding agents need semantic search with context-rich highlights instead of ten blue links, and how Exa powers them. [Watch on YouTube](https://www.youtube.com/watch?v=cKhpeEBnT1o)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering what Exa is, the free plan, search costs, Google, who uses it, Websets, rate limits, Exa Agent, Metaphor and whether code is needed.

## Source

Facts and prices checked 6 December 2026 against Exa's pricing and documentation pages as reported by independent roundups dated November and December 2026, which read the vendor's own rate tables. Re-check on the official site before publishing: https://exa.ai
