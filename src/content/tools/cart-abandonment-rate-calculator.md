---
id: TLS-0681
title: Cart Abandonment Rate Calculator
slug: cart-abandonment-rate-calculator
description: "Work out the cart abandonment rate from carts started and orders completed. See what share of shoppers leave without buying and why it matters."
category: finance-and-everyday-calculators
topics: [cart abandonment, ecommerce, checkout, shoppers, sales]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: cart-abandonment-rate-calculator
faq:
  - q: "What is the cart abandonment rate?"
    a: "The cart abandonment rate is the share of shoppers who start a cart but do not finish the order. It is shown as a percent, and a lower rate means more carts turn into orders."
  - q: "What figures do I need?"
    a: "You need the number of carts started and the number of orders completed in the same period. The orders completed cannot be more than the carts started."
  - q: "Can the number of carts started be zero?"
    a: "No. The tool needs at least one cart started, because dividing by zero has no answer. If no cart was started, there is no rate to work out yet."
  - q: "Why do shoppers leave their carts?"
    a: "Common reasons are high shipping cost, a long checkout, forced account sign up, or a payment step that fails. Check each step of your checkout to find the weak point."
  - q: "Can I save the result?"
    a: "Yes. Press Download result after the calculation and the tool saves the carts started, the orders completed, the carts abandoned and the rate as a plain text file."
---

Work out the cart abandonment rate from carts started and orders completed. See what share of shoppers leave without buying and why it matters. It is a simple way to see how well your checkout turns interest into sales.

## Try next

- {{link:TLS-0645}}
- {{link:TLS-0659}}

## How to use

Type the number of carts started and the number of orders completed for the same period, then press Calculate cart abandonment rate. The tool shows the number of carts abandoned and the rate as a percent, with a bar chart of carts started, orders completed and carts abandoned. Press Try an example to work out the rate from 100 carts started and 30 orders completed. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The tool takes the carts started, takes away the orders completed, and divides the result by the carts started. The formula is cart abandonment rate equals carts started minus orders completed, divided by carts started, times 100. The number of carts started must be more than zero, the orders completed cannot be more than the carts started, and neither figure can be negative. The answer is rounded to two decimal places.

## Worked example

Use the example: 100 carts were started and 30 orders were completed. That means 70 carts were abandoned. Divide 70 by 100 and multiply by 100, and the cart abandonment rate is 70 percent. A second check: 200 carts started and 50 orders completed give 150 abandoned carts, and 150 divided by 200 times 100 is 75 percent.

## What the result means

The result is the percent of carts that did not turn into orders. If the rate is 70 percent, 70 out of every 100 carts were left behind. A high rate points to a problem in the checkout, such as surprise shipping cost or a hard payment step. A lower rate means the checkout works well. Compare the rate month by month to see whether checkout changes help more shoppers finish their orders.
