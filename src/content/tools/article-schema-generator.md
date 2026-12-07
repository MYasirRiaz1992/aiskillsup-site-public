---
id: TLS-0070
title: Article Schema Generator
slug: article-schema-generator
description: "Build valid Article JSON-LD for a blog post or news article in your browser, free and instant. Fill in the headline, author and date, then copy it."
category: seo-and-content-tools
subcategory: ""
topics: [schema, json-ld, article, seo, google]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: article-schema-generator
faq:
  - q: "What is Article schema?"
    a: "Article schema is a block of JSON-LD that tells search engines the headline, author, publish date and publisher of an article, so they can understand the page better."
  - q: "Where do I put the JSON-LD on my page?"
    a: "Paste the copied code inside the head section of your article page, or in the body if your site builder does not let you edit the head. The code works in either place."
  - q: "Do I need an image URL?"
    a: "No. The image field is optional. Add it when the article has a main image, because a clear image can help the article show better in search results."
  - q: "Does this tool check my live page?"
    a: "No. This tool only builds the JSON-LD from the fields you fill in. It does not read or check any live page."
  - q: "Does the tool save or send my text?"
    a: "No. The schema is built in your browser only, and nothing you type leaves your device."
---

Search engines understand an article better when the page carries structured data that names the headline, the author, the publish date and the publisher. This tool builds that structured data for you as JSON-LD, which is a small block of code you paste into your page. The JSON-LD is the output of this tool. The tool does not check a live page, it only builds the code from the fields you fill in.

## Try next

- {{link:TLS-0055}}
- {{link:TLS-0056}}

## How to use

Type the headline of your article, the author name, the publish date and the publisher name. Add a short description and the image URL when you have them. The JSON-LD appears in the output box as you type, and the bar shows how many of the six fields you have filled. Press Clear fields to empty every field and start again. Press Copy result to copy the JSON-LD, then paste it into your page. Press Download result to save it as a file. Your text stays on your own device the whole time, because the tool runs in your browser only.

## The logic

The tool takes the six fields and builds one JSON object. The object starts with the context https://schema.org and the type Article. The headline, date and description go in as plain text. The author becomes a Person with a name, and the publisher becomes an Organization with a name. The image is added only when you fill in an image URL, and the description is added only when you write one. The result is shown with two space indenting so it is easy to read, and every line is counted for the bar.

## Worked example

Fill in the headline How to Start Learning English at Home, the author name Ayesha Khan, the date 2026-12-01 and the publisher name AISkillsUp Academy. Leave the description and the image empty. The output is JSON-LD with the type Article, the headline as written, the author as a Person named Ayesha Khan, the date 2026-12-01 and the publisher as an Organization named AISkillsUp Academy. Four of the six fields are filled, and the output has 14 lines.

## What the result means

The result is a block of JSON-LD you can paste into your article page. When search engines read it, they can see the headline, author, date and publisher without guessing from the page text. A complete result with the headline, author, date and publisher filled in is ready to use. If a field is empty, the tool leaves it out of the output, so check the output box and fill in any field that is missing before you copy it.
