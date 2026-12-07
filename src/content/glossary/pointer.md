---
id: GLS-0042
title: Pointer
slug: pointer
description: "A pointer is a value that holds the address of another value in memory. Learn how pointers work, why they are useful, and what can go wrong."
category: programming
topics: [pointer, programming, memory]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Pointer
shortDefinition: "A value that holds the memory address of another value instead of the value itself."
related: [variable, data-type, garbage-collection, array]
faq:
  - q: "Do all programming languages use pointers?"
    a: "No. Languages such as C and C++ use pointers openly. Languages such as Python and Java hide them, though the idea still works underneath. JavaScript does not expose raw pointers to the programmer."
  - q: "What happens if a pointer points nowhere?"
    a: "That is called a null pointer. Using it usually crashes the program, because there is no value at that address. Good code checks for null before using a pointer."
---

## What it means

A pointer is a value that holds the address of another value in memory, instead of holding the value itself. It tells the program where to look.

Think of it like a home address. The address is not the house, but it tells you where the house is. A pointer works the same way: it stores the place in memory where the real value lives.

Pointers are powerful because they let many parts of a program share the same value, and they let a program build linked lists and trees. They are also risky: a pointer that points to the wrong place can crash a program or change data by accident.

## Example

A program keeps a large photo in memory and passes a pointer to it around, instead of copying the whole photo each time. Three parts of the program use the same photo through the same pointer, and no copies are made.

## Common confusion

People mix up a pointer with the value it points to. A pointer holds an address in memory. The value lives at that address. Changing the pointer moves where it looks, while changing the value changes what is stored there.

## Learn more

To learn how memory and values work in code, take {{link:CRS-0027}}.

## Related terms

- {{link:GLS-0027}}
- {{link:GLS-0041}}
- {{link:GLS-0043}}
- {{link:GLS-0030}}
