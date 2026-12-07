---
id: TLS-0611
title: Delivery Note Generator
slug: delivery-note-generator
description: "Build a delivery note for your order. Add items with quantities to get a note that lists everything included in the delivery."
category: finance-and-everyday-calculators
topics: [delivery note, delivery, shipping, order, logistics]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: delivery-note-generator
faq:
  - q: "What is a delivery note?"
    a: "A delivery note is a document that travels with goods. It lists everything in the delivery so the person who receives it can check the items."
  - q: "How do I add items?"
    a: "Type one item on each line in the form name=quantity, such as Pens=10. The tool lists each item and works out the total number of units."
  - q: "Does a delivery note show prices?"
    a: "No. A delivery note lists items and quantities only. It does not show prices. Use an invoice or a quotation for prices."
  - q: "Who signs a delivery note?"
    a: "The person who receives the goods signs it to confirm the delivery arrived. Keep a signed copy as proof of delivery."
  - q: "Can I download the delivery note?"
    a: "Yes. Press Download result after you generate the note and the tool saves it as a plain text file you can keep or send with the goods."
---

Build a delivery note for your order. Type the recipient, the delivery date and the items with their quantities, and the tool lists everything in the delivery with the total number of units.

## Try next

- {{link:TLS-0543}}
- {{link:TLS-0585}}

## How to use

Type the recipient name and the delivery date. Then type the items in the box, one item on each line, in the form name=quantity, such as Pens=10. Press Generate and the tool shows the delivery note with each item and its quantity, plus the total number of units and a bar chart of the quantities. Press Try an example to check the tool with 10 pens. Press Clear to start again, Copy result to copy the note, or Download result to save it as a text file.

## The logic

The tool reads each item line and splits it into a name and a quantity. It adds all the quantities to get the total number of units in the delivery. The chart under the result shows one bar for each item, so you can see at a glance which item has the most units.

## Worked example

Use the example: the recipient is Sara Ahmed, the delivery date is 2026-12-06, and the item line is Pens=10. The delivery note shows Pens at 10 units, and the total units are 10. If you add a second line Paper=20, the paper line is 20 units and the total units become 30.

## What the result means

The result is a complete delivery note with the recipient, the date, each item and its quantity, and the total number of units. Send it with the goods so the person who receives them can check the delivery against the note. If an item is missing or the count is wrong, the note shows what should have arrived.
