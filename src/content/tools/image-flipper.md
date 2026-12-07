---
id: TLS-0274
title: Image Flipper
slug: image-flipper
description: "Flip a picture left to right or top to bottom in your browser with the built in canvas tool. Pick a file, see a preview and save the result as a PNG."
category: image-and-design-utilities
subcategory: ""
topics: [image, flip, photo, design]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: image-flipper
faq:
  - q: "What does the Image Flipper do?"
    a: "It flips a picture left to right or top to bottom. You pick an image file, pick a direction, and the tool shows a preview and lets you save the flipped picture as a PNG file."
  - q: "Does my picture leave my browser?"
    a: "No. The picture never leaves your browser. The flip happens on your own device with the built in canvas tool, and nothing is sent to a server."
  - q: "What happens if I pick a file that is not an image?"
    a: "The tool shows a plain message that the file is not an image and asks you to pick an image file. It does not crash and it does not show a broken result."
  - q: "Does flipping change the size of the picture?"
    a: "No. A flipped picture keeps the same width and height. A 200 by 100 picture stays 200 by 100, only the left and right sides swap, or the top and bottom swap."
  - q: "What file type do I get when I download the result?"
    a: "You always get a PNG file, whatever type the picture started as. The file name adds flipped to the end, for example photo-flipped.png."
---

A picture that faces the wrong way is easy to fix. This tool flips it left to right or top to bottom in your browser, shows a preview, and lets you save the result as a PNG file. Your picture never leaves your browser.

## Try next

- {{link:TLS-0027}}
- {{link:TLS-0057}}

## How to use

Pick an image file with the file button. Pick flip horizontal or flip vertical from the list. The preview updates at once, with the picture size shown below it. Press Try an example to see a sample picture flipped. Press Copy result to copy the result summary, or Download result to save the flipped picture as a PNG file. Press Clear to start again, or press Escape on your keyboard to clear. If you pick a file that is not an image, the tool shows a plain message and asks you to pick an image file.

## The logic

The tool reads the picture with the built in canvas tool in your browser. For a horizontal flip, it draws the picture with the left and right sides swapped, so what was on the left ends up on the right. For a vertical flip, it draws the picture with the top and bottom swapped, so what was on top ends up at the bottom. The width and height never change, because a flip only mirrors the picture. The tool then saves that canvas as a PNG file.

## Worked example

Press Try an example. The sample picture is 200 by 100 pixels, with a blue half, an orange half, a white block and the word Sample on it. With flip horizontal picked, the result is still 200 by 100 pixels, but the orange half that was on the left is now on the right. The file you download is sample-flipped.png. With flip vertical picked instead, the result is also 200 by 100 pixels, only upside down.

## What the result means

The preview is the flipped picture, exactly as it will be saved. The sizes under it tell you the width and height in pixels, plus the output file size in kilobytes. A horizontal flip is right for a picture that faces the wrong way, such as a selfie that looks mirrored. A vertical flip is right for a picture that is upside down. If the file will not open, try another image file, because the first file may not be a valid picture.
