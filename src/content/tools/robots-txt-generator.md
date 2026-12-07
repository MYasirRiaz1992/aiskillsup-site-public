---
id: TLS-0060
title: Robots.txt Generator
slug: robots-txt-generator
description: Create a valid robots.txt file for your site in seconds. Set the user agent, block the folders you want private, and add your sitemap address.
category: seo-and-content-tools
subcategory: ""
topics: [seo, robots, crawlers, sitemap]
entities: []
priority: P1
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
toolType: browser
toolFolder: robots-txt-generator
faq:
  - q: "Where does the robots.txt file go?"
    a: "Save it with the name robots.txt at the root of your site, so it opens at your site address followed by /robots.txt."
  - q: "Does robots.txt keep a page secret?"
    a: "No. It is a polite request that good crawlers follow, but it does not hide a page. Private pages need a password or a login."
  - q: "What does User-agent star mean?"
    a: "The star means the rules apply to all crawlers, including Google, Bing and others."
  - q: "Do I need a Sitemap line?"
    a: "It is optional but useful, because it tells crawlers where to find the list of all your pages."
---

A robots.txt file sits at the root of a website and tells search engine crawlers which parts of the site they may visit and which parts they should leave alone. It is a plain text file with a few simple lines, but one wrong line can block a whole site from search results, so it is worth building it carefully.

## How to use

Type the user agent, which is usually a star to mean all crawlers. List the paths you want to block, one per line, such as /admin/ or /private/. List any paths you want to allow inside a blocked folder. Add the full address of your sitemap if you have one. Press Generate robots.txt and the file appears in the box below. Press Copy file, then save it with the name robots.txt at the root of your site, so it opens at your site address followed by /robots.txt.

## Formula or logic

The file is a list of rules in plain text. Each rule starts with User-agent, then one or more Disallow or Allow lines for that agent. A Disallow line names a path the crawler should not visit, and an Allow line names a path it may visit. The Sitemap line gives the address of your sitemap so crawlers can find all your pages. Empty lines and blank paths are left out, so the file only contains the rules you asked for.

## Worked example

Leave the user agent as a star, add /admin/ to the disallow list, and add the sitemap address https://example.com/sitemap.xml. Press Generate and the tool shows three lines: User-agent with a star, Disallow with /admin/, and a Sitemap line with your address. A crawler reading this file will visit the whole site except the admin folder.

## What the result means

The result is the file that tells crawlers which parts of your site they may visit. The Allow and Disallow lines are the rules, and the total count shows how many rules the file holds. Check that no folder you want in search results is on the Disallow list, because a wrong line can hide a whole section. When the rules are right, save the file at the root of your site.

