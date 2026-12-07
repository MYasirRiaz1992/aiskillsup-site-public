---
id: GLS-0018
title: Static Site
slug: static-site
description: "A static site is a website made of fixed files that are sent to the browser as they are, with no server code running for each visit. Learn why it is fast."
category: web
topics: [static-site, web, hosting]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Static Site
shortDefinition: "A website made of fixed files that are sent to the browser as they are, with no server code running for each visit."
related: [ssr, spa, hosting, cdn]
faq:
  - q: "Can a static site have a contact form?"
    a: "Yes, but the form needs a small outside service to take the message, because the site itself cannot run code on the server."
  - q: "Is a static site the same as a plain HTML site?"
    a: "Almost. A static site can be built by hand in HTML, or made by a generator that turns simple text files into pages ahead of time."
---

## What it means

A static site is a website made of fixed files. Each page is a finished HTML file, often with CSS and pictures beside it. When a visitor asks for a page, the server sends the file exactly as it is. No code runs on the server to build the page for that visit.

Static sites are fast because there is nothing to build. They are also safe, because there is no database to break into and no server program to trick. They cost little to host, and a CDN can copy them to servers all over the world.

The trade-off is that nothing changes by itself. A static site cannot show a personal greeting, a shopping cart or live comments without help from an outside service. That is why static sites suit blogs, guides, docs and small business pages, while apps and shops need a back-end.

## Example

A writer keeps a blog as a static site. She writes posts as simple text files, and a generator turns them into HTML pages. When a reader opens a post, the server sends the finished file. The page loads in a blink, and there is no database that can be hacked.

## Common confusion

People mix up a static site with a site that never changes. A static site can change every day when its owner rebuilds it. Static only means the server sends fixed files instead of building the page for each visit.

## Learn more

To see how fixed pages are served on the web, take {{link:CRS-0001}}.

## Related terms

- {{link:GLS-0017}}
- {{link:GLS-0016}}
- {{link:GLS-0006}}
- {{link:GLS-0007}}
