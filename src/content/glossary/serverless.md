---
id: GLS-0111
title: Serverless
slug: serverless
description: "Serverless means you write code and the cloud runs it, with no server to manage. Learn how it works, what it costs, and when it is the right choice."
category: devops-and-cloud
topics: [serverless, cloud, cloud-computing]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Serverless
shortDefinition: "A way to run code in the cloud without managing any server yourself."
related: [cloud-computing, microservice, deployment, environment-variable]
faq:
  - q: "Does serverless really have no servers?"
    a: "There are still servers, but you never see or manage them. The cloud provider starts them when your code runs and stops them when it is done."
  - q: "When is serverless a bad choice?"
    a: "It fits short jobs that run now and then, like handling a form. It is a poor fit for jobs that must run all the time or keep a lot of memory."
---

## What it means

Serverless is a way to run code in the cloud without managing any server yourself. You write a small piece of code, called a function, and tell the cloud provider when it should run. The provider starts a server, runs your code, and shuts the server down again. You never patch a machine, never watch disk space, and never pay for idle time.

A serverless function runs when something happens. A form is sent, a file is uploaded, or a timer fires. Each run is short, often a few seconds, and you pay for the time your code actually runs. If nothing happens, you pay nothing. If a thousand forms arrive at once, the provider starts a thousand copies of your function.

There are limits. A function that starts cold can be slow the first time, because the provider must wake it up. Functions also forget everything between runs, so they cannot keep data in memory. Long jobs that run for hours are a poor fit too.

## Example

A contact form on a small site sends an email when someone writes in. Instead of a server running all day for one email now and then, a serverless function wakes up only when the form is sent, sends the email, and goes back to sleep. The site owner pays almost nothing.

## Common confusion

People think serverless means there are no servers at all. Servers still exist, but the cloud provider runs and manages them for you. The name means you never set up, patch or scale a server yourself. You write a function, the provider runs it on demand, and you pay only for the time it runs.

## Related terms

- {{link:GLS-0110}}
- {{link:GLS-0115}}
- {{link:GLS-0118}}
- {{link:GLS-0117}}
