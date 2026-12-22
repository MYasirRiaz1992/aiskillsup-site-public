---
id: AIT-2469
title: Hightouch
slug: hightouch
description: "Hightouch syncs warehouse customer data to marketing, CRM and ad tools with a free reverse ETL plan for 2 syncs and quote based paid tiers."
category: ai-marketing-tools
subcategory: Customer Data Platforms
topics: [reverse ETL, composable CDP, customer data, audience sync]
entities: [hightouch]
priority: P1
status: published
datePublished: 2026-12-14
dateModified: 2026-12-14
author: muhammad-yasir-riaz
faq:
  - q: "Is Hightouch free?"
    a: "Yes, in part. The latest December 2026 reading of official pricing showed Basic Reverse ETL free on an ongoing basis, with up to 2 active syncs, unlimited destinations and unlimited seats, and hourly syncs."
  - q: "How much does Hightouch cost?"
    a: "Paid Composable CDP and Agentic Marketing Platform plans were shown as usage based and quote only in the latest reading, with no published rate. Ask for the current price and billing unit in writing before you commit."
  - q: "Why do some pages show Starter and Pro prices for Hightouch?"
    a: "Older readings showed Starter at $350 and Pro at $800. Those figures conflict with the latest official pricing reading, so this page does not present them as current fact. Confirm the current price in writing."
  - q: "What is reverse ETL?"
    a: "Reverse ETL moves cleaned customer data out of a data warehouse and into tools where teams act on it, such as marketing, CRM and ad platforms. It is the opposite direction from loading raw data into a warehouse."
  - q: "What is a composable CDP?"
    a: "A composable customer data platform builds audiences and customer profiles on top of your own data warehouse instead of copying all customer data into a separate vendor store first."
  - q: "Which warehouses does Hightouch work with?"
    a: "The December 2026 facts checked for this page name Snowflake, BigQuery, Databricks and Postgres as warehouse sources. Check the official site for the full current list before you plan a project."
  - q: "How many destinations does Hightouch support?"
    a: "Hightouch syncs warehouse data to more than 200 marketing, CRM and ad destinations. The free Basic Reverse ETL reading also said destinations are unlimited on that plan."
  - q: "What is Customer Studio in Hightouch?"
    a: "Customer Studio is the audience building part of Hightouch. It helps marketing teams build and manage audiences from warehouse data without writing every audience rule by hand in code."
  - q: "What does the Agentic Marketing Platform add?"
    a: "It adds AI marketing agents and decisioning on top of warehouse customer data. The aim is to help teams choose audiences, messages and next actions with less manual work."
  - q: "What else do I need besides Hightouch?"
    a: "You need a data warehouse with clean customer data, plus the destination tools you sync to. Warehouse compute and those destination tools cost extra, and consent and privacy duties stay with your team."
vendor: Hightouch
officialUrl: https://hightouch.com
pricing:
  free: true
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-14
alternatives: [segment, rudderstack, customer-io]
kind: tool
---

## Summary

Hightouch moves customer data from your warehouse into the tools where marketing, sales and support teams work. This pattern is called reverse ETL. Hightouch also offers a composable customer data platform, Customer Studio audiences, identity resolution, and AI marketing agents with decisioning in its Agentic Marketing Platform. The latest December 2026 reading of official pricing showed Basic Reverse ETL free on an ongoing basis for up to 2 active syncs, with unlimited destinations and seats and hourly syncs. Paid plans were usage based and quote only, with no published rate. You need a warehouse first, and warehouse compute plus destination tools cost extra.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Reverse ETL, composable CDP, audience building, identity resolution and AI marketing decisioning |
| Vendor | Hightouch |
| Free plan | Yes, Basic Reverse ETL free on an ongoing basis in the latest reading |
| Free limits | Up to 2 active syncs, unlimited destinations, unlimited seats, hourly syncs |
| Paid plans | Composable CDP and Agentic Marketing Platform, usage based and quote only |
| Warehouse sources named | Snowflake, BigQuery, Databricks and Postgres |
| Destinations | More than 200 marketing, CRM and ad destinations |
| Extra costs | Data warehouse, warehouse compute and destination tools |
| Official site | https://hightouch.com |
| Facts checked on | 14 December 2026 |

## What is Hightouch?

Most companies store customer data in a data warehouse. Orders, product use, support tickets and web activity land there after cleaning. Marketers, though, work in email tools, ad platforms, CRM systems and support desks. Data can sit in the warehouse, correct and complete, while the tools that send messages hold old or partial records.

Reverse ETL closes that gap. A normal ETL job loads raw data into a warehouse. A reverse ETL job takes a cleaned table or audience from the warehouse and syncs it out to a business tool. With Hightouch you point at a warehouse such as Snowflake, BigQuery, Databricks or Postgres, choose records and fields, pick a destination, and set a schedule. The destination then stays updated from the warehouse source of truth.

A classic customer data platform often asks you to copy customer data into its own store. A composable CDP keeps the warehouse at the centre and builds audiences and profiles on top of it. That suits teams that have already invested in a warehouse and do not want a second copy of customer data to govern and secure.

Customer Studio is the audience layer for marketers. Instead of asking an analyst for a fresh query for every campaign, a marketer builds an audience from warehouse fields, previews who is in it, and syncs it to a destination. Identity resolution joins records for the same person across sources, so one customer does not appear as three partial people in three tools.

The Agentic Marketing Platform adds AI marketing agents and decisioning. Software agents help decide which audience should get which message or next action, using warehouse customer data. That is the AI part of the offer. The reverse ETL core is data plumbing, and an AI decision is only as good as the audience and fields it acts on.

## Features

1. **Reverse ETL syncs.** Sync cleaned warehouse tables and audiences to marketing, CRM and ad tools. The free reading allowed up to 2 active syncs, hourly runs, unlimited destinations and unlimited seats.
2. **More than 200 destinations.** Send the same warehouse truth to many tools instead of rebuilding lists by hand. One audience definition can feed email, ads and CRM together.
3. **Composable CDP on your warehouse.** Build profiles and audiences where your data already lives, keeping one main store to govern.
4. **Customer Studio audiences.** Marketers build audiences from warehouse data through a visual layer, reducing the queue of small data requests that slow campaigns.
5. **Identity resolution.** Join records for the same person across sources. Cleaner identity means fewer duplicate messages and wrong suppressions.
6. **AI agents and decisioning.** The Agentic Marketing Platform adds agents that help choose audiences, messages and next actions, with human review and clear guardrails.

## Use cases

1. **Email audiences from product data.** Sync customers who used a feature in the last week to the email tool, then send a helpful guide only to that group.
2. **Ad suppression lists.** Sync recent buyers to ad platforms so ads stop chasing people who already bought. This saves spend and reduces annoyance.
3. **CRM enrichment for sales.** Plan, usage and renewal date flow from the warehouse into the CRM, so sales staff see current facts before a call.
4. **Churn risk audiences.** Build an audience of accounts with falling use and no recent login, then sync it to a retention campaign and a support queue.
5. **Win back campaigns.** Lapsed customers who once bought often but have gone quiet form an audience for a careful win back offer, with consent rules applied first.
6. **Support context.** Customer tier, open issues and recent orders sync to the support desk, so agents do not ask customers to repeat known facts.
7. **Lookalike seed audiences.** Send your best customer audience to an ad platform as a seed for finding similar people, using warehouse truth rather than a stale export.
8. **Agent led next best action.** Use AI decisioning to suggest which offer each segment should receive next, then review results before widening the agent remit.

## Best for

1. **Teams with a warehouse already in place.** Hightouch makes most sense when Snowflake, BigQuery, Databricks, Postgres or a similar warehouse already holds clean customer data worth syncing.
2. **Marketers tired of manual list exports.** If campaign lists arrive as spreadsheets and go stale at once, scheduled syncs from one audience definition save time and reduce copy errors.
3. **Companies that want one customer truth.** A composable approach keeps profiles and audiences anchored in the warehouse, which can simplify governance for data and privacy teams.
4. **Growth teams testing AI decisioning carefully.** The Agentic Marketing Platform suits teams that want agent help with audience and message choices while keeping human review in the loop.

## How to use Hightouch

1. **Check your warehouse data first.** Confirm customer records are clean, keyed by a stable ID, and refreshed on a known schedule. Syncing messy data only spreads the mess faster.
2. **Connect the warehouse.** Link Hightouch to your warehouse with the narrowest access that still lets syncs run. Agree who owns the connection and who can change it.
3. **Build one small audience.** Start with a simple, low risk audience in Customer Studio or a single table. Preview the count and sample records before any sync runs.
4. **Connect one destination and test.** Send the audience to one marketing, CRM or ad tool. Check field mapping, consent flags and suppression rules with a small test group first.
5. **Schedule, monitor and review.** Set the sync schedule, watch run logs and error alerts, and review audience sizes after each run. Add more syncs only when the first one is stable.

## How to get the best results

1. **Fix identity before you scale.** Decide how records for one person join across sources. Weak identity rules create duplicates, wrong suppressions and messages to the wrong inbox.
2. **Name audiences by rule and owner.** A clear name states who is in, who is out, and who owns the audience. Add a review date so old campaign audiences do not live forever.
3. **Sync only fields a destination needs.** Send the minimum customer data each tool requires. Fewer fields means less privacy risk and fewer mapping errors to debug.
4. **Watch sync errors like campaign errors.** A failed or partial sync can send a campaign to the wrong audience or keep emailing people who opted out. Alert on failures and check counts before big sends.
5. **Keep consent at the centre.** Apply opt out and consent rules in the warehouse audience itself, not as an afterthought in each destination. One rule in one place is easier to audit.

## Prompts to try

Hightouch works on your warehouse data rather than through a general chat box, so these prompts are for planning with an AI assistant or for a team review before you build syncs. Replace the bracketed parts with your own details.

1. **Plan a first sync.** "Plan a first reverse ETL sync from [warehouse] to [destination] for [audience]. List the fields to send, the fields to leave out, the consent checks, and how we test with a small group first." Good for a safe first project.
2. **Write an audience rule.** "Turn this audience idea into clear include and exclude rules: [idea]. Flag any rule that could include people who opted out or who already bought." Good for catching mistakes early.
3. **Prepare a pricing question list.** "Write questions to ask a quote only vendor about usage based pricing for [team size] and [sync volume]. Cover the billing unit, overage rules, contract length and exit terms." Good before a sales call.
4. **Review agent guardrails.** "Draft guardrails for an AI marketing agent that chooses [message or offer] for [segments]. Include human review points, banned audiences, frequency caps and a stop rule." Good for responsible rollout.

## Pros and cons

**Pros:** the warehouse stays the source of truth, so audiences in marketing, CRM and ad tools match the data analysts trust. The free Basic Reverse ETL plan in the latest reading suits a first project, with 2 active syncs, unlimited destinations and seats, and hourly runs. Customer Studio gives marketers an audience layer without a query for every campaign. Identity resolution and the composable CDP approach can reduce duplicate profiles and second copies of customer data.

**Cons:** you need a warehouse with clean customer data before Hightouch helps, and warehouse compute plus destination tools cost extra. Paid pricing is quote only in the latest reading, with a billing unit not clearly defined in public, so budgeting needs a written quote. Older price readings conflict with the latest one. Sync errors can send wrong audiences to live campaigns, so monitoring is not optional. Consent and privacy duties remain yours.

## Pricing

Prices below reflect the latest December 2026 reading of the official Hightouch pricing page. Read the conflict note after the table before you rely on any number from another source.

| Plan | Price | What you get |
| --- | --- | --- |
| Basic Reverse ETL | Free on an ongoing basis | Up to 2 active syncs, unlimited destinations, unlimited seats, hourly syncs |
| Composable CDP | Usage based, quote only | Audience building, Customer Studio and identity resolution on your warehouse. No published rate in the latest reading |
| Agentic Marketing Platform | Usage based, quote only | AI marketing agents and decisioning on warehouse customer data. No published rate in the latest reading |

There is a real conflict in price readings. Older readings showed Starter at $350 and Pro at $800. The latest December 2026 reading instead showed Basic Reverse ETL free on an ongoing basis and Composable CDP and Agentic Marketing Platform as usage based and quote only, with no published rate and a billing unit not clearly defined in public. This page follows the latest reading and does not present the older figures as current fact. Confirm current price, billing unit, what counts as usage, and overage rules in writing before you sign.

Budget for more than Hightouch itself. You need a warehouse, you pay for warehouse compute when syncs query your data, and each destination tool keeps its own bill. Start free with one or two syncs, measure value, then ask for a written quote with your real volumes.

## Responsible use

Customer data carries duties wherever it travels. Sync only fields each destination truly needs, and apply consent and opt out rules before data leaves the warehouse. Check retention in every destination, because deleting a warehouse record does not always delete copies elsewhere. Limit who can build audiences and start syncs, and keep an audit trail. Watch for sync errors before campaigns send, since a wrong audience can mean messages to people who opted out or private fields in the wrong tool. For AI agents, set guardrails, review choices on a sample basis, and keep a human able to stop the agent at once.

## Hightouch vs alternatives

**Segment** is a well known customer data platform that collects customer events and sends them onward. Hightouch starts from the warehouse you already have and syncs outward, suiting teams whose cleanest customer truth already lives there.

**RudderStack** is another customer data option with a warehouse focus and open source roots. Compare audience building, identity, pricing clarity and the destinations you actually use.

**Customer.io** is a messaging platform with audience features of its own. Hightouch is not a sending tool. It feeds tools like that with warehouse audiences, so the two can sit in the same stack.

### Compare at a glance

| Feature | Hightouch | Segment | RudderStack | Customer.io |
| --- | --- | --- | --- | --- |
| Main job | Reverse ETL and composable CDP from your warehouse | Check official site | Check official site | Check official site |
| Free option | Yes, Basic Reverse ETL with 2 active syncs | Check official site | Check official site | Check official site |
| Paid pricing | Usage based and quote only in latest reading | Check official site | Check official site | Check official site |
| Needs a warehouse | Yes | Check official site | Check official site | Check official site |
| Best for | Warehouse first teams syncing audiences outward | Check official site | Check official site | Check official site |

Prices checked 14 December 2026 for Hightouch only, and even there older readings conflict with the latest one. Rival prices change often, so check each official site and get quotes in writing before you pay.

## Watch Hightouch in action

No video is embedded here because no video was verified for this page. Start from the official site, which explains reverse ETL, the composable CDP and the Agentic Marketing Platform: https://hightouch.com

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, quote based pricing, the older price conflict, reverse ETL, warehouses, destinations, Customer Studio and AI decisioning.

## Source

Facts and prices checked 14 December 2026 against the official Hightouch site at https://hightouch.com . Paid pricing was quote only in the latest reading and older readings conflict, so confirm current prices in writing before you buy.
