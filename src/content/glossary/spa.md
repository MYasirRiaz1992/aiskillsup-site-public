---
id: GLS-0016
title: SPA
slug: spa
description: "An SPA is a website that loads one page and then updates only the part that changes, instead of loading a new page each time. Learn when it helps."
category: web
topics: [spa, web, javascript]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: SPA
shortDefinition: "A website that loads one page and then updates only the part that changes, instead of loading a new page each time."
related: [dom, ssr, front-end, static-site]
faq:
  - q: "Is an SPA faster than a normal site?"
    a: "It feels faster after the first load, because only small parts change. The first load can be slower, because the whole app must load at once."
  - q: "Do search engines read SPAs well?"
    a: "They can struggle, because much of the content appears only after JavaScript runs. Many SPAs use server-side rendering to fix this."
---

## What it means

SPA stands for Single Page Application. It is a website that loads one HTML page and then updates only the part that changes. Clicking a link inside an SPA does not load a whole new page. JavaScript fetches the new data and swaps it into the page.

A normal site asks the server for a full page on every click. An SPA asks the server only for data, usually through an API, and builds the new view in the browser. This makes the site feel like an app on your phone: fast and smooth, with no white flash between pages.

An SPA needs more JavaScript than a normal site, so its first load can be slow. It can also be harder for search engines to read, because the content appears only after the scripts run. That is why many SPAs are built with server-side rendering as well.

## Example

A mail app is an SPA. You open it once, and the inbox loads. When you click a message, the page does not reload. JavaScript fetches the message and shows it in the same page. Clicking back shows the inbox again, all without a full page load.

## Common confusion

People mix up a single page application with a one-page website. A one-page website is a simple page with all its text in one place. An SPA is a full app that loads once and then updates parts of itself without loading new pages.

## Learn more

To learn how to build app-like websites, take {{link:CRS-0034}}.

## Related terms

- {{link:GLS-0015}}
- {{link:GLS-0017}}
- {{link:GLS-0011}}
- {{link:GLS-0018}}
