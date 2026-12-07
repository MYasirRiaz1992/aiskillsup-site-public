---
id: GLS-0035
title: Interpreter
slug: interpreter
description: "An interpreter runs your code one line at a time. Learn how interpreting works, how it differs from compiling, and why it is good for learning."
category: programming
topics: [interpreter, programming, code]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Interpreter
shortDefinition: "A program that reads and runs your source code one line at a time."
related: [compiler, ide, debugging, function]
faq:
  - q: "Is interpreted code slower than compiled code?"
    a: "Usually yes, because the interpreter reads and runs each line as it goes. For most small programs the difference is too small to notice, and the fast feedback is worth it."
  - q: "Which languages use an interpreter?"
    a: "Python and JavaScript are the best known examples. Many other languages, such as Ruby and PHP, also use interpreters."
---

## What it means

An interpreter is a program that reads your source code and runs it one line at a time. There is no separate step that turns the whole file into a finished program first.

Because it runs line by line, an interpreter can show you a mistake as soon as it reaches the bad line. That makes it friendly for learning and for testing small ideas quickly.

The price is speed. Reading and running each line as it goes takes more work than running code that was translated in advance. Languages such as Python and JavaScript use interpreters.

## Example

A student opens a Python prompt and types a line that prints her name. The interpreter runs it at once and shows the name. She types the next line, and it runs at once too. She can test ideas without building a whole program first.

## Common confusion

People mix up an interpreter with a compiler. An interpreter runs code line by line without building a file first. A compiler builds a full program file before anything runs. Interpreted code is easy to test in small steps, but it can run slower.

## Learn more

To learn how code runs line by line, take {{link:CRS-0027}}.

## Related terms

- {{link:GLS-0034}}
- {{link:GLS-0039}}
- {{link:GLS-0040}}
- {{link:GLS-0028}}
