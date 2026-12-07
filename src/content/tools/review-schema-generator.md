---
id: TLS-0075
title: Review Schema Generator
slug: review-schema-generator
description: Build Review JSON-LD for a book, product or movie in your browser. Fill in the item, author, rating and review text, then copy the ready to paste code.
category: seo-and-content-tools
subcategory: ""
topics: [seo, schema, review, json-ld, structured data]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: review-schema-generator
faq:
  - q: "What is Review schema?"
    a: "Review schema is a small block of JSON-LD code that tells search engines about a review. It names the item, the author, the rating and the review text in a form search engines can read."
  - q: "Where do I put the JSON-LD code?"
    a: "Paste the code into the head section of the page that shows the review, or into the page body with a script block. The tool gives you the full code, ready to paste."
  - q: "What rating values can I use?"
    a: "Use a number from 1 to 5. You can use a half step such as 4.5. A value below 1 or above 5 will not pass, so the tool will ask you to fix it."
  - q: "Does the tool check my live page?"
    a: "No. The tool builds JSON-LD from the fields you fill in. It does not check a live page, and it does not read any page on your site."
  - q: "Does the tool save or send my review?"
    a: "No. The JSON-LD is built in your browser only, and your text never leaves your device."
---

A review on its own is plain text, and search engines can only guess what it means. Review schema turns that same review into structured data, so search engines can read the item name, the item type, the author, the star rating and the review text. This tool builds that JSON-LD code for you from the fields you fill in. The JSON-LD is the output. The tool does not check a live page.

## Try next

- {{link:TLS-0055}}
- {{link:TLS-0056}}

## How to use

Fill in the item name, the item type such as Book, Product or Movie, the author name, a rating from 1 to 5, the review body and the date published. The JSON-LD updates with every keystroke, so there is no button to press. The result tells you how many fields you filled in and how many lines the output has. Press Clear form to empty all the fields and start again. Press Copy result to copy the full JSON-LD, which you can paste into your page. Press Download result to save the code as a JSON file. Your text stays on your own device the whole time, because the tool runs in your browser only.

## The logic

The tool builds a plain object with the context set to schema.org and the type set to Review. The itemReviewed block takes the item type you typed, or Product when you leave the type blank, and the item name. The author block names the review author as a Person. The reviewRating block holds the rating value with a best rating of 5. The review body and the date published are added as plain text. Fields you leave blank are left out of the code, except the item type, which falls back to Product. The output is written with JSON.stringify using a 2 space indent, so the code is easy to read.

## Worked example

Take a review of the book Dune. Fill in the item name Dune, the item type Book, the author name Ayesha Khan, the rating 5, the review body "A rich and gripping story with a world that feels real on every page." and the date published 2026-11-20. The tool builds JSON-LD with the @type Review, an itemReviewed block of type Book named Dune, an author named Ayesha Khan, a reviewRating of 5 out of 5, and the review body you typed. All 6 fields are filled, and the output is ready to copy.

## What the result means

A ready result means the JSON-LD is complete and valid as text, and you can paste it into your page. A message that asks you to add a field means a required field is empty, so fill it in and the output will update. A message about the rating means the rating is missing or outside the range of 1 to 5, so type a number in that range. The tool only builds the code. It does not promise that search engines will show stars or rich results for your page, because that choice belongs to the search engine.
