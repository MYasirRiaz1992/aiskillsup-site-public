---
id: TLS-0675
title: Inventory Reorder Point Calculator
slug: inventory-reorder-point-calculator
description: "Work out when to reorder stock from daily usage and lead time in days. Type two numbers and get the reorder point in units, with a clear worked example."
category: finance-and-everyday-calculators
topics: [inventory, stock, reorder, business, orders]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: inventory-reorder-point-calculator
faq:
  - q: "What is the reorder point?"
    a: "The reorder point is the stock level at which you should place a new order. When your stock falls to this number of units, order more so the new stock arrives before you run out."
  - q: "How do I work out daily usage?"
    a: "Look at how many units you sold or used over a recent period and divide by the number of days. For example, 300 units in 30 days means daily usage of 10 units."
  - q: "What is lead time?"
    a: "Lead time is the number of days between placing an order and the new stock arriving. If your supplier takes 5 days to deliver, the lead time is 5 days."
  - q: "What if my daily usage changes a lot?"
    a: "Use an average over a recent period that looks normal for your shop. If usage swings a lot, also keep some safety stock, so a busy week does not leave you with empty shelves."
  - q: "Can I save the result?"
    a: "Yes. Press Download result after you work out the reorder point and the tool saves the daily usage, the lead time and the reorder point as a plain text file."
---

Work out the reorder point for a product from how many units you use each day and how many days a new order takes to arrive. When stock falls to this point, it is time to order more, so the new stock arrives before you run out.

## Try next

- {{link:TLS-0612}}
- {{link:TLS-0646}}

## How to use

Type your daily usage in units and your lead time in days, then press Work out reorder point. The tool shows the reorder point in units, with a bar chart of the daily usage, the lead time and the reorder point. Press Try an example to work out the example with daily usage of 10 and a lead time of 5 days. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The reorder point is daily usage times lead time. If you use 10 units a day and a new order takes 5 days to arrive, you need 50 units on hand when you place the order, because you will use 50 units while you wait. The tool multiplies the two numbers you type and gives the answer in units.

## Worked example

Use the example: daily usage is 10 units and lead time is 5 days. Multiply 10 by 5 to get 50 units. So the reorder point is 50 units. When stock falls to 50 units, place a new order. Try a second case: daily usage of 25 units and a lead time of 4 days give a reorder point of 100 units, because 25 times 4 is 100.

## What the result means

The result is the stock level that should prompt a new order. Order when stock reaches this number, not when it reaches zero. If the result looks too low for your shop, check that your daily usage and lead time are right, and think about holding some safety stock for busy days.
