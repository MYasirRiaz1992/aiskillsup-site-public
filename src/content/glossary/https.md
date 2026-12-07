---
id: GLS-0003
title: HTTPS
slug: https
description: "HTTPS is HTTP with encryption, so the data between your browser and a website stays private. Learn how the padlock works and why every site should use it."
category: web
topics: [https, web, security]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: HTTPS
shortDefinition: "HTTP with encryption, so the data between a browser and a server cannot be read or changed on the way."
related: [http, ssl-certificate, url, api]
faq:
  - q: "How do I know a site uses HTTPS?"
    a: "Look at the address bar. The address starts with https and most browsers show a padlock icon next to it."
  - q: "Is HTTPS slower than HTTP?"
    a: "It is a little slower to start, because the browser and server first agree on the encryption. In practice the difference is too small to notice."
---

## What it means

HTTPS stands for Hypertext Transfer Protocol Secure. It is HTTP with a layer of encryption added. Everything the browser and the server send to each other is scrambled, so nobody in the middle can read it or change it.

HTTPS needs an SSL certificate on the server. When you open a site, the browser checks the certificate to make sure the site is really who it says it is. Then the browser and the server agree on a secret key and use it to lock every message they exchange.

Most browsers now warn you about sites that still use plain HTTP, and search engines rank HTTPS sites higher. Any site that asks for a password, a payment or personal details must use HTTPS. Today HTTPS is the normal way to load a website, and plain HTTP is the exception.

## Example

You open your bank's website and the address starts with https, with a padlock in the address bar. You type your password, and it travels to the bank scrambled by encryption. Even if someone watches the network, they see only scrambled data and cannot read your password.

## Common confusion

People mix up HTTPS with a different protocol. HTTPS is HTTP with encryption added, not a new set of rules. The S only means the data is hidden from anyone watching the connection.

## Learn more

To see how the web keeps your data safe, take {{link:CRS-0001}}.

## Related terms

- {{link:GLS-0002}}
- {{link:GLS-0008}}
- {{link:GLS-0005}}
- {{link:GLS-0001}}
