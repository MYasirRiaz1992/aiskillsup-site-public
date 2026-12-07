---
id: TLS-1304
title: Binomial Expansion Calculator
slug: binomial-expansion-calculator
description: "Expand (ax + b)^n for n up to 10 and see every term with its coefficient. Enter a, b and n and get the full expansion written out step by step."
category: all-mathematics-tools
topics: [binomial, expansion, algebra, coefficients, calculator]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: binomial-expansion-calculator
faq:
  - q: "What is the binomial theorem?"
    a: "The binomial theorem says that (ax + b) to the power n expands into n plus 1 terms, where each term uses a binomial coefficient from Pascal's triangle, a power of a times x and a power of b."
  - q: "Why does the tool stop at n equals 10?"
    a: "Past n equals 10 the expansions get very long and the coefficients get very large, so the answer becomes hard to read. Ten covers the powers used in school and college algebra."
  - q: "What if a or b is negative?"
    a: "The tool handles negative a and b. The signs of the terms then alternate in the way the powers of the negative number dictate, and the expansion shows minus signs where a term is negative."
  - q: "What happens when n is 0?"
    a: "Anything to the power 0 is 1, so (ax + b) to the power 0 expands to just 1, with a single term and no x in it."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

Expanding (ax + b) to the power n by hand means working out every binomial coefficient, every power of a and every power of b, and one slip in the signs ruins the whole answer. This calculator does it all for n up to 10 and shows the full expansion with every term and its coefficient, plus a table that breaks the expansion down term by term so you can follow each step.

## Try next

- {{link:TLS-0430}}
- {{link:TLS-0406}}

## How to use

Type a, the coefficient of x, in the first box, b, the constant term, in the second box, and n, the power, in the third box. The power must be a whole number from 0 to 10. Press Expand and read the answer under the buttons. The answer shows the full expansion, and the table below it lists each term with its k value and its coefficient. Press Try an example to expand (x + 2) to the power 3, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

The binomial theorem says (ax + b) to the power n equals the sum over k from 0 to n of C(n, k) times a to the power n minus k, times b to the power k, times x to the power n minus k. The coefficient C(n, k), read as n choose k, is n factorial divided by k factorial times n minus k factorial, and the tool works it out with a product that keeps the numbers small. For each k, the tool multiplies that coefficient by the powers of a and b to get the term, and terms with a coefficient of zero are left out of the written expansion. The sign of a term follows from the powers of a and b, so a negative b makes the signs alternate.

## Worked example

Enter a equals 1, b equals 2 and n equals 3, then press Expand. The tool shows (x + 2)^3 = x^3 + 6x^2 + 12x + 8. You can check it term by term: for k equals 0, C(3, 0) is 1, times 2 to the power 0, gives x^3. For k equals 1, C(3, 1) is 3, times 2, gives 6x^2. For k equals 2, C(3, 2) is 3, times 4, gives 12x. For k equals 3, C(3, 3) is 1, times 8, gives 8. Adding the four terms gives x^3 + 6x^2 + 12x + 8, which matches the tool.

## What the result means

The expansion writes the power out as a plain sum, so you can read off any single term, see its coefficient, and use it in further algebra. The table shows how each term is built, with its k value and its coefficient, which helps when you are learning the binomial theorem or checking homework. If a term is missing from the expansion, its coefficient was zero, which can happen when a or b is zero. The result is a plain guide based on the numbers you typed, for whole powers from 0 to 10.
