---
id: AIT-1691
title: Fly.io
slug: fly-io
description: "Fly.io runs your apps on Machines close to users worldwide, billed by the second. Free plan with $5 usage, then pay as you grow from $2.19 a month."
category: ai-coding-tools
subcategory: App Hosting Platforms
topics: [hosting, deployment, cloud, docker]
entities: [fly.io, fly machines]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Fly.io free?"
    a: "Yes. The Free plan includes $5 of usage every month for up to 3 Machines and 1 user. A credit card is required, and past $5 you move to Pay As You Go."
  - q: "How much does Fly.io cost?"
    a: "Pay As You Go has no platform fee. The smallest Machine is $2.19 a month running full time in the cheapest regions, plus storage and bandwidth. Prices vary by region."
  - q: "What is a Fly Machine?"
    a: "A small hardware isolated virtual machine that runs your app, starts fast, and bills by the second while it runs."
  - q: "Does Fly.io have a database?"
    a: "Yes. Managed Postgres is offered, and a Developer database can be paid from the free $5 of usage. Larger plans suit production."
  - q: "How is bandwidth charged?"
    a: "Egress is $0.02 per gigabyte in North America and Europe, $0.04 in Asia Pacific, Oceania and South America, and $0.12 in Africa and India."
  - q: "Do stopped Machines cost money?"
    a: "Compute stops, but a stopped Machine still bills $0.15 per gigabyte of root filesystem storage, and volumes bill on provisioned size."
  - q: "Is support included?"
    a: "Community support is free. Paid support starts at $29 a month for Standard, with Premium at $199 and Enterprise from $2,500."
  - q: "Can I deploy a Docker app?"
    a: "Yes. A Dockerfile is the standard way to package an app for Fly.io, and flyctl handles the deploy."
  - q: "Can I cancel anytime?"
    a: "Yes. Usage is billed monthly and Fly states you can cancel anytime. Delete resources you no longer use so they stop billing."
  - q: "Where do I start?"
    a: "At fly.io. Create an account, install flyctl, and deploy a small app inside the free usage first."
vendor: Fly.io
officialUrl: https://fly.io
pricing:
  free: true
  from: 2.19
  currency: USD
platforms: [web, linux, macos, windows]
factsCheckedOn: 2026-12-12
alternatives: [vercel, netlify, render]
kind: tool
---

## Summary

Fly.io runs your application on small virtual Machines in regions around the world, close to your users. You deploy a container or a Dockerfile and Fly handles placement, scaling and networking. There is a Free plan with $5 of usage every month. Beyond that you pay for what you use, billed by the second, with the smallest Machine at $2.19 a month in the cheapest regions.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Runs apps on Machines in regions worldwide, billed by the second |
| Vendor | Fly.io |
| Free plan | Yes, $5 of usage a month, credit card required |
| Paid plans from | $2.19 a month for the smallest Machine running full time |
| Billing | Pay as you go, no monthly platform fee, no minimum spend |
| Platforms | Web dashboard and flyctl command line tool |
| Official site | https://fly.io |
| Facts checked on | 12 December 2026 |

Facts checked 12 December 2026 on the official site.

## What is Fly.io?

Fly.io is a public cloud built around Fly Machines, which are small hardware isolated virtual machines that start fast and can scale to zero. You package your app, usually with a Dockerfile, and deploy it to one region or many. Traffic is routed to a nearby Machine.

The platform suits full stack apps, APIs, background workers and AI workloads that need a real server rather than only static files. Managed Postgres, volumes for persistent storage, private networking between Machines and Anycast addresses are part of the offer.

Pricing is usage based, which is honest but needs attention. Compute bills by the second while a Machine runs, storage bills on what you provision, and bandwidth bills per gigabyte. A small app can cost very little. A forgotten Machine or volume still bills, so you should watch the dashboard.

## Features

1. **Fly Machines.** Small virtual machines that start quickly, scale horizontally and can stop when idle.
2. **Global regions.** Deploy close to users in regions across North America, Europe, Asia, Oceania, Africa and South America.
3. **Anycast networking.** Every app gets a shared IPv4 address and unlimited Anycast IPv6, with a dedicated IPv4 for $2 a month.
4. **Volumes.** Persistent storage billed per gigabyte provisioned, with snapshots for backup.
5. **Managed Postgres.** A Developer database can be paid from the free $5, with larger plans for production.
6. **flyctl command line.** Deploy, scale, check logs and manage secrets from your terminal.

## Use cases

1. **Hosting a web app.** A developer deploys a full stack app near users in two regions.
2. **Running an API.** A small team serves an API on Machines that scale with traffic.
3. **Background workers.** Jobs run on Machines that wake for work and stop when done.
4. **AI inference.** A model server runs close to users to cut waiting time.
5. **Side projects.** A hobby app lives inside the free $5 of monthly usage.
6. **Databases.** A Managed Postgres cluster sits next to the app in the same region.
7. **Multi region apps.** Replicas in several regions keep latency low worldwide.
8. **Prototypes.** A founder ships a test version in an afternoon and pays only for use.

## Best for

1. **Developers who want a real server.** Full control of the runtime without managing hardware.
2. **Global products.** Users spread across continents benefit from nearby Machines.
3. **Small apps on a budget.** Pay as you go with no platform fee keeps tiny apps cheap.
4. **Teams leaving a single region host.** Multi region placement is built in.

## How to use Fly.io

1. **Create an account.** Sign up at fly.io. The Free plan needs a credit card.
2. **Install flyctl.** The command line tool deploys and manages your apps.
3. **Prepare your app.** Add a Dockerfile or let Fly detect your framework and generate config.
4. **Deploy.** Run the deploy command and pick your regions.
5. **Watch usage.** Check Machines, volumes and bandwidth in the dashboard so costs stay expected.

## How to get the best results

1. **Start in a cheap region.** Prices vary by region, and the lowest rates are in Ashburn and Secaucus.
2. **Scale to zero where you can.** Machines bill by the second while running, so idle time should not cost compute.
3. **Delete what you stop using.** Volumes bill on provisioned size even when detached, and stopped Machines still bill for root filesystem storage.
4. **Watch egress.** Bandwidth is $0.02 per gigabyte in North America and Europe, and more in other regions.
5. **Set a budget alert.** Usage billing is fair, but a traffic spike should never surprise you.

## Prompts to try

These four prompts are ready to paste. Replace the bracketed parts with your own details.

1. **Write a Dockerfile.** "Write a production Dockerfile for this Node.js app and explain each line: [paste package.json]." Good for a first deploy.
2. **Plan regions.** "My users are in Europe and India. Which Fly.io regions should I pick and why?" Good for latency planning.
3. **Estimate cost.** "Estimate the monthly Fly.io cost for one small Machine, a 1 GB volume and 50 GB egress in Europe." Good for budgeting.
4. **Debug a deploy.** "My Fly.io deploy fails with this error. Explain the cause and the fix: [paste error]." Good for fast troubleshooting.

## Pros and cons

**Pros:** global placement, fast Machines, honest pay as you go pricing with no platform fee, a real free plan, and full control of your runtime.

**Cons:** usage billing takes attention, and forgotten resources still bill. Prices vary by region. The Free plan needs a credit card and covers one user and up to 3 Machines. Paid support is separate, from $29 a month, and community support is the free option.

## Pricing

Prices checked 12 December 2026 on the official site. Check again before you pay, because prices change.

- **Free, $0 a month.** Includes $5 of usage every month, up to 3 Machines and 3 Sprites, 1 user and community support. A credit card is required. At $5 of usage you move to Pay As You Go and keep running.
- **Pay As You Go, $0 a month plus usage.** No platform fee and no minimum spend. Up to 100 Machines, team invites, partner databases and email support.
- **Compute.** The smallest shared CPU Machine with 256 MB is $0.0030 an hour, or $2.19 a month running full time in the cheapest regions. A performance Machine with 2 GB is $33.00 a month. Extra RAM is $6.00 per gigabyte a month.
- **Storage and network.** Volumes are $0.15 per gigabyte a month, snapshots $0.08 with the first 10 GB free each month, egress from $0.02 per gigabyte in North America and Europe, and a dedicated IPv4 is $2 a month.
- **Support and Enterprise.** Standard support is $29 a month, Premium $199, Enterprise support from $2,500. Enterprise platform pricing is custom.

## Responsible use

Protect your account and your secrets. Use Fly secrets for keys, never commit them to your repo. Set spending alerts, review who can deploy, and delete test resources. If you serve user data, check which regions it runs in and what your privacy duties are.

## Fly.io vs alternatives

**Vercel** is built for frontend frameworks and serverless functions. It is simpler for Next.js style sites. Fly.io gives you a real long running server in many regions.

**Netlify** is strong for static sites and Jamstack builds. Fly.io suits apps that need persistent processes, workers or databases next to the app.

**Render** offers managed services with simpler fixed pricing. Fly.io is more flexible and global, but its usage billing needs closer watching.

### Compare at a glance

| Feature | Fly.io | Vercel | Netlify | Render |
|---|---|---|---|---|
| Free plan | Yes, $5 usage a month | Check official site | Check official site | Check official site |
| Paid from | $2.19 a month smallest Machine | Check official site | Check official site | Check official site |
| Best for | Global full stack apps and workers | Frontend and serverless | Static and Jamstack sites | Managed services, fixed prices |
| Billing | By the second, usage based | Check official site | Check official site | Check official site |
| Regions | Many worldwide | Check official site | Check official site | Check official site |

Rival prices change often, so check each official site before you pay.

## Watch: Fly.io in action

Start with the official site and its product tour or documentation at https://fly.io. It shows the current interface and features as the vendor presents them today.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers covering price, free access, limits and who the tool suits.

## Source

Facts and prices checked 12 December 2026 against the official site: https://fly.io
