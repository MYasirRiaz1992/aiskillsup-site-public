---
id: GLS-0043
title: Garbage Collection
slug: garbage-collection
description: "Garbage collection is how a program frees memory it no longer needs. Learn how it works, why it matters, and what happens without it."
category: programming
topics: [garbage-collection, programming, memory]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Garbage Collection
shortDefinition: "The automatic job of freeing memory that a program no longer needs."
related: [pointer, variable, data-type, object]
faq:
  - q: "Do I still need to think about memory if garbage collection exists?"
    a: "Yes, but less. Garbage collection frees what you no longer use, but it cannot fix a program that keeps references to things it will never need again. That is still a memory leak."
  - q: "What is a memory leak?"
    a: "It is memory that a program holds but never uses again. Leaks build up slowly, and after hours or days the program can run out of memory and crash."
---

## What it means

Garbage collection is the automatic job of freeing memory that a program no longer needs. While the program runs, it creates values, and when nothing points to a value any more, the collector frees its memory.

Without garbage collection, a programmer must free each piece of memory by hand. Forgetting to free memory leaks it, and the program slowly uses more and more until it runs out. Forgetting the wrong piece can crash the program.

Most modern languages, such as Python, Java and JavaScript, have garbage collection built in. The programmer still thinks about memory, but the boring and risky job of freeing it is automatic.

## Example

A web page creates a new object each time a user opens a chat message. When the user closes the message, nothing points to that object any more. The garbage collector notices, frees the memory, and the page stays fast.

## Common confusion

People mix up garbage collection with deleting files. Garbage collection frees memory that a running program no longer uses. It works inside the program while it runs. Deleting files removes stored data from disk, which is a different job.

## Learn more

To learn how programs manage memory, take {{link:CRS-0027}}.

## Related terms

- {{link:GLS-0042}}
- {{link:GLS-0027}}
- {{link:GLS-0041}}
- {{link:GLS-0031}}
