---
id: TLS-0062
title: Sitemap XML Generator
slug: sitemap-xml-generator
description: Turn a list of page addresses into a valid sitemap XML file that search engines can read. Set the change frequency and priority, then copy the file.
category: seo-and-content-tools
subcategory: ""
topics: [seo, sitemap, xml, crawlers]
entities: []
priority: P1
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
toolType: browser
toolFolder: sitemap-xml-generator
faq:
  - q: "Where does the sitemap file go?"
    a: "Save it with the name sitemap.xml at the root of your site, so it opens at your site address followed by /sitemap.xml."
  - q: "What does priority mean?"
    a: "Priority is a hint from 0.0 to 1.0 about which pages matter most on your site. The home page is often 1.0 and other pages are lower."
  - q: "How many addresses can a sitemap hold?"
    a: "One sitemap file can hold up to 50,000 addresses. Larger sites split the list into several sitemap files."
  - q: "Do I need a sitemap if my site is small?"
    a: "It is still useful, because it helps search engines find every page, even one with no links pointing to it."
---

A sitemap is an XML file that lists the pages of a website so search engines can find them all, even pages that have few links pointing to them. It is a simple list, but it must follow the sitemap format exactly, or crawlers will ignore it. This tool turns your list of addresses into a valid sitemap file.

## How to use

Paste your page addresses in the box, one full address per line, starting with http or https. Choose how often the pages change, such as weekly, and set the priority from 0.0 to 1.0, where 1.0 means the most important pages. Press Generate sitemap and the XML file appears in the box below. Press Copy file, then save it with the name sitemap.xml at the root of your site.

## Formula or logic

The tool builds a standard sitemap document. It starts with the XML header and the urlset tag, then adds one url block for each address you pasted. Each block holds the address, the change frequency and the priority. Lines that are empty or that are not full web addresses are skipped, so a stray word in your list cannot break the file. Special characters in an address are escaped, so an ampersand in a link cannot break the XML.

## Worked example

Paste two addresses: https://example.com/ and https://example.com/about. Choose weekly and a priority of 0.5, then press Generate. The tool shows a sitemap with two url blocks, each with its address, a changefreq of weekly and a priority of 0.5, wrapped in the urlset tag. Save it as sitemap.xml and search engines can read the whole list.

## What the result means

The result is a list of your pages in the format search engines read. The count shows how many pages made it into the file, so check it matches the list you pasted. A page is left out only when its address is missing or is not a full address starting with http or https. When the list is complete, save the file at the root of your site.

