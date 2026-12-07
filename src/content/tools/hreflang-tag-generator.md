---
id: TLS-0065
title: Hreflang Tag Generator
slug: hreflang-tag-generator
description: Make hreflang link tags for pages in other languages in your browser, free and instant. Add one row per language and copy the ready tags for your pages.
category: seo-and-content-tools
subcategory: ""
topics: [seo, hreflang, languages, link tag, google]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: hreflang-tag-generator
faq:
  - q: "What is an hreflang tag?"
    a: "An hreflang tag is a short link tag that says which language and region a page is for. Search engines use it to show the right language version of a page to each reader."
  - q: "How do I write a language code?"
    a: "Use two lowercase letters, such as en for English or fr for French. You can add a region after a dash, with two uppercase letters, such as US in en-US."
  - q: "Do I need one tag for each language version?"
    a: "Yes. Add one row for each language version of the page, with that version's own page address, and the tool builds one tag for each row."
  - q: "Does the tool check a live page?"
    a: "No. The tags are the output of this tool. It does not open your pages or check a live page, it only builds the tags from the rows you type."
  - q: "Does the tool save or send my rows?"
    a: "No. The tags are worked out in your browser only, and your rows never leave your device."
---

If a page exists in more than one language, readers should see the version in their own language. Search engines need a clear signal to know which version belongs to which language and region, and that signal is the hreflang tag. This tool builds one hreflang tag for each language version you list, so you can copy the tags and use them on your pages.

## Try next

- {{link:TLS-0053}}
- {{link:TLS-0055}}

## How to use

Click in the rows box and type one row for each language version. Write the language code first, then a space, then the full page address for that version, starting with http or https. For a region, write the language code, a dash, and the two letter region code, such as en-US, then a space and the page address. The tags update with every keystroke, so there is no button to press. The result shows how many tags were built and how many rows have a problem, and the bar shows the tag count against the row count. Press Clear rows to empty the box and start again. Press Copy result to copy the tags, which you can paste into the head part of your pages. Your rows stay on your own device the whole time, because the tool runs in your browser only. The tags are the output of this tool, and the tool does not check a live page.

## The logic

The tool reads each line you type as one row. A row must have exactly two parts, a language code and a page address, with a space between them. The language part must be two lowercase letters, such as en, with an optional region part of two uppercase letters after a dash, such as US. The page address must start with http or https. A row that breaks any of these rules is listed as a row with a problem, and no tag is built for it. A row that passes all the checks gives one alternate link tag marked with that language and region and pointing to that page address. The bar fills in proportion to the number of rows, so two tags from two rows fill the whole bar.

## Worked example

Take two rows. The first row is the language code en and the page address https://aiskillsup.com/, and the second row is the language and region code en-US and the page address https://aiskillsup.com/us/. Paste those two rows into the box and the tool builds 2 tags, with 0 rows with a problem. The first tag is 67 characters long and the second tag is 73 characters long. The bar fills to 100 percent, which is 2 tags out of 2 rows. Now take a row with the language code EN in uppercase, and the tool counts it as a row with a problem, because the language code must be lowercase. Press Try an example to load the worked example rows and see the same result.

## What the result means

A tag count that matches the row count means every row was valid and every tag is ready to use. Copy the tags and put them in the head part of each language version of the page. A row with a problem means that row needs fixing before its tag can be built, so read the message for that row, fix the language code, the region code, or the page address, and check the count again. If a tag points to the wrong address, check the page address on that row, because search engines will send readers to the address in the tag.
