---
id: TLS-0570
title: Weighted Average Cost Calculator
slug: weighted-average-cost-calculator
description: "Work out the average cost of stock bought at different prices. Type each purchase with units and price to find the weighted average cost per unit."
category: finance-and-everyday-calculators
topics: [weighted average cost, average cost, stock cost, inventory cost, unit cost]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: weighted-average-cost-calculator
faq:
  - q: "What is the weighted average cost?"
    a: "The weighted average cost is the total amount you spent divided by the total units you bought. It gives bigger purchases more weight than smaller ones, so it shows the true average cost per unit."
  - q: "Why not use a simple average of the prices?"
    a: "A simple average treats every price the same, even if you bought only a few units at one price and many units at another. The weighted average counts each price by how many units you bought at it."
  - q: "Can I list more than two purchases?"
    a: "Yes. Add one line per purchase in the form units=price. The tool adds up all the units and all the costs before it works out the average."
  - q: "What happens if a purchase line is wrong?"
    a: "The tool shows a plain message, such as a line needing the form units=price or a units number above zero. Fix that line and press Calculate again."
  - q: "Can I download the result?"
    a: "Yes. Press Download result after you calculate and the tool saves it as a plain text file you can keep or print."
---

When you buy the same stock at different prices, a simple average can mislead you. This free weighted average cost calculator works out the true average cost per unit, giving more weight to the bigger purchases.

## Try next

- {{link:TLS-0552}}
- {{link:TLS-0555}}

## How to use

Type your purchases in the box, one per line in the form units=price, for example 10=10 on one line and 10=12 on the next line. Press Calculate and the tool shows each purchase with its cost, the total units, the total cost, and the weighted average cost per unit, with a bar chart of the purchase costs. Press Try an example to check the tool with two purchases of 10 units at 10 and 10 units at 12. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The tool reads each line, splits it at the equals sign, and keeps the units and the price. It multiplies units by price for each purchase to get the cost of that purchase, then adds up all the units and all the costs. The weighted average cost is the total cost divided by the total units. A bigger purchase counts more in the result than a smaller one, because its cost makes up a bigger share of the total.

## Worked example

Use the example: 10 units at 10 and 10 units at 12. The first purchase costs 10 times 10, which is 100. The second purchase costs 10 times 12, which is 120. Total cost is 100 plus 120, which is 220, and total units are 10 plus 10, which is 20. The weighted average cost is 220 divided by 20, which is 11 per unit. If instead you bought 30 units at 10 and 10 units at 12, the average would be 10.50, much closer to 10 because the cheaper purchase is bigger.

## What the result means

The weighted average cost tells you what each unit really cost you on average, counting bigger purchases more. Use it to price your stock, to work out the value of the stock you still hold, and to see your true profit when you sell. If the average is close to your latest price, your recent purchases dominate. If it is far from the latest price, older purchases still carry a lot of weight.
