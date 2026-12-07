---
id: TLS-0064
title: Canonical Tag Generator
slug: canonical-tag-generator
description: Make a canonical link tag for any page URL in your browser, free and instant. Paste the page address and copy the ready tag to use on your page.
category: seo-and-content-tools
subcategory: ""
topics: [seo, canonical, link tag, urls, google]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: canonical-tag-generator
faq:
  - q: "What is a canonical tag?"
    a: "A canonical tag is a short link tag you put on a page to say which address is the main address for that page. Search engines use it when the same content can be reached at more than one address."
  - q: "Does the tool check a live page?"
    a: "No. The tag is the output of this tool. It does not open your page or check a live page, it only builds the tag from the address you type."
  - q: "Which address should I use as the canonical address?"
    a: "Use the one main address you want search engines to show for the page, usually the address with https and the full path, with no extra tracking text at the end."
  - q: "Why does the URL need to start with http or https?"
    a: "A canonical address must be a full web address, so search engines know exactly where the page lives. A short path on its own does not say which site the page belongs to."
  - q: "Does the tool save or send my URL?"
    a: "No. The tag is worked out in your browser only, and your URL never leaves your device."
---

Sometimes the same page can be reached at more than one address, for example with and without a trailing slash, or with extra text added to the address. Search engines may then treat those addresses as separate pages. A canonical tag tells search engines which address is the main one for the page. This tool builds that tag for you from the page address you paste, so you can copy it and use it on your page.

## Try next

- {{link:TLS-0055}}
- {{link:TLS-0056}}

## How to use

Click in the page URL box and type, or paste the full address of your page, starting with http or https. The tag updates with every keystroke, so there is no button to press. The result shows the tag itself and its length in characters, and the bar shows the tag length against a 200 character scale. Press Clear URL to empty the box and start again. Press Copy result to copy the tag, which you can paste into the head part of your page. Your URL stays on your own device the whole time, because the tool runs in your browser only. The tag is the output of this tool, and the tool does not check a live page.

## The logic

The tool reads the address you type and removes any spaces from the start and end. If the box is empty, it asks you to type a page URL. If the address does not start with http or https, it says the address must start with one of those. Otherwise it builds a link tag marked as canonical that points to your exact address. Special marks in the address, such as the and sign, quotes, and angle brackets, are changed to safe code so the tag stays valid. The bar fills in proportion to a 200 character scale, so a tag of 100 characters fills half the bar.

## Worked example

Take the page address https://aiskillsup.com/free-tools/word-counter/ and paste it into the box. The tool builds a canonical link tag that points to that same address, and the tag is 77 characters long. The bar fills to 38.5 percent, which is 77 out of 200. Now take a short address with no http or https at the start, such as aiskillsup.com, and the tool shows a plain error that says the URL must start with http or https. Add https at the start and the tag builds at once. Press Try an example to load the worked example address and see the same result.

## What the result means

A ready tag means you have a canonical tag you can use on your page. Copy it and put it in the head part of that page, so search engines see it when they read the page. An error about http or https means the address is not a full web address yet, so add the full address with https at the start. A tag that points to the wrong address means you typed the wrong address, so check the address carefully, because search engines will treat the address in the tag as the main address for the page.
