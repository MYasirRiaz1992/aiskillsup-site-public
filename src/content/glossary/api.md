---
id: GLS-0001
title: API
slug: api
description: "An API is a set of rules that lets two programs talk to each other. Learn what an API does, how it works, and see a simple example."
category: web
topics: [api, web, programming]
entities: []
priority: P1
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
faq:
  - q: "What is an API in simple words?"
    a: "An API is a set of rules that lets one program use the features of another program, without knowing how the other program works inside."
  - q: "How is an API different from an SDK?"
    a: "An API is the set of rules for talking to a service, while an SDK is a ready made toolkit with code and tools that helps you use that API faster."
term: API
shortDefinition: A set of rules that lets one program use the features of another program.
related: [http, https, sdk]
---

## What it means

API stands for Application Programming Interface. It is a set of rules that lets one program ask another program for data or for a job to be done, without knowing how the other program works inside.

Think of it like a menu in a restaurant. You read the menu, you order, and the kitchen makes the food. You do not need to go into the kitchen. In the same way, your app sends a request to an API, and the API sends back the answer.

APIs are everywhere. When a weather app shows the forecast, it asks a weather API. When a website lets you sign in with Google, it uses the Google API. When a shop takes a card payment, it uses a payment API.

## Example

A student builds a small web page that shows the time in another city. Instead of building a clock service, the page asks a time API for the current time in that city. The API answers with the time, and the page shows it. The student wrote only a few lines of code, and the API did the hard part.

## Common confusion

People mix up an API with an SDK. An API is only the set of rules for talking to a service. An SDK is a toolkit with ready made code that helps you use that API faster.

## Learn more

To see APIs in real code, take {{link:CRS-0011}}.

## Related terms

- {{link:GLS-0002}}
- {{link:GLS-0003}}
- {{link:GLS-0038}}
