---
id: TLS-0609
title: Invoice Generator
slug: invoice-generator
description: Make a simple invoice in your browser. Add your business and client details and up to five items, and the tool adds up the total for you.
category: finance-and-everyday-calculators
topics: [invoice, billing, finance, business]
entities: []
priority: P1
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: invoice-generator
faq:
  - q: "What does the invoice generator make?"
    a: "It makes a plain text invoice with your business name, client name, invoice number, date, up to five line items, and the total amount."
  - q: "How many items can I add to an invoice?"
    a: "Up to five items. Each item has a description, a quantity and a unit price, and the tool works out the total for each line."
  - q: "Does the tool work out the total for me?"
    a: "Yes. Each line total is the quantity times the unit price, and the invoice total is the sum of all the line totals."
  - q: "Is my invoice information sent anywhere?"
    a: "No. Everything you type stays in your browser, and the invoice is built on your own device."
  - q: "Can I use the invoice to bill a client?"
    a: "Yes. Copy the invoice text into an email or download the text file and send it to your client as a simple bill."
---

An invoice tells a client what work was done and how much to pay. This tool makes a simple plain text invoice in your browser. You fill in your business and client details and up to five items, and the tool adds up every line and gives you the total.

## Try next

- {{link:TLS-0407}}
- {{link:TLS-0002}}

## How to use

First, fill in your business name, the client name, the invoice number and the date. Next, add your items: each item has a description, a quantity and a unit price. Press Build invoice to see the invoice text and a preview card that shows the items and the total. Press Copy result to copy the invoice, or Download result to save it as invoice.txt. Press Try an example to test the tool with a sample invoice, or Clear to start again.

## How it works

The tool takes each item and multiplies the quantity by the unit price to get the line total, rounding each line to two decimal places. Then it adds all the line totals together to get the invoice total. Items with no description, no quantity and no price are left out. The preview card shows the same items and the total in the same order as the text.

## Worked example

Set the business name to Bright Media, the client to Green Shop, the invoice number to INV-001 and the date to 2026-12-06. Add the item Web design, quantity 3, unit price 10. Add the item Logo design, quantity 3, unit price 10. Press Build invoice. Each line total is 3 times 10, which is 30.00, and the invoice total is 30.00 plus 30.00, which is 60.00. The text line reads 2 items, total $60.00.

## What the result means

The items line tells you how many items are on the invoice, and the total tells you the full amount the client should pay. Each line total shows the quantity times the unit price, so you can check that every item was priced right. If the total looks wrong, check the quantity and unit price of each item, then build the invoice again.
