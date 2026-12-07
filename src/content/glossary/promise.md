---
id: GLS-0045
title: Promise
slug: promise
description: "A promise is an object that stands for a result that will arrive later. Learn how promises work, how to handle success and failure, and see an example."
category: programming
topics: [promise, programming, asynchronous]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Promise
shortDefinition: "An object that stands for a value that will be ready in the future, when an async job ends."
related: [callback, function, variable, library]
faq:
  - q: "What is the difference between a promise and a callback?"
    a: "A callback is a function that runs when a job ends. A promise is an object that stands for the future result, and you attach handlers to it. Promises make chains of waiting jobs much easier to read."
  - q: "What happens if a promise fails?"
    a: "The promise is rejected with a reason. If you attach an error handler, your code can show a message or try again. If no handler exists, the error is reported and the program may stop."
---

## What it means

A promise is an object that stands for a result that will arrive in the future. It is used for jobs that take time, such as fetching data from a server.

A promise starts in a waiting state. When the job ends well, the promise is fulfilled and holds the result. When the job fails, the promise is rejected and holds the reason. Your code says what to do in each case.

Promises are cleaner than callbacks for long chains of waiting jobs. You can line up one job after another, and handle all the errors in one place at the end.

## Example

A page asks a server for a user's profile with a promise. When the promise is fulfilled, the page shows the name and photo. If the server is down, the promise is rejected, and the page shows a friendly error instead of crashing.

## Common confusion

People mix up a promise with the result itself. A promise is a placeholder for a result that will arrive later. The result does not exist yet when the promise is made. Your code waits for the promise to finish, then it reads the result.

## Learn more

To learn promises in async JavaScript, take {{link:CRS-0010}}.

## Related terms

- {{link:GLS-0044}}
- {{link:GLS-0028}}
- {{link:GLS-0027}}
- {{link:GLS-0037}}
