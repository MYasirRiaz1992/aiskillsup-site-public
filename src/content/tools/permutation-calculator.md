---
id: TLS-0428
title: Permutation Calculator
slug: permutation-calculator
description: "Work out permutations in your browser. Type n and r, see how many ways you can order r items from n at once, with bars that compare the values."
category: all-mathematics-tools
subcategory: ""
topics: [permutation, counting, order, math, calculator]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: permutation-calculator
faq:
  - q: "What does the Permutation Calculator do?"
    a: "It counts how many ways you can pick r items from n items when the order matters. P(5,2) is 20, because there are 20 ways to order 2 items picked from 5."
  - q: "What is P(5,2)?"
    a: "It is 20, because there are 5 choices for the first item and 4 choices left for the second, and 5 times 4 is 20."
  - q: "What is P(5,5)?"
    a: "It is 120, because ordering all 5 items is the same as 5!, which is 5 times 4 times 3 times 2 times 1."
  - q: "How is a permutation different from a combination?"
    a: "In a permutation the order matters, so picking A then B is different from picking B then A. In a combination the order does not matter, so those two picks count as one."
  - q: "Does my input leave my browser?"
    a: "No. The work happens in your browser on your own device, and nothing is sent anywhere. The numbers you type stay with you."
---

A permutation counts how many ways you can pick r items from n items when the order matters. P(5,2) is 20, because there are 5 choices for the first item and 4 choices left for the second, and 5 times 4 is 20. This tool works out permutations in your browser, shows the answer as bars, and lets you copy or save the result. Nothing is sent anywhere.

## Try next

- {{link:TLS-0411}}
- {{link:TLS-0412}}

## How to use

Type n, the total number of items, in the first box, then type r, the number of items to order, in the second box, for example 5 and 2. The answer appears at once, with bars that compare n, r and the result. Press Try an example to see P(5,2). Press Copy result to copy the result, or Download result to save it as a text file. Press Clear to start again, or press Escape on your keyboard to clear. If a box is empty, or if it holds anything that is not a number, the tool shows a plain message.

## The logic

The tool multiplies n by n minus 1, then by n minus 2, and so on, for r steps. For P(5,2) it works out 5 times 4, which is 20. Both n and r must be whole numbers of 0 or more, and r must not be larger than n, because you cannot order more items than you have. When r is 0 the answer is 1, because there is exactly one way to order nothing.

## Worked example

Type 5 and 2. The answer is 20, because there are 5 choices for the first item and 4 choices left for the second, and 5 times 4 is 20. Type 5 and 5 next. The answer is 120, because ordering all 5 items is the same as 5!. Type 10 and 3 and the answer is 720, because 10 times 9 times 8 is 720.

## What the result means

The result line names n, r and the number of permutations. The bars show n, r and the result side by side. The number grows fast as n and r grow, because each extra item adds more choices at every step. Use permutations when the order matters, like arranging letters in a word or picking a first, second and third place winner.
