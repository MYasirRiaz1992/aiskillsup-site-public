---
id: TLS-1322
title: Exponential Growth and Decay Modeler
slug: exponential-growth-decay-modeler-half
description: "Model exponential growth, exponential decay and half-life problems. Enter the starting amount, rate or half-life and time to get the final amount."
category: all-mathematics-tools
topics: [exponential growth, exponential decay, half-life, population, calculator]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: exponential-growth-decay-modeler-half
faq:
  - q: "What is exponential growth?"
    a: "Exponential growth means the amount grows by the same percent in each time unit, so the growth itself keeps getting bigger. A population growing at 5 percent a year adds more people each year than the year before."
  - q: "What is the difference between decay and half-life?"
    a: "Decay is described by a percent lost in each time unit, while half-life is described by the time it takes for half the amount to go. Both describe the same kind of falling curve, just with different numbers."
  - q: "What does the rate mean here?"
    a: "The rate is a percent per time unit. If the time is in years, a rate of 5 means 5 percent per year. Make sure the rate and the time use the same unit."
  - q: "What is half-life used for?"
    a: "Half-life is used for things like radioactive material and some medicines, where the amount falls by half over a fixed time. After one half-life, half is left, and after two half-lives, a quarter is left."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

Some amounts grow or shrink by the same percent in each time unit, and that steady percent makes the change speed up or slow down over time. A growing population adds more each year because there are more people to grow from, and a decaying sample loses less each year because there is less left to lose. This modeler covers all three common forms: growth by a percent rate, decay by a percent rate, and half-life, where you give the time it takes for half the amount to go.

## Try next

- {{link:TLS-0421}}
- {{link:TLS-0420}}

## How to use

Pick growth, decay or half-life from the list, then type the initial amount and the time. For growth or decay, type the rate in percent per time unit. For half-life, type the half-life instead of the rate. Press Calculate amount and read the answer under the buttons. The answer gives the final amount and what percent of the starting amount that is. The bars below the answer compare the starting amount with the final amount. Press Try an example to test a population of 1000 growing at 5 percent per year for 10 years, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

For growth, the final amount is the initial amount times 1 plus the rate over 100, raised to the power of the time. For decay, the final amount is the initial amount times 1 minus the rate over 100, raised to the power of the time. For half-life, the final amount is the initial amount times one half raised to the power of time divided by the half-life, because each half-life cuts the amount in half. The percent left is the final amount divided by the initial amount, times 100.

## Worked example

Pick growth, enter the initial amount as 1000, the rate as 5 and the time as 10, then press Calculate amount. The factor each year is 1.05, and 1.05 to the power 10 is about 1.62889. Multiply by 1000 to get about 1628.89, so the population is about 1628.89 after 10 years. For a half-life example, take an initial amount of 100 with a half-life of 10 years and a time of 10 years. One half-life has passed, so half is left, which is 50, or 50 percent of the starting amount.

## What the result means

The final amount tells you where the steady percent change leads after the given time, and the percent left tells you how much of the start is still there. In growth, a small rate over a long time can still give a large final amount, because the growth builds on itself. In decay and half-life, the amount falls fast at first and then more slowly, and after two half-lives only a quarter is left. If the rate and the time use different units, the answer will be wrong, so check that they match before you trust the result.
