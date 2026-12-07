---
id: TLS-0316
title: Palette from Image
slug: palette-from-image
description: "Pick the 5 most common colours from any picture in your browser. Upload an image, see the palette as hex values, and copy or save the list."
category: image-and-design-utilities
subcategory: ""
topics: [color, palette, image, design, hex]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: palette-from-image
faq:
  - q: "What does the Palette from Image tool do?"
    a: "It picks the 5 most common colours from a picture you upload and shows them as hex values, with a swatch and a share for each colour."
  - q: "Does my picture leave my browser?"
    a: "No. The colours are picked from the image pixels in the browser, and the picture never leaves your device. Nothing is sent anywhere."
  - q: "How does the tool pick the colours?"
    a: "It reads the pixels of the picture, groups close colours together in steps of 32, counts how often each colour appears, and keeps the 5 most common ones."
  - q: "What happens if I pick a file that is not an image?"
    a: "The tool shows a plain message and asks you to pick an image file such as a JPG, PNG or WebP file. It does not crash."
  - q: "Can I copy or save the palette?"
    a: "Yes. Press Copy result to copy the 5 hex values, or Download result to save the palette as a text file on your device."
---

A picture often holds the colours a design needs. This tool picks the 5 most common colours from any picture you upload and shows them as hex values with swatches. The colours are picked from the image pixels in the browser, and the picture never leaves your device.

## Try next

- {{link:TLS-0315}}
- {{link:TLS-0297}}

## How to use

Pick an image file with the file button. The tool reads the pixels, counts the colours, and shows the 5 most common ones as hex values, each with a swatch and a share of the sampled pixels. Press Try an example to see a sample picture with a red, blue and green palette. Press Copy result to copy the palette, or Download result to save it as a text file. Press Clear to start again, or press Escape on your keyboard to clear. If you pick a file that is not an image, the tool shows a plain message and asks you to pick an image file.

## The logic

The tool draws the picture on a canvas in your browser and reads the pixels from that canvas. To keep the count simple, each red, green and blue number is rounded to the nearest step of 32, so close colours count as one colour. For example, a value of 200 rounds to 192, a value of 100 rounds to 96, and 255 stays 255. The tool then counts how often each rounded colour appears and sorts the colours by that count, largest first, and keeps the top 5.

## Worked example

Press Try an example. The sample picture is mostly red, with a smaller blue part and a small green part. The palette is #ff0000 first, then #0000ff, then #00ff00, because red appears most often, blue next, and green least. The share next to each colour tells you how much of the sampled picture that colour covers.

## What the result means

The list is the palette of the picture, in order from most common to least common. The first colour is the main colour of the picture, so it often works well as a background or a main brand colour, while the later colours work well as accents. The share tells you how strong each colour is in the picture. If the palette looks plain, try a picture with more colours in it, because a picture with one flat colour can only give one strong colour.
