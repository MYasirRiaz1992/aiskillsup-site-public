---
id: TLS-0608
title: Quotation Generator
slug: quotation-generator
description: "Build a quotation for your customer. Add items with quantities and prices to get a quote with the total worked out for you."
category: finance-and-everyday-calculators
topics: [quotation, quote, pricing, sales, customer]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: quotation-generator
faq:
  - q: "What is a quotation?"
    a: "A quotation is a document a seller sends to a customer with the price of goods or work. It lists the items, the quantities, the prices and the total amount."
  - q: "How do I add items?"
    a: "Type one item on each line in the form name=quantity=price, such as Pens=10=50. The tool works out the total for each line and the total for the whole quote."
  - q: "How long is a quotation valid?"
    a: "A quotation is often valid for 30 days. Tell the customer the valid period when you send the quote, so they know how long the price holds."
  - q: "What is the difference between a quotation and an invoice?"
    a: "A quotation gives the price before the customer agrees to buy. An invoice asks for payment after the goods or work are delivered."
  - q: "Can I download the quotation?"
    a: "Yes. Press Download result after you generate the quotation and the tool saves it as a plain text file you can keep or send to your customer."
---

Build a quotation for your customer. Type the customer, the quote date and the items with their quantities and prices, and the tool works out the total for each line and for the whole quote.

## Try next

- {{link:TLS-0555}}
- {{link:TLS-0538}}

## How to use

Type the customer name and the quote date. Then type the items in the box, one item on each line, in the form name=quantity=price, such as Pens=10=50. Press Generate and the tool shows the quotation with a line total for each item and the total for the whole quote, plus a bar chart of the line totals. Press Try an example to check the tool with 10 pens at 50 each. Press Clear to start again, Copy result to copy the quote, or Download result to save it as a text file.

## The logic

The tool reads each item line and splits it into a name, a quantity and a price. It multiplies the quantity by the price to get the line total, then adds all the line totals to get the quote total. The chart under the result shows one bar for each item, so you can see at a glance which item costs the most.

## Worked example

Use the example: the customer is Sara Ahmed, the quote date is 2026-12-06, and the item line is Pens=10=50. Multiply 10 by 50 to get 500. The quotation shows Pens at 10 times 50, which is $500.00, and the quote total is $500.00. If you add a second line Paper=20=100, the paper line is 20 times 100, which is $2000.00, and the quote total becomes $2500.00.

## What the result means

The result is a complete quotation with the customer, the date, each item with its quantity and price, and the total amount. Send it to your customer so they know exactly what they will pay before they agree to buy. Check the prices and the total before you send it, and make sure every item matches what the customer asked for.
