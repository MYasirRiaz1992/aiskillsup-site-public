---
id: TLS-0240
title: Security Headers Reference
slug: security-headers-reference
description: "Search a plain reference table of 17 common security headers, each with its name and a short plain meaning, all kept in a fixed list."
category: web-development-tools
subcategory: ""
topics: [security, headers, reference, web, http]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: security-headers-reference
faq:
  - q: "What does the Security Headers Reference do?"
    a: "It shows a table of common security headers with a short plain meaning for each one, so you can look up what a header does without reading a long technical page."
  - q: "What is a security header?"
    a: "It is a short instruction a website sends with each page that tells the browser how to treat the page, such as only using HTTPS or blocking harmful scripts."
  - q: "How do I search the table?"
    a: "Type a header name or a word in the search box, such as policy or cookie, and the table shows only the headers that match. Clear the box to see all 17 again."
  - q: "Which headers matter most?"
    a: "Start with Strict-Transport-Security, Content-Security-Policy, X-Content-Type-Options and X-Frame-Options. Those four cover the most common risks on a normal site."
  - q: "Does the table load data from anywhere?"
    a: "No. The table is a reference list kept in a fixed list in the tool. Nothing is loaded from another site and nothing is sent anywhere."
---

Security headers are short instructions a website sends with each page, telling the browser how to treat that page. This page is a reference table of 17 common security headers, each with its name and a plain meaning. The table is a reference list kept in a fixed list in the tool, not loaded from anywhere. Type a word to search it.

## Try next

- {{link:TLS-0027}}
- {{link:TLS-0057}}

## How to use

Type a header name or a word in the search box, such as policy, cookie, or frame, and the table shows only the headers that match. Press Try an example to search for Content-Security-Policy. Press Copy result to copy the shown headers, or Download result to save them as a text file. Press Clear to empty the search box and show all 17 headers again. Press Enter to search again, or Escape to clear it.

## The logic

The tool keeps a fixed list of 17 headers, each with a name and a plain meaning written in the tool. When you type in the search box, it checks each header name and meaning for your word, ignoring upper and lower case, and keeps only the ones that match. An empty search shows all 17. The bars under the result show how many headers are shown and how many are in the list in total, so you can see at a glance if your search narrowed the table.

## Worked example

Press Try an example. The search box fills with Content-Security-Policy, and the table shows 2 headers: Content-Security-Policy and Content-Security-Policy-Report-Only. The first one lists which sources the page may load scripts, styles and images from. The second one is the test form that reports problems without blocking anything. Clear the search to see all 17 headers again.

## What the result means

Each row gives one header and what it does in plain words. If a header name appears in your site settings or in a security report, look it up here to learn what it controls. If your search shows no header, try a shorter word, such as frame instead of the full header name. The four headers to start with are Strict-Transport-Security, Content-Security-Policy, X-Content-Type-Options and X-Frame-Options.
