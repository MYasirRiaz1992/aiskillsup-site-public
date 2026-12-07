---
id: TLS-0304
title: "Circle Crop Tool"
slug: circle-crop-tool
description: "Crop a picture into a neat circle in your browser. Pick an image, see the circular preview on a square canvas and save the result as a PNG file."
category: image-and-design-utilities
subcategory: ""
topics: [image, circle, crop, png, editor]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: circle-crop-tool
faq:
  - q: "What does the Circle Crop Tool do?"
    a: "It crops a picture into a circle. You pick an image, and the tool cuts a circle from the middle of it and lets you save the result as a PNG file."
  - q: "Does my picture leave my browser?"
    a: "No. The picture never leaves your browser. All the work happens on your own device, and nothing is sent to a server."
  - q: "What size is the circle picture?"
    a: "The circle canvas is a square, and each side is the smaller side of the picture you picked. A 200 by 100 picture gives a 100 by 100 circle, and a 150 by 150 picture gives a 150 by 150 circle."
  - q: "What file do I get when I download the result?"
    a: "You get a PNG file, because PNG keeps the clear corners outside the circle. The file name keeps the picture name and adds circle at the end."
  - q: "What happens if I pick a file that is not an image?"
    a: "The tool shows a plain message that the file is not an image and asks you to pick an image file. It does not crash and it does not show a broken result."
---

A round picture works well for a profile photo or a badge. This tool crops any picture into a circle in your browser, shows a preview, and lets you save the result as a PNG file. Your picture never leaves your browser.

## Try next

- {{link:TLS-0273}}
- {{link:TLS-0278}}

## How to use

Pick an image file with the file button. The tool crops it into a circle at once and shows a preview. Press Try an example to see a sample picture cropped into a circle. Press Copy result to copy the result summary, or Download result to save the circle picture. Press Clear to start again, or press Escape on your keyboard to clear. If you pick a file that is not an image, the tool shows a plain message and asks you to pick an image file.

## The logic

The tool finds the smaller side of the picture and uses it as the side of a square canvas. It takes the middle square from the picture, draws it on the canvas, and cuts it with a circle shape that touches all four sides of the square. The picture is saved as a PNG file, because PNG keeps the clear corners outside the circle.

## Worked example

Press Try an example. The sample picture is 200 by 100 pixels. The smaller side is 100, so the tool takes the middle 100 by 100 square and cuts a circle from it. The result is a 100 by 100 PNG picture, saved as sample-circle.png. A 100 by 200 picture would give the same 100 by 100 circle, and a 150 by 150 picture would give a 150 by 150 circle.

## What the result means

The preview is the circle picture, exactly as it will be saved. The sizes under it tell you the width and height of the picture you picked, plus the size of the circle. The middle of your picture is what you see in the circle, so pick a picture with the face or subject in the middle for the best result.
