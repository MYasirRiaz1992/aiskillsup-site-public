---
id: GLS-0040
title: Debugging
slug: debugging
description: "Debugging is finding and fixing mistakes in code. Learn the steps of debugging, the tools that help, and how to think through a bug calmly."
category: programming
topics: [debugging, programming, code]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Debugging
shortDefinition: "The job of finding and fixing mistakes in a program so it works as planned."
related: [ide, compiler, interpreter, function]
faq:
  - q: "What is a breakpoint?"
    a: "A breakpoint is a mark you put on a line of code. When the program reaches that line, the debugger pauses it, so you can look at the values of variables and step through the next lines one by one."
  - q: "What should I do first when my code does not work?"
    a: "Read the error message and find the line it points to. Then check that line and the lines just above it. Most bugs sit close to where the error message says they are."
---

## What it means

Debugging is the job of finding and fixing mistakes in a program. A bug is any place where the program does not do what you planned, from a crash to a wrong number on the screen.

Good debugging is slow and calm. First you repeat the problem and note exactly what happens. Then you guess where the fault could be, check that spot, and test one change at a time. Guessing and changing many things at once only makes the mess bigger.

Tools help a lot. Print statements show values as the program runs. A debugger lets you pause the program and look inside it. Reading the error message carefully is often the fastest step of all.

## Example

A program crashes when a list is empty. The student adds a print line that shows the length of the list before the crash. The printout shows 0, so she sees the program tried to read the first item of an empty list. She adds a check for an empty list, and the crash is gone.

## Common confusion

People mix up debugging with testing. Testing checks if the program works as planned. Debugging finds and fixes the cause when a test fails. Testing shows you that a bug exists, and debugging removes it.

## Learn more

To learn debugging tools in a real editor, take {{link:CRS-0016}}.

## Related terms

- {{link:GLS-0039}}
- {{link:GLS-0034}}
- {{link:GLS-0035}}
- {{link:GLS-0028}}
