---
id: GLS-0116
title: Monolith
slug: monolith
description: "A monolith is an app built as one single piece. Learn how it works, why it is simple to start with, and when teams decide to split it up."
category: devops-and-cloud
topics: [monolith, framework, deployment]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Monolith
shortDefinition: "An app built as one single piece, with every feature in the same codebase and the same release."
related: [microservice, framework, deployment, api]
faq:
  - q: "Is a monolith a bad design?"
    a: "No. For many apps a monolith is the simplest choice. It is easy to build, test and run, and it only becomes a problem when the app grows very large or many teams work on it."
  - q: "When should a monolith be split?"
    a: "When one part needs to scale alone, when teams block each other, or when a small change forces a full release of the whole app. Until then, the monolith is usually fine."
---

## What it means

A monolith is an app built as one single piece. Every feature lives in the same codebase, shares the same database, and ships in the same release. One command builds it, one command deploys it, and one process runs it.

This is the simplest way to build an app, and for most apps it is the right start. A new developer can read the whole app in one place. Testing is easy, because everything runs together. Finding a bug is easy too, because the code that caused it is nearby.

The trouble starts as the app grows. The codebase gets so large that no one person knows it all. A small change in one corner can break a distant feature. Many teams working on the same code step on each other's changes. And a release takes longer, because the whole app must be tested and shipped at once.

At that point teams often split the monolith into microservices, one job at a time. But many apps never reach that point, and they stay monoliths for years with no harm done.

## Example

A student builds a blog with posts, comments and user accounts in one app. One command deploys the whole blog. It is simple, and for a small blog it stays simple for years.

## Common confusion

People think a monolith means old or bad code. A monolith is simply one codebase that deploys as one unit. Many good products start as monoliths because they are simpler to build and test. It only becomes a problem when the team grows so large that small changes become slow and risky.

## Learn more

To build a single app that holds every feature, take {{link:CRS-0036}}.

## Related terms

- {{link:GLS-0115}}
- {{link:GLS-0036}}
- {{link:GLS-0118}}
- {{link:GLS-0001}}
