---
id: TLS-0607
title: Purchase Order Generator
slug: purchase-order-generator
description: "Build a purchase order for your supplier. Add items with quantities and prices to get an order with the total worked out."
category: finance-and-everyday-calculators
topics: [purchase order, ordering, supplier, procurement, business]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: purchase-order-generator
faq:
  - q: "What is a purchase order?"
    a: "A purchase order is a document a buyer sends to a supplier to order goods. It lists the items, the quantities, the prices and the total amount."
  - q: "How do I add items?"
    a: "Type one item on each line in the form name=quantity=price, such as Pens=10=50. The tool works out the total for each line and the total for the whole order."
  - q: "What if I type a wrong line?"
    a: "The tool shows an error and tells you the line must use the form name=quantity=price. Fix the line and press Generate again."
  - q: "Can I change the order later?"
    a: "Yes. Change the items or the supplier and press Generate again to get a new order with the new total."
  - q: "Can I download the purchase order?"
    a: "Yes. Press Download result after you generate the order and the tool saves it as a plain text file you can keep or send to your supplier."
---

Build a purchase order for your supplier. Type the supplier, the order date and the items with their quantities and prices, and the tool works out the total for each line and for the whole order.

## Try next

- {{link:TLS-0552}}
- {{link:TLS-0554}}

## How to use

Type the supplier name and the order date. Then type the items in the box, one item on each line, in the form name=quantity=price, such as Pens=10=50. Press Generate and the tool shows the order with a line total for each item and the total for the whole order, plus a bar chart of the line totals. Press Try an example to check the tool with 10 pens at 50 each. Press Clear to start again, Copy result to copy the order, or Download result to save it as a text file.

## The logic

The tool reads each item line and splits it into a name, a quantity and a price. It multiplies the quantity by the price to get the line total, then adds all the line totals to get the order total. The chart under the result shows one bar for each item, so you can see at a glance which item costs the most.

## Worked example

Use the example: the supplier is ABC Supplies, the order date is 2026-12-06, and the item line is Pens=10=50. Multiply 10 by 50 to get 500. The purchase order shows Pens at 10 times 50, which is $500.00, and the order total is $500.00. If you add a second line Paper=20=100, the paper line is 20 times 100, which is $2000.00, and the order total becomes $2500.00.

## What the result means

The result is a complete purchase order with the supplier, the date, each item with its quantity and price, and the total amount. Send it to your supplier so they know exactly what you ordered and what you will pay. Check the total before you send it, and make sure every item and quantity matches what you need.
