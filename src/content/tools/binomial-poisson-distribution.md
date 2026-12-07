---
id: TLS-1305
title: "Binomial and Poisson Distribution Calculator"
slug: binomial-poisson-distribution
description: "Work out binomial and Poisson probabilities, P(X equals k) and P(X up to k), from n and p or from lambda, free in your browser."
category: all-mathematics-tools
topics: [probability, binomial, poisson, distribution, statistics]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: binomial-poisson-distribution
faq:
  - q: "What is the difference between a binomial and a Poisson distribution?"
    a: "A binomial distribution counts successes in a fixed number of trials, each with the same chance of success. A Poisson distribution counts events that happen over time or space at a known average rate, with no fixed number of trials."
  - q: "What does P(X equals k) mean?"
    a: "It is the chance of getting exactly k successes or events. For example, with 10 coin tosses, P(X equals 5) is the chance of getting exactly 5 heads."
  - q: "What does P(X up to k) mean?"
    a: "It is the chance of getting k or fewer successes or events. It adds up the chances for 0, 1, 2, all the way up to k."
  - q: "What values can p take in a binomial distribution?"
    a: "p must be between 0 and 1. It is the chance of success on one trial, so 0.5 means a 50 percent chance on each trial."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

Some questions ask for the chance of an exact count, such as exactly 5 heads in 10 coin tosses, or exactly 2 calls in an hour. The binomial distribution answers the first kind of question, where you have a fixed number of trials, and the Poisson distribution answers the second kind, where events happen at an average rate. This calculator gives you both chances for your numbers: the chance of exactly k, written P(X equals k), and the chance of k or fewer, written P(X up to k).

## Try next

- {{link:TLS-0430}}
- {{link:TLS-0461}}

## How to use

Pick Binomial or Poisson from the first box. For a binomial problem, type n, the number of trials, p, the chance of success on one trial, and k, the number of successes you want. For a Poisson problem, type lambda, the average rate, and k, the number of events you want. Press Calculate probability and read the answer under the buttons. The bars below the answer show the chance for each count from 0 upwards, so you can see the shape of the distribution. Press Try an example to work out n 10, p 0.5 and k 5, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

For a binomial distribution, the chance of exactly k successes in n trials is the number of ways to pick k successes from n trials, times p to the power k, times 1 minus p to the power n minus k. The number of ways to pick k from n is n factorial divided by k factorial times n minus k factorial. For a Poisson distribution, the chance of exactly k events is e to the power minus lambda, times lambda to the power k, divided by k factorial. In both cases, the chance of k or fewer is the sum of the chances for 0, 1, 2, all the way up to k.

## Worked example

Pick Binomial, enter n 10, p 0.5 and k 5, then press Calculate probability. The tool shows P(X equals 5) is 0.2461 and P(X up to 5) is 0.623. You can check the first answer: there are 252 ways to pick 5 heads from 10 tosses, and each single run of 10 tosses has a chance of 0.5 to the power 10, which is 0.0009765625, so 252 times 0.0009765625 is 0.2461, which matches the tool. For a Poisson check, pick Poisson, enter lambda 3 and k 2. The tool shows P(X equals 2) is 0.2240, because e to the power minus 3 is 0.0498, times 9 divided by 2 is 4.5, and 0.0498 times 4.5 is 0.2240.

## What the result means

P(X equals k) tells you how likely your exact count is, and P(X up to k) tells you how likely it is to get that many or fewer. A small P(X equals k) does not mean the count is strange on its own, because any single exact count can be small. Look at P(X up to k) too: if it is very small, such as 0.01, then getting k or fewer is rare, and if it is near 1, then getting k or fewer is normal. The bars show where the likely counts sit, so you can see at a glance whether your k is near the middle or out in the tail.
