---
id: GLS-0033
title: Recursion
slug: recursion
description: "Recursion is when a function calls itself to solve a smaller part of a problem. Learn how it works, what a base case is, and see a simple example."
category: programming
topics: [recursion, programming, functions]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Recursion
shortDefinition: "A way of solving a problem by having a function call itself with a smaller input."
related: [function, algorithm, loop, data-type]
faq:
  - q: "What is a base case?"
    a: "It is the simplest input that the function can answer at once, with no more calls to itself. For a countdown it is zero. For a factorial it is 1. The base case is what stops the recursion."
  - q: "Is recursion better than a loop?"
    a: "Neither is always better. Recursion is neat for problems that split into smaller copies of themselves. A loop is often simpler and uses less memory, so many programmers pick a loop unless recursion makes the code much clearer."
---

## What it means

Recursion is a way to solve a problem by breaking it into a smaller copy of the same problem. A function calls itself with a smaller input, again and again, until the problem is small enough to answer directly.

Every recursive function needs a base case, which is the simple answer that stops the calls. Without a base case, the function would call itself forever, just like a loop with no way out.

Recursion fits problems that repeat their own shape, such as counting down, walking through folders inside folders, or working out a factorial. It can make the code short and clear, but it can also be harder to follow than a loop.

## Example

To find the factorial of 4, a function multiplies 4 by the factorial of 3, which multiplies 3 by the factorial of 2, which multiplies 2 by the factorial of 1. The factorial of 1 is 1, so the answers build back up: 2, then 6, then 24.

## Common confusion

People mix up recursion with a loop. A loop repeats steps in place. Recursion repeats by calling the same function with a smaller problem. Recursion needs a clear stopping point, or it calls itself forever.

## Learn more

To learn recursion with worked examples, take {{link:CRS-0031}}.

## Related terms

- {{link:GLS-0028}}
- {{link:GLS-0026}}
- {{link:GLS-0029}}
- {{link:GLS-0041}}
