---
id: GLS-0105
title: DevOps
slug: devops
description: "DevOps is a way of working that brings developers and operations together. Learn what DevOps means, how it speeds up releases, and see a simple example."
category: devops-and-cloud
topics: [devops, cloud, deployment]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: DevOps
shortDefinition: "A way of working that brings software developers and operations teams together to release software faster and more safely."
related: [ci-cd, deployment, automation, version-control]
faq:
  - q: "Is DevOps a job title or a tool?"
    a: "DevOps is a way of working, not one tool. Some jobs are called DevOps engineer, but the word covers the whole practice of building, testing and releasing software together."
  - q: "Does DevOps only work for big teams?"
    a: "No. Small teams benefit too. Even one developer can use DevOps habits like automated tests and small, frequent releases."
---

## What it means

DevOps is short for development and operations. In the past, the team that built the software and the team that ran it worked apart. Developers wrote code and passed it over a wall. The operations team then had to install it, watch it and fix it when it broke. Each side blamed the other when things went wrong.

DevOps removes that wall. Both sides share one goal: good software, released often, that stays up. Developers learn how the live system behaves. Operations people help shape how the software is built. They work from the same plan and share the same tools.

Three habits sit at the heart of DevOps. First, automate the boring work: tests, builds and deploys should run by themselves. Second, release in small steps, so each change is easy to check and easy to undo. Third, watch the live system and learn from what it tells you. When something breaks, the whole team fixes it together and writes down what they learned.

Common DevOps tools are Git for version control, pipelines that test and ship code, containers that pack apps, and cloud services that provide servers on demand.

## Example

A small team runs a website. Before DevOps, a developer emails the new files to the person who runs the server. That person uploads them by hand, the site breaks, and nobody knows which file caused it.

With DevOps, the developer pushes the code to Git. A pipeline runs the tests, builds the site and deploys it. The whole team watches the same logs. When a deploy fails, the pipeline stops it before users see it, and the team fixes the code together.

## Common confusion

People mix DevOps up with a job title or a single tool. DevOps is a way of working, not one product. A DevOps engineer is a role that supports the practice, but the practice itself covers how the whole team builds, tests and releases software. Buying a tool does not give you DevOps; changing how the team works does.

## Learn more

To learn the version control that DevOps builds on, take {{link:CRS-0014}}.

## Related terms

- {{link:GLS-0106}}
- {{link:GLS-0118}}
- {{link:GLS-0135}}
- {{link:GLS-0048}}
