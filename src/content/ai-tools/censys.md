---
id: AIT-0871
title: Censys
slug: censys
description: "Censys searches internet scan data for hosts, web properties and certificates, with a free account giving 100 credits a month for security checks."
category: ai-security-tools
subcategory: Attack Surface Management
topics: [security, scanning, threat-hunting]
entities: [censys]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Censys free?"
    a: "Yes. A free account gives 100 credits a month and five free actions a day. Unused monthly credits expire at the end of the month."
  - q: "What does one Censys credit buy?"
    a: "For Free and Starter users, one credit covers one action, such as a search, an asset lookup, a filter change, a report or one more page of results."
  - q: "What can a free Censys account see?"
    a: "It can search basic host, web property and certificate data and view one page of 100 results per search. It has no host history."
  - q: "Can free users use the Censys API?"
    a: "Yes, but only the lookup endpoints for a known host, web property or certificate. Searching through the API needs a paid tier."
  - q: "How much is Censys Starter?"
    a: "Current Censys docs list Starter at $79 a month for 500 credits and Starter Pro at $599 a month for 4,000 credits. Older credit pack readings conflict, so check the Platform plan page before paying."
  - q: "What is CenQL?"
    a: "CenQL is the Censys Query Language. It lets you search field and value pairs, such as a city, a service or a page title, and combine them with and, or and not."
  - q: "What happened to Censys Legacy Search?"
    a: "Censys announced in February 2026 that Legacy Search and its API would be deprecated in September 2026. The current product is the Censys Platform."
  - q: "Does Censys have an MCP server?"
    a: "Yes. Censys hosts a Platform MCP server that gives AI agents and workflows access to Platform data and APIs. Calls count against your credit balance."
  - q: "Does Censys log in to systems it scans?"
    a: "No. Censys says it only scans what is publicly reachable. It does not try to log in to a service, read a database or gain access to a system."
  - q: "Is Censys a replacement for antivirus software?"
    a: "No. Censys shows what is exposed on the public internet. It does not clean a computer, block malware on a device or protect a website from inside."
vendor: Censys
officialUrl: https://censys.com
pricing:
  free: true
  currency: USD
platforms: [web, api, cli]
factsCheckedOn: 2026-12-12
alternatives: [virustotal, wordfence, malwarebytes]
kind: tool
---

## Summary

Censys is an internet scanning and search service for security teams. It scans the public internet, builds a searchable map of exposed hosts, web properties and certificates, and lets you look up what a system shows to the outside world. A free account gives 100 credits a month, so you can test the data before paying.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Searches internet scan data for hosts, web properties and certificates |
| Vendor | Censys |
| Free plan | Yes, 100 credits a month plus five free actions a day |
| Free limits | One page of 100 results per search, no host history, API lookups only |
| Paid plans | Starter and Starter Pro by subscription, Search and Core for enterprise buyers |
| Current product | Censys Platform, after Legacy Search was deprecated in September 2026 |
| Ways to use it | Web console, Platform API, command line tool and hosted MCP server |
| Official site | https://censys.com |
| Facts checked on | 12 December 2026 |

## What is Censys?

Censys conducts continuous scanning of the global internet and turns the results into what it calls the Censys Internet Map. The map is a structured dataset of exposed assets. In plain words, it records what answers when Censys knocks on public doors across the internet, then makes those answers searchable.

An asset can be a host (an IP address and its services), a web property (a site or service found by hostname and port), a certificate, or a fully qualified domain name.

Depending on your tier, a record can show software, location, domain and WHOIS information, labels, certificate chains and endpoints. Higher tiers unlock deeper protocol data, host history, vulnerability data and threat data. The free tier shows basic protocols and context, and some advanced data is visible but not searchable.

This is not a chatbot and it is not antivirus software. The core value is the scan data and search over it. Assistant features and a hosted MCP server for AI agents sit on top of that dataset. Censys only scans what is publicly reachable and says it never tries to log in, read a database or gain access. Exposed is not always a mistake. Many services are meant to be public.

The current product is the Censys Platform. Legacy Search was announced for deprecation in September 2026, and its API was sunset in the same move. Old guides and old queries may not work as written. Platform searches use CenQL, the Censys Query Language, so copied queries from Legacy Search often need rewriting.

## Features

1. **Internet wide search.** Search hosts, certificates and web properties in one place, by full text or by exact CenQL fields.
2. **Asset lookup.** Enter an IP address, a hostname or a certificate fingerprint and open the record. This is the fastest way to answer a simple question about one known asset.
3. **CenQL queries.** Combine field and value pairs with and, or and not, then refine with console filters.
4. **Collections.** Save a query as a collection and track its results over time. Free users get one collection with a maximum of 100 assets. Starter plans allow more collections and far more assets.
5. **Attack surface management.** ASM starts from seeds such as domains and IP addresses, then discovers and monitors connected assets and risks.
6. **API, CLI and MCP access.** Programmatic access through the Platform API, a command line tool, developer kits and a hosted MCP server.

## Use cases

1. **Find forgotten assets.** A security team searches for its own domains and certificates and finds an old server that nobody still owns on paper.
2. **Check one IP address.** An analyst receives an alert about an address and looks it up to see which services it exposes and where it sits.
3. **Triage an incident.** A responder pivots from one host to related certificates and web properties to understand the shape of an incident.
4. **Watch a certificate estate.** Search certificates for your names and spot expiry or unusual issuance.
5. **Scope a penetration test.** Understand the target surface from public data before active testing, within agreed rules.
6. **Monitor exposure over time.** A collection tracks a query, so new assets that match it can be reviewed instead of discovered by chance.
7. **Support merger checks.** Seed the new domains and subsidiaries, then review the discovered surface.
8. **Enrich alerts.** Connect Censys data to your security stack so alerts arrive with outside context.

## Best for

1. **Security analysts.** Fast lookups and pivots across hosts, certificates and web properties suit daily triage work.
2. **Attack surface teams.** ASM discovery, monitoring and risk views keep an outside inventory current.
3. **Threat hunters on higher tiers.** Core with Adversary Investigation adds threat search and pivoting.
4. **Researchers and learners.** The free account is enough to learn CenQL and run small checks.

## How to use Censys

1. **Create a free account.** Start at the official site and register for the Platform. You receive 100 credits a month and five free actions a day.
2. **Look up one known asset first.** Enter an IP address or hostname you may check and read its record.
3. **Run a small search.** Search a plain value or write a one field CenQL query. Keep it narrow.
4. **Refine with filters.** Add console filters and watch the query change. This teaches CenQL as you work.
5. **Save what matters.** Put a useful query in a collection. Searches, lookups, filters and extra pages each cost a credit.

## How to get the best results

1. **Start narrow.** Add a domain, service or place before widening a search beyond one free page.
2. **Budget your credits.** Plan your questions first and use the five free daily actions before credits.
3. **Check ownership before acting.** Exposure is not proof of ownership or intent.
4. **Use history only where your tier allows it.** Free accounts have no host history. Starter shows seven days. Search and Core show 31 days or more, depending on what was purchased.
5. **Verify before you escalate.** Confirm the live state with the owner before opening an urgent ticket.

## Prompts to try

For the Censys Assistant or an agent connected by MCP. Replace bracketed parts. Calls may consume credits.

1. **Explain one host.** "Look up [IP address] in Censys and summarise the exposed services, the location and anything that looks unusual." Good for a first read of an alert.
2. **Build a CenQL query.** "Write a CenQL query for hosts with [service] exposed in [country], and explain each field you used." Good for learning the query language.
3. **Review a domain.** "Find web properties and certificates connected to [domain] and list the ones a security team should check first, with reasons." Good for an outside review of your own estate.
4. **Compare two assets.** "Compare [first IP address] and [second IP address] in Censys. List shared services, shared certificates and clear differences." Good for spotting related infrastructure.

## Pros and cons

**Pros:** a large internet scan dataset in one searchable place, a real free account with monthly credits, clear credit costs for Free and Starter users, strong lookup and pivot workflows, collections for monitoring, and API, CLI and hosted MCP access for automation.

**Cons:** the free tier is tight, with one page of results, no host history and lookup only API access. Deeper protocol data, vulnerability data and threat hunting sit in higher tiers or paid modules. Credits make casual clicking expensive, so broad exploration needs care. Enterprise pricing is not a simple public list, and older credit pack readings conflict with current subscription docs, so buyers should confirm the plan page before paying.

## Pricing

Censys has a free account and paid tiers. Prices below were checked on 12 December 2026 against Censys documentation.

Free gives 100 credits a month, expiring monthly, plus five free actions a day. It sees one page of 100 results, has no host history and allows API lookups only.

Current docs list Starter at $79 a month for 500 credits and Starter Pro at $599 for 4,000, with one month credit rollover. Starter adds regex queries, more result pages, seven days of host history, tags, comments and webhooks.

There is a conflict in the readings. Older Censys material and older reviews describe buying credit packs, with readings starting at $100. Censys docs for 2 November 2026 say credit packs can no longer be purchased and monthly Starter subscriptions replaced them. Because the older $100 reading and the current $79 subscription reading conflict, this page does not state a single starting paid price in its summary data. Check the plan page inside the Platform before you pay.

Search, Core, modules such as Adversary Investigation and ASM are sold through Censys sales. Ask for a quote matched to your estate.

## Responsible use

Use Censys on assets you own or are hired to assess, within its terms. Finding an exposed service gives no permission to log in, probe it or take data.

Treat records as sensitive. Share findings through the right security contact and do not publish raw lists of vulnerable systems.

Records can be old or tied to shared hosting. Confirm ownership and current state first. Give any MCP agent the least access it needs and check its summaries against the records.

## Censys vs alternatives

**VirusTotal** checks files, URLs, domains and IP addresses for malicious reputation. Censys shows what assets expose and how they connect.

**Wordfence** protects a WordPress site from inside. Censys maps public exposure across the wider estate from outside.

**Malwarebytes** protects devices and removes malware. Censys does neither. It shows the public surface attackers can see.

### Compare at a glance

| Feature | Censys | VirusTotal | Wordfence | Malwarebytes |
| --- | --- | --- | --- | --- |
| Main job | Internet scan search and attack surface visibility | Reputation checks for files, URLs and domains | WordPress site protection | Device malware protection |
| Free option | Yes, 100 credits a month | Yes, with limits | Yes, with limits | Trial and limited options vary |
| Best for | Analysts and attack surface teams | Quick reputation checks | WordPress owners | Home and business devices |
| API access | Yes, lookups only on free | Yes, by plan | Limited by product | By product |
| Cleans malware | No | No | For WordPress sites | Yes, on devices |

Check each official site before you buy, because plans and limits change.

## Watch: Censys in action

No verified video is included on this page. Use the Censys documentation and a free account to see the Platform directly, starting with one lookup and one narrow search.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free account, credits, free limits, API access, Starter pricing, CenQL, Legacy Search, the MCP server, scanning behaviour and antivirus limits.

## Source

Facts and prices checked 12 December 2026 against the official Censys site and documentation, including the credits page, the feature and data access tiers page, the Starter subscriptions page and the Platform MCP server page. Re-check on the official site before publishing or paying: https://censys.com
