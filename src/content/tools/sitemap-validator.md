---
id: TLS-0063
title: Sitemap Validator
slug: sitemap-validator
description: Check a pasted sitemap XML in your browser, free and instant. Count the URLs, find entries with no page address, and spot dates that are not real dates.
category: seo-and-content-tools
subcategory: ""
topics: [seo, sitemap, xml, urls, google]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: sitemap-validator
faq:
  - q: "What does this tool check?"
    a: "It checks the sitemap XML you paste. It counts the URL entries, finds entries with no page address, and checks each lastmod date to see if it is a real calendar date."
  - q: "Does the tool check a live sitemap on my site?"
    a: "No. It checks only the XML text you paste into the box. It does not open your site or read a live sitemap file."
  - q: "What counts as a bad date?"
    a: "A date is bad if it is not in the form year month day, or if it is not a real calendar date. The date 2026-02-30 is bad, because February never has 30 days."
  - q: "What is a missing page address?"
    a: "A URL entry with no loc value has no page address. Search engines cannot use an entry like that, because they do not know which page it points to."
  - q: "Does the tool save or send my sitemap?"
    a: "No. The check is worked out in your browser only, and your sitemap text never leaves your device."
---

A sitemap is a list of the pages on a website, written in XML, that helps search engines find those pages. A small mistake in that list can make a page hard to find, so it is worth checking the list before you use it. This tool reads the sitemap XML you paste, counts the URL entries, and flags the problems it finds, so you can fix them in your sitemap file.

## Try next

- {{link:TLS-0055}}
- {{link:TLS-0061}}

## How to use

Click in the sitemap box and paste your sitemap XML. The check updates with every keystroke, so there is no button to press. The result shows the total number of URL entries, how many are valid, how many have no page address, and how many have a bad date. The bars show the same three counts against the total. Press Clear sitemap to empty the box and start again. Press Copy result to copy a short line with the counts, which you can paste into a form or a message. Your sitemap text stays on your own device the whole time, because the tool runs in your browser only. This tool checks the pasted XML only, not a live sitemap on your site.

## The logic

The tool looks for a urlset element first. If it finds none, it says so, because a real sitemap starts with that element. Then it reads each url entry in turn. An entry is valid when it has a page address in its loc value and its lastmod date, if it has one, is a real date. A date must be in the form year month day, such as 2026-12-01, and the month and day must be real. February has 29 days only in a leap year, so 2026-02-30 is always bad. An entry with no loc value counts as missing a page address, and an entry with a bad date counts as a bad date. The bars fill in proportion to the total number of URL entries.

## Worked example

Take a small sitemap with three URL entries. The first entry has the page address https://aiskillsup.com/ and the date 2026-12-01, so it is valid. The second entry has the date 2026-12-02 but no page address, so it counts as missing a page address. The third entry has the page address https://aiskillsup.com/about/ and the date 2026-02-30, which is not a real date, so it counts as a bad date. Paste this sitemap into the box and the tool shows 3 total URLs, 1 valid URL, 1 missing page address, and 1 bad date. Press Try an example to load this exact sitemap and see the same result.

## What the result means

A valid count that matches the total count means every entry has a page address and a real date, or no date at all, so the sitemap is ready to use. A missing page address count above zero means some entries point nowhere, so add the loc value for each of those entries in your sitemap file. A bad date count above zero means some dates are typed wrong or are not real calendar dates, so fix each date to the form year month day with a real month and day. If the tool says no urlset element was found, check that you pasted the full sitemap XML and not only part of it.
