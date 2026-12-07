---
id: TLS-0429
title: Combination Calculator
slug: combination-calculator
description: "Work out combinations in your browser. Type n and r, see how many ways you can choose r items from n at once, with bars that compare the values."
category: all-mathematics-tools
subcategory: ""
topics: [combination, counting, choose, math, calculator]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: combination-calculator
faq:
  - q: "What does the Combination Calculator do?"
    a: "It counts how many ways you can pick r items from n items when the order does not matter. C(5,2) is 10, because there are 10 pairs you can pick from 5 items."
  - q: "What is C(5,2)?"
    a: "It is 10. There are 20 ways to order 2 items picked from 5, but each pair can be ordered in 2 ways, so 20 divided by 2 is 10."
  - q: "What is C(5,5)?"
    a: "It is 1, because there is only one way to pick all 5 items from 5."
  - q: "How is a combination different from a permutation?"
    a: "In a combination the order does not matter, so picking A then B is the same as picking B then A. In a permutation the order matters, so those two picks count as two."
  - q: "Does my input leave my browser?"
    a: "No. The work happens in your browser on your own device, and nothing is sent anywhere. The numbers you type stay with you."
---

A combination counts how many ways you can pick r items from n items when the order does not matter. C(5,2) is 10, because there are 10 pairs you can pick from 5 items. This tool works out combinations in your browser, shows the answer as bars, and lets you copy or save the result. Nothing is sent anywhere.

## Try next

- {{link:TLS-0413}}
- {{link:TLS-0414}}

## How to use

Type n, the total number of items, in the first box, then type r, the number of items to choose, in the second box, for example 5 and 2. The answer appears at once, with bars that compare n, r and the result. Press Try an example to see C(5,2). Press Copy result to copy the result, or Download result to save it as a text file. Press Clear to start again, or press Escape on your keyboard to clear. If a box is empty, or if it holds anything that is not a number, the tool shows a plain message.

## The logic

The tool works out the number of ways to order r items from n, then divides by the number of ways to order the r items, because the order does not matter. For C(5,2) it works out 5 times 4 divided by 2 times 1, which is 10. Both n and r must be whole numbers of 0 or more, and r must not be larger than n, because you cannot choose more items than you have. When r is 0 the answer is 1, because there is exactly one way to choose nothing.

## Worked example

Type 5 and 2. The answer is 10, because there are 10 pairs you can pick from 5 items. Type 5 and 5 next. The answer is 1, because there is only one way to pick all 5 items. Type 10 and 3 and the answer is 120, because 10 times 9 times 8 divided by 3 times 2 times 1 is 120.

## What the result means

The result line names n, r and the number of combinations. The bars show n, r and the result side by side. Use combinations when the order does not matter, like picking a team from a group or drawing lottery numbers. Picking r items gives the same count as picking n minus r items, because choosing which items to keep is the same as choosing which items to leave out.
