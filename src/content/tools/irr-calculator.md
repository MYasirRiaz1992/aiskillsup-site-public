---
id: TLS-0517
title: "IRR Calculator"
slug: irr-calculator
description: "Work out the internal rate of return of a project from its cost and yearly cash flows, and compare it with other returns, free in your browser."
category: finance-and-everyday-calculators
topics: [irr, rate of return, project, investment, calculator]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: irr-calculator
faq:
  - q: "What is IRR in plain words?"
    a: "IRR is the yearly return a project earns on the money put in. It is the discount rate that makes the net present value exactly zero. A higher IRR means a better return."
  - q: "How do I use IRR to decide?"
    a: "Compare the IRR with the return you could earn elsewhere, such as a bank rate or another project. If the IRR is higher, the project is worth doing. If it is lower, put the money elsewhere."
  - q: "Can a project have no IRR?"
    a: "Yes. If the cash flows never pay back the cost, or if they change sign many times, there may be no single rate that makes the NPV zero. The tool tells you plainly when it cannot find one."
  - q: "How do I enter the cash flows?"
    a: "Type the cash flow for each year, separated by commas, in order. For three years of 400 each, type 400, 400, 400. The first number is year 1."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

Work out the yearly return a project earns on its cost. This calculator works in your browser only, with no sign up and no cost.

## Try next

- {{link:TLS-0505}}
- {{link:TLS-0406}}

## How to use

Type the initial cost in the first box and the yearly cash flows separated by commas in the second box. Press Calculate IRR and read the answer under the buttons. The answer reads the IRR as a percent a year. The bars below the answer show each yearly cash flow. Press Try an example to use a cost of 1,000 and cash flows of 400, 400 and 400, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

The IRR is the discount rate that makes the net present value exactly zero. In plain words, it is the yearly return the project earns on its cost. The tool finds it by narrowing down a range: it starts with a low rate where the NPV is positive and a high rate where the NPV is negative, then halves the range again and again until the rate is pinned down. Two hundred rounds of halving give an answer accurate to far more places than the two decimals shown.

## Worked example

Enter an initial cost of 1,000 and cash flows of 400, 400, 400, then press Calculate IRR. The tool shows IRR 9.70 percent a year. You can check the answer by hand: at a rate of 9.70 percent, the discounted cash flows are about 364.63, 332.24 and 302.96, which add up to about 999.83, very close to the cost of 1,000, which means the NPV is about zero, which matches the tool. At 5 percent the NPV is 89.30, and at 15 percent it is minus 86.71, so the true rate sits between them.

## What the result means

The IRR tells you the yearly return the project earns. Compare it with the return you could earn elsewhere: if the IRR is higher, the project beats the alternative, and if it is lower, the alternative wins. An IRR of 9.70 percent beats a bank rate of 5 percent but loses to an alternative earning 12 percent. IRR is best used with NPV together, because IRR alone does not show how big the project is or how much money it makes.
