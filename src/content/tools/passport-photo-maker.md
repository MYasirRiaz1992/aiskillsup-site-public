---
id: TLS-0307
title: "Passport Photo Maker"
slug: passport-photo-maker
description: "Make a passport photo of the right size in your browser. Crop and resize any picture to 35 by 45 millimetres at 300 DPI on a white background."
category: image-and-design-utilities
subcategory: ""
topics: [passport, photo, image, resize, crop]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: passport-photo-maker
faq:
  - q: "What does the Passport Photo Maker do?"
    a: "It crops and resizes a picture to passport photo size, which is 35 by 45 millimetres at 300 DPI, or 413 by 531 pixels, on a white background, and lets you save it as a PNG file."
  - q: "Does my picture leave my browser?"
    a: "No. The picture never leaves your browser. All the work happens on your own device, and nothing is sent to a server."
  - q: "Does the tool check official passport rules?"
    a: "No. The tool makes a photo of the right size, but it does not check whether the photo meets any official passport rules. Check the rules of your own country before you use the photo."
  - q: "What file do I get when I download the result?"
    a: "You get a PNG file of 413 by 531 pixels. The file name keeps the picture name and adds passport photo at the end."
  - q: "What happens if I pick a file that is not an image?"
    a: "The tool shows a plain message that the file is not an image and asks you to pick an image file. It does not crash and it does not show a broken result."
---

A passport photo must be the right size. This tool crops and resizes any picture to 35 by 45 millimetres at 300 DPI, which is 413 by 531 pixels, on a white background, and lets you save it. Your picture never leaves your browser. This tool makes a photo of the right size, but it does not check whether the photo meets any official passport rules.

## Try next

- {{link:TLS-0273}}
- {{link:TLS-0278}}

## How to use

Pick an image file with the file button. The tool takes the middle of the picture, crops it to the passport shape, resizes it to 413 by 531 pixels and puts it on a white background. Press Try an example to see a sample picture made into a passport photo. Press Copy result to copy the result summary, or Download result to save the passport photo. Press Clear to start again, or press Escape on your keyboard to clear. If you pick a file that is not an image, the tool shows a plain message and asks you to pick an image file.

## The logic

Passport size is 35 by 45 millimetres at 300 DPI, which works out to 413 by 531 pixels. The tool takes the middle of your picture and crops it to the same shape as 413 by 531, so nothing is stretched. Then it draws that crop on a white canvas of 413 by 531 pixels and saves it as a PNG file.

## Worked example

Press Try an example. The sample picture is 200 by 100 pixels. The tool takes the middle crop that matches the 413 by 531 shape and resizes it to 413 by 531 pixels on a white background. For a bigger picture of 800 by 600 pixels, the middle crop is 466 by 600 pixels, starting at x 167 and y 0, and that crop is resized to 413 by 531 pixels.

## What the result means

The preview is the passport photo, exactly as it will be saved, at 413 by 531 pixels on a white background. The sizes under it tell you the width and height of the picture you picked. The middle of your picture is what you see, so pick a picture with the face in the middle. This tool only sets the size. It does not check whether the photo meets any official passport rules, so check the rules of your own country before you use it.
