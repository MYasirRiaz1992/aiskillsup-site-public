---
id: TLS-0677
title: Economic Order Quantity Calculator
slug: economic-order-quantity-calculator
description: "Work out the best order size from annual demand, order cost and holding cost. See the plain square root formula and a worked example with a clear answer."
category: finance-and-everyday-calculators
topics: [inventory, orders, business, costs, stock]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: economic-order-quantity-calculator
faq:
  - q: "What is the economic order quantity?"
    a: "It is the order size that keeps order costs and holding costs in balance. Ordering too often raises order costs, and ordering too much at once raises holding costs. This size sits between the two."
  - q: "What is annual demand?"
    a: "Annual demand is how many units you expect to sell or use in a full year. Use a full year of past sales if you have it, or a careful estimate for a new product."
  - q: "What is order cost?"
    a: "Order cost is what it costs to place one order, such as paperwork, staff time and delivery charges. It is the cost per order, not the cost of the goods in the order."
  - q: "What is holding cost?"
    a: "Holding cost is what it costs to keep one unit in stock for a year, such as storage, insurance and money tied up in stock. Type the cost per unit per year."
  - q: "Can I save the result?"
    a: "Yes. Press Download result after you work out the order quantity and the tool saves your inputs, the formula and the order quantity as a plain text file."
---

Work out the economic order quantity, the order size that keeps order costs and holding costs in balance. Type annual demand, order cost and holding cost per unit per year, and the tool gives the best order size in units.

## Try next

- {{link:TLS-0612}}
- {{link:TLS-0613}}

## How to use

Type your annual demand in units, your order cost and your holding cost per unit per year, then press Work out order quantity. The tool shows the economic order quantity in units, rounded to 2 decimal places, with a bar chart of the annual demand, the order cost and the order quantity. Press Try an example to work out the example with annual demand of 1200, an order cost of 50 and a holding cost of 2. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The formula is plain: the square root of (2 times annual demand times order cost divided by holding cost). When annual demand or order cost rises, the best order size rises, because each order should cover more units. When holding cost rises, the best order size falls, because keeping stock is dearer, so smaller and more frequent orders make sense.

## Worked example

Use the example: annual demand is 1200, order cost is 50 and holding cost is 2. Then 2 times 1200 times 50 is 120000, divided by 2 is 60000, and the square root of 60000 is about 244.95 units. Try a second case: annual demand of 2400, an order cost of 25 and a holding cost of 1.5 give about 282.84 units.

## What the result means

The result is the number of units to order each time. Order about this many units per order to keep the two costs in balance. The answer is a guide, not a strict rule, so round it to a pack size your supplier sells if the exact number is not practical.
