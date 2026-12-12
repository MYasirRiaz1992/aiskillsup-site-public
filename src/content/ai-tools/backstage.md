---
id: AIT-1173
title: Backstage
slug: backstage
description: "Backstage is a free open source framework from Spotify for building internal developer portals with a software catalog and templates."
category: ai-industry-tools
subcategory: Developer Portals
topics: [developer-portal, platform-engineering, catalog]
entities: [backstage, spotify, cncf]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Backstage free?"
    a: "Yes. The framework is open source under Apache 2.0. You pay for hosting and the team that runs it."
  - q: "Who created Backstage?"
    a: "Spotify created it, open sourced it in March 2020, and donated it to the CNCF later that year."
  - q: "Is Backstage a hosted service?"
    a: "The open source project is a framework you deploy. Spotify and other vendors sell commercial hosted or supported versions."
  - q: "What is the software catalog?"
    a: "A central list of services, libraries, websites and models with owners, dependencies and links, fed by metadata in Git."
  - q: "What are Software Templates?"
    a: "Forms that create new services with company standards built in, such as repo setup, CI and docs."
  - q: "What is TechDocs?"
    a: "Documentation written in Markdown beside code and rendered inside Backstage, so docs update with the service."
  - q: "Does Backstage need Kubernetes?"
    a: "No. It has a Kubernetes plugin, but the portal itself is a web app that many teams run in different ways."
  - q: "How many services does it suit?"
    a: "It helps one team manage ten services and makes thousands manageable, in the words of the official site. Small teams may not need it."
  - q: "Can we build our own plugins?"
    a: "Yes. Internal plugins are a core idea, and community plugins cover many common tools."
  - q: "What is the main cost?"
    a: "People time. Adoption, metadata quality, plugin upkeep and upgrades cost more than the licence, which is free."
vendor: Spotify, CNCF project
officialUrl: https://backstage.io/
pricing:
  free: true
  currency: USD
platforms: [web, linux, macos, windows]
factsCheckedOn: 2026-12-12
alternatives: [confluence, jira, grafana]
kind: tool
---

## Summary

Backstage is a free, open source framework for building internal developer portals. Created at Spotify and donated to the CNCF, it gives teams one place to find services, owners, docs and templates. You build and run your own portal, so the licence is free and the engineering time is the real cost.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Developer Portals |
| Vendor | Spotify, CNCF project |
| Free plan | Yes |
| Paid plans | See Pricing section |
| Official site | https://backstage.io/ |
| Facts checked on | 12 December 2026 |

## What is Backstage?

As a company grows, software spreads across repos, clouds and teams. New engineers ask simple questions and get slow answers. Who owns this service. Where are its docs. How do I create a new API the approved way. Backstage answers those questions with a central software catalog fed by metadata files that live with the code.

The catalog lists services, websites, libraries, data and ML models with owners and dependencies. Software Templates let engineers spin up a new service with company best practices built in, such as a repo, CI and docs from one form. TechDocs treats documentation like code, written in Markdown beside the code and rendered inside the portal. Search ties catalog, docs and other sources together.

Backstage is a framework, not a hosted product you simply sign up for. Each organisation scaffolds its own app, adds plugins, connects identity and data sources, and runs it. Spotify also sells a commercial portal built on Backstage, and other vendors host it. The open source project itself is Apache 2.0 and free. It is not an AI chatbot, though teams add AI plugins and assistants inside their portals.

Adoption usually fails for social reasons rather than technical ones. If registering a service feels like extra paperwork with no benefit, teams will skip it and the catalog will rot. The pilot therefore needs visible wins in the first month. Show owners on search results, link runbooks from service pages, make one template genuinely faster than copying an old repo, and publish a short list of orphan services with a friendly fix path. Measure searches, template use and time to find an owner. Share those numbers with engineering leadership. A portal that saves minutes every day earns the metadata effort it asks from teams.

## Features

1. **Software catalog.** One searchable list of services, libraries, websites and models, with owners, dependencies and links.
2. **Software Templates.** Golden path forms that create repos and services with CI, docs and standards already wired.
3. **TechDocs.** Docs as code in Markdown beside the service, rendered and searchable in the portal.
4. **Search platform.** Search catalog, TechDocs and connected sources such as Confluence from one box.
5. **Kubernetes plugin.** See deployments for a service in one aggregated view, designed for service owners rather than cluster admins.
6. **Plugin system.** Add community or internal plugins for CI, monitoring, cost, security and other tools, or build your own.

## Use cases

1. **Find an owner fast.** During an incident, an engineer searches the service name and finds the owning team and runbook links.
2. **Onboard new engineers.** A new hire explores the catalog, reads TechDocs and creates a first service from a template.
3. **Standardise new services.** Templates bake in logging, metrics, security checks and repo settings from day one.
4. **Clean up orphan software.** Catalog reports show services with no owner, stale docs or missing metadata.
5. **Unify tool links.** Dashboards, pipelines and deployment status for one service sit on one page through plugins.
6. **Support platform teams.** Platform engineers publish golden paths instead of answering the same setup questions.
7. **Track dependencies.** Teams see what a service depends on before changing an API.
8. **Make docs findable.** TechDocs search replaces wiki pages that nobody can locate or trust.

## Best for

1. **Growing engineering organisations.** Backstage pays off when service count and team count make tribal knowledge fail.
2. **Platform teams.** Templates and catalog metadata turn standards into self service.
3. **Companies with many tools.** Plugins gather scattered systems into one frontend.
4. **Teams willing to own a product.** A portal needs product management, not only installation.

## How to use Backstage

1. **Scaffold an app.** Use the official create app tooling to generate your Backstage monorepo, then run it locally.
2. **Connect identity.** Wire sign in to your identity provider and decide who can see and edit catalog data.
3. **Register a few services.** Add catalog metadata files to a pilot set of repos and import them. Start with services people ask about most.
4. **Add one template and TechDocs.** Create a golden path for a common service type and publish docs for the pilot services.
5. **Deploy with a real database.** Run the portal on your infrastructure with PostgreSQL, backups, monitoring and an upgrade routine.

## How to get the best results

1. **Start with catalog accuracy.** A portal with wrong owners loses trust fast. Automate metadata where you can and review it like code.
2. **Pick one golden path.** One excellent template beats twenty half finished ones.
3. **Treat it as a product.** Name an owner, gather user feedback, and measure time saved on common tasks.
4. **Be selective with plugins.** Every plugin adds upgrade and security work. Add only what teams will open weekly.
5. **Keep docs beside code.** TechDocs works when updating docs is part of the pull request, not a later chore.

## Prompts to try

These four prompts are ready to paste into an AI assistant. Replace the bracketed parts with your own details.

1. **Plan a pilot.** "Give a six week Backstage pilot plan for 80 engineers and 60 services, with success measures and risks."
2. **Design metadata.** "List the catalog fields a service should have in Backstage, and explain why each field matters during an incident."
3. **Template idea.** "Design a Backstage Software Template for a new Python API, including repo, CI, docs, logging and security checks."
4. **Compare options.** "Compare self hosted Backstage, a hosted Backstage vendor and a wiki for a 200 person engineering org. Cover cost in people time."

Before you commit, write down the owner, the upgrade path, and the exit plan. Who patches this system, who reviews its configuration, and how would the team work if it were unavailable for a day. Those answers matter as much as the feature list. Free software removes licence cost, not responsibility. A small pilot with real workloads, honest metrics and a rollback plan will tell you more than any comparison table, including this one. Keep notes from the pilot and share them with the next team, so adoption spreads through evidence rather than enthusiasm alone.

## Pros and cons

**Pros:** free Apache 2.0 framework, strong catalog, templates and TechDocs model, large plugin ecosystem, CNCF governance, and freedom to shape the portal to your company.

**Cons:** you build, run, secure and upgrade it. Value depends on metadata quality and adoption, and a neglected portal becomes another stale wiki. Commercial hosted options cost money, with no single public starting price verified here.

## Pricing

- **Open source framework, $0 licence.** Apache 2.0. You pay for hosting, databases and the engineers who build and run the portal.

- **Commercial portals and hosting, quote based.** Spotify and other vendors sell supported or hosted Backstage experiences. Confirm current pricing with the vendor.

Because the free project has no paid tier, this page omits a pricing from figure.

Prices and licence terms checked 12 December 2026. Check the official site before you pay, because prices change.

## Responsible use

A developer portal shows ownership, dependencies and links into production systems. Protect it with strong sign in, least privilege plugin credentials and audit logs. Do not put secrets in catalog files or TechDocs. Keep ownership data current, because wrong contacts during an incident are worse than no portal at all.

## Backstage vs alternatives

**Confluence** is a general wiki for pages and decisions. Backstage is structured around software entities, owners and templates, with docs tied to services.

**Jira** tracks work and tickets. Backstage tracks software and how to build it. Teams often link the two.

**Grafana** shows metrics and dashboards. Backstage can link or embed those views per service, but it is not an observability tool itself.

### Compare at a glance

| Feature | Backstage | Confluence | Jira | Grafana |
| --- | --- | --- | --- | --- |
| Free plan | Yes, self hosted | Yes | Yes | Yes |
| Paid plans from | Check official site | Check official site | Check official site | Check official site |
| Best for | Developer portal | Team wiki | Work tracking | Dashboards |
| Software catalog | Yes | No | No | No |
| You run it | Yes | Optional | Optional | Optional |

Check the official site for current rival prices before you pay.

## Watch: Backstage in action

No verified video length could be confirmed, so no video is embedded here. Read the official Backstage site and docs, then scaffold a local app and register three real services before judging fit.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers covering the free plan, pricing, limits and safe use.

## Source

Facts checked 12 December 2026 against the official Backstage site. Re-check docs before building: https://backstage.io/
