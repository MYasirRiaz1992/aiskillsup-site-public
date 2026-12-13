---
id: AIT-2190
title: Inngest
slug: inngest
description: "Inngest runs durable background jobs and workflows from code. Free plan offers 50k executions a month, paid Pro plans start at $99 a month."
category: ai-coding-tools
subcategory: "Background Job and Workflow Platforms"
topics: [background jobs, workflows, durable execution, event driven systems]
entities: [inngest]
priority: P1
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: "Is Inngest free?"
    a: "Yes. The Free plan costs $0 with no card required. It includes 50,000 executions a month, 500,000 events, and 5 seats."
  - q: "How much does Inngest cost?"
    a: "Pro starts at $99 a month with 1 million executions. Business costs $499 a month with 10 million executions. Enterprise uses custom pricing."
  - q: "What is durable execution in Inngest?"
    a: "Durable execution means a workflow can pause, wait, retry, and resume without losing its place. Completed steps do not need to run again."
  - q: "What counts as an execution?"
    a: "Each step in a workflow can count toward execution use. One long workflow with many steps can use many executions, so estimate step counts with care."
  - q: "What happens if I pass the free quota?"
    a: "On the Free plan, work pauses at the quota and there is no overage charge. That pause can stop production work until the quota resets or you upgrade."
  - q: "Is Inngest open source?"
    a: "Inngest offers an open source SDK. Check the current licence terms before you self host it or build a product on top of it."
  - q: "Can Inngest run AI agent workflows?"
    a: "Yes. It can coordinate long running AI agent tasks with steps, waits, retries, and events. You still write the agent logic in your own code."
  - q: "Is Inngest a visual no code builder?"
    a: "No. Inngest is built for developers who write code. It is not a visual no code automation builder for non technical users."
  - q: "How long can an Inngest run last?"
    a: "The Free plan readings show a run maximum of 30 days. Check your plan limits before you design waits that last for weeks."
  - q: "Do I need to think about idempotency?"
    a: "Yes. Retries can repeat work, so steps that charge cards, send mail, or write records should be safe to run more than once."
vendor: Inngest
officialUrl: https://www.inngest.com
pricing:
  free: true
  from: 99
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-13
alternatives: [n8n, pipedream, activepieces]
kind: tool
---

## Summary

Inngest runs background jobs and workflows from your own code. You send events, and Inngest runs steps with retries, waits, and durable state. The Free plan gives 50,000 executions a month with no card. Paid plans start at $99 a month. It suits developers who need reliable work that runs outside a web request.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Durable execution for background jobs, workflows, and AI agents |
| Vendor | Inngest |
| Free plan | Yes, $0 with no card required |
| Free limits | 50,000 executions a month, 500,000 events, 5 seats, 5 concurrent steps |
| Paid plans from | $99 a month for Pro |
| Platforms | Web dashboard, with an open source SDK for your code |
| Official site | https://www.inngest.com |
| Facts checked on | 13 December 2026 |

## What is Inngest?

Inngest is a platform for event driven background work. Your app sends an event when something happens, such as a signup, a payment, or a file upload. Inngest then runs the functions you wrote for that event. Those functions can run steps in order, wait for time to pass, wait for another event, and retry when a step fails.

The key idea is durable execution. A normal background job often runs once and dies if the server stops. An Inngest workflow keeps its place. If a step finished, Inngest remembers that result. If a later step fails, it can retry that step without starting the whole flow again. This matters for long work such as onboarding mail, data imports, billing flows, and AI agent tasks that call tools over many minutes.

Inngest is code first. You write functions with its open source SDK and deploy them with your app. There is no visual canvas where you drag boxes to build a flow. That makes it a strong fit for developers, and a poor fit for people who want no code automation. You also keep control of your business logic, your data access, and your secrets in your own codebase.

## Features

1. **Durable steps.** Each step in a workflow can retry on its own. Finished steps keep their results, so a failure late in a flow does not repeat early work such as a charge or a mail send.
2. **Event driven triggers.** Functions start when your app sends an event. One event can start several functions, which keeps parts of your system loose and easy to change.
3. **Waits and delays.** A workflow can sleep for minutes, hours, or days, then carry on. It can also wait for a later event, such as a user reply or a payment result.
4. **Retries with control.** Failed steps retry with backoff instead of failing the whole job at once. You still need idempotent steps, because a retry can repeat a side effect if you code it badly.
5. **Concurrency and queues.** Plan limits control how many steps run at once. The Free plan readings show 5 concurrent steps, 3 workers, and a queue of 100,000, which suits small loads.
6. **Runs, traces, and realtime views.** The dashboard shows runs and traces so you can see which step failed. Free readings show 50 realtime items and 24 hours of trace history, so older detail fades fast.

## Use cases

1. **Welcome and onboarding flows.** A signup event starts a flow that sends a welcome mail, waits a day, checks activity, and sends a helpful next step only if needed.
2. **Payment and billing work.** A payment event can update records, send a receipt, and schedule a later reminder. Retries help when a third party API is down for a short time.
3. **File and data processing.** An upload event starts steps that scan, convert, and store a file. Long jobs run outside the web request, so users do not wait on a spinner.
4. **AI agent tasks.** An agent can plan, call tools, wait for results, and resume later. Durable steps help when one tool call fails or takes a long time.
5. **Scheduled reports.** A timer or event can build a daily report, send it to a team, and retry if the data source is slow. Waits make follow up steps simple.
6. **Webhook handling.** Your app records a webhook as an event and returns fast. Inngest then does the slow work in steps, with retries if a later service fails.
7. **Multi step product flows.** Trial expiry, account deletion, and data export flows need waits and checks over days. Inngest keeps that state without a hand built job table.
8. **Fan out work.** One event can start many small functions, such as notifying users or updating search records. Concurrency limits stop a burst from flooding your database.

## Best for

1. **Developers building product workflows.** If your team writes code and needs retries, waits, and step state, Inngest removes a lot of hand built job logic. The SDK model keeps logic in your repo.
2. **AI products with long agent runs.** Agent work often spans many tool calls and long waits. Durable steps and retries fit that shape better than a single request that must finish at once.
3. **Small teams starting free.** The Free plan needs no card and includes 5 seats. It is enough to test real flows, as long as you watch execution use and the pause at quota.
4. **Teams that outgrew simple queues.** A basic queue runs jobs but leaves waits, step state, and flow logic to you. Inngest adds those pieces in one platform, at a price jump worth planning for.

## How to use Inngest

1. **Create an account.** Go to the official site and sign up for the Free plan. No card is required, and you get 5 seats to start with your team.
2. **Add the SDK to your app.** Install the open source SDK in your project and connect it with your keys. Keep keys in secure config, never in public code.
3. **Write a function with steps.** Define a function that runs on an event. Split the work into clear steps, such as load data, call an API, and save the result.
4. **Send a test event.** Trigger the event from a test setting and watch the run in the dashboard. Check each step result and trace before you trust it with real users.
5. **Add retries, waits, and alerts.** Set sensible retry behaviour, add waits where the flow needs them, and watch quota use. Test a failure on purpose so you see the retry path work.

## How to get the best results

1. **Count steps before you count workflows.** Step math means one workflow uses many executions. A flow with ten steps that runs 10,000 times uses far more than the run count suggests.
2. **Make every side effect idempotent.** Steps that charge, send, or write should be safe to repeat. Use unique keys in your database so a retry cannot charge a user twice.
3. **Keep steps small and clear.** One job per step makes retries cheap and traces easy to read. A giant step that does everything is hard to retry and hard to debug.
4. **Plan for the free pause.** Free work pauses at quota with no overage charge. That protects your wallet, but it can stop production work, so set alerts well before the limit.
5. **Check licence and plan terms early.** If you want to self host, read the current licence terms first. Also confirm trace history and concurrency on your plan before you depend on them.

## Prompts to try

Inngest runs your code, so it is not a chatbot. These prompts work in your AI assistant while you design flows. Remove keys, secrets, and user data first.

1. **Design a workflow.** "Design an Inngest style workflow for [task]. List the event, each step, waits, retries, and where idempotency keys are needed." Good before you write code.
2. **Estimate execution use.** "My workflow has [number] steps and runs [number] times a month. Estimate monthly executions and say which plan size that needs." Good for honest budgeting.
3. **Review retry safety.** "Review this step plan for retry risks. Flag any step that could charge, send, or write twice, and suggest a fix: [paste plan]." Good before launch.
4. **Compare queue and workflow tools.** "Compare a simple job queue with a durable workflow platform for [use case]. Cover waits, retries, state, cost, and team effort." Good for a clear choice.

## Pros and cons

**Pros:** Durable execution is the core strength, with steps, waits, retries, and event triggers in one model. The Free plan is real, with 50,000 executions a month, 500,000 events, 5 seats, and no card. The open source SDK keeps your logic in your own code. It fits AI agent work and long product flows that a simple queue handles badly.

**Cons:** Step math can surprise you, because one workflow uses many executions. Free work pauses at quota, which can stop production flows. Trace history on Free is short at 24 hours in the readings. The jump to Pro at $99 a month is steep for a small project. It is not a visual no code builder, and it needs code plus idempotency care.

## Pricing

Prices below come from official pricing readings checked on 13 December 2026. Execution use is the number to watch, because each step can count. Estimate your steps per run and runs per month before you pick a plan.

| Plan | Price | What you get |
| --- | --- | --- |
| Free | $0, no card | 50,000 executions a month, 500,000 events, 5 seats, 5 concurrent steps, 3 workers, queue 100,000, realtime 50, trace 24 hours, run maximum 30 days, pauses at quota with no overage |
| Pro | From $99 a month | 1 million executions, then $50 per extra 1 million, 100 concurrent steps in the readings |
| Business | $499 a month | 10 million executions, then $25 per extra 1 million |
| Enterprise | Custom | Custom pricing and terms through sales |

The Free plan protects you from surprise bills because work pauses at quota. The trade off is real. A busy launch day can pause flows that users depend on. Pro removes that ceiling at $99 a month, which is a large jump from free. Business at $499 a month suits high volume teams that use executions in the millions.

Before you commit, run your busiest flow on Free and read the actual execution count. Multiply steps by runs for a normal month and a peak month. That simple math tells you whether free, Pro, or Business fits, and whether a simpler queue would cost less.

## Responsible use

Background workflows often touch payments, mail, and private user data. Keep secrets in secure config, limit dashboard access, and remove access when people leave. Make retries safe so users are not charged or mailed twice. Watch quota use so a pause does not silently stop important work. Test failure paths before launch, not after users find them.

## Inngest vs alternatives

**n8n** is a workflow automation tool with a visual builder. It suits teams that want to connect apps with less code. Inngest suits developers who want durable steps inside their own product code.

**Pipedream** connects APIs and runs code steps for integrations. It fits glue work between services. Inngest focuses on durable product workflows, waits, and retries inside your app.

**Activepieces** is an automation builder with a visual flow style. It suits operations teams building app to app flows. Inngest is code first and built for developers, not visual building.

### Compare at a glance

| Feature | Inngest | n8n | Pipedream | Activepieces |
| --- | --- | --- | --- | --- |
| Free plan | Yes, 50,000 executions a month | Check official site | Check official site | Check official site |
| Paid plans from | $99 a month | Check official site | Check official site | Check official site |
| Best for | Durable jobs and workflows in code | Visual workflow automation | API integrations with code steps | Visual app automation |
| Visual builder | No, code first | Check official site | Check official site | Check official site |
| Durable steps and waits | Yes, core feature | Check official site | Check official site | Check official site |

Rival prices and limits change often. Check the official site for each rival before you compare final costs.

## Watch

No verified video is listed here. For current product tours and setup guides, use the official site at https://www.inngest.com and follow the links from there.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers cover the free plan, paid prices, durable execution, execution counting, quota pauses, open source terms, AI agents, visual building, run length, and idempotency.

## Source

Facts and prices checked on 13 December 2026 against official Inngest pricing readings. Confirm current limits, licence terms, and overage rates on the official site before you rely on them in production. Official site: https://www.inngest.com
