---
id: GLS-0017
title: SSR
slug: ssr
description: "SSR means building a web page on the server first, so the browser receives a finished page instead of an empty one. Learn why it helps speed and search."
category: web
topics: [ssr, web, performance]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: SSR
shortDefinition: "A way of building a web page on the server first, so the browser receives a finished page instead of an empty one."
related: [spa, dom, static-site, front-end]
faq:
  - q: "Is SSR the same as a static site?"
    a: "No. A static site is built once, ahead of time. With SSR the server builds the page fresh for each visit, so it can show new data."
  - q: "Does SSR make a site slower?"
    a: "The first page arrives faster, because the browser gets a finished page. The server does more work, so a busy site needs a strong server."
---

## What it means

SSR stands for Server-Side Rendering. It means the server builds the web page before it sends it to the browser. The browser receives a finished page with the text already in place, and shows it at once. JavaScript then loads in the background and makes the page interactive.

SSR is the answer to the slow first load of a single page app. In an SPA the browser gets an almost empty page and must run JavaScript to fill it. With SSR the text is already there, so the visitor reads the page sooner, and search engines can read it too.

The cost is server work. The server must build the page for every visit, which takes more power than sending a fixed file. Big sites often mix SSR with caching, so popular pages are built once and reused, while personal pages are built fresh.

## Example

A news site uses SSR. When you open an article, the server builds the page with the headline and the first paragraphs already in it. You start reading at once, while JavaScript loads behind the scenes and adds the comments and the share buttons.

## Common confusion

People mix up server-side rendering with a static site. A static site sends the same fixed files to everyone. SSR builds the page on the server for each visit, so the page can hold fresh data.

## Learn more

To learn how modern frameworks build pages on the server, take {{link:CRS-0034}}.

## Related terms

- {{link:GLS-0016}}
- {{link:GLS-0015}}
- {{link:GLS-0018}}
- {{link:GLS-0011}}
