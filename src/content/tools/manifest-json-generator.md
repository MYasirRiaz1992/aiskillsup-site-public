---
id: TLS-1454
title: Manifest JSON Generator
slug: manifest-json-generator
description: "Build a web app manifest JSON from your app name and colours, free in your browser. Copy the ready file and add it to your site in a few minutes."
category: web-development-tools
topics: [web app manifest, json, pwa, web development, installable app]
entities: [JSON]
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: manifest-json-generator
faq:
  - q: "What is a web app manifest?"
    a: "A web app manifest is a small JSON file that tells a browser about your web app. It holds the app name, colours and start page, so the browser can offer to install it."
  - q: "What is the difference between name and short name?"
    a: "Name is the full name shown on the install screen. Short name is the shorter label shown under the app icon on a home screen, where space is tight."
  - q: "What does the display setting do?"
    a: "Display sets how the app looks when it opens. Standalone hides the browser bars, fullscreen hides all browser parts, and browser opens it like a normal web page."
  - q: "Where do I put the manifest file?"
    a: "Save the file as manifest.json in your site folder, then link it from each page with a link tag that points to it. Browsers read it from that link."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the JSON is made in your browser only."
---

A web app manifest is a small JSON file that tells a browser about your web app. It holds the app name, the colours, the start page and how the app should look when it opens. With a manifest, a browser can offer to install your site as an app on a phone or a computer, with its own icon on the home screen. Without one, the site is just a page in a browser tab.

## Try next

- {{link:TLS-1392}}
- {{link:TLS-0001}}

## How to use

Type your app name, such as My App. The short name fills in from the app name if you leave it blank. Add a short description if you want one, and keep the start URL as a slash for the home page. Pick a display mode, then pick a theme colour and a background colour. Press Generate manifest JSON and read the answer under the buttons. Press Try an example to see the file for My App, or press Clear to start again. Press Copy result to copy the JSON, or Download result to save it as manifest.json.

## The logic

The tool builds a JSON object with six main fields: name, short_name, start_url, display, theme_color and background_color. It adds a description field only when you type one. The short name falls back to the full name when it is blank, and the start URL falls back to a slash. The JSON is printed with two space indents, so it is easy to read and to check by eye.

## Worked example

Type My App as the app name and leave the short name blank. Keep the start URL as a slash and the display as standalone. Press Generate manifest JSON. The tool shows a file that starts with "name": "My App" and "short_name": "My App". You can check the answer: the name is copied exactly as typed, the short name matches it because the box was blank, and the theme colour and background colour are the colours you picked.

## What the result means

The result is a complete manifest file, ready to save as manifest.json and link from your pages. Check that the name is spelled as you want it, because that name shows on the install screen. If the colours look wrong, pick new ones and make the file again. The file itself does not install the app, it only gives the browser the facts it needs to offer the install.
