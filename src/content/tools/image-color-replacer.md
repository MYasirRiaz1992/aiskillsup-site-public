---
id: TLS-1457
title: Image Color Replacer
slug: image-color-replacer
description: "Replace one colour with another in any image, free in your browser. Your image never leaves your device, and the new image is ready to save."
category: image-and-design-utilities
topics: [color replacer, image editor, recolor image, image tool, colour change]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: image-color-replacer
faq:
  - q: "What does this tool do?"
    a: "It finds every pixel in your image that matches the colour you pick, and changes those pixels to the new colour you pick. The rest of the image stays the same."
  - q: "Does my image leave my device?"
    a: "No. The image is read and changed in your browser only. It is never sent to a server, and it is never stored anywhere else."
  - q: "What does the tolerance setting do?"
    a: "Tolerance sets how close a pixel must be to the colour you picked. A low number changes only near exact matches, and a higher number changes close shades too."
  - q: "Why did only some of the colour change?"
    a: "Photos and shaded images hold many close shades of one colour, not one flat colour. Raise the tolerance a little and try again, and more of those shades will change."
  - q: "What file do I get when I download?"
    a: "You get a PNG image with the new colour in place. PNG keeps the picture sharp, and it works in most editors and on most sites."
---

Changing one colour in an image is a quick way to fix a logo, match a brand colour, or try a new look without redrawing the picture. A red shirt can become blue, a green sign can become black, or a white background can become a soft grey. This tool does that job in your browser, pixel by pixel, and it never sends your image anywhere.

## Try next

- {{link:TLS-1440}}
- {{link:TLS-0012}}

## How to use

Press Choose an image and pick a picture from your device. Pick the colour to replace, then pick the new colour. Set the tolerance, 30 is a good start. Press Replace colour and look at the new image under the buttons. Press Try an example to change a solid red square to blue, or press Clear to start again. Press Copy result to copy the short report, or Download result to save the new image as a PNG file. Your image never leaves your browser.

## The logic

The tool reads every pixel of your image and compares it with the colour you picked. It checks the red, green and blue parts one by one. If each part is within the tolerance you set, the pixel is changed to the new colour. If any part is too far away, the pixel is left alone. The result text tells you how many pixels were changed, so you can see how much of the image was touched.

## Worked example

Press Try an example. The tool loads a solid red square, with the colour to replace set to red and the new colour set to blue. Press Replace colour. The new image is a solid blue square, and the result says every pixel was changed. You can check the answer: red is 255, 0, 0 and blue is 0, 0, 255, so each red pixel matches the target exactly and is swapped for blue.

## What the result means

The result is a new copy of your image with the picked colour swapped for the new one. The rest of the picture stays the same. If too little changed, raise the tolerance a little and try again. If too much changed, lower the tolerance, because close shades of other parts may have matched by mistake. Save the PNG when the change looks right.
