---
id: AIT-1698
title: PagerDuty
slug: pagerduty
description: "PagerDuty is an incident management platform with a free plan for up to 5 users. Paid Professional starts at $21 per user a month billed yearly."
category: ai-industry-tools
subcategory: Incident Management Platforms
topics: [incident management, on call, reliability, alerting]
entities: [pagerduty]
priority: P2
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: "Is PagerDuty free?"
    a: "Yes. The Free plan covers up to 5 users with 1 schedule, 1 escalation policy and limited SMS or phone notifications."
  - q: "How much is PagerDuty Professional?"
    a: "Professional is $21 per user a month billed yearly or $25 billed monthly, checked 13 December 2026."
  - q: "What is the PD Reliability Platform?"
    a: "It is the bundled platform with seats, signal events and AI actions, priced by yearly fee from $2,800 for Starter."
  - q: "Does PagerDuty replace monitoring?"
    a: "No. Monitoring tools detect problems. PagerDuty routes alerts, escalates and helps run the incident."
  - q: "Can PagerDuty page by phone?"
    a: "Yes. Plans include app, text and phone notifications, with limits on the free plan."
  - q: "What is Paige?"
    a: "Paige is PagerDuty SRE agent, marketed to help investigate incidents and draft reviews. Keep a human in command."
  - q: "Is PagerDuty good for a small team?"
    a: "Yes. Start free, tune alerts, then move to Professional when schedules and workflow needs grow."
  - q: "Why did platform pricing change?"
    a: "PagerDuty now leads with yearly platform fees that bundle seats, events and AI actions, while Free and Professional remain per user."
  - q: "Can I use Slack or Teams?"
    a: "Yes. PagerDuty offers chat native incident workflows for Slack and Microsoft Teams."
  - q: "What should I check before buying?"
    a: "Count responders, event volume, notification needs and AI action use, then compare Professional with platform tiers."
vendor: PagerDuty
officialUrl: https://www.pagerduty.com/pricing/
pricing:
  free: true
  from: 21
  currency: USD
platforms: [web, ios, android, api]
factsCheckedOn: 2026-12-13
alternatives: [datadog, new-relic, grafana]
kind: tool
---

## Summary

PagerDuty is an incident management platform that routes alerts to the right on call person and helps teams run and review incidents. It has a real free plan for up to 5 users. Professional starts at $21 per user a month billed yearly, and larger platform plans are priced by yearly fee.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Incident Management Platforms |
| Vendor | PagerDuty |
| Free plan | Yes |
| Pricing | From $21 as explained below |
| Category | ai-industry-tools |
| Official site | https://www.pagerduty.com/pricing/ |
| Facts checked on | 13 December 2026 |

## What is PagerDuty?

PagerDuty sits between monitoring tools and humans. When a service breaks, alerts flow in from monitoring, cloud and ticketing tools. PagerDuty deduplicates and routes them by service, schedule and escalation policy, then notifies responders by app, text, phone or chat until someone acknowledges.

The newer PD Reliability Platform bundles signal intelligence, incident management, automation and AI agents. PagerDuty says the platform includes seats, events and AI actions, with credits to add more. Paige, its SRE agent, is marketed as an on call teammate that helps investigate and draft reviews. Treat agent output as help, not authority, during a live incident.

For a small team the free and Professional plans are the simple entry. For a large organisation the platform fee model needs careful maths. Compare seats, event volume and AI actions against your real incident load before choosing.

A good PagerDuty setup is mostly discipline. Every service needs an owner, a schedule, a runbook and alerts tied to user impact. Review pages each week and delete or downgrade alerts that did not need a human. Track night pages by person so the load stays fair, and give time back after hard incidents. Test phone numbers and escalation paths before a real outage tests them for you. Keep status updates honest and regular during major incidents, even when the update is that the cause is still unknown. Afterward, assign follow up work with owners and dates, then check that the work actually shipped.

## Features

1. **On call schedules.** Rotations, overrides and escalation policies so alerts reach a person who can act.
2. **Alert routing.** Connects monitoring tools and routes by service, severity and team.
3. **Incident workflow.** Acknowledgement, responders, status updates and post incident reviews in one place.
4. **Chat native response.** Slack and Microsoft Teams workflows for running incidents where teams already talk.
5. **Signal intelligence.** Groups related alerts and reduces noise so responders see the real problem.
6. **AI agents and automation.** Paige and AI actions help investigate, automate steps and draft reviews, with human control.

## Use cases

1. **Night alerting.** A small team gets phone alerts only for customer facing failures, not every warning.
2. **Escalation.** If the first responder does not answer, PagerDuty escalates to the next person automatically.
3. **Major incident room.** Responders, managers and support share one timeline and status page.
4. **Alert cleanup.** A platform team groups duplicate alerts from many monitors into one incident.
5. **Post incident review.** The timeline and actions feed a review that assigns follow up work.
6. **Service ownership.** Each service has an owner, schedule and runbook link before it breaks.
7. **Customer updates.** Support posts status updates from the same incident record engineers use.
8. **Reliability reporting.** Leaders track response time and repeat causes by service.

## Best for

1. **Small on call teams.** The free plan covers a first rotation without a card.
2. **Growing product teams.** Professional adds schedules and workflow at a clear per user price.
3. **Large reliability organisations.** Platform plans bundle seats, events and AI actions at scale.
4. **Teams buried in alert noise.** Signal grouping and routing cut duplicate pages.

## How to use PagerDuty

1. **Create services and owners.** List customer facing services first and name the team that owns each one.
2. **Build schedules.** Add rotations, time zones and escalation rules with realistic response times.
3. **Connect monitoring.** Send alerts from your monitors and set severity rules so only urgent issues page.
4. **Run a test incident.** Page the team in work hours and check app, text and phone delivery.
5. **Review and tune weekly.** Remove noisy alerts, update runbooks and check who got paged too often.

## How to get the best results

1. **Page only on user impact.** Warnings belong in dashboards. Pages should mean a human must act now.
2. **Protect sleep.** Rotate fairly, pay on call time where policy allows, and track night pages.
3. **Write runbooks before incidents.** Link each service to first checks, owners and rollback steps.
4. **Test escalation.** A schedule that fails at 3 a.m. is worse than no schedule.
5. **Review AI output.** Let agents draft and gather, but keep a human incident commander.

## Prompts to try

These four prompts help you plan, triage and explain results. Replace bracketed parts with your own details and never paste secrets.

1. **Schedule plan.** "Design an on call rotation for 6 engineers across two time zones with fair nights and weekends."
2. **Alert rules.** "Write paging rules that separate urgent customer impact from warnings for a web API."
3. **Review template.** "Create a post incident review template with timeline, impact, cause and follow up owners."
4. **Runbook draft.** "Draft a runbook for high database latency with first checks and escalation points."

## Pros and cons

**Pros:** mature alert routing, a real free plan, clear Professional pricing, strong chat and monitoring integrations, and platform options for large teams.

**Cons:** cost rises with responders, events and AI actions. Platform fees are a big step up from per user plans. Poor alert tuning can still page people too often.

## Pricing

PagerDuty pricing checked 13 December 2026 on the official pricing page. Incident Management Free is $0 for up to 5 users, with 1 on call schedule, 1 escalation policy and 100 SMS or phone notifications a month in December 2026 readings.

Professional is $21 per user a month billed yearly or $25 billed monthly. The PD Reliability Platform is priced by yearly platform fee. Starter is $2,800 a year, Essential is $12,000, Plus is $48,000 and Ultimate is custom. Included seats, events and AI actions vary by tier and credits can add capacity.

Do the maths for your responder count and event volume. A team that fits Professional may pay far less than a platform tier. A large organisation may value bundled events and AI actions. Confirm current included amounts, because PagerDuty updated them on 3 November 2026.

## Responsible use

Use paging with care for people. Fair rotations, rest after night incidents and clear severity rules protect both staff and customers. Keep customer data out of incident notes where possible. Verify AI agent suggestions before running automation in production, and keep a human able to stop it.

## PagerDuty vs alternatives

**Datadog** monitors systems and can alert, with broad observability. PagerDuty focuses on routing alerts to people and running incident response.

**New Relic** gives application performance data and alerts. PagerDuty is the layer that wakes the right person and manages escalation.

**Grafana** visualises metrics and can alert from dashboards. PagerDuty adds schedules, escalation and incident workflow across many tools.

### Compare at a glance

| Feature | PagerDuty | Datadog | New Relic | Grafana |
|---|---|---|---|---|
| Free plan | Yes, up to 5 users | Check official site | Check official site | Check official site |
| Paid from | $21 per user a month yearly | Check official site | Check official site | Check official site |
| Main focus | Incident response and on call | Observability | Application monitoring | Dashboards and alerts |
| Platform plans | From $2,800 a year | Check official site | Check official site | Check official site |

Prices and plans checked 13 December 2026. Rival prices say check official site where this page did not verify a current figure.

## Watch: PagerDuty in action

No verified video is listed here. Start with the official site and product pages, then ask the vendor for a recorded demo that matches your use case: https://www.pagerduty.com/pricing/

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers cover the free plan, pricing, main uses, limits and buying checks.

## Source

Facts and prices checked 13 December 2026 on the official PagerDuty pricing page. Included platform amounts were dated 3 November 2026 there. Re-check before you buy: https://www.pagerduty.com/pricing/
