---
id: TLS-0310
title: Screenshot Mockup Frame Generator
slug: screenshot-mockup-frame-generator
description: "Put a screenshot inside a browser window frame or a phone frame in your browser. Pick a picture, choose a frame, preview it and save a PNG."
category: image-and-design-utilities
subcategory: ""
topics: [screenshot, mockup, frame, browser, phone]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: screenshot-mockup-frame-generator
faq:
  - q: "What does the Screenshot Mockup Frame Generator do?"
    a: "It draws your picture inside a browser window frame or a phone frame, so it looks like a real screenshot on a screen. You pick a picture and a frame, then save the result as a PNG file."
  - q: "Does my picture leave my browser?"
    a: "No. Your picture never leaves your browser. The frame is drawn on your own device with the built in canvas tool, and nothing is sent to a server."
  - q: "What does the browser window frame look like?"
    a: "It adds a light grey top bar 36 pixels tall, with three small round dots in red, orange and green, like the buttons at the top of a browser window, plus a white address bar shape."
  - q: "What does the phone frame look like?"
    a: "It adds a dark border 20 pixels wide on every side, so the picture sits inside a phone shape. The picture itself is not resized."
  - q: "What happens if I pick a file that is not an image?"
    a: "The tool shows a plain message that the file is not an image and asks you to pick an image file. It does not crash and it does not show a broken result."
---

A plain screenshot can look dull in a post or a guide. This tool puts your picture inside a browser window frame or a phone frame, so it looks like a real screen, and lets you save it as a PNG file. Your picture never leaves your browser.

## Try next

- {{link:TLS-0273}}
- {{link:TLS-0285}}

## How to use

Pick an image file with the file button. Pick Browser window or Phone from the frame list. The preview updates at once, with the original size and the framed size shown below it. Press Try an example to see a sample picture in a frame. Press Copy result to copy the result summary, or Download result to save the framed picture as a PNG file. Press Clear to start again, or press Escape on your keyboard to clear. If you pick a file that is not an image, the tool shows a plain message and asks you to pick an image file.

## The logic

The tool reads the picture with the built in canvas tool in your browser. For the browser window frame it makes a canvas that is the same width as the picture and 36 pixels taller, draws a light grey top bar with three small round dots and a white address bar shape, then draws the picture under the bar. For the phone frame it makes a canvas 40 pixels wider and 40 pixels taller, draws a dark border, then draws the picture with 20 pixels of space on every side.

## Worked example

Press Try an example. The sample picture is 200 by 100 pixels, and the browser frame is picked. The framed picture is 200 by 136 pixels, because the top bar adds 36 pixels to the height and nothing to the width. With the phone frame picked instead, the same picture comes out as 240 by 140 pixels, because 20 pixels of padding on each side adds 40 to the width and 40 to the height. The file you download is sample-mockup.png.

## What the result means

The preview is the framed picture, exactly as it will be saved. The sizes under it tell you the original width and height and the framed width and height in pixels. If the frame looks too small or too big, check the size of your picture first: the browser frame only adds height, and the phone frame adds 40 pixels to both sides. If the file will not open, try another image file, because the first file may not be a valid picture.
