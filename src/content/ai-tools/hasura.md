---
id: AIT-2265
title: Hasura
slug: hasura
description: "Hasura DDN turns databases, APIs and code into one GraphQL API with authorization and observability. Free plan, paid from $5 per active model."
category: ai-coding-tools
subcategory: GraphQL API Platforms
topics: [graphql, api, database, backend, supergraph]
entities: [hasura, hasura-ddn, graphql]
priority: P2
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: "Is Hasura free?"
    a: "Yes. Hasura DDN has a free plan at $0 with unlimited models, one supergraph, one developer, 15 minutes of observability and unlimited API requests."
  - q: "How much does Hasura DDN cost?"
    a: "Base starts from $5 per active model each month. Advanced starts from $30 per active model each month. Private DDN is priced by quote."
  - q: "What is an active model in Hasura pricing?"
    a: "Hasura counts a model as active when it is accessed more than 1,000 times in a month. Cost therefore grows with active models, not with total traffic alone."
  - q: "What does Hasura DDN do?"
    a: "Hasura DDN is a supergraph data access layer. It connects databases, APIs and code as models and commands, then serves them through one GraphQL API."
  - q: "Is Hasura an AI tool?"
    a: "Not at its core. Hasura DDN is a data access and GraphQL platform. PromptQL is a separate AI analyst product from Hasura, so check which product you need."
  - q: "Does Hasura replace my database?"
    a: "No. You still own your database design, your data quality, your permissions logic and your query performance. Hasura sits above your sources and serves access to them."
  - q: "What is included in the Hasura free plan?"
    a: "The free plan includes unlimited models, one supergraph, one developer, 15 minutes of observability and unlimited API requests. It suits learning and small trials."
  - q: "What does Hasura Base add?"
    a: "Base adds unlimited developers, 30 days of observability and a schema registry with schema diff, from $5 per active model each month."
  - q: "What does Hasura Advanced add?"
    a: "Advanced adds federated collaboration across teams and repositories, CI/CD support and team access controls, from $30 per active model each month."
  - q: "How do Hasura alternatives compare on price?"
    a: "Supabase, Firebase and Appwrite price in different ways, so compare your own usage on each official site. Check official site before you choose or pay."
vendor: Hasura
officialUrl: https://hasura.io
pricing:
  free: true
  from: 5
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-13
alternatives: [supabase, firebase, appwrite]
kind: tool
---

## Summary

Hasura DDN is a supergraph data access layer for developers. It connects databases, APIs and code, then serves them through one GraphQL API with authorization, observability and CI/CD support. The free plan costs $0 and allows unlimited models and unlimited API requests. Paid plans start from $5 per active model each month. Hasura is not an AI tool at its core. Its value is clean and controlled data access for apps, internal tools and services. You still design your database and permissions yourself.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Connects databases, APIs and code as models and commands, served through GraphQL |
| Vendor | Hasura |
| Free plan | Yes, $0, unlimited models, one supergraph, one developer, unlimited API requests |
| Paid plans from | $5 per active model each month on Base |
| Advanced from | $30 per active model each month |
| Observability | 15 minutes on Free, 30 days on Base |
| Platforms | Web |
| Official site | https://hasura.io |
| Facts checked on | 13 December 2026 |

## What is Hasura?

Hasura DDN helps a team put one clear API in front of many data sources. A database table can become a model. An existing API or a piece of your own code can become a model or a command. Clients then ask for data through GraphQL, using one schema instead of many separate endpoints. That single view is the supergraph.

This matters when an app needs data from more than one place. Without a layer like this, each frontend or service may call each source in its own way. Rules then get copied in many places, and small changes become risky. With Hasura, the team defines access in one place. Authorization decides who can see or change each part of the data. Observability shows what ran, how long it took and where a request failed. CI/CD support helps teams review and release schema changes in a controlled way.

Hasura is honest about what it is not. It is not a database, and it does not design your data for you. It is also not an AI product at its core. PromptQL is a separate AI analyst product from Hasura. Legacy Hasura v2 is also separate from DDN, so read the DDN pages when you compare plans and features. If your team already knows GraphQL, Hasura can save a large amount of API work. If your team is new to GraphQL, plan time to learn the query language, schema design and permission model.

## Features

1. **Supergraph data access.** Connect databases, APIs and code into one supergraph. Clients use one GraphQL schema instead of learning a new interface for every source.
2. **Models and commands.** Data sources are exposed as models, and actions from APIs or code are exposed as commands. This gives reads and writes a clear and consistent shape.
3. **Authorization.** Control who can access each model and field. Put access rules near the data layer, so every client follows the same rules.
4. **Observability.** Trace requests and inspect failures and slow paths. Free keeps 15 minutes of observability, while Base keeps 30 days.
5. **Schema registry and diff.** Base adds a schema registry and schema diff. Teams can see what changed in the schema before a release reaches users.
6. **CI/CD and collaboration.** Advanced supports federated collaboration across teams and repositories, with team access controls. Separate teams can own separate parts of one supergraph.

## Use cases

1. **One API for an app.** A product team connects its main database and two internal services, then gives web and mobile clients one GraphQL endpoint.
2. **Internal tools.** An operations team builds dashboards over customer, order and support data without writing a new backend for each screen.
3. **Joining old and new systems.** A company keeps its older database in place and exposes it beside a newer API, so migration can happen in small steps.
4. **Controlled partner access.** A platform team shares selected models with partners and uses authorization to hide fields that partners must not see.
5. **Team owned data domains.** Each team owns its models in its own repository. Advanced collaboration brings those parts together in one supergraph.
6. **Faster frontend work.** Frontend developers query exactly the fields a screen needs. They wait less on backend changes for each new view.
7. **Audit friendly access.** A regulated team uses observability and access controls to see who queried what and to prove that rules were applied.
8. **Data for AI features.** An app team serves clean and permission checked data to its own AI features through GraphQL, while keeping the source systems unchanged.

## Best for

1. **Backend and platform teams.** Teams that serve many clients from many sources gain one schema, one permission model and one place to trace requests.
2. **Products with several data sources.** If your app reads from a database plus other APIs and services, the supergraph model fits better than a single database tool.
3. **Teams that already use GraphQL.** Existing GraphQL skills transfer directly. Schema design and query habits still matter, but the platform removes much plumbing work.
4. **Growing organisations.** Advanced suits several teams and repositories that need shared access rules, review and controlled releases across one API.

## How to use Hasura

1. **Start on the free plan.** Open the official site, create a project and note the limits. Free allows one supergraph and one developer, so treat it as a learning space.
2. **Connect one source first.** Add one database or API and expose a small set of models. A narrow first slice is easier to check than a full company schema.
3. **Define authorization early.** Decide which roles can read or change each model and field. Test with a low privilege role before you invite real users.
4. **Query through GraphQL.** Ask for only the fields your client needs. Check the response shape, error handling and speed with realistic data volumes.
5. **Add release discipline.** Move to Base or Advanced when you need more developers, longer observability, schema diff or multi team collaboration. Review schema changes before release.

## How to get the best results

1. **Design the database first.** Clear tables, keys and indexes still decide performance. Hasura cannot fix a poor data model, so do that work before you scale queries.
2. **Keep models small and clear.** Name models for the business idea they represent. Avoid exposing every table and field just because the connector can see them.
3. **Test permissions like a product feature.** Write tests for each role, including roles that should be denied. A permission mistake can expose data to every client at once.
4. **Watch active models, not only traffic.** Pricing follows active models, where active means accessed more than 1,000 times in a month. Review which models cross that line.
5. **Use observability before users complain.** Check traces for slow models and failed commands. Fix the source query or index, then confirm the trace improves.

## Prompts to try

Hasura DDN is not a chatbot, so these prompts are for your own AI coding assistant while you design with Hasura. Replace the bracketed parts with your details.

1. **Plan a first supergraph.** "I have [database] and [API]. Propose five Hasura DDN models, their key fields and which roles should read each one." Good for a first design pass.
2. **Review permissions.** "Here is my role list: [roles]. For each model, list what each role may read, create, update or delete, and flag risky grants." Good for finding over open access.
3. **Write a GraphQL query.** "Write a GraphQL query that returns [fields] for [screen], with pagination and error handling notes." Good for frontend work against the schema.
4. **Estimate active model cost.** "My models are [list] with monthly access counts [counts]. Mark each model active if it passes 1,000 accesses, then estimate Base cost at $5 per active model." Good for budget checks.

## Pros and cons

**Pros:** one GraphQL API over databases, APIs and code. Authorization and observability sit in the data layer, where every client benefits. The free plan allows unlimited models and unlimited API requests, so learning costs nothing. Pricing by active model can suit heavy traffic on a small number of models. Schema registry, diff and CI/CD support help larger teams release with care.

**Cons:** Hasura is not an AI tool at its core, so do not buy it for AI features. The free plan allows one developer and only 15 minutes of observability, which feels like a trial for real team work. Cost grows as more models become active, even if each model is simple. You still own database design, permissions and performance. GraphQL also has a learning curve for teams used to plain REST endpoints.

## Pricing

Prices below were checked on 13 December 2026 from official pricing readings. Hasura DDN pricing follows active models. A model is active when it is accessed more than 1,000 times in a month. That means cost scales with the number of busy models, not directly with total API traffic.

Free costs $0. It includes unlimited models, one supergraph, one developer, 15 minutes of observability and unlimited API requests. Base starts from $5 per active model each month. It adds unlimited developers, 30 days of observability and a schema registry with schema diff. Advanced starts from $30 per active model each month. It adds federated collaboration for multiple teams and repositories, CI/CD support and team access controls. Private DDN is custom priced.

Optional connector hosting is charged by use, at $0.075 per vCPU hour and $0.0075 per GiB hour. Legacy v2 pricing is separate, so do not mix v2 figures with DDN figures when you budget.

| Plan | Price | Main limits and features |
|---|---|---|
| Free | $0 | Unlimited models, 1 supergraph, 1 developer, 15 minutes observability, unlimited API requests |
| Base | From $5 per active model each month | Unlimited developers, 30 days observability, schema registry and diff |
| Advanced | From $30 per active model each month | Federated collaboration, multi team and multi repo CI/CD, team access controls |
| Private DDN | Custom | Private deployment terms by quote |
| Connector hosting | $0.075 per vCPU hour and $0.0075 per GiB hour | Optional usage based hosting charge |

## Responsible use

Treat authorization as a safety control, not as paperwork. Give each role the smallest access it needs, and review grants when teams or data change. Never expose private customer fields to a client just because a screen might need them later. Keep secrets and connection details out of code repositories and screenshots. Check traces for unusual access patterns. If you serve data to AI features, apply the same permission rules to the AI path as to human users, and log what was shared.

## Hasura vs alternatives

**Supabase** is a backend platform built around a Postgres database, with auth, storage and APIs. Choose it when you want the database and backend services in one product. Choose Hasura when your data already lives in several sources and you want one GraphQL layer above them.

**Firebase** is Google's app backend, with its own database, auth and hosting services. Choose it for fast mobile app development inside Google's platform. Choose Hasura when you need to keep your current databases and APIs and unify access through GraphQL.

**Appwrite** is an open source backend platform with database, auth, storage and functions. Choose it when you want a self hosted backend in one package. Choose Hasura when the main problem is controlled data access across systems you already run.

### Compare at a glance

| Feature | Hasura | Supabase | Firebase | Appwrite |
|---|---|---|---|---|
| Main idea | GraphQL supergraph over databases, APIs and code | Postgres backend platform | Google app backend platform | Open source backend platform |
| Free plan | Yes | Check official site | Check official site | Check official site |
| Paid plans from | $5 per active model each month | Check official site | Check official site | Check official site |
| Best for | One API over many existing sources | New apps on Postgres | Mobile apps on Google services | Self hosted backend needs |
| You still own | Database design, permissions and performance | Database design and app logic | Data model and platform choices | Hosting, updates and app logic |

Prices checked 13 December 2026 for Hasura. Rival prices change often, so check official site before you pay.

## Watch: Hasura in action

No verified video is listed on this page. For product tours, documentation and current plan details, use the official site: [Hasura official site](https://hasura.io).

## Frequently asked questions

Ten questions and answers are held in the frontmatter of this page and rendered by the template. They cover the free plan, active model pricing, Base and Advanced features, whether Hasura is an AI tool, and how alternatives compare.

## Source

Facts and prices checked 13 December 2026 against official Hasura DDN pricing readings. Check again on the official site before publishing or paying: https://hasura.io
