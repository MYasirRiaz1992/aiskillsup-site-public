---
id: TLS-1331
title: Indefinite Integral Solver
slug: indefinite-integral-solver
description: "Find the antiderivative of a preset function. Pick an integrand, enter n where needed, and see the exact answer with + C and the rule used."
category: all-mathematics-tools
topics: [indefinite integral, antiderivative, calculus, integration, solver]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: indefinite-integral-solver
faq:
  - q: "What is an indefinite integral?"
    a: "An indefinite integral is the antiderivative of a function, which is the function whose derivative is the original function. It has no limits, so the answer is a whole family of functions that differ by a constant."
  - q: "What does the + C mean?"
    a: "The C stands for any constant number. Adding a constant to a function does not change its derivative, so every antiderivative of the same function differs only by that constant."
  - q: "What is the integral of x^n?"
    a: "For most values of n, the integral of x^n is x^(n+1) / (n+1) + C. The one exception is n = -1, where the answer is ln|x| + C, because the power rule would divide by zero."
  - q: "What is the integral of sin(x)?"
    a: "The integral of sin(x) is -cos(x) + C. You can check it by differentiating -cos(x), which gives sin(x)."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

An indefinite integral asks a simple question: which function, when differentiated, gives the function you started with? That function is called the antiderivative, and it always comes with a + C, because adding any constant leaves the derivative unchanged. This tool gives the exact antiderivative for eight common functions, shows the rule used, and explains the + C, so you can check your own calculus work in seconds.

## Try next

- {{link:TLS-0406}}
- {{link:TLS-0420}}

## How to use

Pick an integrand from the list. If you picked x^n, also type the value of n. Press Find antiderivative and read the answer under the buttons. The answer shows the antiderivative with + C and names the rule used. Press Try an example to test the integral of 2x, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

Each preset has a known exact antiderivative. The power rule says the integral of x^n is x^(n+1) / (n+1) + C, except when n is -1, where the answer is ln|x| + C. The integral of 2x is x^2 + C by the same rule. The integral of sin(x) is -cos(x) + C, the integral of cos(x) is sin(x) + C, and the integral of e^x is e^x + C, because e^x is its own derivative. The integral of 1 / x is ln|x| + C, the integral of 1 / (1 + x^2) is arctan(x) + C, and the integral of sec^2(x) is tan(x) + C.

## Worked example

Pick 2x and press Find antiderivative. The answer is x^2 + C, by the power rule. You can check it: the derivative of x^2 is 2x, and the derivative of the constant C is zero, so differentiating the answer gives back 2x. As a second check, pick sin(x) and the answer is -cos(x) + C, because the derivative of -cos(x) is sin(x).

## What the result means

The result is the exact antiderivative, not an approximation, so you can use it directly in your work. The + C reminds you that the answer is a family of functions, not one single function, and you need a starting value to pin down C. If you are solving a problem with a given value at a point, put that value into the antiderivative and solve for C. The rule named in the answer tells you which standard result the tool used.
