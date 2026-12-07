---
id: TLS-1351
title: Polynomial Factor and Expand Tool
slug: polynomial-factorizer-expansion-engine
description: "Factor a monic quadratic with integer roots, or expand a product of two linear factors. Type the numbers and get the answer with each step shown."
category: all-mathematics-tools
topics: [polynomials, factoring, expanding, quadratics, algebra]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: polynomial-factorizer-expansion-engine
faq:
  - q: "What is a monic quadratic?"
    a: "A monic quadratic is a quadratic where the x squared term has a coefficient of 1, like x squared plus 5x plus 6. This tool factors only monic quadratics."
  - q: "What does it mean to factor a polynomial?"
    a: "Factoring means writing a polynomial as a product of simpler polynomials. For x squared minus 5x plus 6, the factored form is (x minus 2) times (x minus 3)."
  - q: "Why does the tool sometimes say it cannot factor?"
    a: "This tool factors only monic quadratics with integer roots. If the roots are fractions, decimals or complex numbers, the tool says so plainly. Use the quadratic formula tool to find those roots."
  - q: "What does it mean to expand a product?"
    a: "Expanding means multiplying the factors out into a single polynomial. For (x plus 2) times (x plus 3), the expanded form is x squared plus 5x plus 6."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

Factoring and expanding are two sides of the same job. Expanding turns a product of factors into a single polynomial, and factoring turns a polynomial back into a product of factors. This tool does both for the most common school case: monic quadratics, where the x squared term has a coefficient of 1. It factors x squared plus bx plus c when the roots are whole numbers, and it expands any product of two linear factors. The limits are stated plainly on the page, so you always know what the tool can and cannot do.

## Try next

- {{link:TLS-1335}}
- {{link:TLS-0407}}

## How to use

Choose the job first: Factor or Expand. To factor, type b, the x coefficient, and c, the constant term, of x squared plus bx plus c. To expand, type a and b, the two numbers in (x plus a) times (x plus b). Press Calculate answer and read the answer under the buttons. Press Try an example to test factoring x squared minus 5x plus 6, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

To factor x squared plus bx plus c, the tool looks for two whole numbers that add up to minus b and multiply to c. Those two numbers are the roots with their signs flipped, and they give the two factors. For x squared minus 5x plus 6, the numbers 2 and 3 add up to 5, which is minus b, and multiply to 6, which is c, so the factors are (x minus 2) and (x minus 3). To expand (x plus a) times (x plus b), the tool multiplies each term of the first factor by each term of the second: x times x is x squared, x times b plus a times x is (a plus b) times x, and a times b is the constant term.

## Worked example

Factor x squared minus 5x plus 6. The two numbers must add up to 5 and multiply to 6, and those numbers are 2 and 3. So the factored form is (x minus 2) times (x minus 3), and the roots are x equals 2 and x equals 3. Now expand (x plus 2) times (x plus 3). x times x is x squared, x times 3 plus 2 times x is 5x, and 2 times 3 is 6, so the expanded form is x squared plus 5x plus 6. The two jobs are exact opposites of each other.

## What the result means

The factored form shows the roots at a glance: each factor (x minus r) means x equals r is a root, and the polynomial is zero at that value. The expanded form shows the polynomial as a single sum of terms, which is the form you need for adding, subtracting or graphing. If the tool says a quadratic has no integer roots, that does not mean it has no roots at all. It means the roots are not whole numbers, and the quadratic formula tool will find them.
