---
id: GLS-0029
title: Loop
slug: loop
description: "A loop repeats a block of code until a condition is met. Learn the main kinds of loops, how they work, and how to avoid a loop that never ends."
category: programming
topics: [loop, programming, repetition]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Loop
shortDefinition: "A block of code that repeats itself until a set condition is met."
related: [array, algorithm, variable, recursion]
faq:
  - q: "What is an infinite loop?"
    a: "It is a loop that never stops, because its condition is always true. The program keeps running the same code forever. You stop it by closing the program or by fixing the condition."
  - q: "When should I use a loop?"
    a: "Use a loop when the same job must be done many times, such as going through a list, counting, or checking each item in turn. If the job runs only once, write it out plainly."
---

## What it means

A loop is a way to repeat a block of code. The code runs again and again until a condition is met, such as reaching the end of a list or counting up to ten.

Loops save a lot of typing. Printing the numbers from 1 to 100 by hand would take 100 lines. A loop does it in three lines. The same idea works for reading a file line by line or showing every item in a shopping cart.

There are a few common kinds. A for loop repeats a set number of times. A while loop repeats while a condition stays true. Every loop needs a way to stop, or it will run forever and freeze the program.

## Example

A teacher wants to print a greeting for each student in a class list. A loop takes the first name, prints Hello with that name, then moves to the next name. It stops when the list ends, so every student gets one greeting and no more.

## Common confusion

People mix up a loop with recursion. A loop repeats a block of code until a condition changes. Recursion repeats by calling the same function again. Both repeat work, but they use different tools to do it.

## Learn more

To practise loops in real code, take {{link:CRS-0027}}.

## Related terms

- {{link:GLS-0030}}
- {{link:GLS-0026}}
- {{link:GLS-0027}}
- {{link:GLS-0033}}
