---
id: TLS-0337
title: Icon Size Guide
slug: icon-size-guide
description: "Look up common icon sizes in one searchable table, from favicon sizes to app icons. Find the size you need fast, with a plain note on each row."
category: image-and-design-utilities
subcategory: ""
topics: [icons, sizes, favicon, app, design]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: icon-size-guide
faq:
  - q: "What does the Icon Size Guide do?"
    a: "It shows a searchable table of common icon sizes, from favicon sizes to app icons. You type a word in the search box and the table shows only the rows that match."
  - q: "Are these sizes the current rules for each platform?"
    a: "No. The sizes are common ones from a fixed list in the tool. The tool does not check any platform's current rules, so check the platform guide before you ship an app."
  - q: "What is the most common favicon size?"
    a: "A common favicon size is 32 by 32 pixels. The table also lists 16 by 16 and 48 by 48, which are used in browser tabs and shortcuts."
  - q: "What size is an Apple touch icon?"
    a: "A common Apple touch icon is 180 by 180 pixels. It is the home screen icon on Apple devices."
  - q: "How do I save the sizes I find?"
    a: "Press Copy result to copy the rows you see, or Download result to save them as a text file. Press Clear to show the full table again."
---

Icons come in many sizes, and each size has its own job. A favicon sits in a browser tab, an app icon sits on a home screen, and a tile sits in a start menu. This guide lists the common sizes in one searchable table, so you can find the size you need fast. The sizes are common ones, and the tool does not check any platform's current rules.

## Try next

- {{link:TLS-0308}}
- {{link:TLS-0314}}

## How to use

Type a word in the search box, for example favicon, app, or 180. The table filters at once and shows only the rows that match. The result line tells you how many rows match. Press Try an example to see the favicon rows. Press Copy result to copy the rows you see, or Download result to save them as a text file. Press Clear to empty the search box and show all 12 sizes again, or press Escape on your keyboard to clear.

## The logic

The table holds a fixed list of 12 icon sizes written in the tool, each with a name, a width, a height, a use, and a platform. The search looks at all of those words, in lower case, and keeps only the rows that hold the word you typed. A search for 180 finds the Apple touch icon, because its width is 180. A search for Android finds the Android rows. An empty search shows the whole list.

## Worked example

Type favicon in the search box. The table shows 3 rows: Favicon small at 16 by 16 pixels, Favicon standard at 32 by 32 pixels, and Favicon large at 48 by 48 pixels. All three are used as a browser tab icon, and the large one is also used for a shortcut. Type 512 next and the table shows 2 rows, the Android Chrome icon large and the PWA maskable icon, both 512 by 512 pixels.

## What the result means

Each row names the icon, its size in pixels, what it is used for, and which platform it belongs to. Use the row that matches the place your icon will appear. If you need an icon for a browser tab, use a favicon size. If you need one for a home screen, use the app icon size for that platform. Because these are common sizes only, check the platform guide before you ship a finished app.
