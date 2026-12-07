---
id: TLS-0272
title: Image Cropper
slug: image-cropper
description: Crop an image to the exact area you need by entering X, Y, width and height. Preview the crop and download it, free in your browser.
category: image-and-design-utilities
priority: P1
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: image-cropper
faq:
  - q: "How do I crop an image?"
    a: "Choose an image, type the crop X, Y, width and height in pixels, then press Crop. The cropped area shows in the preview, ready to download."
  - q: "What do X and Y mean?"
    a: "X is how far right the crop starts from the left edge, and Y is how far down it starts from the top edge. Both are counted in pixels from the top left corner."
  - q: "What happens if my crop box goes past the edge?"
    a: "The tool shows a plain message that the crop box goes past the edge of the picture. Lower the X or Y, or make the width or height smaller, and try again."
  - q: "Can I crop a square for a profile photo?"
    a: "Yes. Type the same number for width and height, for example 200 and 200, and the crop will be a square."
  - q: "Is my image uploaded anywhere?"
    a: "No. Your image never leaves your browser. It is read and cropped on your own device."
---

Sometimes a photo has extra space around the edges, or the part you want is only a small piece of the picture. This cropper cuts out exactly the area you choose, so you can keep the good part and drop the rest. You type four numbers, you see the cropped area at once, and you download only what you need.

## Try next

- {{link:TLS-0126}}
- {{link:TLS-0105}}

## How to use

First, press Choose File and pick an image from your device. Your image never leaves your browser. Next, type four numbers in pixels: X, Y, width and height. X is how far right the crop starts from the left edge, and Y is how far down it starts from the top edge. Width and height are the size of the piece you want to keep. Then press Crop. The cropped area shows on a canvas under the buttons, with a line that says the cropped size and the original size. Press Download result to save the cropped image as a PNG, or Copy result to copy the size line. Press Clear to start again, or Try an example to test the tool with a sample picture.

## How it works

The tool draws only the piece you asked for onto a fresh canvas. It starts at your X and Y, takes the width and height you typed, and copies just that rectangle from the original picture. If the rectangle goes past any edge of the picture, the tool stops and tells you in plain words, because a crop cannot include pixels that do not exist. The cropped canvas is saved as a PNG when you download it.

## Worked example

Take a photo that is 800 by 600 pixels. Choose it and type X 100, Y 50, width 200 and height 150. Press Crop and the result line says Cropped to 200 by 150 from the original 800 by 600. The preview shows only that rectangle: the piece starting 100 pixels from the left edge and 50 pixels from the top, 200 pixels wide and 150 pixels tall.

## What the result means

The result line tells you the size of the piece you kept and the size of the picture it came from, so you can check the crop is what you wanted. A crop of 200 by 150 from an 800 by 600 picture keeps one sixteenth of the area, because it is one quarter of the width and one quarter of the height. If the preview shows the wrong part, check your X and Y: a bigger X moves the crop right, and a bigger Y moves it down.
