---
id: TLS-1312
title: Composite Inverse Function Generator
slug: composite-inverse-function-generator
description: "Work out f(g(x)), g(f(x)) and the inverse of each function, each simplified, for f(x) = ax + b and g(x) = cx + d, free in your browser."
category: all-mathematics-tools
topics: [functions, composite, inverse, algebra, linear]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: composite-inverse-function-generator
faq:
  - q: "What is a composite function?"
    a: "A composite function puts one function inside another. f(g(x)) means you work out g(x) first, then feed that answer into f. The order matters, so f(g(x)) and g(f(x)) are often different."
  - q: "What is an inverse function?"
    a: "An inverse function undoes the first function. If f turns 1 into 5, then the inverse of f turns 5 back into 1. For f(x) = 2x + 3, the inverse is (x - 3) / 2."
  - q: "Why must a and c not be zero?"
    a: "If a is zero, f(x) = ax + b is a flat line that always gives b, so many inputs give the same output and there is no single way back. A function with a zero slope has no inverse."
  - q: "Are f(g(x)) and g(f(x)) ever the same?"
    a: "Sometimes. Both have the same slope, a times c, but the constants differ, a times d plus b against c times b plus d. They are equal only when those constants match."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

Two straight line functions can be joined in two ways, and each one can be undone. Putting g inside f gives f(g(x)), putting f inside g gives g(f(x)), and the inverse of each function swaps the roles of input and output. This tool works out f(g(x)), g(f(x)), the inverse of f and the inverse of g, each simplified, for f(x) = ax + b and g(x) = cx + d.

## Try next

- {{link:TLS-0406}}
- {{link:TLS-0438}}

## How to use

Type a and b for f(x) = ax + b in the first two boxes, and c and d for g(x) = cx + d in the next two boxes. Press Work out functions and read the answer under the buttons. The answer reads f(g(x)), g(f(x)), the inverse of f and the inverse of g. The bars below the answer compare the slopes and constants of the two composite functions. Press Try an example to use f(x) = 2x + 3 and g(x) = x - 1, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

To form f(g(x)), replace x in f with g(x), which is cx + d, so f(g(x)) is a times (cx + d) plus b, which simplifies to ac times x plus ad plus b. To form g(f(x)), replace x in g with f(x), which is ax + b, so g(f(x)) is c times (ax + b) plus d, which simplifies to ac times x plus bc plus d. Both composites share the slope ac, but their constants differ. The inverse of f(x) = ax + b is found by setting y equal to ax + b, swapping x and y, and solving, which gives (x - b) / a. The inverse of g is (x - d) / c. An inverse exists only when the slope is not zero.

## Worked example

Enter a equal to 2, b equal to 3, c equal to 1 and d equal to -1, then press Work out functions. The tool shows f(x) = 2x + 3 and g(x) = x - 1, f(g(x)) = 2x + 1, g(f(x)) = 2x + 2, the inverse of f is (x - 3) / 2, and the inverse of g is x + 1. You can check the answer: f(g(x)) is 2 times (x - 1) plus 3, which is 2x + 1, and g(f(x)) is (2x + 3) minus 1, which is 2x + 2. The inverse of f undoes 2x + 3, so it takes x, takes off 3 and halves it, which is (x - 3) / 2, and it matches the tool.

## What the result means

The two composite functions show what happens when the functions run one after the other, and the order changes the answer when the constants differ. The inverses show how to undo each function, which is useful when you need to work backwards from an output to its input. If the tool refuses a zero slope, that function is flat and has no inverse, so pick a non-zero slope. The result is a plain guide based on the numbers you typed, and it assumes both functions are straight lines of the form ax + b.
