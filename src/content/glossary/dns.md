---
id: GLS-0004
title: DNS
slug: dns
description: "DNS turns a domain name into the number address of the server that hosts the site. Learn how a lookup works and what happens when it fails."
category: web
topics: [dns, web, internet]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: DNS
shortDefinition: "The system that turns a domain name into the number address of the server that hosts the site."
related: [url, hosting, web-server, cdn]
faq:
  - q: "What happens if DNS fails?"
    a: "The browser cannot find the server, so the page does not load. You usually see an error that says the site cannot be reached."
  - q: "Does DNS store my browsing?"
    a: "DNS servers can see which names you look up. Some people use a private DNS service so their lookups are not logged by their internet provider."
---

## What it means

DNS stands for Domain Name System. It is the phone book of the internet. People remember names such as google.com, but computers talk to each other with number addresses called IP addresses. DNS turns the name you type into the right number address.

When you open a site, your browser asks a DNS server for the address of that name. The DNS server answers with the IP address, and the browser then asks that address for the page. The answer is kept for a short time so the next visit is faster.

DNS is spread across many servers around the world, so no single computer holds all the names. If one DNS server is slow or down, your browser can ask another one. A wrong DNS answer can send you to the wrong site, which is why the system also checks that answers come from a trusted source.

## Example

You type wikipedia.org into your browser. The browser asks a DNS server where wikipedia.org lives, and the answer is an IP address such as 208.80.154.224. The browser then asks that address for the page, and Wikipedia loads.

## Common confusion

People mix up DNS with hosting. DNS only turns a domain name into an address, like a phone book. Hosting is where the website files actually live.

## Learn more

To see how names and addresses work on the web, take {{link:CRS-0001}}.

## Related terms

- {{link:GLS-0005}}
- {{link:GLS-0006}}
- {{link:GLS-0010}}
- {{link:GLS-0007}}
