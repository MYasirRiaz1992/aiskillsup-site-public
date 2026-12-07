---
id: GLS-0044
title: Callback
slug: callback
description: "A callback is a function you hand to other code to run later. Learn when callbacks are used, how they work with events and async code, and see an example."
category: programming
topics: [callback, programming, functions]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Callback
shortDefinition: "A function you pass to other code so it can run it later, when a job is done."
related: [function, promise, variable, library]
faq:
  - q: "What is callback hell?"
    a: "It is code with many callbacks inside callbacks, each one waiting for the last. The code leans to the right and gets hard to read. Promises and async functions were made to fix this."
  - q: "How is a callback different from a normal function call?"
    a: "A normal call runs the function at once, in your code. A callback is passed to other code, which decides when to run it, such as when data arrives or a user clicks."
---

## What it means

A callback is a function you pass to other code, so that code can run it later. You do not call it yourself. You hand it over, and it runs when the time is right.

Callbacks are used when a job takes time or waits for an event. You ask the browser to fetch data and give it a callback to run when the data arrives. You give a button a callback to run when the user clicks it.

Callbacks keep a program responsive. Instead of waiting and doing nothing, the program moves on, and the callback runs when the waiting job is done.

## Example

A web page asks a server for the weather and passes a callback called showWeather. The page keeps working. When the server answers, the callback runs and shows the forecast on the page.

## Common confusion

People mix up a callback with a normal function call. A normal call runs the function right away, but a callback is a function you hand over so it can run later, when an event happens or a task finishes. You do not call it yourself. The program calls it for you at the right time.

## Learn more

To learn callbacks in async JavaScript, take {{link:CRS-0010}}.

## Related terms

- {{link:GLS-0028}}
- {{link:GLS-0045}}
- {{link:GLS-0027}}
- {{link:GLS-0037}}
