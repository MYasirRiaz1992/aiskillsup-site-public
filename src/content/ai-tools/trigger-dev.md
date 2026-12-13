---
id: AIT-2191
title: "Trigger.dev"
slug: trigger-dev
description: "Trigger.dev runs TypeScript background jobs and AI agents with retries, queues and waits. Free plan, Hobby from $10 a month, open source to self host."
category: ai-coding-tools
subcategory: "Background Job and Workflow Platforms"
topics: [background jobs, workflow automation, ai agents, typescript]
entities: [trigger.dev]
priority: P1
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: "Is Trigger.dev free?"
    a: "Yes. The Cloud Free plan costs $0 with no card required. It includes $5 of usage credit a month, 20 concurrent runs, a team of 5, and 10 schedules."
  - q: "How much does Trigger.dev cost?"
    a: "Hobby costs $10 a month and includes $10 of usage credit. Pro costs $50 a month and includes $50 of usage credit. Enterprise pricing is custom."
  - q: "What does Trigger.dev do?"
    a: "It runs TypeScript background jobs and AI agents with durable retries, queues, waits, schedules, and realtime updates, so long tasks can run outside a normal web request."
  - q: "Is Trigger.dev open source?"
    a: "Yes. Trigger.dev is open source under the Apache 2.0 licence. You can use the managed cloud service or host the software yourself."
  - q: "Can I self host Trigger.dev?"
    a: "Yes, with Docker or Kubernetes. The infrastructure is yours to run, secure, back up, and update, and the docs suggest sizeable RAM for team use."
  - q: "How does Trigger.dev billing work?"
    a: "Compute is billed per second based on the machine size, plus $0.000025 per run. Development runs are free, and time spent waiting is not billed."
  - q: "What happens when free credit runs out?"
    a: "On the Free plan, work stops when the $5 monthly usage credit is used up. The official readings also note that a verified GitHub account is required."
  - q: "How long are logs kept?"
    a: "Log retention is 1 day on Free, 7 days on Hobby, and 30 days on Pro. That is short if you need to review old runs weeks later."
  - q: "Does Trigger.dev support languages other than TypeScript?"
    a: "The product is centred on TypeScript. If your team writes mainly in another language, check the current docs carefully before you plan a large build on it."
  - q: "Is a HIPAA BAA available?"
    a: "The official readings list a HIPAA BAA as a $500 a month add on. Confirm the exact terms and plan needs with Trigger.dev before you rely on it."
vendor: Trigger.dev
officialUrl: https://trigger.dev
pricing:
  free: true
  from: 10
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-13
alternatives: [n8n, make, zapier]
kind: tool
---

## Summary

Trigger.dev runs background jobs for TypeScript apps. You write a task in code, and the platform runs it with retries, queues, schedules, and long waits. It also supports AI agent work that needs more time than a web request allows. Cloud Free costs $0 with $5 of usage credit a month and no card. Hobby starts at $10 a month. The software is open source under Apache 2.0, so you can self host with Docker or Kubernetes. The honest catch is usage billing. Your bill depends on compute time and run count, so it is hard to forecast before you measure real work.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | TypeScript background jobs and AI agents with retries, queues, waits, and realtime updates |
| Vendor | Trigger.dev |
| Licence | Open source under Apache 2.0 |
| Free plan | Yes, Cloud Free at $0, no card, $5 usage credit a month |
| Free limits | 20 concurrent runs, team of 5, 10 schedules, 1 day of logs |
| Paid plans from | $10 a month for Hobby, $10 usage credit included |
| Billing | Compute per second by machine size, plus $0.000025 per run |
| Self hosting | Yes, Docker or Kubernetes on your own infrastructure |
| Platforms | Web dashboard, TypeScript developer workflow |
| Official site | https://trigger.dev |
| Facts checked on | 13 December 2026 |

## What is Trigger.dev?

Trigger.dev is a platform for work that should not block a user request. Apps often need to send email, process files, call slow APIs, sync data, build reports, or run an AI agent through several steps. Doing that inside a web request is risky. The request can time out, the user waits, and a failure halfway can leave data in a bad state. A background job platform moves that work into tasks that run, fail, retry, and finish in a controlled way.

The task is written in TypeScript as part of your codebase. That is the main difference from visual automation tools. You keep version control, tests, types, and code review. The platform handles the running side. It queues work when many tasks arrive at once, retries a task when a step fails, waits for a set time or event, and shows progress in realtime. Waits matter in real workflows. A task might wait an hour before a reminder or pause until another system replies. The official readings say waiting time is not billed, which helps when a workflow spends most of its life asleep.

Trigger.dev also presents itself as a home for AI agents. Agent tasks can be slow and uneven. One run finishes in seconds. Another calls tools and takes much longer. Durable retries and queues help when a model call or external API fails. The platform does not fix a bad agent design, though. You still need limits, safe tool access, cost controls, and clear logs.

You can use the managed cloud or self host the open source software with Docker or Kubernetes. Cloud is the faster start. Self hosting gives more control, but you own servers, updates, backups, security, and scaling. The docs readings suggest sizeable RAM for team use, so a tiny spare server may not be enough.

## Features

1. **Durable tasks in TypeScript.** Define tasks in code and run them outside the web request, with types and project structure close to the rest of your app.
2. **Retries that survive failure.** A task can retry when an API, database step, or model request fails. Your code still needs to handle repeated side effects with care.
3. **Queues and concurrency control.** Queues smooth bursts so a spike does not crush a downstream API. Limits are 20 concurrent runs on Free, 50 on Hobby, and 200 on Pro.
4. **Waits and schedules.** Tasks can wait before the next step, and schedules start work on a timetable. Free includes 10 schedules, and waiting time is not billed.
5. **Realtime run visibility.** Watch runs and progress as work happens instead of guessing from scattered logs. Log retention is short, so old history will not wait for you.
6. **Cloud or self hosting.** Use the managed cloud for speed, or run the Apache 2.0 software with Docker or Kubernetes. Self hosting turns a product choice into an operations job.

## Use cases

1. **Email and notifications.** A signup task sends a welcome email, waits, then sends a follow up only if the account is still inactive.
2. **Processing uploads.** A large file is checked, converted, and summarised in the background while the user keeps using the app.
3. **Running AI agents.** An agent researches, calls tools, drafts a result, and waits for human approval. Queues stop many runs flooding one API.
4. **Syncing data.** A scheduled task copies records from a CRM or billing tool. Retries and run history make failures visible instead of silent.
5. **Generating reports.** A slow report runs as a task, and the user is told when it is ready instead of watching a loading screen.
6. **Billing flows.** Tasks handle trial endings, payment reminders, and renewal checks spread over days with waits.
7. **Webhooks with slow follow up.** Your app stores a webhook fast and hands heavy work to a task that can retry safely.
8. **Media and document pipelines.** Images, audio, PDFs, and spreadsheets move through ordered steps, with the failing step recorded.

## Best for

1. **TypeScript product teams.** Tasks in the same language and repo as the app are easier to type, test, and review than a separate visual flow.
2. **Apps with slow or fragile steps.** File work, API syncs, reports, and agent runs benefit from retries, queues, and waits.
3. **Teams that want an open source option.** Apache 2.0 and Docker or Kubernetes hosting give an exit path from the cloud.
4. **Small teams testing real workloads.** Free gives $5 of credit with no card. Hobby at $10 lets you measure real tasks before Pro at $50.

## How to use Trigger.dev

1. **Create an account and project.** Sign up on the official site. Free needs no card, and the readings note a verified GitHub account requirement.
2. **Add it to your TypeScript project.** Follow the current docs for your framework. Keep secret keys in secure environment settings, never in public code.
3. **Write your first task.** Pick one small job, such as a test email or sample file. Give it clear input and safe behaviour if it runs twice.
4. **Run it in development.** Development runs are free in the readings. Test success, failure, and retries, and check the logs while they are fresh.
5. **Deploy and measure.** Use sensible queue and concurrency settings. Watch compute time, run count, and credit use for a week before trusting a forecast.

## How to get the best results

1. **Make tasks safe to retry.** Use unique keys for payments, messages, and record updates so a retry cannot charge twice or send the same email five times.
2. **Measure cost with real data.** Run a realistic batch, note machine time and run count, then scale that figure to expected monthly volume.
3. **Use platform waits, not code loops.** Pause with wait features instead of holding a process open. Waiting time is not billed, but busy waiting wastes compute.
4. **Protect run history.** Logs last 1 day on Free, 7 days on Hobby, and 30 days on Pro. Export what support or audit may need later.
5. **Plan self hosting as a real service.** Backups, monitoring, updates, access control, and enough RAM all cost staff time. Price that against the cloud bill.

## Prompts to try

Trigger.dev runs your code rather than chatting with you. These prompts work in your AI assistant while you design tasks. Remove secrets and private data first.

1. **Design a task.** "Design a TypeScript background task for [job]. List input, steps, retry rules, and what must never happen twice."
2. **Estimate cost.** "Estimate monthly cost for a task running [number] times a day for [seconds] seconds, with compute per second plus a per run fee."
3. **Review failures.** "List how this workflow could fail halfway, and the safe retry behaviour for each step: [describe workflow]."
4. **Plan an agent.** "Outline an AI agent task that [goal], with queue limits, human approval waits, cost caps, and logs to keep."

## Pros and cons

**Pros:** Tasks live in TypeScript code, so they fit types, tests, and review. Retries, queues, waits, schedules, and realtime visibility cover the hard parts of background work in one platform. Free needs no card and includes $5 of credit, 20 concurrent runs, and a team of 5. Development runs are free and waits are not billed. Open source Apache 2.0 hosting gives a real alternative to the cloud.

**Cons:** Usage billing is hard to forecast until you measure real tasks. Free credit is small at $5 a month, and work stops when it is used. Log retention is short at 1, 7, and 30 days across Free, Hobby, and Pro. The product is centred on TypeScript, so other stacks may feel like guests. Self hosting is real operations work. Extra Pro seats cost $20 in the readings, and a HIPAA BAA add on at $500 a month changes the maths fast.

## Pricing

Prices come from the official readings checked on 13 December 2026. Read plan price and usage credit together. Hobby costs $10 and includes $10 of credit. Pro costs $50 and includes $50 of credit. Usage beyond credit is billed by compute per second based on machine size, plus $0.000025 per run. Development runs are free and waits are not billed. Two teams on the same plan can pay very different totals.

| Plan | Price | What you get |
| --- | --- | --- |
| Free | $0, no card | $5 usage credit a month, 20 concurrent runs, team of 5, 10 schedules, 1 day of logs, work stops when credit is used |
| Hobby | $10 a month | $10 usage credit included, 50 concurrent runs, 7 days of logs |
| Pro | $50 a month | $50 usage credit included, 200 concurrent runs, then $10 per 50 extra, extra seats $20, 30 days of logs |
| Enterprise | Custom | Terms set with the vendor. Confirm limits, support, and compliance in writing |

The readings list a HIPAA BAA as a $500 a month add on, which can cost more than the base plan for a small team. Confirm whether you need it before you budget. Free also requires a verified GitHub account in the readings.

Self hosting changes the cost shape rather than removing cost. The software is open source, but servers, backups, monitoring, and staff time are yours. Cloud may stay cheaper for a small team for a long time.

## Responsible use

Background jobs often touch sensitive data without a user watching. Give each task only the access it needs, keep secrets secure, and never log passwords, tokens, or private content. Set cost caps and concurrency limits for agent tasks so a loop cannot burn credit or flood an API. Keep human approval before actions that send messages, move money, or delete data.

## Trigger.dev vs alternatives

**n8n** is a visual workflow automation tool with a self hosting option. It suits connecting apps with nodes on a canvas. Trigger.dev suits developers who want the workflow as TypeScript code in the product codebase.

**Make** is a visual automation service for connecting apps through scenarios. It suits operations teams and quick integrations. Trigger.dev gives more control for complex app logic, durable retries, and long waits in code.

**Zapier** is a no code automation service with a large app catalogue, fast for simple triggers between tools. Trigger.dev fits better when the job is part of your own software and needs queues, retries, and typed code.

### Compare at a glance

| Feature | Trigger.dev | n8n | Make | Zapier |
| --- | --- | --- | --- | --- |
| Free plan | Yes, $5 credit a month, no card | Check official site | Check official site | Check official site |
| Paid plans from | $10 a month | Check official site | Check official site | Check official site |
| Best for | TypeScript jobs and AI agents in code | Visual workflows, self hosting | Visual app scenarios | No code app connections |
| Open source | Yes, Apache 2.0 | Check official site | Check official site | Check official site |
| Self hosting | Yes, Docker or Kubernetes | Check official site | Check official site | Check official site |

Rival prices and limits change often. Check the official site for each rival before you compare final costs.

## Watch

No verified video is listed here. For product tours, docs, and setup guides, use the official site at https://trigger.dev and follow the links from there.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers cover the free plan, paid prices, what the platform does, open source licensing, self hosting, billing, free credit, log retention, TypeScript focus, and the HIPAA BAA add on.

## Source

Facts and prices checked on 13 December 2026 against the official Trigger.dev readings, including pricing, billing, and self hosting notes. Usage totals depend on your tasks, so measure real runs before forecasting a bill. Official site: https://trigger.dev
