---
id: TLS-0071
title: Product Schema Generator
slug: product-schema-generator
description: "Build valid Product JSON-LD for an online shop page in your browser, free and instant. Add the price, brand and rating and copy the ready schema."
category: seo-and-content-tools
subcategory: ""
topics: [schema, json-ld, product, seo, shop]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: product-schema-generator
faq:
  - q: "What is Product schema?"
    a: "Product schema is a block of JSON-LD that tells search engines the name, price, brand, availability and rating of a product on a shop page, so the page can show richer details in search results."
  - q: "Why does the rating need a review count?"
    a: "A rating on its own says little, because one review and one hundred reviews can give the same number. The review count shows how many buyers gave that rating, so add both when you have them, or leave both empty."
  - q: "What if my product is out of stock?"
    a: "Choose Out of stock in the availability list. The output then says the product is out of stock, and you can rebuild the schema when stock returns."
  - q: "Does this tool check my live page?"
    a: "No. This tool only builds the JSON-LD from the fields you fill in. It does not read or check any live page."
  - q: "Does the tool save or send my text?"
    a: "No. The schema is built in your browser only, and nothing you type leaves your device."
---

A product page can carry structured data that tells search engines the name, price, brand and rating of the product. This tool builds that structured data for you as JSON-LD, which is a small block of code you paste into your shop page. The JSON-LD is the output of this tool. The tool does not check a live page, it only builds the code from the fields you fill in.

## Try next

- {{link:TLS-0053}}
- {{link:TLS-0057}}

## How to use

Type the product name, a short description, the price and the currency code, such as USD. Choose the availability from the list, and add the brand name when you know it. The rating and the review count are optional, so leave them empty when the product has no reviews yet. The JSON-LD appears in the output box as you type, and the bar shows how many of the seven fields you have filled. Press Clear fields to empty every field and start again. Press Copy result to copy the JSON-LD, then paste it into your page. Press Download result to save it as a file. Your text stays on your own device the whole time, because the tool runs in your browser only.

## The logic

The tool builds one JSON object with the type Product. The price and currency go into an Offer block, together with the availability, which becomes a schema.org value such as https://schema.org/InStock. The brand becomes a Brand with a name, and it is added only when you fill it in. When you give a rating, the tool adds an AggregateRating with the rating value and the review count. The rating must be a number from 1 to 5, and the review count must be a whole number of 0 or more. The result is shown with two space indenting so it is easy to read, and every line is counted for the bar.

## Worked example

Fill in the name Wireless Bluetooth Headphones, the description Light wireless headphones with 20 hours of battery life, the price 49.99, the currency USD, the availability In stock, the brand SoundPro, the rating 4.5 and the review count 128. The output is JSON-LD with the type Product, an Offer with the price 49.99 in USD and the availability InStock, and an AggregateRating with the rating value 4.5 from 128 reviews. All seven fields are filled, and the output has 21 lines.

## What the result means

The result is a block of JSON-LD you can paste into your product page. When search engines read it, they can see the name, price, brand, availability and rating without guessing from the page text. A complete result with the name, price and currency filled in is ready to use. If you gave a rating, check that the AggregateRating block shows the right value and review count. If a field is empty, the tool leaves it out of the output, so check the output box and fill in any field that is missing before you copy it.
