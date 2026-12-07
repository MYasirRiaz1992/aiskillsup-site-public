---
id: GLS-0034
title: Compiler
slug: compiler
description: "A compiler turns all of your code into a program the computer can run. Learn how compiling works, how it differs from an interpreter, and when it runs."
category: programming
topics: [compiler, programming, code]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Compiler
shortDefinition: "A program that turns all of your source code into a runnable program before it runs."
related: [interpreter, ide, debugging, function]
faq:
  - q: "What happens if my code has an error?"
    a: "The compiler stops and shows an error message with the line number. The runnable program is not made until every error is fixed."
  - q: "What is the difference between a compiler and an interpreter?"
    a: "A compiler translates all the code first and then runs the result. An interpreter reads and runs the code one line at a time, with no separate translation step."
---

## What it means

A compiler is a program that reads all of your source code and turns it into a program the computer can run. It does the whole translation before the program starts.

The compiler checks your code as it translates it. If it finds a mistake, such as a missing bracket or a wrong name, it stops and tells you where the problem is. You fix the mistake and try again. The program only runs when the whole file is clean.

Because the translation happens once up front, compiled programs are usually fast. Languages such as C, C++ and Rust use compilers. The price is a slower start: you must compile the code every time you change it.

## Example

A student writes a small game in C. She runs the compiler, and it turns her code into a file called game. The compiler finds one error, a missing semicolon, and points to the line. She fixes it, compiles again, and this time the game file appears and runs.

## Common confusion

People mix up a compiler with an interpreter. A compiler turns all the code into a program file before it runs. An interpreter reads and runs the code line by line. A compiled program often runs faster, but you must compile it again after every change.

## Learn more

To learn how code becomes a running program, take {{link:CRS-0027}}.

## Related terms

- {{link:GLS-0035}}
- {{link:GLS-0039}}
- {{link:GLS-0040}}
- {{link:GLS-0028}}
