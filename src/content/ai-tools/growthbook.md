---
id: AIT-2116
title: GrowthBook
slug: growthbook
description: "GrowthBook is an open source feature flag and A/B testing platform that runs analysis in your own data warehouse. Free plan, Pro from $40 a seat."
category: ai-coding-tools
subcategory: Feature Flag and Experimentation Platforms
topics: [feature-flags, ab-testing, experimentation, product-analytics]
entities: [growthbook]
priority: P1
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: "Is GrowthBook free?"
    a: "Yes. The Cloud Starter plan is free for up to 3 users and 1 project, with unlimited flags, experiments and traffic. The self hosted open source version is also free."
  - q: "How much is GrowthBook Pro?"
    a: "GrowthBook Pro costs $40 a seat a month. It adds up to 3 projects, the AI Visual Editor, multi arm bandits, safe rollouts, dashboards and advanced permissioning."
  - q: "What does warehouse native mean in GrowthBook?"
    a: "It means GrowthBook runs experiment analysis against data in your own data warehouse, so your product data stays where it already lives instead of moving to a new store."
  - q: "Can I self host GrowthBook?"
    a: "Yes. GrowthBook is open source and the self hosted version is free with unlimited users and 1 project. You run and maintain your own servers and warehouse connection."
  - q: "What are feature flags in GrowthBook?"
    a: "Feature flags let you turn a feature on or off, or show it to part of your users, without a new deploy. You can roll a change out slowly and turn it off fast if it breaks."
  - q: "Does GrowthBook limit flags or experiments on the free plan?"
    a: "No. The free Cloud Starter plan includes unlimited flags, experiments and traffic. Its limits are 3 users, 1 project, 1 million managed warehouse events a month and CDN limits."
  - q: "What is the AI Visual Editor in GrowthBook?"
    a: "It is a Pro feature for setting up visual changes to a page for an experiment without writing code for each variation. It suits headline, layout and call to action tests."
  - q: "What does GrowthBook Enterprise add?"
    a: "Enterprise is priced by quote. It adds single sign on, SCIM user provisioning, approvals, audit logs and a 99.99 percent uptime service level agreement."
  - q: "How is GrowthBook different from LaunchDarkly?"
    a: "LaunchDarkly is best known for feature flag delivery at scale. GrowthBook combines flags with warehouse native experiment analysis and offers a free open source self hosted option."
  - q: "Do I need a data warehouse to use GrowthBook?"
    a: "You can start on the free Cloud plan with its managed warehouse allowance. For deeper analysis, teams connect their own warehouse and keep experiment data there."
vendor: GrowthBook
officialUrl: https://www.growthbook.io
pricing:
  free: true
  from: 40
  currency: USD
platforms: [web, self-hosted]
factsCheckedOn: 2026-12-13
alternatives: [launchdarkly, posthog, amplitude]
kind: tool
---

## Summary

GrowthBook is a feature flag and A/B testing platform for product and engineering teams. You use it to release features slowly, test changes on part of your users, and measure the result with data from your own warehouse. There is a free Cloud plan, a Pro plan at $40 a seat a month, and a free open source version you can host yourself.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Feature flags, A/B testing and experiment analysis |
| Vendor | GrowthBook |
| Free plan | Yes, Cloud Starter for up to 3 users and 1 project |
| Paid plans from | $40 a seat a month for Pro, Enterprise by quote |
| Self hosted option | Yes, open source, free, unlimited users, 1 project |
| Analysis model | Warehouse native, using your own data warehouse |
| Platforms | Web, self hosted |
| Official site | https://www.growthbook.io |
| Facts checked on | 13 December 2026 |

## What is GrowthBook?

GrowthBook helps a team answer a simple question with evidence. Did this change help, hurt, or make no real difference? A team wraps a new feature in a flag, shows it to a share of users, and compares their behaviour with the group that did not see it. If the result is good, the team rolls the feature out to everyone. If the result is bad, the team turns it off without waiting for a new deploy.

The part that sets GrowthBook apart is where the analysis happens. Many testing tools ask you to send product data into their own system. GrowthBook is warehouse native. It connects to the warehouse your company already uses and runs analysis there, so your data stays under your own access rules and the test result uses the same numbers the rest of the business reports on.

GrowthBook also comes in two forms: the hosted Cloud service, or the open source code you host yourself for no licence cost while your team runs the servers. Small teams often start free on Cloud. Teams with strict data rules look at self hosting or Enterprise controls.

It is not a full analytics suite. It sits beside your app and warehouse and does one job in depth: controlled releases and honest measurement.

## Features

1. **Feature flags.** Turn a feature on or off, or show it to a chosen share of users, without shipping new code. Slow rollouts and fast rollbacks become normal.
2. **A/B testing.** Split users between the current version and a new version, then compare the metrics that matter. The result tells you whether the change earned a full release.
3. **Warehouse native analysis.** Analyse experiments where your data already lives, with no second copy to keep in sync.
4. **AI Visual Editor.** On Pro, set up visual page changes for an experiment without coding each variation by hand. It suits tests of headlines, layouts and calls to action.
5. **Multi arm bandits and safe rollouts.** On Pro, bandits shift more traffic toward the variation that is winning, and safe rollouts watch guardrail metrics while a feature spreads to more users.
6. **Dashboards and power tools.** On Pro, dashboards gather results, advanced permissioning controls access, and a power calculator helps plan test traffic.

## Use cases

1. **Slow feature release.** A team releases a new checkout to 5 percent of users, watches errors and orders, then widens the rollout.
2. **Pricing page test.** A growth team tests two pricing page headlines and keeps the one that lifts signups without hurting paid conversion.
3. **Fast rollback.** A release causes a spike in errors at midnight. The on call engineer turns the flag off in minutes instead of preparing an emergency deploy.
4. **Onboarding test.** A team tests a shorter signup flow and measures activation over the following week.
5. **Mobile release control.** A team ships code in an app update, keeps the feature hidden until the server is ready, then turns it on.
6. **Guardrail checks.** A team tests a change meant to lift engagement while watching refunds and support tickets, so a win on one metric does not hide harm on another.
7. **Plan based access.** A software company uses flags to give a new feature to paying plans first and to free plans later, with no separate code path to maintain.
8. **Honest reporting.** A product lead shows results from the company warehouse, the same source finance uses.

## Best for

1. **Product teams with a warehouse.** Warehouse native analysis removes duplicate pipelines and keeps one source of truth.
2. **Engineering teams that release often.** Flags, safe rollouts and fast rollbacks make frequent releases calmer, because every change can be undone in minutes.
3. **Small teams starting with testing.** The free Cloud plan gives unlimited flags, experiments and traffic for up to 3 users, which is enough to learn the habit.
4. **Teams with strict data rules.** Self hosting and Enterprise controls such as single sign on, approvals and audit logs suit tight data rules.

## How to use GrowthBook

1. **Create your account or host it yourself.** Start on the free Cloud Starter plan, or install the open source version on your own servers if your data rules require it.
2. **Connect your data.** Use the managed warehouse allowance, or connect your own warehouse.
3. **Add a flag to your code.** Wrap the new feature in a flag check using the GrowthBook tools for your stack, so the feature can be shown or hidden by rule.
4. **Set the rollout or the test.** Choose who sees the feature, by percentage or by user group, or set up an experiment with a clear main metric and guardrail metrics.
5. **Read the result and decide.** Wait for enough data, check the result in GrowthBook, then roll out, roll back, or run a sharper follow up test.

## How to get the best results

1. **Pick one main metric before you start.** Decide what success means in advance, such as completed orders or activated accounts. Changing the target after seeing data leads to false wins.
2. **Plan the sample size.** Use the power calculator on Pro, or a plain estimate, to check that your traffic can detect the change you care about. Small samples produce loud noise.
3. **Watch guardrail metrics.** Track errors, refunds, load time and support contacts beside your main metric. A change that wins clicks and loses trust is not a win.
4. **Clean up old flags.** Remove flags after a feature is fully released or fully rejected. Stale flags make code hard to read and hide bugs for the next engineer.
5. **Write down what you learned.** Keep a short record of each test, its result and the decision it caused.

## Prompts to try

These prompts work in any AI assistant when you plan a test. Replace the bracketed parts with your own details.

1. **Plan an experiment.** "I want to test [change] on [page]. My main metric is [metric] and I get [number] visitors a week. Help me write a test plan with a hypothesis, guardrail metrics and a rough run time." Good for a clear start.
2. **Write flag rules.** "Suggest feature flag targeting rules for releasing [feature] to [user group] first, then to everyone in steps, with a fast rollback plan." Good for a safe rollout.
3. **Explain a result.** "My A/B test showed [result] with [sample size] users in each group. Explain in plain words what this does and does not prove, and what I should check next." Good for honest reading.
4. **Clean up flags.** "Here is a list of old feature flags in our code: [paste list]. Group them into safe to remove, needs a check, and keep, and explain your reasoning for each." Good for tidying the codebase.

## Pros and cons

**Pros:** a useful free plan with unlimited flags, experiments and traffic. Warehouse native analysis keeps data in your own store. The self hosted version is free with unlimited users. Pro adds the AI Visual Editor, multi arm bandits, safe rollouts and a power calculator.

**Cons:** the free Cloud plan stops at 3 users and 1 project, so a growing team outgrows it fast. Self hosting is free in licence cost but your team pays in server time and maintenance. Warehouse native analysis assumes you have clean event data, and messy data gives messy answers. Enterprise controls such as single sign on, SCIM, approvals and audit logs sit behind a custom quote.

## Pricing

Prices checked on the official site on 13 December 2026, in US dollars.

| Plan | Price | What you get |
|---|---|---|
| Cloud Starter | Free | Up to 3 users, 1 project, unlimited flags, experiments and traffic, managed warehouse 1 million events a month, CDN 1 million requests and 5 GB |
| Cloud Pro | $40 a seat a month | 3 projects, AI Visual Editor, multi arm bandits, safe rollouts, dashboards, advanced permissioning, power calculator, managed warehouse 2 million events a month then $30 a million, CDN 2 million requests then $10 a million |
| Enterprise | Custom quote | Single sign on, SCIM, approvals, audit logs and a 99.99 percent uptime service level agreement |
| Self hosted open source | Free | Unlimited users, 1 project, you run your own servers and warehouse |

One point needs care. The current official reading puts the Pro user cap at 30 users, while some December 2026 readings say 50. Treat 30 as the working figure and confirm before you buy. Beyond the included allowances, extra warehouse events and CDN requests are billed per million, so estimate your monthly volume first.

## Responsible use

Flags and experiments affect real users, so treat them with care. Do not test changes that could harm users, such as hiding prices or making cancellation harder. Keep personal data out of targeting rules unless you have a clear legal basis and a real need. Tell your team which experiments are running, so support staff are not surprised by two versions of the product. End tests when you have your answer, and remove flags for features you rejected.

## GrowthBook vs alternatives

**LaunchDarkly** is the best known name in feature flag delivery for large engineering organisations. GrowthBook answers with warehouse native analysis and a free open source option.

**PostHog** is a broader analytics suite, where flags sit beside session replay and surveys. GrowthBook is narrower and deeper on experimentation in your warehouse.

**Amplitude** is analytics led, with experimentation attached to product data tools. GrowthBook suits teams starting from controlled releases and warehouse data.

### Compare at a glance

| Feature | GrowthBook | LaunchDarkly | PostHog | Amplitude |
|---|---|---|---|---|
| Free plan | Yes, up to 3 users | Check official site | Check official site | Check official site |
| Paid plans from | $40 a seat a month | Check official site | Check official site | Check official site |
| Open source self hosted | Yes | Check official site | Check official site | Check official site |
| Warehouse native analysis | Yes | Check official site | Check official site | Check official site |
| Best for | Flags plus warehouse based testing | Flag delivery at scale | All in one product analytics | Analytics led experimentation |

Rival prices change often, so check the official site for each rival before you decide.

## Watch: GrowthBook in action

Start on the official site, where GrowthBook explains the platform, the plans and the open source option in one place: [Visit the official GrowthBook site](https://www.growthbook.io)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, Pro pricing, warehouse native analysis, self hosting, flags, free plan limits, the AI Visual Editor, Enterprise, LaunchDarkly and warehouse needs.

## Source

Facts and prices checked 13 December 2026 against the official GrowthBook site and pricing page. One conflict was noted: the current official reading gives a Pro cap of 30 users, while some December readings say 50, so confirm before buying. Re-check on the official site before publishing: https://www.growthbook.io
