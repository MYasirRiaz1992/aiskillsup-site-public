---
id: GLS-0115
title: Microservice
slug: microservice
description: "A microservice is one small service that does one job well. Learn how apps are split into microservices, how they talk, and when the split is worth it."
category: devops-and-cloud
topics: [microservice, api, container]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Microservice
shortDefinition: "One small service that does a single job and talks to other small services to form an app."
related: [monolith, api, container, deployment]
faq:
  - q: "How small should a microservice be?"
    a: "There is no fixed size. A good rule is one job, owned by one small team, that can be changed and shipped on its own without touching the rest of the app."
  - q: "Do microservices make apps faster?"
    a: "Not by themselves. They let teams work and release on their own, and let each part scale alone. They also add work, because the parts must find and trust each other."
---

## What it means

A microservice is one small service that does a single job well. Instead of one big app that does everything, the app is split into many small services. Each service has its own code, its own data, and its own release cycle. Together they form the whole app.

The services talk to each other over the network, usually through APIs. A search service asks the product service for items. The cart service asks the payment service to charge a card. Each service only knows what it needs from the others.

This split has clear wins. A team can fix and ship one service without waiting for the rest. One busy service can scale up on its own. And a crash in one service does not have to take the whole app down.

It also has costs. The parts must find each other, trust each other, and handle slow or failed calls. Testing the whole app is harder, because the parts run apart. For that reason, small apps are often simpler as one piece, and teams split them only when the app grows.

## Example

An online shop splits into services for search, cart, payments and delivery. The payments team can fix a bug and ship it without waiting for the search team, and the shop keeps running while they work.

## Common confusion

People mix microservices up with simply having many small apps. Small size is not the point. A microservice owns its own data and one clear job, and it can change and deploy on its own. Small apps that share one database and must deploy together are still a monolith, just split into pieces.

## Learn more

To learn how services talk to each other through APIs, take {{link:CRS-0037}}.

## Related terms

- {{link:GLS-0116}}
- {{link:GLS-0001}}
- {{link:GLS-0107}}
- {{link:GLS-0118}}
