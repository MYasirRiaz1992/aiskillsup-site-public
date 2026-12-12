---
id: AIT-1891
title: Firecrawl
slug: firecrawl
description: "Firecrawl turns web pages into clean Markdown or JSON for AI apps through an API. Free 1,000 credits a month, paid plans from $16 billed yearly."
category: ai-coding-tools
subcategory: "Web Data APIs"
topics: [web-scraping, api, ai-agents]
entities: [firecrawl]
priority: P2
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: "Is Firecrawl free?"
    a: "Yes. Every account gets 1,000 credits a month with no card required in December 2026 readings, about 1,000 basic pages."
  - q: "How much is Firecrawl?"
    a: "Hobby is $19 a month or $16 billed yearly for 5,000 credits. Standard is $99 or $83 yearly for 100,000 credits in the readings."
  - q: "What is a credit?"
    a: "A basic scrape or crawl page costs one credit, and a Map call costs one credit. Search and richer extraction cost more."
  - q: "What does Firecrawl return?"
    a: "Clean Markdown or structured JSON from a URL, ready for an AI model, a search index or your own code."
  - q: "Do credits roll over?"
    a: "Plan credits reset each month and unused plan credits do not roll over in the readings. Purchased extra credits are separate."
  - q: "What is concurrency?"
    a: "How many requests can run at once. Free allows two, Hobby five and Standard 25 in December 2026 readings."
  - q: "Can I self host Firecrawl?"
    a: "The code is open source under AGPL in the readings, so self hosting is possible if your data must stay on your network."
  - q: "Is scraping legal?"
    a: "It depends on the site, its terms and your use. Respect robots rules, terms of service and privacy law, and do not collect personal data you have no right to use."
  - q: "Who should not use Firecrawl?"
    a: "People who need a finished chatbot rather than a data layer, or teams with no developer to call an API."
  - q: "What should I check before paying?"
    a: "Your monthly page count, how many pages need rich extraction, and how much parallel speed you really need."
vendor: Firecrawl
officialUrl: https://www.firecrawl.dev
pricing:
  free: true
  from: 16
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-13
alternatives: [exa, perplexity, n8n]
kind: tool
---
## Summary

Firecrawl is a web data API for developers and AI agents. Send it a URL and it returns clean Markdown or structured JSON you can feed to a model or store in your own system. Free gives 1,000 credits a month with no card, and paid plans start at $16 a month billed yearly in December 2026 readings.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Web Data APIs |
| Vendor | Firecrawl |
| Free plan | 1,000 credits a month, two concurrent requests, no card required. |
| Paid plans from | $16 a month in December 2026 readings |
| Platforms | web |
| Official site | https://www.firecrawl.dev |
| Facts checked on | 13 December 2026 |

## What is Firecrawl?

AI apps often fail at the boring step: getting clean text off a web page. Pages are full of menus, scripts and layout code. Firecrawl handles that fetching and cleaning for you through endpoints for scrape, crawl, map, search and parse, returning Markdown for reading or JSON for structured fields.

Pricing is metered in credits, not seats. A basic page costs one credit, a Map call costs one, and search costs two credits per ten results in the readings. Richer extraction, such as JSON output, adds credits per page. That makes small tests cheap and large crawls a budgeting exercise.

The free plan is genuinely useful for proving a pipeline: 1,000 credits a month, two concurrent requests, no card. The honest limit is speed and volume. Free stops when credits run out, plan credits do not roll over, and serious crawling needs Standard or above for both credits and concurrency.

## Features

1. **Scrape.** Turn one URL into Markdown, HTML, a screenshot or structured JSON.
2. **Crawl.** Walk a site and collect many pages in one job, billed per page.
3. **Map.** List the URLs on a site for one credit a call, before you crawl.
4. **Search.** Search the web and get page content back, priced per ten results.
5. **Parse.** Pull structured fields out of pages and documents into JSON.
6. **Agent preview.** A higher level agent mode with five free runs a day in the readings, still labelled preview.

## Use cases

1. A developer feeds product pages into a support chatbot so answers cite current details.
2. A research team crawls competitor pricing pages each week and diffs the changes.
3. An AI agent reads documentation pages as clean Markdown before writing code.
4. A newsroom collects public notices into a searchable archive.
5. A sales team extracts company details from public websites into a spreadsheet.
6. A price monitoring job checks a fixed list of product URLs every morning.
7. A knowledge base team maps a help centre, then scrapes only the pages that changed.
8. A data team parses job listings into structured JSON for analysis.

## Best for

1. **Developers building AI features.** Clean Markdown in, fewer parsing bugs out.
2. **Agent builders.** Search, scrape and crawl behind one API key.
3. **Small tests.** Free credits prove the pipeline before any payment.
4. **Data teams.** Structured JSON extraction without writing a scraper per site.

## How to use Firecrawl

1. **Create a free account at firecrawl.dev.** No card is needed for the free credits.
2. Get your API key and scrape one public page you have the right to use.
3. Check the Markdown quality, then try JSON extraction on the same page.
4. Map a small site first, then crawl only the sections you need.
5. **Watch your credit meter.** Log credits per job so costs never surprise you.

## How to get the best results

1. Map before you crawl. Listing URLs first stops you paying for pages you will throw away.
2. Cache results. Pages that rarely change should not be scraped every hour.
3. Use plain Markdown unless you truly need JSON fields, because extraction costs extra credits.
4. Set concurrency to what your plan allows and queue the rest, instead of retrying in a storm.
5. Keep a fallback path. Sites block scrapers, and your app should degrade gracefully.

## Prompts to try

Paste these into a separate chatbot. Replace the bracketed parts with your details.

1. **Design my pipeline.** "I need web data from [sites] for [job]. Design a Firecrawl pipeline with endpoints, credit estimates and caching rules." Good before coding.
2. **Credit estimate.** "I will scrape [pages] pages a month, with JSON on [share] of them. Estimate Firecrawl credits and the cheapest plan." Good before you pay.
3. **Extraction schema.** "Design a JSON schema to extract [fields] from a product page, with types and examples." Good for parse jobs.
4. **Failure plan.** "My scraper hits blocked and empty pages. List checks, retries and fallbacks I should build." Good for reliability.

## Pros and cons

**Pros:** a generous free tier with no card, clean Markdown output, one API for search, scrape, crawl and parse, and open source code if you must self host.

**Cons:** credits add up on rich extraction and large crawls, plan credits do not roll over, free concurrency is only two requests, and the Agent mode is still a preview in the readings.

## Pricing

Firecrawl sells monthly credits, not seats. Prices are December 2026 readings of the official pricing page, in US dollars.

- **Free, $0.** 1,000 credits a month, two concurrent requests, no card required.
- **Hobby, $19 a month or $16 billed yearly.** 5,000 credits and five concurrent requests. Extra credits at 1,000 per $5 in the readings.
- **Standard, $99 a month or $83 billed yearly.** 100,000 credits and 25 concurrent requests. Extra credits at 2,000 per $5 in the readings.
- **Growth, $399 a month or $333 billed yearly.** 500,000 credits and 50 concurrent requests in the readings.
- **Scale, $749 a month or $599 billed yearly.** 1,000,000 credits and 100 concurrent requests. Enterprise is custom.

A basic page is one credit. Search is two credits per ten results, JSON extraction adds credits per page, and a fetch that returns no document normally costs nothing in the readings. Budget from your real page count, not the headline plan.

### Price at a glance

| Plan | Price | Best for |
|---|---|---|
| Free | $0, 1,000 credits | Proving a pipeline |
| Hobby | $16 billed yearly, 5,000 credits | Small projects |
| Standard | $83 billed yearly, 100,000 credits | Production crawling |
| Scale | $599 billed yearly, 1,000,000 credits | High volume |

## Responsible use

Only collect data you have the right to use. Respect site terms, robots rules and privacy law, avoid personal data, and do not hammer small sites with parallel requests. Store the source URL and fetch date with everything you keep, so claims can be checked later.

## Firecrawl vs alternatives

**Exa.** Exa is a search API built for AI, strong when you need to find pages rather than read known ones. Firecrawl is stronger when you already have URLs and need clean content.

**Perplexity.** Perplexity answers questions with citations for a person reading along. Firecrawl gives raw page content to your own code and agents.

**n8n.** n8n automates workflows between apps. It can call Firecrawl as one step, but it is not itself a web data API.

### Compare at a glance

| Feature | Firecrawl | Exa | Perplexity | n8n |
|---|---|---|---|
| Main job | Web pages to Markdown or JSON | AI search API | Cited answers | Workflow automation |
| Free plan | Yes, 1,000 credits a month | Check official site | Check official site | Check official site |
| Paid from | $16 a month billed yearly | Check official site | Check official site | Check official site |
| Best for | Developers and agents | Finding pages | Quick research | Connecting apps |

Prices checked 13 December 2026. Check the official site before you pay.

## Watch: Firecrawl in action

The official site has documentation, endpoint guides and examples. Start there: https://www.firecrawl.dev

## Frequently asked questions

Rendered from the frontmatter by the template.

## Source

Facts and prices checked 13 December 2026 against the official site and December 2026 readings of its pricing page. Check again before you pay: https://www.firecrawl.dev
