---
id: AIT-1673
title: New Relic
slug: new-relic
description: "New Relic monitors apps, infrastructure, logs and user experience in one platform. Free plan with 100 GB a month, paid users from $10 a month."
category: ai-industry-tools
subcategory: Observability Platforms
topics: [observability, application monitoring, logs]
entities: [new relic, apm]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is New Relic free?"
    a: "Yes. The free tier includes 100 GB of data ingest a month, one full platform user and unlimited basic users, with no card required."
  - q: "What happens after 100 GB?"
    a: "On free accounts ingest stops until the next month or an upgrade. Paid editions charge per GB beyond the free allowance."
  - q: "How much is extra data?"
    a: "Original data is $0.40 per GB beyond 100 GB. Data Plus is $0.60 per GB."
  - q: "How much are users?"
    a: "Basic users are free. Core users are $49. Standard full platform users start at $10 for the first user."
  - q: "Does New Relic charge per host?"
    a: "No. Published pricing charges for data ingest and users, not hosts, containers or agents."
  - q: "What can basic users do?"
    a: "They can view dashboards, run queries and check alerts, which suits managers and support staff."
  - q: "How long is data kept?"
    a: "Free tier default retention is at least eight days. Data Plus offers longer retention options."
  - q: "Is New Relic good for small apps?"
    a: "Yes. The free tier is large enough for many small production apps if log volume is controlled."
  - q: "What drives the bill most?"
    a: "Log volume and full platform seat count are the usual drivers."
  - q: "What should I check before upgrading?"
    a: "Check monthly GB, seat needs, retention needs and whether Standard seat caps fit your team."
vendor: New Relic
officialUrl: https://newrelic.com/info/pricing
pricing:
  free: true
  from: 10
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-12
alternatives: [datadog, dynatrace, splunk]
kind: tool
---

## Summary

New Relic is observability software that shows how applications, infrastructure, logs and user experience behave in production. Teams instrument services once, then query metrics, traces, logs and errors in one place. The free tier is real and permanent, with 100 GB of data ingest a month and one full platform user. Paid cost comes from extra data and user seats.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Observability software that shows how applications, infrastructure, logs and user experience behave in production |
| Vendor | New Relic |
| Free plan | Yes |
| Paid plans from | $10 as listed below |
| Platforms | Web |
| Official site | https://newrelic.com/info/pricing |
| Facts checked on | 12 December 2026 |

## What is New Relic?

New Relic is built for organisations, not casual personal use. Teams instrument services once, then query metrics, traces, logs and errors in one place. The free tier is real and permanent, with 100 GB of data ingest a month and one full platform user. Paid cost comes from extra data and user seats. The value comes from steady use: clear ownership, tuned policies and weekly review. A tool that nobody checks will not protect or improve anything.

Buyers should judge New Relic on outcomes. Ask what risk it cuts, what time it saves, what work it creates and what the full contract costs over three years. Vendor claims are a starting point. Your own pilot data, references and contract terms decide.

## Features

1. **Application monitoring.** See response time, throughput and errors by service, with distributed tracing across calls.
2. **Infrastructure monitoring.** Track hosts, containers and cloud services beside application data, without per host charges.
3. **Log management.** Search and alert on logs in context with traces and metrics, with obfuscation for known sensitive patterns.
4. **Browser and mobile monitoring.** Measure real user experience, page load and mobile app performance.
5. **Alerts and dashboards.** Build dashboards for teams and alerts for error rate, latency and saturation.
6. **AI assisted analysis.** AIOps features help group incidents and surface likely causes from telemetry signals.

## Use cases

1. **Finding a slow checkout.** Traces show which database call makes checkout crawl during peak traffic.
2. **Watching a release.** A team compares error rates before and after deploy and rolls back fast if needed.
3. **Capacity planning.** Host and container metrics show when to scale before users feel pain.
4. **Log investigation.** Engineers search logs around an incident with trace context attached.
5. **Mobile app quality.** Crashes and slow screens are grouped by version and device.
6. **Cost control.** Ingest reports show which service sends noisy data that can be trimmed.
7. **Executive dashboards.** Leaders see uptime and user experience without asking engineers for screenshots.
8. **Alert tuning.** Teams cut noisy alerts by tying them to user impact.

## Best for

1. **Web and SaaS teams.** Application, browser and infrastructure data in one place suits online products.
2. **Small teams starting out.** The free tier covers real projects with 100 GB a month and no card.
3. **Platform teams.** Usage pricing avoids per host charges as container counts grow.
4. **Support teams.** Basic users are free, so more staff can view dashboards and alerts.

## How to use New Relic

1. **Create a free account.** No card is needed for the free tier.
2. **Install agents or OpenTelemetry.** Instrument your main service first, then add infrastructure and logs.
3. **Check data ingest.** Watch monthly GB use so surprise overage does not appear later.
4. **Build one service dashboard.** Show latency, errors, throughput and top traces for the service users feel most.
5. **Add alerts that matter.** Alert on user impact first, such as error rate and slow responses.

## How to get the best results

1. **Trim noisy logs.** Debug logs in production cost money and hide real errors.
2. **Name services clearly.** Good service names make traces readable during incidents.
3. **Tag by team and environment.** Tags help cost reports and alert routing.
4. **Review user seats monthly.** Full platform seats cost more than basic seats. Match seats to real needs.
5. **Set ingest alerts.** Warn at 85 percent of free data so teams can act before data stops.

## Prompts to try

These prompts help with planning and communication around New Relic. Replace bracketed parts with your own details and remove private data first.

1. **Explain a trace.** "Explain this distributed trace in plain words and name the slowest step: [paste trace summary]."
2. **Draft alert rules.** "Suggest alert thresholds for error rate and latency for a checkout service, with reasons."
3. **Summarise an incident.** "Turn these metrics and log notes into an incident summary with timeline and fixes: [paste notes]."
4. **Cut ingest cost.** "List ways to reduce log ingest from a busy web service without losing error visibility."

## Pros and cons

**Pros:** real permanent free tier, one platform for many signals, no per host charges, free basic users and published usage rates.

**Cons:** data overage and full platform seats can grow fast, retention limits matter, and large teams may need Pro or Enterprise pricing.

## Pricing

Prices checked 12 December 2026 against official material and December 2026 readings of official pages where noted.

| Plan | Price and notes |
| --- | --- |
| Free | $0. 100 GB data ingest a month, one full platform user, unlimited basic users, no card required. |
| Standard full platform users | $10 for the first user, $99 for each additional user, maximum five full platform users. |
| Core users | $49 per user on Standard, Pro and Enterprise. |
| Pro full platform users | $349 per user with annual commitment, or $418.80 per user monthly pay as you go. |
| Data overage | Original data $0.40 per GB beyond 100 GB. Data Plus $0.60 per GB, with longer retention options. |

New Relic prices data ingest and users, not hosts, containers or agents. EU data centre ingest adds $0.05 per GB in published material. Model your GB volume and seat mix before upgrading, because both drive the bill.

## Responsible use

Use New Relic with clear data rules. Limit who can see sensitive data, review access often and keep audit logs. Tell staff what is monitored and why, in plain words. Security and operations tools can touch private information, so involve legal, privacy and human resources teams where your rules require it. Never paste passwords or customer secrets into prompts or support tickets.

## New Relic vs alternatives

**Datadog** is known for observability platform. Compare it with New Relic on coverage, price model and how much work your team must do each week. Check the official site for current rival pricing before you decide.

**Dynatrace** is known for observability platform. Compare it with New Relic on coverage, price model and how much work your team must do each week. Check the official site for current rival pricing before you decide.

**Splunk** is known for log and security analytics. Compare it with New Relic on coverage, price model and how much work your team must do each week. Check the official site for current rival pricing before you decide.

### Compare at a glance

| Feature | New Relic | Datadog | Dynatrace | Splunk |
| --- | --- | --- | --- | --- |
| Free plan | Yes | Check official site | Check official site | Check official site |
| Paid price | $10 starting point below | Check official site | Check official site | Check official site |
| Best for | Web and SaaS teams | Observability platform | Observability platform | Log and security analytics |

Rival prices change often, so this table says check official site rather than printing stale numbers.

## Watch: New Relic in action

No verified video is listed here. Start with official product material and demos from New Relic: https://newrelic.com/info/pricing

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers covering the free plan, pricing, main features, fit and buying checks.

## Source

Facts and prices checked 12 December 2026 against official New Relic material: https://newrelic.com/info/pricing
