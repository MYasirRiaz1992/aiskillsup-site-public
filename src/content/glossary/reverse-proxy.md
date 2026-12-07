---
id: GLS-0114
title: Reverse Proxy
slug: reverse-proxy
description: "A reverse proxy sits in front of your servers and handles requests for them. Learn how it hides servers, speeds up pages and blocks bad traffic."
category: devops-and-cloud
topics: [reverse-proxy, web-server, load-balancer]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Reverse Proxy
shortDefinition: "A server that sits in front of your real servers, takes requests from users and passes them on."
related: [load-balancer, web-server, cdn, api]
faq:
  - q: "How is a reverse proxy different from a normal proxy?"
    a: "A normal proxy sits near the user and hides the user. A reverse proxy sits near the server and hides the server. It is the server side version of the same idea."
  - q: "Why add one more step in front of a server?"
    a: "It can cache pages, stop bad requests, handle encryption and share traffic. The real server then does less work and stays safer."
---

## What it means

A reverse proxy is a server that sits in front of your real servers. Users talk to the reverse proxy, and the reverse proxy talks to the real servers for them. The users never see the servers behind it.

It does several useful jobs. It can cache pages, so a popular page is served from memory instead of making the real server build it again. It can handle encryption, so the real servers only see plain traffic. It can block bad requests before they reach the app. And it can send each request to the right service, based on the web address.

Well known reverse proxy tools are Nginx and Apache. Many teams also use a cloud load balancer that does the same job. In each case the idea is the same: one public face, many private servers behind it.

The name is a hint. A normal proxy stands near the user and hides the user from the site. A reverse proxy stands near the server and hides the server from the user. It is the same idea, turned around.

## Example

A shop has one address but three services behind it: the shop, the blog and the help pages. The reverse proxy reads the web address and sends each visitor to the right service. The visitor sees only one site, and never learns how many servers are behind it.

## Common confusion

People mix a reverse proxy up with a forward proxy. A forward proxy sits near the user and fetches pages on the user's behalf. A reverse proxy sits near the servers and receives requests on their behalf. Users never talk to the real servers directly, and the two proxies point in opposite directions.

## Learn more

To learn how web requests travel to a server, take {{link:CRS-0001}}.

## Related terms

- {{link:GLS-0113}}
- {{link:GLS-0010}}
- {{link:GLS-0007}}
- {{link:GLS-0001}}
