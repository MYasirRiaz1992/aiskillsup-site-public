---
id: GLS-0012
title: Back-End
slug: back-end
description: "The back-end is the part of a website you never see, where the server, the database and the program logic do the work. Learn what it does."
category: web
topics: [back-end, web, server]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Back-End
shortDefinition: "The part of a website you never see, where the server, the database and the program logic do the work."
related: [front-end, web-server, database, api]
faq:
  - q: "What language is used for back-end work?"
    a: "Many languages work. Common choices are JavaScript with Node.js, Python, PHP and Java. The language matters less than the ideas behind it."
  - q: "Can a site work without a back-end?"
    a: "Yes, if it is a static site with fixed pages. But any site that needs logins, orders or saved data needs a back-end to do that work."
---

## What it means

The back-end is the part of a website that you never see. It runs on the server and does the work behind the page: checking passwords, saving orders, reading the database and deciding what to send back to the browser.

The back-end has three parts. The server program takes the request from the browser. The application logic is the code that decides what to do, such as whether a password is right or how much an order costs. The database stores the data, such as users, products and orders.

You never see the back-end, but you feel it. When a page is slow, the back-end may be doing heavy work. When a site says your password is wrong, the back-end checked it. A good back-end is fast, keeps data safe, and gives the front-end exactly the data it needs.

## Example

You sign in to a music app. The front-end sends your name and password to the back-end. The back-end checks them against the database, finds your playlists, and sends them back. The front-end then shows your music. All the checking and finding happened in the back-end.

## Common confusion

People mix up back-end with the database. The database only stores the data. The back-end is all the code on the server that reads, changes and protects that data.

## Learn more

To learn how the hidden half of a website works, take {{link:CRS-0035}}.

## Related terms

- {{link:GLS-0011}}
- {{link:GLS-0010}}
- {{link:GLS-0054}}
- {{link:GLS-0001}}
