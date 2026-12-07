---
id: TLS-1403
title: App Icon Size Calculator
slug: app-icon-size-calculator
description: "Find the right app icon size for iOS, Android and the web, with a clear list of standard sizes and the use each size fits, free in your browser."
category: image-and-design-utilities
topics: [app icon, icon size, iOS, Android, web, design]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: app-icon-size-calculator
faq:
  - q: "What size is an iOS app icon?"
    a: "The App Store icon for iOS is 1024 by 1024 pixels. The icon shown on an iPhone home screen is 180 by 180 pixels, and the iPad home screen icon is 152 by 152 pixels."
  - q: "What size is an Android app icon?"
    a: "The Google Play Store icon is 512 by 512 pixels. Launcher icons range from 192 by 192 pixels on the densest screens down to 48 by 48 pixels on the least dense screens."
  - q: "What size should a website favicon be?"
    a: "A common favicon set is 32 by 32 pixels and 48 by 48 pixels, with 64 by 64 pixels for larger displays. A web app install icon is 192 by 192 pixels, with a large version at 512 by 512 pixels."
  - q: "Should I design at the largest size first?"
    a: "Yes. Draw the icon at the largest size, 1024 by 1024 pixels for iOS, then scale it down for the smaller uses. Scaling down keeps edges sharp, while scaling up makes the icon look soft."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the size lookup runs in your browser only."
---

Every app store and platform asks for icons in its own sizes, and a wrong size gets your icon rejected or shown blurry. An iOS app needs a 1024 by 1024 pixel App Store icon plus smaller home screen icons, Android needs a 512 by 512 pixel store icon plus launcher sizes, and a website needs favicons and install icons. This tool tells you the exact size for each use, so you can export the right files the first time.

## Try next

- {{link:TLS-0012}}
- {{link:TLS-0057}}

## How to use

Pick the platform from the first list: iOS, Android, or Web. Then pick what the icon is for from the second list, which changes to match the platform. Press Show icon size and read the answer under the buttons. The bars below the answer show all the standard sizes for that platform, from the largest to the smallest. Press Try an example to see the iOS App Store icon size, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

The tool holds a fixed table of standard sizes for each platform. For iOS the sizes are 1024, 180, 152, 120, 87 and 60 pixels square. For Android the sizes are 512, 192, 144, 96, 72 and 48 pixels square. For the web the sizes are 512, 192, 180, 64, 48 and 32 pixels square. Every icon is square, so the width and the height are the same number. Picking a platform and a use looks the size up in the table, and the bars show each size as a share of the largest size on that platform.

## Worked example

Pick iOS as the platform and App Store icon as the use, then press Show icon size. The tool shows the App Store icon is 1024 by 1024 pixels. As a second check, pick Android and Google Play Store icon, and the tool shows 512 by 512 pixels. The standard sizes across all three platforms are 1024, 512, 192, 180, 152, 120, 96, 64 and 48 pixels, and each one fits a different use, from the store listing down to a small favicon.

## What the result means

The result is the exact pixel size to export for that use. If you export a smaller image, the store or the phone will stretch it and it will look soft. If you export a larger image, it may be rejected or cropped. The bars help you plan the full set: make one clean master icon at the largest size, then export every smaller size from it. The sizes follow the current store and platform guides, and the tool assumes square icons with no rounded corners added by you, since the platform adds the corners itself.
