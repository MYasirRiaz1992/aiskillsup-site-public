---
id: GLS-0028
title: Function
slug: function
description: "A function is a named block of code that does one job. Learn how functions take input, return a result, and why they keep code tidy and reusable."
category: programming
topics: [function, programming, code]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Function
shortDefinition: "A named block of code that does one job and can be used again and again."
related: [variable, callback, recursion, library]
faq:
  - q: "Why use a function instead of repeating code?"
    a: "Repeating code is hard to fix. If the rule changes, you must change it in every copy. With a function you change it once, and every place that uses it gets the fix."
  - q: "What does it mean for a function to return a value?"
    a: "It means the function hands a result back to the code that called it. The caller can then store the result, print it, or use it in the next step."
---

## What it means

A function is a named block of code that does one job. You write it once, give it a name, and then you can use it whenever you need that job done. It can take input, do some work, and give back a result.

Functions keep code tidy. Without them, the same lines would be copied all over a program. With them, the program is shorter, easier to read, and easier to fix, because a mistake lives in one place.

A function often has inputs, called parameters, and an output, called the return value. For example, a function that adds two numbers takes the numbers in, adds them, and returns the total. The code that calls the function does not need to know how the adding works inside.

## Example

A shop website needs the price with tax in many places. It uses a function called addTax. The function takes a price, adds the tax, and returns the new price. Every page calls addTax instead of doing the maths again.

## Common confusion

People mix up a function with a method. A function stands on its own. A method belongs to an object or a class and works on that object's data. In plain terms, every method is a function, but not every function is a method.

## Learn more

To learn how functions work in real programs, take {{link:CRS-0027}}.

## Related terms

- {{link:GLS-0027}}
- {{link:GLS-0044}}
- {{link:GLS-0033}}
- {{link:GLS-0037}}
