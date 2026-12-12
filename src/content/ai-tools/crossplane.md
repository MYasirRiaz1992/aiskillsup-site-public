---
id: AIT-1398
title: Crossplane
slug: crossplane
description: "Crossplane turns Kubernetes into a control plane for cloud and platform resources with declarative APIs. Free and open source."
category: ai-industry-tools
subcategory: Platform Engineering
topics: [kubernetes, control planes, platform engineering]
entities: [crossplane, cncf, upbound]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Crossplane free?"
    a: "Yes. It is open source under the Apache 2.0 licence. You pay for your cluster and the resources it provisions."
  - q: "Is Crossplane an AI tool?"
    a: "No. It is control plane software. Its declarative APIs can be a safer surface for AI agents to act through, but Crossplane itself is not a chatbot."
  - q: "What is a control plane?"
    a: "Software that controls other software. You declare desired state and controllers keep reality matching it, correcting drift."
  - q: "Do I need Kubernetes to use Crossplane?"
    a: "Yes. Crossplane extends Kubernetes, so it runs in a cluster you operate or obtain from a vendor."
  - q: "How is Crossplane different from Terraform?"
    a: "Terraform runs plan and apply from state. Crossplane controllers reconcile continuously inside Kubernetes and expose custom platform APIs."
  - q: "Who created Crossplane?"
    a: "Upbound created it and donated it to the Cloud Native Computing Foundation. It is now a community driven CNCF project."
  - q: "What are compositions?"
    a: "Definitions that bundle managed resources behind a simpler custom API, using a pipeline of functions to build the full resource set from a small request."
  - q: "Can Crossplane manage resources outside Kubernetes?"
    a: "Yes. Providers manage cloud and SaaS resources, and v2 also composes ordinary Kubernetes resources such as Deployments."
  - q: "What does commercial support cost?"
    a: "Vendors such as Upbound sell distributions, managed control planes and support separately. Prices belong to those vendors, so confirm with them."
  - q: "Is Crossplane right for a small team?"
    a: "Often not at first. It pays off when many teams need self service infrastructure with guardrails. Simpler tooling may serve a single application better."
vendor: CNCF
officialUrl: https://www.crossplane.io/
pricing:
  free: true
  currency: USD
platforms: [kubernetes, linux]
factsCheckedOn: 2026-12-12
alternatives: [terraform, pulumi, opentofu]
kind: tool
---

## Summary

Crossplane lets platform teams build control planes on Kubernetes, offering simple declarative APIs that provision and manage cloud and platform resources. Developers request what they need, and controllers keep reality matching the request. Crossplane is free, open source and a CNCF project. Page states plainly that it is infrastructure software, not a generative AI chatbot.

## Key facts

| Fact | Detail |
|---|---|
| What it does | a Kubernetes based control plane framework for platform engineering |
| Vendor | CNCF |
| Free plan | Yes, free open source under Apache 2.0 |
| Paid plans | No paid tier for the project; commercial support from vendors |
| Platforms | kubernetes, linux |
| Official site | https://www.crossplane.io/ |
| Facts checked on | 12 December 2026 |

## What is Crossplane?

Crossplane is a control plane framework for platform engineering. A control plane is software that controls other software: you declare the state you want, and controllers work continuously to make reality match, correcting drift as it appears. Cloud providers run their platforms this way, and Crossplane lets your team do the same.

It builds on Kubernetes. Providers add managed resources that represent external systems, such as a cloud database or bucket, as Kubernetes custom resources. Compositions bundle those resources behind a simpler custom API your platform team designs, so a developer asks for an application database with a few fields instead of learning a cloud console.

The official site frames Crossplane v2 as building control planes for applications, not only infrastructure, with declarative APIs that humans, automation and AI systems can act on safely. That last point matters: a guarded API with policy baked in is a safer surface for an AI agent than raw cloud credentials.

## Features

1. **Custom platform APIs.** Design the exact API your teams consume, with sensible defaults, allowed sizes and policy built in, instead of exposing raw cloud options.
2. **Managed resources.** Providers reconcile external resources such as databases, buckets, queues and clusters, and keep them in the declared state.
3. **Composition functions.** A pipeline of functions turns a simple request into the full set of resources, so platform logic lives in versioned configuration.
4. **Drift correction.** Controllers notice when reality drifts from the declaration and reconcile it back, which is the core control plane promise.
5. **Package manager.** Providers and functions install as packages, so platform capabilities are versioned, shared and upgraded like software.
6. **GitOps friendly.** Requests are Kubernetes objects, so they fit pull request review, GitOps delivery and the tooling teams already run.

## Use cases

1. **Self service databases.** Developers request a database with a size and a backup policy; the platform provisions it in the right cloud account with encryption on.
2. **Standard application environments.** One request creates the namespace, networking, secrets wiring and observability for a new service, the same way every time.
3. **Multi cloud guardrails.** The same API shape works across clouds, with provider differences hidden behind the composition.
4. **Safer AI agent actions.** An agent proposes a change through a declarative API with policy checks, instead of holding broad cloud credentials.
5. **Internal developer platform.** Platform teams publish a catalogue of approved building blocks and evolve them without breaking consumers.
6. **Replacing ticket queues.** Common infrastructure requests stop being tickets and become reviewed, automated declarations.
7. **Policy at the API layer.** Encryption, tagging, region and size limits are enforced where the request is made, not audited after the fact.
8. **Operating platform tasks.** Operations run scheduled or event driven jobs through the same function pipelines, in the v2 line as an alpha feature in December 2026 readings.

## Best for

1. **Platform engineering teams.** Crossplane is built for teams offering internal platforms as products, with APIs and guardrails.
2. **Kubernetes heavy organisations.** It extends the control model and tooling you already operate instead of adding a separate system.
3. **Multi cloud estates.** One API shape across providers reduces the surface developers must learn.
4. **Regulated environments.** Declarative, auditable requests with policy at the API layer suit strict change control.

## How to use Crossplane

1. **Install Crossplane.** Install it into a Kubernetes cluster with the official Helm chart, starting in a non production cluster while you learn the model.
2. **Install a provider.** Add the provider for your cloud or platform and configure credentials with least privilege, scoped to what the control plane may manage.
3. **Define a simple API.** Create a composition that turns a small request, such as a database with a size, into the real resources with your defaults and policy.
4. **Let a developer request it.** Apply a sample request, watch the resources appear, then change the declaration and watch reconciliation follow.
5. **Harden and roll out.** Add review through GitOps, test upgrades of providers and compositions, document the API, and expand the catalogue gradually.

## How to get the best results

1. **Design APIs for consumers.** A good platform API hides cloud detail and exposes choices that matter. If developers need the cloud console anyway, the abstraction failed.
2. **Version compositions carefully.** Consumers depend on your API. Treat changes like product releases, with testing and a migration path.
3. **Scope credentials tightly.** The control plane holds powerful credentials. Limit each provider to the accounts and actions it truly needs.
4. **Plan for drift and deletion.** Decide what happens when someone edits a resource by hand or deletes a request, and test both before production.
5. **Start with one golden path.** One well supported application shape beats ten half finished ones. Expand once the first path is boring and reliable.

## Prompts to try

These four prompts are ready to paste into a separate chatbot where the tool itself has no prompt box, or to use as planning prompts. Replace the bracketed parts with your own details, and never paste secrets.

1. **Design a platform API.** "Design a Crossplane style API for requesting an application database: fields, defaults, policy limits and what stays hidden. Explain the trade offs." This is a planning prompt for a separate chatbot, because Crossplane has no prompt box.
2. **Compare approaches.** "Compare Crossplane, Terraform and Pulumi for a platform team offering self service infrastructure, focusing on drift, state and developer experience." Check claims against official docs.
3. **Draft a composition outline.** "Outline a composition that creates a bucket with encryption, versioning and lifecycle rules from a simple request." Review every field before use.
4. **Plan a migration.** "Plan a migration from ticket based infrastructure requests to a declarative platform API in three phases, with risks." Adapt it to your estate.

## Pros and cons

**Pros:** free and open source, CNCF project, declarative APIs with policy built in, drift correction by controllers, GitOps friendly, safer surface for automation and AI agents.

**Cons:** you operate the control plane and its credentials, the learning curve is real, provider quality varies, and small teams may not need a platform layer at all.

## Pricing

Prices and plan terms checked 12 December 2026. Confirm current terms on the official site before paying.

- **Crossplane.** Free and open source under the Apache 2.0 licence. There is no paid tier for the project itself, so pricing.from is omitted here.
- **Running costs.** You pay for the Kubernetes cluster that hosts Crossplane and for the cloud resources it provisions. Commercial distributions, managed control planes and support are sold separately by Upbound and partners, priced by those vendors.

## Responsible use

A control plane concentrates power. Its credentials can create, change and delete real infrastructure, so scope them tightly, audit who may submit requests, and review compositions like production code. Declarative APIs are also the right place to protect against mistakes by humans and AI agents alike: enforce region, size, encryption and tagging policy at the API, require review for destructive changes, and test deletion behaviour before it matters. Finally, be honest about fit. Crossplane rewards platform investment; a small team with one application may be better served by simpler tooling.

## Crossplane vs alternatives

**Terraform** The widely used infrastructure as code tool with state files and plan and apply runs. Terraform suits project based provisioning; Crossplane suits a continuously reconciling platform API.

**Pulumi** Infrastructure as code in general purpose languages, with a hosted service option. Pulumi is developer friendly; Crossplane is Kubernetes native and controller driven.

**OpenTofu** The open source Terraform fork under the Linux Foundation. It shares the plan and apply model, while Crossplane keeps reconciling after the request lands.

### Compare at a glance

| Feature | Crossplane | Terraform | Pulumi | OpenTofu |
|---|---|---|---|---|
| Free plan | Yes, open source | Check official site | Check official site | Yes, open source |
| Paid plans from | No paid tier for the project | Check official site | Check official site | No licence fee |
| Best for | Platform APIs on Kubernetes | Broad infrastructure provisioning | Code first infrastructure | Open source provisioning |
| Model | Continuous reconciliation | Plan and apply | Plan and apply | Plan and apply |
| Runs on | Kubernetes cluster you operate | CLI and hosted options | CLI and hosted service | CLI |

Prices checked 12 December 2026 where a figure is given. Check the official site before you pay, because prices change.

## Watch: Crossplane in action

No verified video with a confirmed length is listed here, so this page does not invent one. Start from the official site and documentation instead: https://www.crossplane.io/

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers covering the free plan, pricing, what the tool does, limits and safe use.

## Source

Facts checked 12 December 2026 against the official Crossplane site and documentation. The project has no paid tier; commercial vendor pricing is separate: https://www.crossplane.io/
