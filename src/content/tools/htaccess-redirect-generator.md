---
id: TLS-0067
title: Htaccess Redirect Generator
slug: htaccess-redirect-generator
description: Make Apache RewriteRule lines for moved pages in your browser, free and instant. Choose 301 or 302 and exact or wildcard matching, then copy the rules.
category: seo-and-content-tools
subcategory: ""
topics: [seo, redirect, htaccess, apache, rewrite]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: htaccess-redirect-generator
faq:
  - q: "What is an htaccess redirect?"
    a: "It is a RewriteRule line in an htaccess file on an Apache server. The server reads the line and sends a visit to an old path on to a new address."
  - q: "When should I use 301 and when 302?"
    a: "Use 301 when the move is permanent and the old address will not come back. Use 302 when the move is only for a short time and the old address will be used again later."
  - q: "What is the difference between exact and wildcard matching?"
    a: "Exact matching sends only that one old path to the new address. Wildcard matching sends that path and everything under it, keeping the rest of the path at the end of the new address."
  - q: "Does the tool test a live server?"
    a: "No. The rules are the output of this tool. It does not test a live server, it only builds the rules from the rows you type."
  - q: "Does the tool save or send my rows?"
    a: "No. The rules are worked out in your browser only, and your rows never leave your device."
---

When a page moves, an htaccess file on an Apache server can send visitors from the old path to the new address. A RewriteRule line does that job, and it can match one exact path or a whole group of paths under one path. This tool builds those RewriteRule lines for you, with the redirect type and the match type you choose, so you can copy them and use them on your server.

## Try next

- {{link:TLS-0061}}
- {{link:TLS-0058}}

## How to use

Click in the rules box and type one rule per line. Write the old path first, then a space, then the full new address, starting with http or https, then a space and the type, 301 or 302, then a space and the match type, exact or wildcard. If you leave out the type it is 301, and if you leave out the match type it is exact. The rules update with every keystroke, so there is no button to press. The result shows how many rules were built and how many rows have a problem, and the bar shows the rule count against the row count. Press Clear rules to empty the box and start again. Press Copy result to copy the rules, which you can paste into your htaccess file where the rewrite engine is on. Your rows stay on your own device the whole time, because the tool runs in your browser only. The rules are the output of this tool, and the tool does not test a live server.

## The logic

The tool reads each line you type as one rule. A rule must have an old path and a new address, with the type and the match type after them if you give them. The old path must start with a slash. The new address must start with http or https. The type must be 301 or 302, and the match type must be exact or wildcard. A rule that breaks any of these checks is listed as a row with a problem, and no rule is built for it. A rule that passes gives one RewriteRule line. An exact rule matches only that one path. A wildcard rule matches that path and everything under it, and it keeps the rest of the old path at the end of the new address. The bar fills in proportion to the number of rows, so two rules from two rows fill the whole bar.

## Worked example

Take two rules. The first rule is the old path /old-tools, the new address https://aiskillsup.com/free-tools/, the type 301, and the match type exact. The second rule is the old path /blog-old, the new address https://aiskillsup.com/blog/, the type 302, and the match type wildcard. Paste those two rules into the box and the tool builds 2 rules, with 0 rows with a problem. The rules are:

    RewriteRule ^old-tools$ https://aiskillsup.com/free-tools/ [R=301,L]
    RewriteRule ^blog-old(.*)$ https://aiskillsup.com/blog/$1 [R=302,L]

The bar fills to 100 percent, which is 2 rules out of 2 rows. Now take a rule with the type 303, and the tool counts it as a row with a problem, because the type must be 301 or 302. Press Try an example to load the worked example rules and see the same result.

## What the result means

A rule count that matches the row count means every row was valid and every rule is ready to use. Copy the rules and add them to your htaccess file, then test each old address in a browser to check that it sends you to the new address. A row with a problem means that row needs fixing before its rule can be built, so read the message for that row, fix the old path, the new address, the type, or the match type, and check the count again. If a wildcard rule sends a page to the wrong place, check the new address and the rest of the path it keeps, because the server adds that rest to the end of the new address.
