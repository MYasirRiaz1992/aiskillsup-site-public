---
id: TLS-1303
title: Bayes Theorem Calculator
slug: bayes-theorem-calculator
description: "Work out P(A|B) with Bayes theorem from P(A), P(B|A) and P(B), or let the tool work out P(B) from P(not A) and P(B|not A) first."
category: all-mathematics-tools
topics: [bayes-theorem, probability, statistics, conditional, calculator]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: bayes-theorem-calculator
faq:
  - q: "What is Bayes theorem used for?"
    a: "Bayes theorem updates a chance when new evidence arrives. You start with how likely A is, then you learn that B has happened, and the theorem works out the new chance of A now that B is known."
  - q: "What do P(A), P(B|A) and P(B) mean?"
    a: "P(A) is the chance of A happening on its own. P(B|A) is the chance of B happening when A has happened. P(B) is the chance of B happening overall. The answer, P(A|B), is the chance of A happening now that B has happened."
  - q: "What if I do not know P(B)?"
    a: "Pick the second choice in the list, then enter P(not A) and P(B|not A). The tool works out P(B) from the law of total probability and then uses Bayes theorem. P(A) and P(not A) must add up to 1."
  - q: "Why can P(A|B) be larger than P(A)?"
    a: "Because B is evidence. If B happens much more often when A is true than when A is false, then learning that B happened makes A more likely than it was before."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

You know how likely something is, then new evidence arrives, and the chance changes. Bayes theorem is the rule that works out the new chance. It turns up in medical tests, spam filters, weather forecasts and any place where a first guess meets fresh facts. This calculator works out P(A|B) from P(A), P(B|A) and P(B), and it can also work out P(B) for you from P(not A) and P(B|not A).

## Try next

- {{link:TLS-0430}}
- {{link:TLS-0421}}

## How to use

Type P(A) in the first box and P(B|A) in the second box, both as numbers from 0 to 1. Then pick how you want to give P(B). If you know P(B), leave the first choice picked and type P(B) in its box. If you do not know P(B), pick the second choice and type P(not A) and P(B|not A) instead. Press Calculate P(A|B) and read the answer under the buttons. The bars below the answer compare P(A), P(B|A), P(B) and P(A|B). Press Try an example to test P(A) equals 0.3, P(B|A) equals 0.8 and P(B) equals 0.4, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

Bayes theorem says P(A|B) equals P(B|A) times P(A), divided by P(B). The top of the fraction is the chance that both A and B happen, and the bottom is the chance of B happening overall. When P(B) is not known, the tool works it out with the law of total probability: P(B) equals P(B|A) times P(A) plus P(B|not A) times P(not A), because B can happen either with A or without A. P(A) and P(not A) must add up to 1, since A either happens or it does not. Every chance must sit between 0 and 1, and P(B) must be more than zero, or the division has no answer.

## Worked example

Enter P(A) equals 0.3, P(B|A) equals 0.8 and P(B) equals 0.4, then press Calculate P(A|B). The tool shows P(A|B) equals 0.6. You can check it: P(B|A) times P(A) is 0.8 times 0.3, which is 0.24, and 0.24 divided by P(B), which is 0.4, is 0.6. So learning that B has happened doubles the chance of A, from 0.3 to 0.6, because B happens much more often when A is true.

## What the result means

P(A|B) is your updated chance of A now that you know B has happened. If it is larger than P(A), the evidence B points towards A, and if it is smaller, the evidence points away from A. If P(A|B) comes out close to P(A), then B tells you almost nothing new about A. The bars show the four chances side by side, so you can see at a glance how much the evidence moved the chance. The result is a plain guide based on the numbers you typed, and it assumes the chances you entered describe the same situation.
