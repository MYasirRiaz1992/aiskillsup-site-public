---
id: TLS-0300
title: Image Merger
slug: image-merger
description: "Merge two pictures into one in your browser. Put them side by side or one above the other, see a preview of the merged picture and save it as a PNG file."
category: image-and-design-utilities
subcategory: ""
topics: [image, merge, combine, photo]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: image-merger
faq:
  - q: "What does the Image Merger do?"
    a: "It merges two pictures into one picture. You pick the two pictures and a direction, and the tool shows a preview and lets you save the merged picture as a PNG file."
  - q: "Does my picture leave my browser?"
    a: "No. Your pictures never leave your browser. The merge happens on your own device with the built in canvas tool, and nothing is sent to a server."
  - q: "Which merge directions can I pick?"
    a: "You can pick side by side or one above the other. Side by side puts the second picture to the right of the first, and stacked puts the second picture below the first."
  - q: "How big is the merged picture?"
    a: "Side by side adds the widths together and keeps the taller height. Stacked adds the heights together and keeps the wider width. A 200 by 100 picture plus a 100 by 50 picture side by side gives 300 by 100 pixels."
  - q: "What file do I get when I download the result?"
    a: "You get a PNG file of the merged picture. The file name keeps the first picture name and adds merged at the end, for example photo-merged.png."
---

Two pictures can become one picture. This tool merges two pictures side by side or one above the other in your browser, shows a preview, and lets you save the result. Your pictures never leave your browser and the merge happens in the browser.

## Try next

- {{link:TLS-0274}}
- {{link:TLS-0278}}

## How to use

Pick the first image file, then pick the second image file. Then pick a merge direction: side by side or one above the other. The tool merges the pictures at once and shows a preview, with the merged size below it. Press Try an example to see two sample pictures merged. Press Copy result to copy the result summary, or Download result to save the merged picture. Press Clear to start again, or press Escape on your keyboard to clear. If you pick a file that is not an image, the tool shows a plain message and asks you to pick an image file.

## The logic

The tool draws both pictures on one canvas. Side by side adds the two widths together and the merged height is the taller of the two heights. One above the other adds the two heights together and the merged width is the wider of the two widths. A 200 by 100 picture plus a 100 by 50 picture side by side gives a merged picture of 300 by 100 pixels. The shorter picture leaves white space where the taller picture goes past it. The finished canvas is saved as a PNG file.

## Worked example

Press Try an example. The first sample picture is 200 by 100 pixels and the second is 100 by 50 pixels. With the side by side direction, the merged picture is 300 by 100 pixels. Switch to one above the other and the merged picture is 200 by 150 pixels. The downloaded file is sample-merged.png.

## What the result means

The preview is the merged picture, exactly as it will be saved. The bars under it tell you the width of each picture, plus the merged width and height and the output file size. If one picture is much smaller than the other, the merged picture has white space next to the small picture. Pick pictures with matching heights for side by side, or matching widths for one above the other, for the neatest result.
