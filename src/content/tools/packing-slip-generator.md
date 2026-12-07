---
id: TLS-0688
title: Packing Slip Generator
slug: packing-slip-generator
description: "Make a simple packing slip from an order number, a customer name and a list of items with quantities, then download it as a plain text file."
category: finance-and-everyday-calculators
topics: [packing slip, order, shipping, ecommerce, fulfilment]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: packing-slip-generator
faq:
  - q: "What is a packing slip?"
    a: "A packing slip is the paper that goes inside a parcel. It lists the order number, the customer name and the items with quantities, so the packer and the customer can check the parcel."
  - q: "How do I type the items?"
    a: "Type one item per line, with the quantity after an x, like Notebook x2. If you leave the quantity out, the tool counts that item as one."
  - q: "What does the slip show?"
    a: "It shows the order number, the customer name, each item with its quantity, and the total number of items in the order."
  - q: "Can I print the slip?"
    a: "Yes. Press Download result to save the slip as a plain text file, then open it and print it to put inside the parcel."
  - q: "Can I copy the slip?"
    a: "Yes. Press Copy result after you make the slip and paste it into an email, a message or another document."
---

Make a packing slip for an order. Type the order number, the customer name and the items with quantities, and the tool builds a plain slip you can print and put inside the parcel.

## Try next

- {{link:TLS-0612}}
- {{link:TLS-0613}}

## How to use

Type the order number and the customer name, then type the items with quantities, one item per line, like Notebook x2. Press Make packing slip. The tool shows the slip with the order number, the customer name, each item with its quantity and the total item count, with a bar chart of the item lines and the total quantity. Press Try an example to make the slip for order ORD-1001. Press Clear to start again, Copy result to copy the slip, or Download result to save it as a text file.

## The logic

The tool reads the items line by line. Each line that ends with an x and a number, like Pen x5, gives the item name and the quantity. A line with no quantity counts as one item. The tool adds up all the quantities to give the total item count, so the packer can check the parcel against the slip before sealing it.

## Worked example

Use the example: the order number is ORD-1001, the customer is Sara, and the items are Notebook x2 and Pen x5. The slip shows order ORD-1001, customer Sara, Notebook x2 and Pen x5, and a total of 7 items. That total comes from 2 notebooks plus 5 pens.

## What the result means

The result is a packing slip ready to print. Check that every item on the slip is in the parcel, and that the total count matches the items you packed. If an item is missing from the slip, add its line and make the slip again before you seal the parcel.
