---
id: GLS-0007
title: CDN
slug: cdn
description: "A CDN is a network of servers around the world that stores copies of a site's files close to each visitor, so pages load faster. Learn how it works."
category: web
topics: [cdn, web, performance]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: CDN
shortDefinition: "A network of servers around the world that stores copies of a site's files close to each visitor, so pages load faster."
related: [hosting, web-server, static-site, dns]
faq:
  - q: "Does a CDN change my website?"
    a: "No. Your site stays the same. The CDN only stores copies of its files and serves them from the nearest server."
  - q: "Do small sites need a CDN?"
    a: "Not always. A small site with visitors in one country loads fine from one server. A CDN helps most when visitors are spread across the world."
---

## What it means

CDN stands for Content Delivery Network. It is a network of servers placed in many cities around the world. Each server stores copies of a website's files, such as pictures, styles and scripts, so a visitor gets them from the nearest server instead of from the one far away.

Distance matters on the web. A file that travels across the world takes longer to arrive than one that travels across town. A CDN cuts that trip short. It also takes load off the main server, because the CDN servers answer most of the requests.

When a file on the site changes, the CDN updates its copies. Until then it may serve the old copy for a short time. Big sites use a CDN for almost every file, and many small sites use one too, because it makes pages load faster for everyone.

## Example

A blog is hosted in the United States, but half its readers are in Pakistan. With a CDN, the pictures and styles are stored on a server in Asia too. A reader in Karachi loads them from the nearby server, and the page opens in seconds instead of waiting for files from the United States.

## Common confusion

People mix up a CDN with hosting. A CDN does not hold your main site. It keeps copies of your files on servers around the world so visitors load them from a nearby server.

## Learn more

To see how the web delivers pages quickly around the world, take {{link:CRS-0001}}.

## Related terms

- {{link:GLS-0006}}
- {{link:GLS-0010}}
- {{link:GLS-0018}}
- {{link:GLS-0004}}
