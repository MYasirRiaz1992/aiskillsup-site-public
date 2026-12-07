---
id: TLS-0674
title: SKU Generator
slug: sku-generator
description: "Make a SKU from a category, a product name and a variant. The tool joins the first three letters of each part with hyphens in capital letters."
category: finance-and-everyday-calculators
topics: [sku, product, inventory, code, generator]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: sku-generator
faq:
  - q: "What is a SKU?"
    a: "A SKU is a short code that names one product in a shop or store. Shops use SKUs to track stock, find products fast and tell one variant from another."
  - q: "How does the tool build the SKU?"
    a: "The tool takes the first 3 letters of the category, the first 3 letters of the first word of the product name and the first 3 letters of the variant, joins them with hyphens and makes them capital letters."
  - q: "What does the example SKU look like?"
    a: "The category SHOES, the product Running Shoes and the variant Blue 42 give the SKU SHO-RUN-BLU. Each part of the SKU comes from one of the three inputs."
  - q: "What if a word is too short?"
    a: "Each part needs at least 3 letters. If a part is shorter, the tool shows a clear error, so type a longer word for that part and try again."
  - q: "Can I save the result?"
    a: "Yes. Press Download result after you make a SKU and the tool saves the three parts and the full SKU as a plain text file."
---

Make a SKU from a category, a product name and a variant. The tool joins the first three letters of each part with hyphens, in capital letters, so each SKU is short and easy to read.

## Try next

- {{link:TLS-0639}}
- {{link:TLS-0659}}

## How to use

Type a category, a product name and a variant, then press Generate SKU. The tool shows the three parts and the full SKU, with a bar chart of the length of each input. Press Try an example to make a SKU from SHOES, Running Shoes and Blue 42. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The rule is plain. Take the first 3 letters of the category, the first 3 letters of the first word of the product name, and the first 3 letters of the variant. Make all letters capital and join the three parts with hyphens. For example, the category SHOES gives SHO, the product Running Shoes gives RUN from its first word, and the variant Blue 42 gives BLU, so the SKU is SHO-RUN-BLU. Each part needs at least 3 letters, or the tool shows an error.

## Worked example

Use the example: the category is SHOES, the product name is Running Shoes and the variant is Blue 42. The category part is SHO, the product part is RUN from the first word Running, and the variant part is BLU from Blue. Joined with hyphens in capital letters, the SKU is SHO-RUN-BLU. Change the variant to Red 41 and the SKU becomes SHO-RUN-RED.

## What the result means

The result is a SKU code built from your three inputs, ready to use for that product variant. Check that each part of the SKU matches the part you typed, so the code points to the right product. Use the same rule for all your products, and each product variant gets its own SKU that is easy to spot in a stock list.
