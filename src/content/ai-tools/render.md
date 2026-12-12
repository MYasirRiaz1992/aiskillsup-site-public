---
id: AIT-1040
title: Render
slug: render
description: "Render is a cloud hosting platform for web apps, APIs, static sites and Postgres databases. Free tier available, paid web services from $7 a month."
category: ai-coding-tools
subcategory: Cloud Hosting
topics: [cloud hosting, deployment, web services, postgres, static sites]
entities: [render]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Render free?"
    a: "Yes. The Hobby workspace, free web services, Postgres, Key Value and static sites cost $0, with clear usage limits."
  - q: "Why does my free Render web service sleep?"
    a: "Free web services spin down after 15 minutes without traffic. The next request wakes them, which takes about one minute."
  - q: "How many free hours does Render give each month?"
    a: "Each workspace gets 750 free instance hours a month. After that, free web services pause until the next month."
  - q: "Does free Render Postgres expire?"
    a: "Yes. Free Postgres has 1 GB of storage and expires 30 days after creation. Upgrade before expiry to keep the data."
  - q: "How much does a paid Render web service cost?"
    a: "Paid web services start from $7 a month for 512 MB of RAM, prorated to the second."
  - q: "What can I deploy on Render?"
    a: "Web services, static sites, workers, cron jobs, private services, Postgres and Key Value. Render also supports AI workloads."
  - q: "Is Render an AI tool?"
    a: "No. Render is cloud hosting. You can host AI apps and agents on it, but it is not a model provider."
  - q: "Can I use a custom domain on Render?"
    a: "Yes, with managed TLS certificates. Free services also get an onrender.com address and automatic HTTPS."
  - q: "Do I need a credit card for the free tier?"
    a: "No, not for free web services and static sites. Paid compute needs a payment method."
  - q: "Is the free tier good for production?"
    a: "No. Free compute suits exploring and personal projects. Sleep, hour caps and database expiry hurt real products."
vendor: Render
officialUrl: https://render.com
pricing:
  free: true
  from: 7
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-12
alternatives: [netlify, supabase, replit]
kind: tool
---

## Summary

Render is a cloud hosting platform for builders. You connect a code repository, and Render builds and runs your app. It hosts web services, static sites, APIs, background workers, cron jobs, Postgres databases and a Key Value store. There is a permanent free tier with tight limits. Paid web services start from $7 a month.

Render is not an AI chatbot and it does not write code for you. Its place in an AI workflow is hosting. If you build an AI app or agent, Render is one place to put it online. That limit is worth stating plainly.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Cloud hosting for web services, static sites, workers, cron jobs and databases |
| Vendor | Render |
| Free plan | Yes. Hobby workspace, web services, Postgres, Key Value and static sites, all with limits |
| Paid plans from | $7 a month for a web service with 512 MB of RAM |
| Workspace plans | Hobby $0, Pro $25, Scale $499 a month, each plus compute |
| Free web service limits | 512 MB RAM, 0.1 CPU, sleeps after 15 minutes idle, 750 free hours per workspace monthly |
| Free Postgres limits | 1 GB storage, one per workspace, expires 30 days after creation |
| Platforms | Web dashboard |
| Official site | https://render.com |
| Facts checked on | 12 December 2026 |

## What is Render?

Render handles the servers, builds and networking for your app, so you do not maintain your own machine. You push code to a connected Git repository. Render builds the app, deploys it and gives it a public address.

The platform covers the common parts of a web app in one dashboard. A web service runs your app or API. A static site serves plain files through a content delivery network. A background worker handles long jobs. A cron job runs tasks on a schedule. Render Postgres is a managed database. Render Key Value is a Redis compatible store for cache and queues.

Render also supports AI workloads and agent infrastructure. You can run an app that calls an AI model beside the rest of your stack. You still need model access from a provider. Render hosts code around the model, not the model itself.

## Features

### Git based deploys

Connect a repository and Render deploys from it. New pushes can trigger new builds, so shipping is mostly pushing code. You still write and test the code yourself.

### Web services and APIs

A web service can run Node.js, Python, Ruby, Go and other common runtimes, or anything in a Docker container. Each service gets a public address, automatic HTTPS and custom domain support. Paid instances run continuously. Free instances sleep when idle.

### Static sites

Static sites are free to deploy. They suit portfolios, documentation and landing pages, and Render serves them through a global content delivery network. They still count against workspace bandwidth and build minutes.

### Managed Postgres and Key Value

Postgres and Key Value live in the same dashboard as your services, which removes a common setup step. Free Postgres expires after 30 days. Free Key Value keeps data in memory only, so data is lost on restart.

### Background workers and cron jobs

Workers process queues, send email or call an AI model for a long task away from web requests. Cron jobs run scheduled work such as a daily report. Both start on paid compute. Neither has a free tier.

### AI workloads and agent infrastructure

Render describes itself as a platform for AI workloads and agent infrastructure, including Render Sandboxes for agents. For most readers the point is simple. You can host the backend of an AI product here. Model costs still come from your provider, on top of hosting.

## Use cases

1. **AI chatbot backend.** Deploy an API that calls a model provider and stores chats in Postgres.
2. **Portfolio or demo.** Put a side project online free so clients can open a live link.
3. **Documentation site.** Host docs as a static site and update them by pushing code.
4. **Small SaaS app.** Run the web app, a worker and Postgres in one dashboard.
5. **Daily jobs.** Run a cron job that builds a sales report each morning.
6. **Class project.** Deploy coursework free and accept the sleep delay.
7. **Internal tool.** Host a private staff dashboard with its database.
8. **Agent background work.** Process queued tasks that call AI models step by step.

## Best for

1. **Solo developers.** Free hosting plus a $7 paid instance gives a cheap path to a live product.
2. **Small teams.** App, workers, cron jobs and database in one place is easy to manage.
3. **AI app builders.** Host model calling code and its database together.
4. **Learners.** Free services let students practise real deploys with no server bill.

## How to use Render

1. **Create an account.** Sign up at [render.com](https://render.com). The Hobby workspace is free.
2. **Connect your repository.** Link the Git repository that holds your code.
3. **Choose a service type.** Pick a web service for an app or API, or a static site for plain files. Add Postgres or Key Value if needed.
4. **Set commands and secrets.** Add build and start commands. Put API keys in environment variables, never in code.
5. **Deploy and test.** Open your onrender.com address, test the main pages, then add a custom domain.

## How to get the best results

1. **Plan around free limits.** Free services sleep after 15 minutes and take about one minute to wake. Use free for demos, not products people rely on.
2. **Upgrade the database before day 30.** Free Postgres expires 30 days after creation. Set a reminder the day you create it.
3. **Keep secrets out of code.** Store keys and passwords in Render environment variables.
4. **Watch bandwidth and build minutes.** Hobby includes 5 GB of bandwidth and 500 build pipeline minutes a month. Heavy media uses bandwidth fast.
5. **Pay for real users.** A paid instance from $7 a month removes sleep and the free hour cap.

## Prompts to try

Render has no chat box, so these prompts are for an AI assistant helping you deploy. Replace the bracketed parts with your details.

1. **Plan a deploy.** "I have a [language] web app in Git. List the steps to deploy it on Render, with build and start commands."
2. **Write a config file.** "Write a render.yaml file for a web service called [name] with Postgres on free plans, and explain each line."
3. **Debug a deploy.** "My Render deploy failed with this log: [paste log]. Explain the cause and give the fix in plain steps."
4. **Estimate cost.** "Estimate my monthly Render cost for one web service, one Postgres database and [amount] of bandwidth, line by line."

## Pros and cons

**Pros:** a real permanent free tier with no card for free web services and static sites. App, workers, cron jobs, Postgres and Key Value in one dashboard. Git deploys with automatic HTTPS. Paid instances start low and billing is prorated to the second.

**Cons:** free services sleep and take about one minute to wake. Free Postgres expires after 30 days and can delete data if you forget. Hobby includes only 5 GB of bandwidth. Workers and cron jobs have no free tier. Render provides no AI model, so model costs come on top.

## Pricing

Render charges for three things: a flat workspace plan, compute per service prorated to the second, and metered usage such as bandwidth. Prices checked 12 December 2026.

Hobby workspace is $0 a month plus compute, with 5 GB of bandwidth, 500 build pipeline minutes and up to 25 services. Pro is $25 a month plus compute, with 25 GB of bandwidth and 1,000 pipeline minutes. Scale is $499 a month plus compute. Enterprise is custom.

Free compute covers web services, Postgres and Key Value with limits. A free web service has 512 MB of RAM and 0.1 CPU, sleeps after 15 minutes idle, and shares 750 free instance hours per workspace each month. Free Postgres has 1 GB of storage and expires after 30 days. Free Key Value has 25 MB in memory only. Static sites are free to deploy.

Paid web services start from $7 a month for 512 MB of RAM and run continuously. Paid Postgres starts from $6 a month for 256 MB of RAM plus storage. Extra Hobby bandwidth costs $0.15 per GB. Check the official pricing page before you pay.

## Responsible use

Treat free hosting as a testing space, not a safe home for important data. Free Postgres expires and free Key Value loses data on restart. Keep backups and upgrade before deadlines.

Protect secrets with environment variables. If you host an AI app, tell users what data you collect and where it goes. Check bills monthly.

## Render vs alternatives

**Netlify** is strongest for static sites and front ends. Render fits better when you also need a long running backend, workers and a database in one place.

**Supabase** centres on Postgres with auth and storage. Render centres on hosting app code, with Postgres as one part of the stack. Many builders use both.

**Replit** combines a browser code editor with hosting, which suits learning. Render assumes code already lives in a repository and you want production style hosting.

### Compare at a glance

| Feature | Render | Netlify | Supabase | Replit |
| --- | --- | --- | --- | --- |
| Main focus | Apps, workers, databases | Static sites, front ends | Database, auth, storage | Coding and hosting in browser |
| Free plan | Yes, with sleep limits | Yes | Yes | Yes |
| Long running backend | Yes | Limited | Not the focus | Yes |
| Managed Postgres | Yes, free expires in 30 days | Not core | Yes, core | Available |
| Best for | Full stack and AI backends | Front ends | Database first apps | Learning, prototypes |


## Watch

No video is listed here, because no video length could be verified for this page. The official site and docs at [render.com](https://render.com) show current features, limits and pricing.

## Frequently asked questions

### Is Render free?

Yes. The Hobby workspace, free web services, Postgres, Key Value and static sites cost $0, with clear usage limits.

### Why does my free Render web service sleep?

Free web services spin down after 15 minutes without traffic. The next request wakes them, which takes about one minute.

### How many free hours does Render give each month?

Each workspace gets 750 free instance hours a month. After that, free web services pause until the next month.

### Does free Render Postgres expire?

Yes. Free Postgres has 1 GB of storage and expires 30 days after creation. Upgrade before expiry to keep the data.

### How much does a paid Render web service cost?

Paid web services start from $7 a month for 512 MB of RAM, prorated to the second.

### What can I deploy on Render?

Web services, static sites, workers, cron jobs, private services, Postgres and Key Value. Render also supports AI workloads.

### Is Render an AI tool?

No. Render is cloud hosting. You can host AI apps and agents on it, but it is not a model provider.

### Can I use a custom domain on Render?

Yes, with managed TLS certificates. Free services also get an onrender.com address and automatic HTTPS.

### Do I need a credit card for the free tier?

No, not for free web services and static sites. Paid compute needs a payment method.

### Is the free tier good for production?

No. Free compute suits exploring and personal projects. Sleep, hour caps and database expiry hurt real products.

## Source

Facts and prices checked on 12 December 2026 against the official Render site and pricing page: [https://render.com](https://render.com) and [https://render.com/pricing](https://render.com/pricing). Re-check both before you rely on a price or limit.
