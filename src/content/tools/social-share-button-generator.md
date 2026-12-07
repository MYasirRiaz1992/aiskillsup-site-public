---
id: TLS-0132
title: Social Share Button Generator
slug: social-share-button-generator
description: Build share buttons for X, Facebook, LinkedIn and WhatsApp from your page address and title, then copy the code for your page.
category: web-development-tools
subcategory: ""
topics: [social, share, buttons, html, web]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: social-share-button-generator
faq:
  - q: "What do the buttons do?"
    a: "Each button links to the share page of one network, with your page address and title filled in. The reader clicks a button, checks the post on that network, and shares it from there."
  - q: "Does the tool post anything for me?"
    a: "No. The tool only builds the buttons. It does not post, it does not log in to any network, and it never sends anything from your account."
  - q: "Why do the share addresses look odd?"
    a: "The page address and title are coded so spaces and marks travel safely inside the address. For example a space becomes %20 and a colon becomes %3A."
  - q: "Which networks are covered?"
    a: "X, Facebook, LinkedIn and WhatsApp. Each one gets its own button, and all four open in a new tab so the reader does not lose your page."
  - q: "Does the tool save my page address?"
    a: "No. The buttons are built in your browser only, and your page address and title never leave your device."
---

A reader who likes your page should be able to share it in one click. Each social network has its own share page, and each one needs your page address and title passed to it in the right form. This tool builds four share buttons, for X, Facebook, LinkedIn and WhatsApp, from the address and title you type. The buttons link to the share pages, and the tool does not post anything.

## Try next

- {{link:TLS-0053}}
- {{link:TLS-0012}}

## How to use

Type the address of the page you want readers to share, for example https://example.com/my-post. Type the title of the page. The four buttons appear in the live preview, and the code updates as you type. Press Try an example to fill in a sample page. Press Copy result to copy the code, or Download result to save it as a file. Press Clear to empty the fields and start again.

## The logic

The tool codes the page address and the title so that spaces and marks travel safely inside a web address, then joins them into each network share address. X gets the address and the title as a new post draft. Facebook gets the address to share. LinkedIn gets the address for its share page. WhatsApp gets the title and the address as one message text. Each button is a plain link that opens the share page in a new tab, with rel set to noopener for safety.

## Worked example

Take the page at https://example.com/my-post with the title My Post Title. The tool builds four share addresses:

```
https://twitter.com/intent/tweet?url=https%3A%2F%2Fexample.com%2Fmy-post&text=My%20Post%20Title
https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fexample.com%2Fmy-post
https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fexample.com%2Fmy-post
https://wa.me/?text=My%20Post%20Title%20https%3A%2F%2Fexample.com%2Fmy-post
```

The coded address https%3A%2F%2Fexample.com%2Fmy-post is the same page address with each mark coded, and My%20Post%20Title is the title with spaces coded as %20. The full code is 6 lines, with one button for each address.

## What the result means

The code is a block of four buttons you can paste into your page. A reader who clicks Share on X lands on the X post page with your title and address already filled in, and the same is true for the other three networks. Nothing is posted until the reader confirms it on the network itself. The bars below the code show the four buttons, the title length and the lines of code. If a button is missing, check that the page address starts with http:// or https:// and that the title is not empty.
