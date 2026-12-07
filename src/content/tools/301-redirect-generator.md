---
id: TLS-0066
title: 301 Redirect Generator
slug: 301-redirect-generator
description: Make Apache Redirect 301 lines for moved pages in your browser, free and instant. Add old paths and new addresses and copy the ready rules for your server.
category: seo-and-content-tools
subcategory: ""
topics: [seo, redirect, "301", apache, urls]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: 301-redirect-generator
faq:
  - q: "What is a 301 redirect?"
    a: "A 301 redirect is a permanent move. It tells browsers and search engines that a page has moved for good to a new address, so visitors and search value follow the page to its new home."
  - q: "What does a Redirect 301 line do?"
    a: "It is one line for an Apache server that sends every visit to an old path to a new address. The server reads the line and sends the visitor on at once, with no page shown in between."
  - q: "Why must the old path start with a slash?"
    a: "The old path is a path on your own site, so it starts with a slash, such as /old-page. The new address is a full web address, so it starts with http or https."
  - q: "Does the tool test a live server?"
    a: "No. The rules are the output of this tool. It does not test a live server, it only builds the rules from the pairs you type."
  - q: "Does the tool save or send my pairs?"
    a: "No. The rules are worked out in your browser only, and your pairs never leave your device."
---

When a page moves to a new address, the old address should not just break. Visitors who follow an old link and search engines that still list the old address both need to be sent to the new address. A 301 redirect does that job, because it says the move is permanent. This tool builds the Redirect 301 lines for your moved pages, so you can copy them and use them on your server.

## Try next

- {{link:TLS-0061}}
- {{link:TLS-0059}}

## How to use

Click in the pairs box and type one pair per line. Write the old path first, then a space, then the full new address, starting with http or https. The rules update with every keystroke, so there is no button to press. The result shows how many rules were built and how many rows have a problem, and the bar shows the rule count against the row count. Press Clear pairs to empty the box and start again. Press Copy result to copy the rules, which you can paste into your server setup. Your pairs stay on your own device the whole time, because the tool runs in your browser only. The rules are the output of this tool, and the tool does not test a live server.

## The logic

The tool reads each line you type as one pair. A pair must have exactly two parts, an old path and a new address, with a space between them. The old path must start with a slash. The new address must start with http or https. A pair that breaks any of these rules is listed as a row with a problem, and no rule is built for it. A pair that passes all the checks gives one line that starts with the words Redirect 301, followed by the old path and then the new address. The bar fills in proportion to the number of rows, so two rules from two rows fill the whole bar.

## Worked example

Take two pairs. The first pair is the old path /old-tools and the new address https://aiskillsup.com/free-tools/, and the second pair is the old path /word-counter-old and the new address https://aiskillsup.com/free-tools/word-counter/. Paste those two pairs into the box and the tool builds 2 rules, with 0 rows with a problem. The rules are:

    Redirect 301 /old-tools https://aiskillsup.com/free-tools/
    Redirect 301 /word-counter-old https://aiskillsup.com/free-tools/word-counter/

The bar fills to 100 percent, which is 2 rules out of 2 rows. Now take a pair with an old path that has no slash at the start, such as old-tools, and the tool counts it as a row with a problem. Press Try an example to load the worked example pairs and see the same result.

## What the result means

A rule count that matches the row count means every pair was valid and every rule is ready to use. Copy the rules and add them to your server setup, then test each old address in a browser to check that it sends you to the new address. A row with a problem means that pair needs fixing before its rule can be built, so read the message for that row, fix the old path or the new address, and check the count again. If a rule sends visitors to the wrong address, check the new address on that pair, because the server will send every visit to the address in the rule.
