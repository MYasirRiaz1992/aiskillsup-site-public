---
id: TLS-0539
title: Reverse VAT Calculator
slug: reverse-vat-calculator
description: "Take VAT out of a price that already includes it. Enter the total price and the VAT rate to see the net price before tax and the VAT amount."
category: finance-and-everyday-calculators
topics: [reverse VAT calculator, VAT refund, net price, value added tax, tax calculator]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: reverse-vat-calculator
faq:
  - q: "When do I need a reverse VAT calculator?"
    a: "Use it when you only know the price with tax and you need the price before tax, for example to fill in an invoice or a tax return."
  - q: "Why do you divide by 1.20 for 20 percent VAT?"
    a: "A total with 20 percent VAT is 120 percent of the net price. Dividing by 1.20 turns the total back into 100 percent, which is the net price."
  - q: "What if I do not know the VAT rate?"
    a: "You need the rate for the answer to be right. Check the receipt, the invoice or the tax rate for that item in your country."
  - q: "Can the VAT amount be more than the net price?"
    a: "Only if the rate is above 100 percent, which does not happen with normal VAT rates. With common rates the VAT amount is smaller than the net price."
  - q: "Does the tool round the answer?"
    a: "Yes. Amounts are rounded to two decimal places, so a net price of 1000 stays 1000 and odd amounts show two digits after the point."
---

When a price already includes VAT, the tax part is hidden inside the total. This free reverse VAT calculator pulls it back out. Enter the total price and the VAT rate, and the tool shows the net price before tax and the VAT amount.

## Try next

- {{link:TLS-0012}}
- {{link:TLS-0027}}

## How to use

Type the total price with VAT in the first box, for example 1200. Type the VAT rate in percent in the second box, for example 20. Press Calculate and the tool shows the net price before VAT and the VAT amount, with a small bar chart. Press Try an example to check the tool with a total of 1200 at 20 percent VAT. Press Clear to start again, Copy result to copy the answer, or Download result to save it as a text file.

## The logic

The tool divides the total by 1 plus the rate over 100 to get the net price. Then it takes the net price away from the total to get the VAT amount. For a 20 percent rate, it divides by 1.20. For a 10 percent rate, it divides by 1.10.

## Worked example

Total 1200 including 20 percent VAT. Divide 1200 by 1.20 to get a net price of 1000. Take 1000 away from 1200 to get VAT of 200. Total 550 including 10 percent gives a net price of 500 and VAT of 50.

## What the result means

The net price is what the seller keeps before tax. The VAT amount is the tax part of the price. Use these two numbers for invoices, tax returns and price checks.
