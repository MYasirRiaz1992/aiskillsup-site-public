---
id: TLS-0083
title: Google Search Operators Builder
slug: google-search-operators-builder
description: Build a sharp Google search query in your browser, free and instant. Type keywords, add site, file type and phrase operators, then copy the finished query.
category: seo-and-content-tools
subcategory: ""
topics: [seo, google, search, operators, research]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: google-search-operators-builder
faq:
  - q: "What is a search operator?"
    a: "A search operator is a short command that narrows a search. For example, site limits results to one site, filetype limits results to one file type, and a minus sign leaves out a word."
  - q: "What does the tool output?"
    a: "The tool outputs one search query string. That query is the output itself. The tool does not run the search, and it does not send your text anywhere."
  - q: "How do I search only one site?"
    a: "Type the site address in the site box, for example example.com. The tool adds site:example.com to the query, so results come only from that site."
  - q: "How do I search for an exact phrase?"
    a: "Type the phrase in the exact phrase box. The tool wraps it in double quotes, so Google looks for those words together in that exact order."
  - q: "How do I leave out a word?"
    a: "Type the word in the words to exclude box. The tool adds a minus sign before it, so pages with that word are left out of the results."
---

A plain keyword search returns millions of pages, and most of them are not what you need. Search operators fix that. They tell Google to look only on one site, only in one file type, only in page titles, or only for an exact phrase. This tool builds that kind of query for you. You type the keywords and fill in the operators you need, and the tool joins everything into one finished search query that you can copy and paste into Google.

## Try next

- {{link:TLS-0027}}
- {{link:TLS-0012}}

## How to use

Type your main keywords in the first box. Then fill in any operators you need. Type a site address to search only that site, a file type such as pdf to find only files of that type, words that must appear in the page title, words that must appear in the page address, an exact phrase, and words to leave out. The finished query updates as you type, and the count and the bar show how many operators you have used. Press Clear form to empty all the boxes and start again. Press Copy result to copy the query, or press Download result to save it as a text file. The query is built in your browser only, so your text never leaves your device.

## The logic

The tool joins the parts in a fixed order: keywords first, then site, filetype, intitle and inurl, then the exact phrase in double quotes, then each excluded word with a minus sign in front. Empty boxes add nothing to the query, so you can use any mix of operators. Words to exclude are split on spaces and commas, and each word gets its own minus sign. The operator count counts the six operator boxes that are not empty. The query is the output itself. The tool does not run the search.

## Worked example

Take the keywords free online courses, the site example.com, the file type pdf, the title word beginner, the address word guide, the exact phrase learn english, and the excluded word paid. The tool builds this exact query: free online courses site:example.com filetype:pdf intitle:beginner inurl:guide "learn english" -paid. The operator count is 6, because all six operator boxes are filled, and the bar fills to 100 percent, which is 6 out of 6. Paste that query into Google to search only example.com for pdf files about free online courses for beginners, with the phrase learn english, and without the word paid.

## What the result means

A query with operators is much narrower than a plain keyword search, so the results you get should match what you actually want. A count of 0 operators means you have a plain keyword search, which is fine for a broad look, but adding one or two operators usually helps. A count of 6 means every operator is in use, which is a very narrow search, so if you get too few results, remove one operator and try again. The tool builds the query only. It does not run the search, so paste the query into Google to see the results.
