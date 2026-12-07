---
id: GLS-0002
title: HTTP
slug: http
description: "HTTP is the set of rules that lets a browser ask a web server for a page. Learn how a request works, what a response holds, and why HTTPS replaced it."
category: web
topics: [http, web, internet]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: HTTP
shortDefinition: "The set of rules a browser and a web server use to ask for and send web pages."
related: [https, url, web-server, api]
faq:
  - q: "Is HTTP still used today?"
    a: "Yes, but most sites now use HTTPS, which is HTTP with encryption added on top."
  - q: "What is an HTTP request?"
    a: "A message a browser sends to a server asking for a page, a picture or another file."
---

## What it means

HTTP stands for Hypertext Transfer Protocol. It is the set of rules that a browser and a web server follow when they talk to each other. Every time you open a web page, your browser uses HTTP to ask the server for that page, and the server uses HTTP to send it back.

The exchange has two parts. The browser sends a request that names the page it wants, and the server sends a response that holds the page plus a status code. A code of 200 means the page was found. A code of 404 means it was not found. A code of 500 means the server had a problem.

HTTP on its own does not hide the data it sends. Anyone on the same network could read it. That is why most sites moved to HTTPS, which is the same set of rules with encryption added. HTTP is still the base of the web, and every web address starts with it.

## Example

You type aiskillsup.blogspot.com into your browser. The browser sends an HTTP request to the server asking for the home page. The server answers with the page and a 200 code, and the browser shows the page. If you typed a page that does not exist, the server would answer with a 404 code and a not found page.

## Common confusion

People mix up HTTP with the web itself. HTTP is only the set of rules for moving pages between a browser and a server. The web is the whole system of linked pages, browsers, servers and addresses that uses those rules.

## Learn more

To see how the web moves pages from a server to your screen, take {{link:CRS-0001}}.

## Related terms

- {{link:GLS-0003}}
- {{link:GLS-0005}}
- {{link:GLS-0010}}
- {{link:GLS-0001}}
