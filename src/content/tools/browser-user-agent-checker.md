---
id: TLS-1378
title: Browser User Agent Checker
slug: browser-user-agent-checker
description: "See what your browser shares in its user agent string, including the browser name and version, operating system and device type, in plain words."
category: web-development-tools
topics: [user agent, browser, web development, operating system, device detection]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: browser-user-agent-checker
faq:
  - q: "What is a user agent string?"
    a: "A user agent string is a short text label your browser sends to websites. It names the browser and its version, the operating system, and often the device type."
  - q: "Does this tool only show my own browser?"
    a: "Yes. Pressing Detect my browser reads the user agent string of the browser you are using right now. It cannot see any other browser or any other person."
  - q: "Can I check a different user agent string?"
    a: "Yes. Paste any user agent string into the box and press Analyse user agent, and the tool will break that string into browser, version, operating system and device type."
  - q: "Is a user agent string proof of which browser someone uses?"
    a: "No. A user agent string can be changed, and some browsers send a string that looks like another browser for compatibility, so treat it as a hint, not as proof."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the check runs in your browser only, and nothing is sent anywhere."
---

Every browser sends a short text label called a user agent string when it visits a website. That label names the browser, its version, the operating system and often the device type. This checker reads the label from your own browser and breaks it into plain words, so you can see exactly what websites learn about your setup.

## Try next

- {{link:TLS-0051}}
- {{link:TLS-0057}}

## How to use

Press Detect my browser to read the user agent string from the browser you are using now, and the tool will break it into browser, version, operating system and device type. To check a different string, paste it into the box and press Analyse user agent. Press Try an example to test a Chrome on Windows user agent string, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

The tool reads the user agent string and looks for known markers in order. Edge is checked before Chrome, because Edge also contains the Chrome marker. Chrome, Firefox, Opera and Safari are then checked by their own markers, with the version taken from the number after the marker. The operating system is found from markers such as Windows, Android, iPhone, iPad, Mac OS X and Linux. The device type is Tablet when the string mentions iPad or Tablet, Mobile when it mentions Mobile, iPhone or Android, and Desktop otherwise.

## Worked example

Take the user agent string for Chrome on Windows: Mozilla slash 5.0 (Windows NT 10.0; Win64; x64) AppleWebKit slash 537.36 (KHTML, like Gecko) Chrome slash 120.0.0.0 Safari slash 537.36. The Chrome marker gives the browser Chrome and the version 120.0.0.0. The Windows NT 10.0 marker gives the operating system Windows 10 or 11. There is no Mobile marker, so the device type is Desktop.

## What the result means

The browser name and version tell you which browser sent the string and how new it is, which matters for testing a website. The operating system tells you the platform the browser runs on, and the device type tells you whether the visitor is on a desktop, a phone or a tablet. Remember that this only shows what the string says. A browser can send a different string, so use this result to understand and test, not to identify a person.
