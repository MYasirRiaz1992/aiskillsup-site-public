---
id: TLS-0676
title: Safety Stock Calculator
slug: safety-stock-calculator
description: "Work out safety stock from daily usage, lead time, demand variation and service factor. See the plain formula and a worked example you can check."
category: finance-and-everyday-calculators
topics: [inventory, stock, safety stock, business, orders]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: safety-stock-calculator
faq:
  - q: "What is safety stock?"
    a: "Safety stock is extra stock you hold to cover demand that is higher than usual or a delivery that is late. It sits on top of your normal stock and helps you avoid running out."
  - q: "What is the service factor?"
    a: "The service factor sets how sure you want to be that you do not run out. A factor of 1.65 goes with a 95 percent service level, and a factor of 1.28 goes with a 90 percent service level."
  - q: "What is demand standard deviation?"
    a: "Demand standard deviation is a number that shows how much daily demand moves up and down around its average. A bigger number means demand swings more, so you need more safety stock."
  - q: "Does daily usage change the safety stock?"
    a: "In this formula, daily usage does not change the safety stock. The safety stock comes from the service factor, the demand standard deviation and the lead time. Daily usage matters for the reorder point instead."
  - q: "Can I save the result?"
    a: "Yes. Press Download result after you work out the safety stock and the tool saves your inputs, the formula and the safety stock as a plain text file."
---

Work out the safety stock to hold so you do not run out when demand is higher than usual. The tool uses daily usage, lead time in days, demand standard deviation and a service factor, and it shows the formula in plain words.

## Try next

- {{link:TLS-0613}}
- {{link:TLS-0645}}

## How to use

Type your daily usage, lead time in days, demand standard deviation and service factor, then press Work out safety stock. The tool shows the safety stock in units, rounded to 2 decimal places, with a bar chart of the daily usage, the lead time and the safety stock. Press Try an example to work out the example with daily usage of 10, a lead time of 5 days, a demand standard deviation of 2 and a service factor of 1.65. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The formula is plain: service factor times demand standard deviation times the square root of lead time. A higher service factor means you want more cover, so the safety stock rises. A bigger demand standard deviation also raises it, because demand swings more. A longer lead time raises it too, because you must cover more days of uncertain demand.

## Worked example

Use the example: daily usage is 10, lead time is 5 days, demand standard deviation is 2 and the service factor is 1.65, which goes with a 95 percent service level. The square root of 5 is about 2.236, so 1.65 times 2 times 2.236 gives about 7.38 units. With a service factor of 1.28, which goes with a 90 percent service level, and the same other numbers, the answer is about 5.72 units.

## What the result means

The result is the extra stock to hold above your normal needs. Add it to the stock you expect to use during lead time to set your reorder point. If the result looks small, check that your demand standard deviation is right, because a low number here means you told the tool that demand is very steady.
