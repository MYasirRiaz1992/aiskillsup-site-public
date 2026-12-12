---
id: AIT-2094
title: Heap
slug: heap
description: "Heap is product analytics with automatic capture, funnels and journeys for web and mobile apps. Free plan available, paid plans by quote."
category: ai-marketing-tools
subcategory: Product Analytics Tools
topics: [product analytics, autocapture, funnels]
entities: [heap, contentsquare]
priority: P1
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: "Is Heap free?"
    a: "Yes. The Free plan costs $0 and includes up to 10,000 monthly sessions, core charts, autocapture, 6 months of data history, 1 project and SSO in December 2026 readings of the official pricing page."
  - q: "How much does Heap cost?"
    a: "Heap does not publish paid prices. Growth gives an estimate after you install the free snippet, and Pro and Premier are custom quoted by session volume in current readings. Confirm with sales before budgeting."
  - q: "What is autocapture in Heap?"
    a: "Autocapture records clicks, page views, form submissions and field changes automatically once the snippet is installed, so you can define events later and analyse history you already collected."
  - q: "Who owns Heap?"
    a: "Contentsquare completed its acquisition of Heap in December 2023 in current readings. Heap is still sold at heap.io, and its features also appear inside Contentsquare product analytics."
  - q: "How is Heap different from Mixpanel?"
    a: "Heap leads with autocapture and retroactive analysis, while Mixpanel leads with deliberately tracked events and self serve published pricing. Compare current pricing and capture models on both official sites."
  - q: "What happens if I exceed the free session limit?"
    a: "Readings differ in wording, but the safe summary is that you must upgrade to keep using data beyond the limit. Set session alerts well before 10,000 a month if reporting matters."
  - q: "Does Heap include session replay?"
    a: "Session replay, heatmaps and error analysis come through an Experience Analytics add on on higher plans in current readings, not as a standard free feature. Confirm packaging with sales."
  - q: "Can Heap send data to a warehouse?"
    a: "Heap Connect pushes raw data to warehouses such as Snowflake, BigQuery or Redshift on higher plans or as an add on in readings. Confirm plan requirements before you rely on it."
  - q: "Is Heap good for a small startup?"
    a: "The free tier suits a small product that wants autocapture without instrumentation work. The lack of published paid pricing is the catch when you grow, so get a quote early."
  - q: "How does Heap handle privacy?"
    a: "Autocapture can collect more than you intend. Mask sensitive fields, respect consent choices, limit who can see session data and check Heap and Contentsquare privacy terms for your region."
vendor: Contentsquare
officialUrl: https://www.heap.io
pricing:
  free: true
  currency: USD
platforms: [web, ios, android]
factsCheckedOn: 2026-12-13
alternatives: [mixpanel, amplitude, posthog]
kind: tool
---

## Summary

Heap is product analytics built on automatic capture. Install one snippet and Heap records clicks, page views and form interactions, so you can build funnels and journeys later without having tracked every event in advance. The Free plan covers 10,000 monthly sessions, while paid plans are quote based with no published price.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Product analytics with autocapture, funnels and journeys |
| Vendor | Contentsquare |
| Free plan | Yes, 10,000 monthly sessions |
| Paid plans from | Not published, quote based |
| Billing basis | Monthly sessions |
| Platforms | Web, iOS, Android |
| Official site | https://www.heap.io |
| Facts checked on | 13 December 2026 |

## What is Heap?

Most analytics tools ask you to decide events before you collect them. If you forget to track a button, that history is gone. Heap reverses the order. Its snippet automatically captures interactions from day one, and you define meaningful events afterwards on top of data already collected. That makes retroactive questions possible: what did users who churned last month click before leaving?

On top of capture sit core charts for funnels, journeys, retention and segmentation. Heap is part of Contentsquare, which completed the acquisition in December 2023 in current readings, and qualitative tools such as session replay and heatmaps are sold as add ons on higher plans.

The trade off is pricing transparency. Only the Free plan has a public price. Growth shows an estimate after installation, and Pro and Premier are custom quotes. Teams that need a published bill before talking to sales should weigh that carefully.

Autocapture changes the order of work for a product team. Instead of a planning meeting about events, then instrumentation, then a waiting period for data, the team starts with data and argues about definitions with evidence in hand. That speed is valuable when a launch is live and questions arrive faster than engineers can add tracking.

The risk is the mirror image. Captured everything can become understood nothing if definitions multiply without owners. Heap works best when a small set of named events carries the company metrics, while autocapture remains the safety net for new questions. Treat the safety net as insurance, not as the reporting system itself, and the tool earns its place. Treat every click as a metric and the dashboard becomes a maze nobody trusts.

## Features

1. **Autocapture.** Clicks, page views, form submissions and field changes recorded automatically after installation.
2. **Retroactive events.** Define an event today and analyse matching behaviour from history already captured.
3. **Funnels and journeys.** See where users drop between steps and which paths they actually take.
4. **Retention and segmentation.** Compare cohorts and user groups to find who stays and who leaves.
5. **SSO on Free.** Single sign on is included even on the Free plan in current readings, which is unusual.
6. **Warehouse export on higher plans.** Heap Connect pushes raw data to Snowflake, BigQuery or Redshift for SQL joins, per readings.

## Use cases

1. **Finding a forgotten click path.** A team defines an event for a settings button and sees months of prior usage at once.
2. **Signup funnel repair.** Funnel charts show the step where new users abandon, so design fixes the right screen.
3. **Feature adoption check.** A launched feature gets measured without waiting for new instrumentation.
4. **Churn investigation.** Journeys of cancelled accounts reveal the last actions before they left.
5. **Pricing page behaviour.** Clicks on plan cards show which tier attracts attention before checkout.
6. **Mobile release comparison.** Session data compares behaviour before and after an app update.
7. **Support context.** With replay add ons, support can see what a user did before reporting a problem.
8. **Warehouse joins.** Product events join billing records in SQL to connect usage with revenue.

## Best for

1. **Teams with no instrumentation habit.** Autocapture gives answers before a tracking plan exists.
2. **Product managers asking retroactive questions.** History first, definitions later is the core appeal.
3. **Small products under 10,000 sessions.** The free tier is a real starting point with SSO included.
4. **Contentsquare customers.** Heap fits a wider experience analytics purchase.

## How to use Heap

1. **Create a project.** Sign up on the official site and create one project for your product.
2. **Install the snippet.** Add the JavaScript snippet or mobile SDK and verify sessions arrive.
3. **Mask sensitive fields.** Configure capture to exclude passwords, payment fields and private text before real users arrive.
4. **Define key events.** Turn raw captures into named events for signup, activation, purchase and other decisions.
5. **Build three charts.** Start with one funnel, one retention view and one journey. Review them weekly with the team.

## How to get the best results

1. **Govern event definitions.** Autocapture collects everything, but shared definitions keep reports consistent.
2. **Watch the session cap.** Free stops at 10,000 monthly sessions, so alert before growth surprises you.
3. **Get a paid quote early.** Do not build company reporting on a tool whose next price you have never seen.
4. **Combine with user research.** Charts show what happened. Interviews explain why. Use both.
5. **Review capture privacy quarterly.** New forms and fields can leak data into autocapture without anyone noticing.

## Prompts to try

Use these with an AI assistant alongside Heap charts. Replace bracketed parts and never paste real user data.

1. **Funnel diagnosis.** "Our funnel drops most between [step] and [step]. List five hypotheses and a test for each."
2. **Event definitions.** "For a [type of product], define eight key events with clear names and the decision each one informs."
3. **Cohort reading.** "Explain what this retention pattern suggests and what to check next: [describe pattern in words]."
4. **Privacy audit.** "List form fields that should never be autocaptured in a [type of app] and why."

## Pros and cons

**Pros:** autocapture removes instrumentation delays, retroactive analysis answers questions about the past, the free tier includes SSO and core charts, and Contentsquare ownership connects Heap to replay and heatmaps.

**Cons:** no published paid pricing at any tier in current readings, which makes budgeting hard. Free history is only 6 months and one project. Session replay and warehouse export sit in add ons or higher plans. Autocapture without masking is a privacy risk. Teams that prefer published self serve pricing usually compare Mixpanel, Amplitude or PostHog first.

## Pricing

Prices below are December 2026 readings of the official pricing page. Confirm with Heap sales before you budget.

- **Free, $0.** Up to 10,000 monthly sessions, core charts, autocapture, 6 months of data history, 1 project and SSO.
- **Growth, estimate after install.** More sessions, 12 months of history and email support in readings. Heap asks you to install the free snippet to receive an estimate.
- **Pro, custom.** Custom session pricing, longer history options and add ons such as Experience Analytics and Heap Connect in readings.
- **Premier, custom.** Top tier with dedicated support and advanced security options such as SCIM, audit logs and region specific storage in readings.

Third party reports of paid starting prices exist, but Heap does not publish them, so this page does not present them as fact.

### Monthly price at a glance

| Plan | Published monthly price |
|---|---:|
| Free | $0 |
| Growth | Estimate after install |
| Pro | Custom quote |
| Premier | Custom quote |

Pricing basis is monthly sessions, checked 13 December 2026.

## Responsible use

Autocapture collects by default, so privacy work is not optional. Mask passwords, payment details, health or financial fields and free text that may contain personal data. Respect consent choices, limit dashboard access, and set retention that matches your privacy policy. Analytics should improve the product for users, not build secret profiles. If session replay is enabled, tell users in your policy and mask inputs.

## Heap vs alternatives

**Mixpanel** leads with deliberately tracked events and published self serve pricing. Teams that want a known bill and clean event design often start there, while Heap wins when history was never tracked. Check official site pricing for both.

**Amplitude** is a deep product analytics platform for larger teams, with experimentation and data governance. Heap is simpler to start through autocapture.

**PostHog** bundles analytics, replay, flags and error tracking with published pricing and a self hosted option. It suits engineering teams that want one open tool.

### Compare at a glance

| Feature | Heap | Mixpanel | Amplitude | PostHog |
|---|---|---|---|---|
| Free plan | Yes, 10,000 sessions | Yes | Yes | Yes |
| Paid plans from | Not published | Check official site | Check official site | Check official site |
| Best for | Autocapture analytics | Event analytics | Enterprise product data | All in one product tools |
| Autocapture | Yes, core idea | Check official site | Check official site | Yes |
| Session replay | Add on in readings | Check official site | Check official site | Yes |

Prices checked 13 December 2026 for Heap. Rival prices change often, so check the official site before you pay.

## Watch: Heap in action

Heap publishes product tours and docs on its official site. Start from https://www.heap.io and follow the current documentation, rather than trusting an old video with outdated pricing.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers covering the free plan, quote pricing, autocapture, ownership, Mixpanel comparison, limits, replay, warehouse export, startups and privacy.

## Source

Facts and prices checked 13 December 2026 against Heap official pricing readings from late 2026. Re-check on the official site before publishing or paying: https://www.heap.io
