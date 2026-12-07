---
id: TLS-0286
title: ICO Converter
slug: ico-converter
description: "Make a real ICO icon file in your browser from a picture, with no library and no upload. Pick an image file, see a preview and save the ICO result."
category: image-and-design-utilities
subcategory: ""
topics: [image, ico, icon, converter]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: ico-converter
faq:
  - q: "What does the ICO Converter do?"
    a: "It makes a real ICO icon file from a picture. You pick an image file, and the tool builds the ICO file in your browser and lets you save it."
  - q: "Does my picture leave my browser?"
    a: "No. The picture never leaves your browser. The icon is built on your own device with plain code and no library, and nothing is sent to a server."
  - q: "What is inside an ICO file?"
    a: "An ICO file starts with a short header, then one entry that tells the icon size, then the PNG picture data. This tool writes those bytes itself, with no library."
  - q: "What size should the picture be for an icon?"
    a: "Icons are often 16 by 16, 32 by 32 or 48 by 48 pixels, but this tool keeps the size of the picture you pick. A square picture works best, so the icon does not look stretched."
  - q: "What file do I get when I download the result?"
    a: "You get an ICO file. The file name keeps the picture name and changes the ending to ico, for example logo.ico."
---

A website icon or app icon is an ICO file. This tool makes a real ICO file from a picture in your browser, with no library, and lets you save it. Your picture never leaves your browser.

## Try next

- {{link:TLS-0274}}
- {{link:TLS-0273}}

## How to use

Pick an image file with the file button. The tool reads it at once, shows a preview, and builds the ICO file, with the picture size and the output file size below it. Press Try an example to see a sample picture turned into an icon. Press Copy result to copy the result summary, or Download result to save the ICO file. Press Clear to start again, or press Escape on your keyboard to clear. If you pick a file that is not an image, the tool shows a plain message and asks you to pick an image file.

## The logic

The tool draws the picture on a canvas and saves it as PNG data. Then it writes a real ICO file by hand: a header of 4 bytes, then one directory entry of 16 bytes with the width, height and size, then the PNG picture data. The file starts with the bytes 00 00 01 00, which every program reads as an icon file.

## Worked example

Press Try an example. The sample picture is 200 by 100 pixels, with a blue half, an orange half, a white block and the word Sample on it. The result is saved as sample.ico. The first 4 bytes of the file are 00 00 01 00, and the PNG picture data follows the 22 byte header.

## What the result means

The preview is the picture inside the icon, exactly as it will be saved. The sizes under it tell you the width and height in pixels, plus the ICO file size in kilobytes. The ICO file is a little larger than the PNG picture alone, because of the 22 byte header and directory entry. If the icon will not open, try a square picture, because some programs expect a square icon.
