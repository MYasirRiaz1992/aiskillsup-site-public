---
id: TLS-0073
title: Breadcrumb Schema Generator
slug: breadcrumb-schema-generator
description: "Build valid BreadcrumbList JSON-LD for a page path in your browser, free and instant. Add each step name and link and copy the ready schema."
category: seo-and-content-tools
subcategory: ""
topics: [schema, json-ld, breadcrumb, seo, google]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: breadcrumb-schema-generator
faq:
  - q: "What is breadcrumb schema?"
    a: "Breadcrumb schema is a block of JSON-LD that tells search engines the path from the home page to the current page, step by step, so the path can show in search results."
  - q: "How many steps do I need?"
    a: "At least two. A home page step plus the current page is the smallest useful trail. Add one step for each level of the path between them."
  - q: "Should the last step link to the current page?"
    a: "Yes. The last step is usually the page itself, with its own name and link. The first step is usually the home page."
  - q: "Does this tool check my live page?"
    a: "No. This tool only builds the JSON-LD from the steps you add. It does not read or check any live page."
  - q: "Does the tool save or send my text?"
    a: "No. The schema is built in your browser only, and nothing you type leaves your device."
---

A breadcrumb trail shows the path from the home page to the current page, such as Home, then Free Tools, then the tool itself. Search engines can read that path from structured data called a BreadcrumbList. This tool builds that structured data as JSON-LD from the steps you add. The JSON-LD is the output of this tool. The tool does not check a live page, it only builds the code from the steps you fill in.

## Try next

- {{link:TLS-0061}}
- {{link:TLS-0001}}

## How to use

Type a name and a URL for the first step, then press Add another step for each step after it. You need at least two steps, because a trail with one step is not a path. The JSON-LD appears in the output box as you type, and the bar shows how many steps are in the list. Press Clear steps to empty every step and start again. Press Copy result to copy the JSON-LD, then paste it into your page. Press Download result to save it as a file. Your text stays on your own device the whole time, because the tool runs in your browser only.

## The logic

Each step becomes a ListItem with a position number, the name you typed and the URL you typed. The first step gets position 1, the second gets position 2, and so on. A step with a name but no URL, or a URL but no name, is not added, and the tool shows a message that asks you to complete it. Steps with both fields empty are ignored. The result is shown with two space indenting so it is easy to read, and every line is counted for the bar.

## Worked example

Add three steps. Step 1 is Home with the URL https://example.com/, step 2 is Free Tools with the URL https://example.com/free-tools, and step 3 is Word Counter with the URL https://example.com/free-tools/word-counter. The output is JSON-LD with the type BreadcrumbList and three ListItem entries, with positions 1, 2 and 3 and the names and URLs as typed. The output has 24 lines.

## What the result means

The result is a block of JSON-LD you can paste into your page. When search engines read it, they can see the full path to the page and may show that path in search results instead of the plain link. A complete result has at least two steps, each with a name and a URL. If a step is missing a name or a URL, the tool shows a message instead of the code, so fill in the missing half before you copy it.
