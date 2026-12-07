---
id: TLS-1326
title: Function Domain and Range Analyzer
slug: function-domain-range-analyzer
description: "Find the domain and range of common functions. Enter a value for a and see the allowed x values and the possible y values in plain words and interval form."
category: all-mathematics-tools
topics: [domain, range, functions, intervals, calculator]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: function-domain-range-analyzer
faq:
  - q: "What is the domain of a function?"
    a: "The domain is the set of x values you are allowed to put into the function. Values that would break the rule, like dividing by zero, are left out."
  - q: "What is the range of a function?"
    a: "The range is the set of y values the function can actually produce. It tells you which outputs are possible and which are not."
  - q: "Why can a square root not take a negative input?"
    a: "A square root of a negative number is not a real number. So for the square root of (x minus a), x must be a or more, and the output is 0 or more."
  - q: "Why does 1 divided by (x minus a) never give 0?"
    a: "A fraction with 1 on top can get very close to 0 when the bottom gets very large, but it can never equal 0, because 1 divided by any number is never 0."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

Every function has rules about which inputs it accepts and which outputs it can give. The inputs it accepts are the domain, and the outputs it can give are the range. This analyzer works out both for six common functions, each shifted by a value a that you enter. It states each answer in plain words and in interval form, so you can read it either way.

## Try next

- {{link:TLS-0420}}
- {{link:TLS-0421}}

## How to use

Pick a function from the list, type a value for a, then press Calculate domain and range. The answer gives the domain and the range in plain words and in interval form. Press Try an example to test the square root of (x minus 2), or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

Each function has its own rule. For the square root of (x minus a), the part under the root must be 0 or more, so x is a or more, and a square root is never negative, so y is 0 or more. For 1 divided by (x minus a), the bottom cannot be 0, so x is any number except a, and the result can be any number except 0. For the natural log of (x minus a), the log only accepts positive numbers, so x is more than a, while y can be any real number. For (x minus a) squared and for the absolute value of (x minus a), x can be any real number and y is 0 or more. For 1 divided by the square root of (x minus a), x must be more than a and y is more than 0.

## Worked example

Pick the square root of (x minus a), enter a equals 2, and press Calculate domain and range. The function is f(x) equals the square root of (x minus 2). The part under the root must be 0 or more, so x minus 2 must be 0 or more, which means x is 2 or more. The domain is [2, infinity). A square root is never negative, and it can be 0 when x is 2, so the range is [0, infinity).

## What the result means

The domain tells you which x values make sense for the function, and the range tells you which y values you can ever get out of it. If a value is outside the domain, the function has no answer there at all. If a value is outside the range, no input will ever produce it. Reading the answer in plain words first, then checking the interval form, is a good way to build a clear picture of how the function behaves.
