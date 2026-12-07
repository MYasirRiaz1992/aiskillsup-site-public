---
id: TLS-0404
title: Document Scanner
slug: document-scanner
description: "Clean up a photo of a document in your browser. Crop, rotate, turn it grey and fix the contrast, then save it as PNG. Your image never leaves your device."
category: text-and-writing-utilities
subcategory: ""
topics: [document, image, scan, crop, contrast]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: document-scanner
faq:
  - q: "What does the Document Scanner do?"
    a: "It cleans up a photo of a document. You can crop it, rotate it in 90 degree steps, turn it grey, and change the contrast, then save the result as a PNG image."
  - q: "Does the Document Scanner read the text in my document?"
    a: "No. It has no text reading feature. It only changes how the image looks, and it never tries to read the words on the page."
  - q: "Does my image leave my browser?"
    a: "No. The work happens in your browser on your own device, and the image is never sent anywhere."
  - q: "What happens if I choose a file that is not an image?"
    a: "The tool shows a plain message that the file is not an image and asks you to choose an image file, such as a PNG or JPG photo."
  - q: "What does Try an example do?"
    a: "It draws a small grey test pattern on the canvas, turns it grey and gives it stronger contrast, so you can see how the controls work without choosing a file."
---

A photo of a document is often tilted, too dark, or full of extra background. This tool helps you clean it up in your browser: crop it to the page, rotate it the right way round, turn it grey, and fix the contrast, then save it as a PNG. Your image never leaves your device, and the tool does not read text from the document, it has no text reading feature.

## Try next

- {{link:TLS-0012}}
- {{link:TLS-0027}}

## How to use

Choose an image file, such as a PNG or JPG photo of a document. Type the crop width and height in pixels to cut the image down to the page, keeping the middle of the image. Press Rotate 90 degrees to turn the image, as many times as needed. Tick the grey box to turn the image grey, and move the contrast slider to make the text stand out. Press Try an example to see a grey test pattern with stronger contrast. Press Copy result to copy a short summary, or Download result to save the cleaned image as a PNG. Press Clear to start again, or press Escape on your keyboard to clear. If the file you choose is not an image, the tool shows a plain message instead of breaking.

## The logic

The tool takes a crop box from the middle of your image, using the width and height you typed, and never crops more than the image itself. Rotating turns the crop by 90 degrees at a time, so the width and height swap on odd turns. The grey step replaces each pixel with the average of its red, green and blue values. The contrast step pushes each value further from the middle grey, so dark text gets darker and light paper gets lighter. All of this happens on a canvas in your browser, so the image stays on your own device.

## Worked example

Press Try an example. The tool draws a grey test pattern, a grey rectangle with lines, turns it grey, and sets the contrast to 120. The result line says the image is 400 by 300 pixels, grey, contrast 120, rotated 0 degrees. Now move the contrast slider to 150 and the lines get sharper against the background. Press Rotate 90 degrees and the pattern turns on its side, 300 by 400 pixels.

## What the result means

The result line names the size of the cleaned image, whether it is grey or in colour, the contrast level, and how far it was rotated. The canvas above it shows the cleaned image itself, so you can check it looks right before you download it. When the image looks good, press Download result to save it as a PNG.
