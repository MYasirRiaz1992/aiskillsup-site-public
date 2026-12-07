---
id: TLS-0297
title: Image Color Picker
slug: image-color-picker
description: "Click on a picture to find the colour at that point in your browser. Upload an image, click any spot, and see the colour as hex and rgb values at once."
category: image-and-design-utilities
subcategory: ""
topics: [image, color, picker, hex]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: image-color-picker
faq:
  - q: "What does the Image Color Picker do?"
    a: "It shows the exact colour of the spot you click on in a picture. You pick an image, click anywhere on it, and the tool shows the colour as a hex code and as rgb amounts, with a swatch of the colour."
  - q: "Does my picture leave my browser?"
    a: "No. The picture never leaves your browser. The colour is read in the browser on your own device and never sent anywhere."
  - q: "What is a hex colour code?"
    a: "A hex code is a short way to write a colour, like #ff0000 for pure red. The six letters and digits after the hash stand for the red, green and blue amounts, each from 00 to ff."
  - q: "What happens if I pick a file that is not an image?"
    a: "The tool shows a plain message that the file is not an image and asks you to pick an image file. It does not crash and it does not show a broken result."
  - q: "What do I get when I press Download result?"
    a: "You get a small text file called picked-color.txt with the hex code, the rgb amounts and the position you clicked, so you can use the colour in your own design work."
---

Finding the exact colour of one spot in a picture is handy when you design a page or match a brand colour. This tool lets you click on a picture in your browser and see the colour at that point as hex and rgb values. The colour is read in the browser and never sent anywhere.

## Try next

- {{link:TLS-0012}}
- {{link:TLS-0057}}

## How to use

Pick an image file with the file button. Click anywhere on the picture. The tool shows the colour of that spot as a hex code and as rgb amounts, plus a swatch of the colour and bars for the red, green and blue amounts. Press Try an example to see a sample picture you can click on. Press Copy result to copy the colour, or Download result to save the picked colour as a text file. Press Clear to start again, or press Escape on your keyboard to clear.

## The logic

A picture is made of pixels, and each pixel has a red, green and blue amount from 0 to 255. When you click, the tool works out which pixel sits under your click and reads its three amounts. The hex code is built from the same three amounts: each amount is written as two hex digits, so red 255 becomes ff, green 0 becomes 00 and blue 0 becomes 00, which together make #ff0000. The same rule works backwards: #0080ff means red 0, green 128 and blue 255.

## Worked example

Press Try an example and click on the orange half of the sample picture. Orange is made of strong red, medium green and no blue, so you will see a hex code near #f59e0b with rgb(245, 158, 11). Click on the blue half instead and you will see a hex code near #2563eb with rgb(37, 99, 235). Click on the white block and you will see #ffffff with rgb(255, 255, 255).

## What the result means

The hex code and the rgb amounts are two ways to write the same colour. Use the hex code in web pages and design tools, and use the rgb amounts when a tool asks for the three numbers one by one. The swatch shows the colour itself, and the bars show how much red, green and blue it holds. If you click near an edge between two colours, the result may be a mix of both, so click right in the middle of the area you want.
