---
id: TLS-0296
title: Image Filter Editor
slug: image-filter-editor
description: "Apply a sepia, invert, saturate, hue rotate, warm or cool filter to a picture in your browser. Upload an image and download the result as a PNG file."
category: image-and-design-utilities
subcategory: ""
topics: [image, filter, sepia, photo]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: image-filter-editor
faq:
  - q: "What does the Image Filter Editor do?"
    a: "It changes the look of a picture with one of six filters: sepia, invert, saturate, hue rotate, warm or cool. You pick an image and a filter, and the tool shows a preview you can download as a PNG file."
  - q: "Does my picture leave my browser?"
    a: "No. The picture never leaves your browser. The filter is applied on your own device, and nothing is sent to a server."
  - q: "What does the sepia filter do?"
    a: "Sepia gives the picture an old brown photo look. It mixes the red, green and blue of each pixel with the standard sepia amounts, so white becomes a warm cream colour."
  - q: "What does the invert filter do?"
    a: "Invert flips every colour to its opposite. Each red, green and blue amount becomes 255 minus itself, so light becomes dark and dark becomes light."
  - q: "What file do I get when I download the result?"
    a: "You get a PNG file. The file name keeps the picture name and adds the filter name at the end, for example photo-sepia.png."
---

A filter can give a plain picture a whole new mood. This tool applies sepia, invert, saturate, hue rotate, warm or cool in your browser, shows a preview, and lets you save the result as a PNG file. Your picture never leaves your browser.

## Try next

- {{link:TLS-0274}}
- {{link:TLS-0280}}

## How to use

Pick an image file with the file button. Pick a filter from the list: sepia, invert, saturate, hue rotate, warm or cool. The preview changes at once when you pick a new filter. Press Try an example to see a sample picture filtered. Press Copy result to copy the result summary, or Download result to save the filtered picture. Press Clear to start again, or press Escape on your keyboard to clear. If you pick a file that is not an image, the tool shows a plain message and asks you to pick an image file.

## The logic

Each filter changes the red, green and blue of every pixel with its own rule. Invert is the simplest: each amount becomes 255 minus itself. Sepia uses the standard sepia mix: the new red is 0.393 times red plus 0.769 times green plus 0.189 times blue, with similar mixes for green and blue, and each result is kept between 0 and 255. Saturate makes colours stronger with a fixed strength of 1.5. Hue rotate turns the colours around the colour wheel by 90 degrees. Warm adds red and takes away blue, and cool does the opposite, adding blue and taking away red.

## Worked example

Take the pixel (10, 20, 30). With the invert filter it becomes (245, 235, 225), because 255 minus 10 is 245, 255 minus 20 is 235 and 255 minus 30 is 225. Take a white pixel (255, 255, 255) with the sepia filter. The new red is 344.505, which is kept at 255, the new green is 306.765, which is kept at 255, and the new blue is 238.935, which becomes 238, so white becomes the warm cream colour (255, 255, 238).

## What the result means

The preview is the filtered picture, exactly as it will be saved. The sizes under it tell you the width and height in pixels, plus the output file size in kilobytes. If a filter looks too strong, try another one: warm and cool are gentle, sepia is soft and old looking, and invert is the most dramatic. Pick the filter you like and download it.
