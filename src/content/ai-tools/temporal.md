---
id: AIT-1148
title: Temporal
slug: temporal
description: "Temporal is a durable execution platform that keeps application workflows and AI agents running through crashes, restarts and long waits."
category: ai-industry-tools
subcategory: Workflow Orchestration
topics: [durable-execution, workflow-orchestration, ai-agents]
entities: [temporal, temporal-technologies]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "What is Temporal?"
    a: "Temporal is a durable execution platform. Developers write Workflows and Activities in ordinary code, and the Temporal Service persists execution state and the full Event History."
  - q: "Is Temporal free?"
    a: "Yes. The open source core is MIT licensed and free to self host. Temporal Cloud is a managed service billed on Actions and stored events."
  - q: "How much does Temporal Cloud cost?"
    a: "Cloud pricing readings in December 2026 showed pay as you go pricing with no base fee and Actions at $50 per million for the first 5M. Confirm current prices on the official pricing page."
  - q: "Which languages does Temporal support?"
    a: "Official material lists SDKs for Python, Go, TypeScript, Java, .NET, Ruby and PHP, with Rust in public preview."
  - q: "What happens when a Temporal Worker crashes?"
    a: "The application can resume where it left off because execution state and Event History are persisted by the Temporal Service."
  - q: "Is Temporal a chatbot?"
    a: "No. Temporal is infrastructure for application workflows and AI agents that must preserve state. It is not a chatbot."
  - q: "Is Temporal a data pipeline scheduler like Apache Airflow?"
    a: "No. Temporal focuses on durable execution of application workflows. Apache Airflow is known for scheduled data pipelines."
  - q: "Where does my Temporal code run?"
    a: "Workers run your code on your infrastructure. The Temporal Service coordinates execution and persists state and Event History."
  - q: "What rules must Temporal Workflows follow?"
    a: "Workflows must follow determinism rules. Work that talks to outside systems belongs in Activities, while Workflow code coordinates the steps."
  - q: "Does Temporal Cloud offer free credits?"
    a: "Pricing readings in December 2026 listed $150 in free credits for 90 days for new accounts. Confirm the current offer on the official pricing page."
vendor: Temporal Technologies
officialUrl: https://temporal.io
pricing:
  free: true
  currency: USD
platforms: [linux, macos, windows, kubernetes]
factsCheckedOn: 2026-12-12
alternatives: [apache-airflow, prefect, dagster]
kind: tool
---

## Summary

Temporal is a durable execution platform from Temporal Technologies. Developers write Workflows and Activities in ordinary code with a Temporal SDK. The Temporal Service persists execution state and the full Event History, so an application can resume where it left off after a process crash, a network failure, a deploy or a restart. The open source core is MIT licensed and free to self host. Temporal Cloud is the managed option and is billed on Actions and stored events.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Durable execution for application workflows and AI agents |
| Vendor | Temporal Technologies |
| Free option | Yes, open source core under the MIT licence |
| Paid option | Temporal Cloud, billed on Actions and stored events |
| SDKs | Python, Go, TypeScript, Java, .NET, Ruby, PHP, and Rust in public preview |
| Platforms | Linux, macOS, Windows, Kubernetes |
| Official site | https://temporal.io |
| Facts checked on | 12 December 2026 |

## What is Temporal?

Temporal helps developers build applications that keep going when the world around them fails. A Workflow describes the steps of a process in code. Activities carry out pieces of work, such as calling another service, charging a card or sending a message. Workers run your code on your infrastructure, while the Temporal Service persists execution state and the full Event History.

That stored history is the heart of the product. If a Worker crashes, the network drops, or you deploy and restart your services, the application can resume where it left off with Workflow state preserved. Timers, signals, task queues and retries are built in.

State this plainly: Temporal is durable execution infrastructure for application workflows and AI agents that must preserve state. It is not a chatbot, and it is not a data pipeline scheduler like Apache Airflow. It also asks something of developers in return. Workflows must follow determinism rules, which means Workflow code must behave in a predictable way when its history is replayed. Calls to outside systems belong in Activities, not scattered through Workflow code.

## Features

1. **Durable execution.** Execution state and the full Event History are persisted by the Temporal Service. Applications resume where they left off after crashes, network failures, deploys and restarts.
2. **Workflows and Activities in ordinary code.** Developers describe a process as a Workflow and put units of work in Activities, using a Temporal SDK in a language the team already knows.
3. **Workers on your infrastructure.** Workers run your code where you choose to run it. The service coordinates execution, and task queues route work to the right Workers.
4. **Signals and timers.** A Workflow can wait for a signal from outside, such as an approval, and can wait on a timer for minutes, days or longer without holding a process open.
5. **Retries built in.** Failed Activities can be retried by the platform instead of by hand written loops in every service. Teams still decide how many attempts make sense.
6. **Open source core and managed Cloud.** The MIT licensed core is free to self host. Temporal Cloud removes the need to run the service yourself and bills on Actions and stored events.

## Use cases

1. **Order processing.** An order moves through payment, stock checks, packing and shipping over hours or days. Each step survives restarts, and the order state is never lost in memory.
2. **Payment flows.** A checkout that waits on a bank or a customer can pause and resume safely instead of failing when a server restarts.
3. **AI agents that must preserve state.** An agent that plans, calls tools, waits for a person and then continues can keep its place through crashes and deploys.
4. **Approval processes.** A request waits for a manager signal, sends reminders on a timer, and escalates if nobody acts. The wait costs no running process.
5. **Subscription billing.** Renewals, retries after a failed charge, grace periods and cancellation steps run as one durable process per customer.
6. **Provisioning and setup.** Creating accounts and resources across several systems becomes a sequence that can recover from a failure in the middle.
7. **Notification sequences.** Messages that depend on what a user does, or does not do, over days can be timed and signalled inside one Workflow.
8. **Long business processes.** Claims and onboarding journeys with long waits keep a clear Event History of what happened.

## Best for

1. **Backend teams with fragile processes.** Teams that keep rebuilding retry loops and recovery jobs get those concerns handled by the platform.
2. **Builders of AI agents.** Agents that call tools, wait for people and run for a long time need state that survives a crash.
3. **Platform teams.** A shared way to run durable processes across services is easier to support than a different home made approach in every team.
4. **Teams with approvals and payments.** Processes where money, consent or a human decision sits in the middle benefit from waits, signals and a full Event History.

## How to use Temporal

1. **Choose an SDK.** Pick the SDK for your language from Python, Go, TypeScript, Java, .NET, Ruby or PHP. Rust was in public preview in official material checked in December 2026.
2. **Model the process.** Write the Workflow as the coordinator of the steps. Put calls to outside systems, databases and APIs into Activities.
3. **Decide where the service runs.** Self host the open source core, or use Temporal Cloud and let the managed service persist state and Event History for you.
4. **Run your Workers.** Deploy Workers on your infrastructure and connect them to task queues so Activities and Workflows have somewhere to run.
5. **Start a Workflow and test failure.** Kill a Worker or restart a service in the middle, and confirm the Workflow resumes where it left off.

## How to get the best results

1. **Respect determinism rules.** Keep Workflow code predictable. Anything that can return a different answer on replay, such as a network call or a random value, belongs in an Activity.
2. **Make Activities safe to retry.** Retries are built in, so an Activity may run more than once. Design each Activity so a second run does not charge a customer twice or send a message twice.
3. **Use signals and timers instead of polling.** Let a Workflow wait for an approval signal or a timer. Polling loops waste resources and add code you must maintain.
4. **Test crashes and deploys early.** Kill Workers, restart services and deploy during a running Workflow in a test environment. Recovery should be proven, not assumed.
5. **Watch Actions and storage.** On Temporal Cloud, cost follows Actions and stored events. Review design and retention before volume grows.

## Prompts to try

Temporal is infrastructure, not a chatbot, so use these prompts with a coding assistant while you design a Workflow. Replace the bracketed parts with your own details.

1. **Model a process.** "Design a Temporal Workflow for [order fulfilment] with steps for [payment, stock check and shipping]. List the Activities, signals and timers, and say what must stay deterministic."
2. **Plan retries.** "For an Activity that calls [payment provider], suggest a retry policy and explain how to make the Activity safe to run more than once."
3. **Review determinism.** "Review this Workflow code for determinism problems: [paste code]. Flag any outside calls, random values or time reads that belong in Activities."
4. **Test recovery.** "Write a test plan that kills a Worker during [checkout] and restarts the service during a deploy. Say what state must survive and how to prove it."

## Pros and cons

**Pros:** state and Event History survive crashes, network failures, deploys and restarts. Workflows are written in ordinary code with SDKs for many languages. Signals, timers, task queues and retries are built in. The open source core is MIT licensed and free to self host, and Workers keep your code on your infrastructure.

**Cons:** determinism rules are a real discipline, and teams must learn them before they write production Workflows. Self hosting means running the service yourself. Temporal Cloud pricing is usage based, so cost needs watching as Actions and stored events grow. It is also the wrong tool for scheduled data pipelines or for a simple job that finishes in seconds.

## Pricing

The open source core is free to self host under the MIT licence. Temporal Cloud is usage based, and pricing readings from the official pricing page in December 2026 showed a pay as you go model with no base fee. Actions cost $50 per million for the first 5M. Active Storage cost $0.042 per GB hour and Retained Storage cost $0.00105 per GB hour. Developer support cost 10 percent of usage. New accounts received $150 in free credits for 90 days. Business cost the greater of $500 a month or 10 percent of usage and included 2.5M Actions.

Older material listed an Essentials plan at $100 a month, so the pricing model has changed in readings over time. Confirm current prices on the official pricing page before you commit a budget.

## Responsible use

Event History persists, so think about what your Workflows store. Keep secrets and sensitive personal data out of Workflow inputs where you can, and control who can view execution history. For payments, account changes or messages to customers, keep a human approval step where the risk demands it. Test failure paths carefully, because a retry can do harm if an Activity was not designed to run twice. Make sure your team can stop a mistaken process quickly.

## Temporal vs alternatives

**Apache Airflow** is the name many teams know for scheduled data pipelines. Temporal is a different shape of tool. It runs application workflows and AI agents that must preserve state through crashes, waits and restarts, rather than scheduling batches of data work.

**Prefect** is another orchestration option teams compare when work is organised around flows and tasks. If the problem is a durable application process with signals, timers and recovery, Temporal is the closer fit.

**Dagster** is often compared when data assets and pipelines are the centre of the work. Temporal starts from the application process instead.

### Compare at a glance

| Feature | Temporal | Apache Airflow | Prefect | Dagster |
| --- | --- | --- | --- | --- |
| Main focus | Durable execution of application workflows | Scheduled data pipelines | Workflow orchestration | Data pipeline orchestration |
| Free option | Yes, MIT licensed open source core | Check official site | Check official site | Check official site |
| Paid pricing | Usage based Cloud, see Pricing above | Check official site | Check official site | Check official site |
| Best fit | Processes and agents that must preserve state | Batch data schedules | Flow and task orchestration | Data assets and pipelines |

Rival prices change, so check the official site for Apache Airflow, Prefect and Dagster before you decide.

## Watch: Temporal in action

No verified video is listed here yet. Start with the official site and its documentation and examples at [temporal.io](https://temporal.io), and check the official channels linked from there for current talks and demos.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers on pricing, SDKs, crash recovery and determinism rules.

## Source

Facts and pricing checked 12 December 2026 against official Temporal material at https://temporal.io, including the official pricing page readings noted in the Pricing section. Confirm current prices and SDK status on the official site before you rely on them.
