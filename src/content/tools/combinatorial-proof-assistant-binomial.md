---
id: TLS-1311
title: "Combinatorial Proof Assistant: Binomial"
slug: combinatorial-proof-assistant-binomial
description: "Work out binomial coefficients and check standard binomial identities with numbers for your n and k, free in your browser."
category: all-mathematics-tools
topics: [binomial, combinatorics, coefficients, identities, proof]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: combinatorial-proof-assistant-binomial
faq:
  - q: "What is a binomial coefficient?"
    a: "C(n, k) counts how many ways you can choose k items from n items when the order does not matter. For example, C(5, 2) is 10, because there are 10 ways to pick 2 items from 5."
  - q: "What does this tool check, exactly?"
    a: "It works out both sides of the identity you pick and shows whether they are equal for your n and k. That is a number check for one case, not a proof for all cases."
  - q: "Why does the tool say it does not write proofs?"
    a: "A proof must show the identity is true for every n and k, not just for the numbers you typed. This tool checks one case with numbers, which helps you test an idea before you write the proof by hand."
  - q: "What is the hockey stick identity?"
    a: "It says that adding C(k, k) plus C(k + 1, k) and so on up to C(n, k) gives C(n + 1, k + 1). The sum runs down a diagonal of Pascal triangle and lands on the next row."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

A binomial coefficient C(n, k) counts the ways to choose k items from n items, and the standard identities link these numbers together in neat patterns. Symmetry says choosing k is the same as leaving out n minus k, Pascal identity builds each row from the row above, the sum of a whole row is a power of 2, and the hockey stick identity adds a diagonal into one number. This tool works out C(n, k) for your n and k and checks the identity you pick with numbers, and it states plainly that it checks identities, it does not write proofs.

## Try next

- {{link:TLS-0430}}
- {{link:TLS-0431}}

## How to use

Type n, the total number of items, in the first box and k, the number chosen, in the second box. Pick an identity from the list, then press Check identity and read the answer under the buttons. The answer reads C(n, k) and shows both sides of the identity with the numbers worked out. The bars below the answer compare the coefficient with the two sides. Press Try an example to check symmetry with n equal to 5 and k equal to 2, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

C(n, k) is n factorial divided by k factorial times n minus k factorial, and the tool works it out with a step by step product that avoids huge factorials. Symmetry says C(n, k) equals C(n, n minus k), because choosing k items is the same as choosing which n minus k items to leave out. Pascal identity says C(n, k) equals C(n minus 1, k minus 1) plus C(n minus 1, k), which is how each row of Pascal triangle is built from the row above. The sum of a row says C(n, 0) plus C(n, 1) and so on up to C(n, n) equals 2 to the power n. The hockey stick identity says the sum of C(k, k) through C(n, k) equals C(n plus 1, k plus 1). The tool works out each side with your numbers and compares them.

## Worked example

Enter n equal to 5 and k equal to 2, pick Symmetry, then press Check identity. The tool shows C(5, 2) equals 10, and C(5, 3) equals 10, so the symmetry identity holds for these numbers. You can check the answer: 5 factorial is 120, 2 factorial is 2, 3 factorial is 6, so 120 divided by 2 times 6 is 10, and C(5, 3) is 120 divided by 6 times 2, which is also 10, which matches the tool. Try Pascal with the same numbers and the tool shows C(5, 2) equals 10, while C(4, 1) plus C(4, 2) is 4 plus 6, which is also 10.

## What the result means

If the two sides are equal, the identity holds for the n and k you typed, which is a good sign that the pattern is real. If they are not equal, check your numbers, because these four identities are true for every valid n and k, so a mismatch means a typing mistake or a k outside its range. Remember that one checked case is not a proof. A proof needs a reason that works for all n and k, such as counting the same set of choices in two ways, and this tool only gives you the numbers to test your idea.
