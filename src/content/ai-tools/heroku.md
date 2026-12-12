---
id: AIT-1816
title: Heroku
slug: heroku
description: "Heroku runs web apps and databases on managed dynos for teams. No free plan. Eco starts at $5 a month, with Postgres from $5 more."
category: ai-coding-tools
subcategory: "Cloud App Platforms"
topics: [cloud-hosting, app-deployment, postgres]
entities: [heroku, salesforce]
priority: P2
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: "Is Heroku free?"
    a: "No. Heroku has no free plan. Free dynos ended long ago, and the cheapest dyno plan is Eco at $5 a month."
  - q: "How much does Heroku cost?"
    a: "Eco is $5 a month, Basic is $7 a month, Standard-1X is $25 a month and Standard-2X is $50 a month. Performance dynos run from $250 to $1,500 a month."
  - q: "What is a dyno?"
    a: "A dyno is the managed container that runs your app process on Heroku. You pick a dyno type for memory and features, and Heroku runs and restarts it for you."
  - q: "Does the Eco plan sleep?"
    a: "Yes. Eco dynos sleep after 30 minutes with no web traffic, so the next visitor waits while the app wakes. Eco is for personal accounts only."
  - q: "How much is Heroku Postgres?"
    a: "Essential-0 is $5 a month for 1 GB storage and 20 connections. Essential-1 is $9, Essential-2 is $20, Standard-0 is $50 and Premium high availability plans start at $200 a month."
  - q: "What does a small app cost in total?"
    a: "A small app on a Basic dyno at $7 a month plus Essential-0 Postgres at $5 a month comes to about $12 a month before any extra services."
  - q: "Who owns Heroku?"
    a: "Salesforce owns Heroku. On 6 February 2026 Salesforce moved Heroku to sustaining engineering, with a focus on stability, security and support."
  - q: "Can new customers buy Heroku Enterprise?"
    a: "No. Since the February 2026 change, Salesforce is not signing new Enterprise contracts for new customers. Card pricing for existing style plans is unchanged."
  - q: "Is Heroku an AI tool?"
    a: "No. Heroku is a cloud app platform, not an AI tool itself. It is listed here because apps built with AI coding tools are often deployed to it."
  - q: "What should I check before I commit?"
    a: "Price your dynos, database and extras together, test wake time on Eco, and weigh the sustaining engineering roadmap risk against Render, Railway and Fly.io."
vendor: Salesforce
officialUrl: https://www.heroku.com
pricing:
  free: false
  from: 5
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-13
alternatives: [render, railway, fly-io]
kind: tool
---

## Summary

Heroku is a cloud platform that runs web apps and databases for you. You push code, pick a dyno size, and Heroku handles servers, restarts and scaling. There is no free plan. Free dynos ended long ago, and Eco at $5 a month is the cheapest way in, with a database costing extra. Salesforce owns Heroku, and since February 2026 it sits in sustaining engineering, a real roadmap risk.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Cloud App Platforms |
| Vendor | Salesforce |
| Free plan | No |
| Paid plans from | $5 a month |
| Platforms | web |
| Official site | https://www.heroku.com |
| Facts checked on | 13 December 2026 |

## What is Heroku?

Heroku runs your app in managed containers called dynos. Each dyno runs one process, such as a web server or a background worker, and you choose the type that fits your memory and feature needs. Add on services supply the rest, most often Heroku Postgres and Heroku Key-Value Store for cache and queues. You deploy from Git or a container image, set config values, and read logs in one place. There are no servers to patch.

Be clear about what Heroku is not. It is not an AI tool itself. It appears here because apps built with AI coding tools need somewhere simple to run, and Heroku is a classic answer. The honest catch is direction. On 6 February 2026 Salesforce moved Heroku to sustaining engineering, focused on stability, security and support rather than new features. Salesforce also stopped signing new Enterprise contracts for new customers, while card pricing stayed unchanged. Do not expect a fast moving roadmap.

## Features

1. **Dynos.** Managed containers for web and worker processes, from Eco at 0.5 GB memory up to Performance-2XL for heavy production loads.
2. **Heroku Postgres.** Managed PostgreSQL with plans from Essential-0 at $5 a month to Premium high availability plans from $200 a month.
3. **Key-Value Store.** A managed Redis style store for cache, queues and sessions, starting with the Mini plan at $3 a month for 25 MB.
4. **Git based deploys.** Push code and Heroku builds and releases it, with release history you can roll back.
5. **Scaling and preboot.** Standard and Performance dynos can scale out to more dynos, and preboot warms new dynos before traffic moves over.
6. **Add ons and config.** A catalogue of third party services for email, logging, monitoring and more, wired in through config values.

## Use cases

1. **First production app.** A solo builder ships a small web app without learning server admin.
2. **AI built prototypes.** An app drafted with a coding assistant gets a public URL and a real database in an afternoon.
3. **Client sites.** An agency hosts a steady client app where predictable cost matters more than raw power.
4. **Internal tools.** A team runs a small dashboard on Basic dynos with Essential Postgres.
5. **Background jobs.** Worker dynos process queues, emails and scheduled tasks.
6. **Staging copies.** A second app mirrors production for testing before release.
7. **API back ends.** A front end talks to an API on Standard dynos.
8. **Legacy apps.** Older Rails and Django apps that run well on Heroku stay put.

## Best for

1. **Builders who value simplicity.** Deploy, logs, config and database live in one dashboard.
2. **Small apps with steady traffic.** Basic or Standard dynos plus Essential Postgres give a clear monthly bill.
3. **Teams avoiding server work.** No patching, no machine images and no hand built deploy scripts.
4. **Existing Heroku customers.** Pricing for card customers is unchanged and the platform focus is stability and security.

## How to use Heroku

1. **Create an account at heroku.com.** Add a payment card, because there is no free plan to start on.
2. **Create an app and pick a dyno type.** Eco suits a personal test, while Basic stays awake for a small live site.
3. **Add Postgres.** Attach Essential-0 for a small database, and move up a tier as data and connections grow.
4. **Deploy your code.** Connect a Git repository or push from the command line, then set your config values.
5. **Watch cost and logs.** Check dyno hours, database size and error logs each week so the bill holds no surprises.

## How to get the best results

1. **Price the whole stack.** Dynos, database, cache and add ons each bill on their own line, so add them up before you commit.
2. **Respect the Eco limits.** Eco shares a pool of 1,000 dyno hours a month, sleeps after 30 minutes idle and is for personal accounts only.
3. **Keep processes small.** One clear job per dyno type makes scaling and debugging far easier.
4. **Plan your exit.** Standard Postgres, plain config values and a normal Git deploy keep a move to another platform realistic.
5. **Watch the roadmap.** Sustaining engineering means fewer new features, so recheck the platform direction at each renewal.

## Prompts to try

These four prompts are ready to paste into your AI assistant while you plan a Heroku deploy. Replace the bracketed parts with your own details.

1. **Plan the deploy.** "My app is a [framework] app with [database needs]. List the Heroku dyno type, Postgres tier and config values I need, with monthly cost." Good before you spend.
2. **Size the dynos.** "My app uses about [memory] per process and serves [visitors] a day. Which dyno type fits, and when should I scale out?" Good for cost control.
3. **Debug a crash.** "Here is my Heroku log output: [paste log]. Explain the cause in plain words and give the smallest fix." Good when a release fails.
4. **Compare platforms.** "Compare Heroku with [rival] for a [app type] with [traffic], covering monthly cost, sleep behaviour and exit effort." Good before a long commitment.

## Pros and cons

**Pros:** very simple deploys, managed Postgres in the same dashboard, clear published prices, billing prorated by the second on most dyno types, and a long track record with common frameworks.

**Cons:** no free plan at all, Eco dynos sleep and suit personal accounts only, costs stack up once database and add ons join the bill, and sustaining engineering under Salesforce is a roadmap risk with no new Enterprise contracts for new customers.

## Pricing

Heroku has no free plan. Prices checked 13 December 2026. Most dynos bill prorated by the second. Eco is the exception, a flat $5 a month.

- **Eco, $5 a month.** A shared pool of 1,000 dyno hours a month across your Eco apps, 0.5 GB memory, sleeps after 30 minutes with no web traffic, personal accounts only.
- **Basic, $7 a month.** Always on, 0.5 GB memory, no sleeping. The sensible floor for a small live site.
- **Standard-1X, $25 a month.** Production features including scaling and preboot.
- **Standard-2X, $50 a month.** 1 GB memory with the same scaling and preboot features.
- **Performance-M, $250 a month.** 2.5 GB memory for heavier production work, rising through larger Performance dynos to Performance-2XL at $1,500 a month.
- **Heroku Postgres.** Essential-0 $5 a month with 1 GB storage and 20 connections, Essential-1 $9, Essential-2 $20, Standard-0 $50, and Premium high availability plans from $200 a month.
- **Heroku Key-Value Store.** Mini is $3 a month for 25 MB, with larger plans above it.

| Item | Price a month | Notes |
|---|---|---|
| Eco dyno | $5 | 1,000 shared dyno hours, sleeps after 30 minutes idle |
| Basic dyno | $7 | Always on, 0.5 GB memory |
| Standard-1X dyno | $25 | Scaling and preboot |
| Standard-2X dyno | $50 | 1 GB memory, scaling and preboot |
| Performance-M dyno | $250 | 2.5 GB memory |
| Performance-2XL dyno | $1,500 | Largest Performance tier |
| Postgres Essential-0 | $5 | 1 GB storage, 20 connections |
| Postgres Essential-1 | $9 | Larger Essential tier |
| Postgres Essential-2 | $20 | Larger Essential tier |
| Postgres Standard-0 | $50 | Standard production tier |
| Postgres Premium | From $200 | High availability plans |
| Key-Value Store Mini | $3 | 25 MB |

The honest total: a small app on Basic plus Essential-0 Postgres is about $12 a month, before cache or add ons. Fair for managed hosting, but not the free playground Heroku once was.

## Responsible use

Keep secrets in config values, never in code, and rotate them if a repository leaks. Back up your database on a tested schedule, because a managed service is not a backup plan. Watch usage so a traffic spike does not become a surprise bill. Tell clients plainly about the sustaining engineering status before anyone builds a five year plan on it.

## Heroku vs alternatives

**Render** is the closest modern rival, with web services, workers and managed Postgres in one dashboard. Heroku answers with a longer track record and predictable dyno pricing.

**Railway** suits builders who want usage based billing and a visual canvas of services. Heroku suits teams who prefer fixed dyno sizes.

**Fly.io** runs apps close to users in many regions with more machine control. Heroku keeps things simpler, with fewer choices.

### Compare at a glance

| Feature | Heroku | Render | Railway | Fly.io |
|---|---|---|---|---|
| Free plan | No | Check official site | Check official site | Check official site |
| Paid from | $5 a month | Check official site | Check official site | Check official site |
| Managed Postgres | Yes, from $5 a month | Check official site | Check official site | Check official site |
| Best for | Simple managed deploys | Modern app hosting | Fast repo deploys | Apps near users worldwide |

Prices checked 13 December 2026. Check the official site before you pay, because prices change.

## Watch: Heroku in action

The official site has product tours and help guides. Start there for current screens and steps: https://www.heroku.com

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers covering the free plan, pricing, limits and who it suits.

## Source

Facts and prices checked 13 December 2026 against the official site and December 2026 readings of its pricing pages. Re-check before you pay: https://www.heroku.com
