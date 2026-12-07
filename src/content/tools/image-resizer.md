---
id: TLS-0271
title: Image Resizer
slug: image-resizer
description: Resize an image to the exact width and height you need, with an option to keep the aspect ratio. Your image never leaves your browser.
category: image-and-design-utilities
priority: P1
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: image-resizer
faq:
  - q: "How do I resize an image?"
    a: "Choose an image, type the new width and height in pixels, then press Resize. The resized picture shows under the buttons, ready to download."
  - q: "What does keep aspect ratio mean?"
    a: "It keeps the picture in the same shape while it gets smaller or bigger. When it is on, typing a width fills in the matching height for you, so the picture never looks stretched."
  - q: "Can I make an image bigger?"
    a: "Yes, you can type a larger width or height. A bigger picture can look soft or blurry, because the tool cannot add detail that was not there."
  - q: "What size should I use for a web page?"
    a: "Use the size the picture will be shown at. A picture shown at 400 pixels wide only needs to be 400 pixels wide, and a bigger file would only slow the page down."
  - q: "Is my image uploaded anywhere?"
    a: "No. Your image never leaves your browser. It is read and resized on your own device."
---

A picture that is too big slows a page down, and a picture that is the wrong shape does not fit where you want it. This resizer changes an image to the exact width and height you type, so it fits a profile photo, a blog post or a slide. You can keep the shape the same, or set both sides yourself.

## Try next

- {{link:TLS-0126}}
- {{link:TLS-0114}}

## How to use

First, press Choose File and pick an image from your device. Your image never leaves your browser. Next, type the new width and height in pixels. The Keep aspect ratio box is on by default: when it is on, typing a width fills in the matching height for you, so the picture keeps its shape. Turn it off if you want to set both sides yourself. Then press Resize. The tool shows the original picture and the resized picture, plus a line that says the old size and the new size. Press Download result to save the resized image as a PNG, or Copy result to copy the size line. Press Clear to start again, or Try an example to test the tool with a sample picture.

## How it works

The tool draws your image onto a canvas at the new size you asked for. When the aspect ratio is kept, the new height is the old height times the new width divided by the old width, so the shape stays the same. For example, an 800 by 600 picture resized to a width of 400 gets a height of 600 times 400 divided by 800, which is 300. When the box is off, the tool uses exactly the width and height you typed. The resized picture is saved as a PNG when you download it.

## Worked example

Take a photo that is 800 by 600 pixels. Choose it, leave Keep aspect ratio on, and type 400 as the width. The height fills in as 300 by itself. Press Resize and the result line says Original 800 by 600, resized to 400 by 300. The preview shows the same picture at half the size, with the same shape and nothing stretched.

## What the result means

The result line gives you the old size and the new size in pixels, so you can check the picture is the size you need before you use it. A smaller width and height also means a smaller file, which loads faster on a web page. If the resized picture looks stretched, turn Keep aspect ratio back on and resize again. If it looks blurry, you may have made it bigger than the original, so try a size closer to the original.
