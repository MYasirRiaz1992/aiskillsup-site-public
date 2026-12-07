---
id: TLS-1344
title: Order of Operations Checker (PEMDAS)
slug: order-of-operations-pemdasbodmas-checker
description: "Check the order of operations in any expression with powers, brackets and the four basic operations. See each step in the order it is done."
category: all-mathematics-tools
topics: [order of operations, PEMDAS, BODMAS, arithmetic, brackets]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: order-of-operations-pemdasbodmas-checker
faq:
  - q: "What does PEMDAS stand for?"
    a: "Parentheses, Exponents, Multiplication and Division, Addition and Subtraction. It is the order in which the parts of a sum are worked out."
  - q: "What does BODMAS stand for?"
    a: "Brackets, Orders, Division and Multiplication, Addition and Subtraction. It is the same order as PEMDAS, with different words: brackets for parentheses and orders for powers."
  - q: "Do multiplication and division come before addition?"
    a: "Yes. Times and divide are worked out before plus and minus, unless brackets say otherwise. That is why 2 plus 3 times 4 is 14, not 20."
  - q: "Are multiplication and division done left to right?"
    a: "Yes, when they sit side by side with the same rank, work them out from left to right. The same rule holds for addition and subtraction."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

The order of operations is the set of rules that decides which part of a sum is worked out first. Without it, the same expression could give two different answers, and nobody would know which one was right. PEMDAS, also called BODMAS, gives one clear order: brackets first, then powers, then times and divide, then plus and minus. This checker works out any expression in that order and shows you each step, so you can see exactly where each number came from.

## Try next

- {{link:TLS-1335}}
- {{link:TLS-0407}}

## How to use

Type an expression in the box, using plus, minus, times, divide, powers with the caret sign, and brackets. For example, type 2 + 3 * 4. Press Calculate answer and read the answer and the steps under the buttons. Press Try an example to test 2 + 3 * 4, or press Clear to start again. Press Copy result to copy the answer and the steps, or Download result to save them as a text file.

## The logic

The tool reads your expression with a hand written parser that follows PEMDAS exactly. Brackets are worked out first, starting with the innermost pair, because brackets group a part of the sum into one value. Powers come next, so 2^3 is 8 before anything else touches it. Times and divide come after powers, worked out from left to right. Plus and minus come last, also worked out from left to right. Division by zero is refused with a plain message. Each step is recorded in the order it is done, so the step list is a full record of the working, not just the final answer. Answers are rounded to 10 decimal places.

## Worked example

Take 2 + 3 * 4. Times comes before plus, so the first step is 3 times 4, which is 12. The second step is 2 plus 12, which is 14. So the answer is 14. Now put brackets around the plus: (2 + 3) * 4. Brackets come first, so the first step is 2 plus 3, which is 5. The second step is 5 times 4, which is 20. The same numbers give a different answer because the brackets changed the order. A longer example is 2 + 3^2 * 2. Powers come first, so 3^2 is 9, then 9 times 2 is 18, then 2 plus 18 is 20.

## What the result means

The answer is the single value of the whole expression, worked out in the PEMDAS order. The step list is the real value of this tool: it shows which operation was done first, second and third, so you can spot where your own working went wrong. If your answer differs, compare your steps with the list, and the first step that differs is where the mistake sits. Common mistakes are adding before multiplying, and forgetting that brackets force the bracketed part to be worked out first. Once the steps match, the answer matches too.
