---
id: GLS-0112
title: Infrastructure as Code
slug: infrastructure-as-code
description: "Infrastructure as code means writing files that build your servers and networks. Learn how it makes setups repeatable, safe and easy to review."
category: devops-and-cloud
topics: [infrastructure-as-code, devops, cloud]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Infrastructure as Code
shortDefinition: "Writing files that describe servers and networks so they can be built the same way every time."
related: [devops, deployment, version-control, environment-variable]
faq:
  - q: "What tools are used for infrastructure as code?"
    a: "Terraform and AWS CloudFormation are the best known. They read your files and build the servers, networks and databases you described."
  - q: "Why not just click through the cloud console?"
    a: "Clicking works once, but it is hard to repeat and easy to forget. A file can be reviewed, tested, versioned and run again to build the same setup."
---

## What it means

Infrastructure as code means describing your servers, networks and databases in text files, instead of building them by clicking through a cloud console. A tool reads the files and builds exactly what they describe. The files become the recipe for your whole setup.

The idea is simple: treat your infrastructure like software. The files live in version control, so every change has a history. A team member can review a change before it is applied, just like a code review. If a change breaks something, the team can go back to the last good file and rebuild.

This makes setups repeatable. The same files build the same setup in staging and in production, so the two places stop drifting apart. It also makes setups fast to rebuild. If a server dies, the files build a new one in minutes.

The files describe what you want, not how to build it. You write that you need two servers and one database. The tool works out the steps. That is called a desired state, and the tool keeps the real world matched to it.

## Example

A team needs a test copy of their whole setup. Instead of clicking for an hour, they run one command with their infrastructure files, and a matching test setup appears in minutes. When testing is done, one more command removes it all. Nothing is left behind to pay for.

## Common confusion

People mix infrastructure as code up with a script that sets up one server by hand. A setup script runs steps once on one machine, and nobody can tell later what changed. Infrastructure as code keeps the whole setup in versioned files. The same files build the same setup every time, and every change is tracked like code.

## Related terms

- {{link:GLS-0105}}
- {{link:GLS-0118}}
- {{link:GLS-0048}}
- {{link:GLS-0117}}
