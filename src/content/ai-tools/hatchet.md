---
id: AIT-2240
title: Hatchet
slug: hatchet
description: "Hatchet runs background tasks and durable workflows for developers. Start free, then pay as you go after 1 million runs a month on Hatchet Cloud."
category: ai-coding-tools
subcategory: "Background Job and Workflow Platforms"
topics: [background tasks, durable workflows, task queues, developer tools]
entities: [hatchet]
priority: P1
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: "Is Hatchet free?"
    a: "Yes. You can start free with 2,000 task runs and 2,000 events a day. Pay as you go includes 1 million runs and 1 million events free each month."
  - q: "How much does Hatchet cost?"
    a: "Pay as you go has no monthly plan fee. After the free million, runs cost $30 per million and events cost $5 per million."
  - q: "Is Hatchet an AI tool?"
    a: "Not at its core. Hatchet is developer infrastructure for background tasks and durable workflows. It can run AI agent work, but it is not an AI model or chatbot."
  - q: "What languages does Hatchet support?"
    a: "Hatchet provides SDKs for Python, TypeScript, Go, and Ruby. Tasks and workflows are defined in code."
  - q: "Can I self host Hatchet?"
    a: "Yes. Hatchet says it is 100 percent open source and MIT licensed. Self hosting means your team runs and maintains the service."
  - q: "What counts as a task run?"
    a: "One execution of a task counts as one run. If a task spawns another task, that counts as two runs. Failed runs count, but retries are not billed."
  - q: "What are the free start limits?"
    a: "The free start lists 2,000 runs and 2,000 events a day, 10 workers, 10 cron jobs, 1 tenant, 3 users, and 1 day of retention."
  - q: "What does pay as you go include?"
    a: "It includes 1 million runs and 1 million events a month, 100 workers, 1,000 cron jobs, 10 tenants, 50 users, and 7 days of retention."
  - q: "What extra charges can apply?"
    a: "Extra meters include durable streams, active storage, logs and traces, and users beyond the 50 included users. Check the official pricing page for current rates."
  - q: "Who should choose the Custom plan?"
    a: "Custom fits very high volume, dedicated capacity, longer retention, single sign on, audit logs, HIPAA terms, or self hosted and hybrid deployment."
vendor: Hatchet
officialUrl: https://hatchet.run
pricing:
  free: true
  currency: USD
platforms: [web, self-hosted]
factsCheckedOn: 2026-12-13
alternatives: [temporal, inngest, trigger-dev]
kind: tool
---

## Summary

Hatchet is a platform for background tasks and durable workflows. Developers define tasks in code and run workers that execute them, while Hatchet queues, schedules, retries, and observes the work. It can orchestrate AI agents, but it is not an AI model or chatbot at its core. Hatchet Cloud starts free, then uses pay as you go pricing with no monthly plan fee. The engine is open source under the MIT license, so teams can self host it.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Queues, schedules, retries, and observes background tasks and durable workflows |
| Vendor | Hatchet |
| AI status | Developer infrastructure that can run AI agent work; not an AI model or chatbot |
| Free plan | Yes, 2,000 runs and events a day to start; pay as you go includes 1 million of each free each month |
| Paid pricing | No monthly plan fee; then $30 per million runs and $5 per million events, plus other meters |
| Languages | Python, TypeScript, Go, and Ruby SDKs |
| Platforms | Web dashboard, Hatchet Cloud, workers in your infrastructure, and self hosted deployment |
| Official site | https://hatchet.run |
| Facts checked on | 13 December 2026 |

## What is Hatchet?

Hatchet helps teams run work outside the main request path of an app, such as sending email, processing files, calling slow APIs, building reports, or running AI agent steps. Instead of building a queue and retry system from scratch, the team defines tasks in code and lets Hatchet coordinate them.

A task is the basic unit of work. A worker is a process you run that connects to Hatchet and executes tasks. Workflows join tasks with dependencies between steps. Durable workflows can wait or pause for an event and then continue with state saved, which helps when a worker fails part way through.

Hatchet Cloud is the managed service, with usage based pricing and no monthly plan fee on pay as you go. The open source engine can be self hosted for more control, but your team then owns deployment, upgrades, backups, scaling, and incident response. In both cases, workers run your code in places you control.

Hatchet is for developers who need reliable background work. It is not a visual builder for beginners, and it does not run an AI model for you. Its value is control around jobs, retries, schedules, and visibility.

## Features

1. **Tasks and durable workflows.** Run one task alone or compose tasks with dependencies. Durable execution saves state so work can resume after waits or failures.
2. **Retries and failure handling.** Hatchet can retry failed work automatically. On the cloud pricing page, Hatchet says failed runs count as runs, but retries are not billed as extra runs.
3. **Scheduling and triggers.** Tasks can run on cron schedules, at a set future time, from events, or through webhooks. Pay as you go lists 1,000 cron jobs and 100 webhooks.
4. **Concurrency, rate limits, and priorities.** These controls protect databases and outside APIs, and let urgent work run before backfill jobs.
5. **Workers where your code already runs.** Workers are processes you deploy, so tasks can use your libraries, secrets, and network access. Pay as you go allows 100 connected workers and 10,000 worker slots.
6. **Logs, traces, and open source choice.** Run history, logs, and traces show why a job failed. MIT licensing makes self hosting a real option.

## Use cases

1. **AI agent steps.** An agent may plan, call tools, wait for approval, and then continue. Hatchet can hold that process as durable work while your code calls the model and tools.
2. **Email and notifications.** Welcome messages, receipts, reminders, and digests can run as background tasks instead of slowing down user requests.
3. **File and media processing.** Uploads can trigger tasks that scan, convert, resize, extract text, or move files to storage.
4. **Data pipelines.** A workflow can fetch records, clean them, check quality, and load them into a warehouse in ordered steps.
5. **Reports and exports.** Large reports can run in the background and notify the user when the file is ready.
6. **Scheduled maintenance.** Cron jobs can clean old records, refresh caches, check accounts, or reconcile data every hour or day.
7. **Webhook processing.** Incoming webhooks from payment, form, or customer systems can become events that start reliable tasks.
8. **Backfills and bulk jobs.** Teams can process many records with concurrency limits and priorities, so bulk work does not crowd out urgent jobs.

## Best for

1. **Developers building background job systems.** Hatchet fits teams that want tasks in code with queues, retries, schedules, and visibility in one platform.
2. **Teams running AI agents in production.** Durable state, waits, and retries help when agent work is long, costly, or needs human approval.
3. **Products with growing job volume.** The free million runs and events each month, then clear usage rates, make early cost planning simple.
4. **Teams that want an open source exit path.** MIT licensing and self hosting reduce lock in compared with a cloud only service.

## How to use Hatchet

1. **Choose cloud or self hosted.** Start with Hatchet Cloud for the fastest test. Choose self hosting when data control, network rules, or long term cost justify running the engine yourself.
2. **Install an SDK and define a task.** Pick Python, TypeScript, Go, or Ruby. Write one small task first, such as sending a test email or processing one record.
3. **Run a worker.** Start the worker process where your code will run, connect it to Hatchet, and trigger the task to confirm the full path works.
4. **Add workflow steps and controls.** Join tasks with dependencies, set retries and timeouts, and add concurrency or rate limits where outside systems need protection.
5. **Observe, then scale with care.** Check run history, logs, and traces in the dashboard. Load test with realistic payloads before you rely on Hatchet for critical production work.

## How to get the best results

1. **Make tasks safe to retry.** A task may run again after a failure. Use idempotency keys and checks before charging, sending, or deleting anything.
2. **Count child tasks in your cost model.** A parent task that spawns ten child tasks creates eleven runs. Small step design is good for clarity, but each step still counts.
3. **Keep payloads lean.** Large inputs and outputs add active storage cost and can slow workers. Store large files in object storage and pass references in task payloads.
4. **Set limits before volume spikes.** Concurrency, rate limits, priorities, and queue backlog awareness protect your database and third party APIs during bursts.
5. **Plan retention and debugging needs.** Pay as you go keeps run history for 7 days. If your team needs longer audit history, export logs or discuss the Custom plan before an incident forces the issue.

## Prompts to try

Hatchet runs your code, so it is not a chatbot. These prompts work in your AI assistant while you design tasks and workflows. Remove keys, secrets, and private data first.

1. **Design a task.** "Design a Hatchet task in [language] for [job]. List inputs, outputs, retry rules, timeout needs, and how to make repeat runs safe." Good before you write the first worker.
2. **Plan a durable workflow.** "Plan a durable Hatchet workflow for [process]. Show each step, where it waits, what state must survive failure, and which steps can run in parallel." Good for agent and approval flows.
3. **Estimate cloud cost.** "My app runs [number] parent tasks a month and each spawns [number] child tasks, with [number] events. Estimate Hatchet pay as you go cost and flag extra meters." Good for honest budgeting.
4. **Review failure cases.** "List failure cases for this background job design, including worker crashes, duplicate webhooks, slow APIs, and partial writes. Say how each case should recover." Good before production launch.

## Pros and cons

**Pros:** The cloud offer is generous, with 1 million runs and events free each month and no monthly plan fee. Tasks, durable workflows, cron jobs, events, retries, and observability cover the main needs of background work. SDKs cover Python, TypeScript, Go, and Ruby. MIT licensing gives a self hosted path. Retries are not billed as extra runs.

**Cons:** Beginners and no code teams will find it hard. It is not an AI product by itself, so agent use needs your own model, tools, and safety checks. Usage pricing has several meters beyond runs and events. Retention is short, at 1 day free and 7 days on pay as you go. Single sign on, audit logs, HIPAA terms, and dedicated support need Custom. Self hosting adds operations work.

## Pricing

Prices come from the official pricing page checked on 13 December 2026. There is no single monthly starting price to quote honestly, because pay as you go starts at $0 and charges by usage after the free amounts.

| Plan | Price | What you get |
| --- | --- | --- |
| Free start | $0 | 2,000 runs and events a day, 10 workers, 2,000 slots, 10 cron jobs, 1 tenant, 3 users, 1 day retention, Discord support |
| Pay as you go | $0 a month plus usage | 1 million runs and events free each month, then $30 per million runs and $5 per million events; 100 workers, 1,000 cron jobs, 10 tenants, 50 users then $10 per user, 7 days retention |
| Custom | Custom price | Volume pricing, dedicated capacity, 90 or more days retention, dedicated Slack, single sign on, audit logs, HIPAA terms, self hosted or hybrid options |
| Self hosted open source | Free, MIT license | You run the engine and pay for servers, database, backups, upgrades, and support time |

Extra meters matter. Durable streams cost $0.10 per GB published and delivered. Active storage includes 10 GB, then costs $0.03 per GB hour. Logs and traces include 10 GB, then cost $0.0004 per GB hour. An event that triggers tasks counts as one event plus one run per task. Failed runs count; retries do not add run charges.

For many small products, the free million may cover real use for a long time. At high volume, model child tasks, events, payloads, logs, and users together, because the run rate is only part of the bill.

## Responsible use

Background tasks often touch payments and customer data. Limit who can trigger sensitive jobs, review tasks that write or delete data, and keep secrets out of payloads and code. Make repeat runs safe where a job charges money or sends messages. For AI agent workflows, add approval steps for risky actions and set spending limits. If you self host, test backups and apply upgrades promptly.

## Hatchet vs alternatives

**Temporal** is a durable workflow platform for long running processes. It suits teams that need a mature workflow model and broad language support. Hatchet also offers durable execution, with a simpler task first feel and a large free cloud allowance.

**Inngest** is a background job and workflow platform for app developers. It suits teams that want event driven functions with managed execution. Hatchet stands out when open source self hosting and worker control matter.

**Trigger.dev** is a background job platform aimed at developers building app tasks and workflows. It suits teams that want a managed developer experience. Hatchet is worth comparing when job volume, durable state, and MIT licensing are central to the decision.

### Compare at a glance

| Feature | Hatchet | Temporal | Inngest | Trigger.dev |
| --- | --- | --- | --- | --- |
| Free plan | Yes, 1 million runs and events free each month on pay as you go | Check official site | Check official site | Check official site |
| Paid pricing | $0 a month plus usage after the free million | Check official site | Check official site | Check official site |
| Best for | Background tasks, durable workflows, and AI agent orchestration in code | Durable workflows | Event driven background jobs | Developer background jobs |
| Self hosting | Yes, open source and MIT licensed | Check official site | Check official site | Check official site |
| Languages | Python, TypeScript, Go, and Ruby SDKs | Check official site | Check official site | Check official site |

Rival prices and limits change often. Check the official site for each rival before you compare final costs.

## Watch

No verified video is listed here. For current product tours, documentation, and setup guides, use the official site at https://hatchet.run and follow the links from there.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers cover the free plan, usage pricing, AI status, languages, self hosting, run counting, free limits, pay as you go limits, extra charges, and the Custom plan.

## Source

Facts and prices checked on 13 December 2026 against the official Hatchet pricing page at https://hatchet.run/pricing and official Hatchet documentation and platform pages at hatchet.run. Confirm current limits, meters, and Custom terms on the official site before you rely on them in production. Official site: https://hatchet.run
