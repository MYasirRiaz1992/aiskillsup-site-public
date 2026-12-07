---
id: GLS-0008
title: SSL Certificate
slug: ssl-certificate
description: "An SSL certificate is a small file a website installs to prove it owns its domain name and to turn on HTTPS. Learn how it works and why browsers check it."
category: web
topics: [ssl-certificate, web, security]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: SSL Certificate
shortDefinition: "A small file a website installs to prove it owns its domain name and to turn on HTTPS encryption."
related: [https, http, cookie, encryption]
faq:
  - q: "Does an SSL certificate cost money?"
    a: "It can be free. Many hosts give a free certificate, and the free service Let's Encrypt issues them to anyone. Paid certificates add checks on the company behind the site."
  - q: "What happens when a certificate expires?"
    a: "The browser warns visitors that the site is not safe, and many people leave. A site owner must renew the certificate before it runs out."
---

## What it means

An SSL certificate is a small file that a website installs on its server. It does two jobs. It proves that the site really owns its domain name, and it lets the browser and the server lock their messages with encryption. That locked connection is HTTPS.

A certificate is issued by a trusted company called a certificate authority. Before it issues one, the authority checks that the person asking really controls the domain. The certificate holds the domain name, the name of the authority, and the dates when it is valid.

When you open a site, your browser checks the certificate. If the name matches the site and the date is still valid, the browser shows the padlock. If the certificate is missing, expired or made for a different name, the browser warns you that the site may not be safe.

## Example

A small shop installs a free SSL certificate from its host. The next day its address starts with https and shows a padlock. Customers can now type their card details knowing the data travels locked, and the browser no longer warns them that the site is not secure.

## Common confusion

People mix up an SSL certificate with a safety guarantee. The certificate only proves the site is who it says it is and turns on encryption. It does not mean the site is safe or honest.

## Learn more

To see how the web checks that a site is real, take {{link:CRS-0001}}.

## Related terms

- {{link:GLS-0003}}
- {{link:GLS-0002}}
- {{link:GLS-0009}}
- {{link:GLS-0120}}
