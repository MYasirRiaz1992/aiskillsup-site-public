---
id: TLS-0273
title: Image Rotator
slug: image-rotator
description: "Rotate a picture by 90, 180 or 270 degrees in your browser with the built in canvas tool. Pick a file, see a preview and save the result as a PNG."
category: image-and-design-utilities
subcategory: ""
topics: [image, rotate, photo, design]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: image-rotator
faq:
  - q: "What does the Image Rotator do?"
    a: "It turns a picture by 90, 180 or 270 degrees. You pick an image file, pick an angle, and the tool shows a preview and lets you save the rotated picture as a PNG file."
  - q: "Does my picture leave my browser?"
    a: "No. The picture never leaves your browser. The rotation happens on your own device with the built in canvas tool, and nothing is sent to a server."
  - q: "What happens if I pick a file that is not an image?"
    a: "The tool shows a plain message that the file is not an image and asks you to pick an image file. It does not crash and it does not show a broken result."
  - q: "What size will the rotated picture be?"
    a: "A 90 or 270 degree turn swaps the width and height, so a 200 by 100 picture becomes 100 by 200. A 180 degree turn keeps the same width and height."
  - q: "What file type do I get when I download the result?"
    a: "You always get a PNG file, whatever type the picture started as. The file name adds rotated to the end, for example photo-rotated.png."
---

A picture taken sideways is easy to fix. This tool turns it by 90, 180 or 270 degrees in your browser, shows a preview, and lets you save the result as a PNG file. Your picture never leaves your browser.

## Try next

- {{link:TLS-0012}}
- {{link:TLS-0027}}

## How to use

Pick an image file with the file button. Pick 90, 180 or 270 degrees from the list. The preview updates at once, with the original size and the new size shown below it. Press Try an example to see a sample picture rotated. Press Copy result to copy the result summary, or Download result to save the rotated picture as a PNG file. Press Clear to start again, or press Escape on your keyboard to clear. If you pick a file that is not an image, the tool shows a plain message and asks you to pick an image file.

## The logic

The tool reads the picture with the built in canvas tool in your browser. For a 90 or 270 degree turn, the width and height swap places, because the picture now stands on its side. For a 180 degree turn, the width and height stay the same, because the picture is only turned upside down. The tool draws the picture on a canvas of the new size, turns the drawing by the angle you picked, and then saves that canvas as a PNG file.

## Worked example

Press Try an example. The sample picture is 200 by 100 pixels, with a blue half, an orange half, a white block and the word Sample on it. With 90 degrees picked, the result is 100 by 200 pixels, because the width and height swap. The file you download is sample-rotated.png. With 180 degrees picked instead, the same sample stays 200 by 100 pixels, only upside down.

## What the result means

The preview is the rotated picture, exactly as it will be saved. The sizes under it tell you the original width and height and the new width and height in pixels, plus the output file size in kilobytes. If the new size looks wrong, check the angle you picked: 90 and 270 swap the sides, while 180 keeps them the same. If the file will not open, try another image file, because the first file may not be a valid picture.
