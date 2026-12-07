---
id: TLS-0167
title: User Agent Parser
slug: user-agent-parser
description: "Paste a user agent string to see its browser, version, operating system and device type. It uses a small built-in list and runs in your browser only."
category: web-development-tools
subcategory: ""
topics: [user agent, browser, operating system, device, web]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: user-agent-parser
faq:
  - q: "What is a user agent string?"
    a: "It is a short line of text that a browser sends with each request. It names the browser, its version, the operating system and the device, so a site can tell what is visiting it."
  - q: "Where do I find my user agent string?"
    a: "You can copy it from your browser settings or from a site that shows it. Paste the whole line into the box here and the tool will break it into parts."
  - q: "Why does it use a built-in list?"
    a: "The tool checks the string against a small built-in list of known browsers and systems. It does not load anything from anywhere, so it works offline, but it may not know very new browsers."
  - q: "What does device type mean?"
    a: "It tells you if the visit came from a desktop, a mobile phone or a tablet. The tool reads words like Mobile, Tablet and iPad in the string to decide."
  - q: "Does the tool send my user agent anywhere?"
    a: "No. It reads the string in your browser only and never sends it anywhere. Your pasted text stays on your own device."
---

A user agent string is a long line of text that names the browser, its version, the operating system and the device. It is hard to read as it is, because the names and numbers sit close together. This tool breaks that line into four clear parts: browser, browser version, operating system and device type, so you can see at a glance what visited your site.

## Try next

- {{link:TLS-0092}}
- {{link:TLS-0157}}

## How to use

Paste a user agent string into the box. The tool reads it as you type and shows the browser, the version, the operating system and the device type below the box, with bars for the version number and the length of the string. Press Try an example to see a Chrome string on Windows. Press Copy result to copy the four parts as plain text, or Download result to save them as a text file. Press Clear to start again, or press Escape in the box to clear it. The tool uses a small built-in list of known browsers and systems, and it may not know very new browsers.

## The logic

The tool checks the string for known browser names in order. It looks for Edge first, then Opera, Chrome, Firefox, Safari and Internet Explorer, and it takes the version number that follows the name. Then it checks for the operating system: Windows 10 or 11, Windows 8.1, Windows 7, Android, iOS, macOS, ChromeOS or Linux. Then it checks the device: iPad or Tablet means a tablet, Mobile, iPhone or Android means a mobile phone, and anything else counts as a desktop. If the box is empty, it shows a plain error and asks you to paste a string first.

## Worked example

Press Try an example. The string is a Chrome string on Windows. The tool shows the browser as Chrome, the version as 120.0.0.0, the operating system as Windows 10 or 11, and the device type as Desktop. Paste a Firefox string instead, like Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:120.0) Gecko/20100101 Firefox/120.0, and it shows Firefox, version 120.0, Windows 10 or 11, and Desktop.

## What the result means

The browser and version tell you which browser made the request and how new it is, so you can tell if a visitor uses an old browser that may not support a new feature. The operating system tells you the platform, and the device type tells you if the visitor was on a phone, a tablet or a desktop. If the browser shows as Unknown browser, the string is from a browser that is not in the built-in list, and the version and system may still be right.
