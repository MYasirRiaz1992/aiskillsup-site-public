---
id: GLS-0113
title: Load Balancer
slug: load-balancer
description: "A load balancer shares visitors across several servers so none is overloaded. Learn how it works, why sites stay fast, and when a server fails."
category: devops-and-cloud
topics: [load-balancer, cloud, web-server]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Load Balancer
shortDefinition: "A service that shares incoming traffic across several servers so no single server is overloaded."
related: [reverse-proxy, cloud-computing, web-server, microservice]
faq:
  - q: "What happens if one server fails?"
    a: "The load balancer stops sending it traffic and shares the visitors among the healthy servers. Users may not even notice that a server went down."
  - q: "Is a load balancer the same as a reverse proxy?"
    a: "They are close cousins. A load balancer focuses on sharing traffic across servers. A reverse proxy also hides the servers and can cache pages or block bad requests."
---

## What it means

A load balancer is a service that sits in front of several identical servers and shares the incoming visitors between them. No single server takes the whole crowd, so the site stays fast even when traffic jumps.

It works in a simple loop. A visitor arrives, and the load balancer picks a server for that visitor, often the next one in turn, or the one with the least work right now. The next visitor goes to another server, and so on. Each server handles a fair share.

The load balancer also checks health. It asks each server, now and then, whether it is still alive. A server that stops answering is taken out of the list, and its visitors go to the healthy ones. When the sick server recovers, it joins the list again.

Load balancers are what make big sites survive busy days. One server can only do so much. Ten servers behind a load balancer can do ten times the work, and the site can keep growing by adding more servers.

## Example

A news site publishes a big story and traffic jumps ten times in an hour. The load balancer shares the readers across five identical servers. Each server handles a fair share, so the pages stay fast and nobody sees an error.

## Common confusion

People mix a load balancer up with a reverse proxy. A reverse proxy sits in front of servers and forwards requests, often to one server. A load balancer spreads requests across many servers, so no single server gets overloaded. Many load balancers also act as reverse proxies, which is why the two get confused.

## Learn more

To learn how traffic reaches a website, take {{link:CRS-0001}}.

## Related terms

- {{link:GLS-0114}}
- {{link:GLS-0110}}
- {{link:GLS-0010}}
- {{link:GLS-0115}}
