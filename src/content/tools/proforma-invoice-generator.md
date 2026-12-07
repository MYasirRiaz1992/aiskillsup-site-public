---
id: TLS-0610
title: Proforma Invoice Generator
slug: proforma-invoice-generator
description: "Build a proforma invoice for your customer. Add items with quantities and prices to get an invoice with the total worked out."
category: finance-and-everyday-calculators
topics: [proforma invoice, invoice, billing, sales, customer]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: proforma-invoice-generator
faq:
  - q: "What is a proforma invoice?"
    a: "A proforma invoice is a document that shows what a customer will pay before the goods are sent. It is not a request for payment, it is a preview of the final invoice."
  - q: "How do I add items?"
    a: "Type one item on each line in the form name=quantity=price, such as Pens=10=50. The tool works out the total for each line and the total for the whole invoice."
  - q: "When do I use a proforma invoice?"
    a: "Use it when a customer asks for the price and the details before they order, or when goods cross a border and customs needs the value of the goods."
  - q: "Is a proforma invoice the same as a normal invoice?"
    a: "No. A normal invoice asks for payment after the sale. A proforma invoice only shows the expected amount and does not ask for payment."
  - q: "Can I download the proforma invoice?"
    a: "Yes. Press Download result after you generate the invoice and the tool saves it as a plain text file you can keep or send to your customer."
---

Build a proforma invoice for your customer. Type the customer, the invoice date and the items with their quantities and prices, and the tool works out the total for each line and for the whole invoice.

## Try next

- {{link:TLS-0554}}
- {{link:TLS-0584}}

## How to use

Type the customer name and the invoice date. Then type the items in the box, one item on each line, in the form name=quantity=price, such as Pens=10=50. Press Generate and the tool shows the proforma invoice with a line total for each item and the total for the whole invoice, plus a bar chart of the line totals. Press Try an example to check the tool with 10 pens at 50 each. Press Clear to start again, Copy result to copy the invoice, or Download result to save it as a text file.

## The logic

The tool reads each item line and splits it into a name, a quantity and a price. It multiplies the quantity by the price to get the line total, then adds all the line totals to get the invoice total. The chart under the result shows one bar for each item, so you can see at a glance which item costs the most.

## Worked example

Use the example: the customer is Sara Ahmed, the invoice date is 2026-12-06, and the item line is Pens=10=50. Multiply 10 by 50 to get 500. The proforma invoice shows Pens at 10 times 50, which is $500.00, and the invoice total is $500.00. If you add a second line Paper=20=100, the paper line is 20 times 100, which is $2000.00, and the invoice total becomes $2500.00.

## What the result means

The result is a complete proforma invoice with the customer, the date, each item with its quantity and price, and the total amount. Send it to your customer so they can see the full price before they order or before the goods are sent. Remember that a proforma invoice does not ask for payment, so send a normal invoice when the sale is final.
