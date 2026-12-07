---
id: TLS-0294
title: Image Grayscale Converter
slug: image-grayscale-converter
description: "Turn a colour picture into a grey picture in your browser. Upload an image, see the grey preview, and download the result as a PNG file."
category: image-and-design-utilities
subcategory: ""
topics: [image, grayscale, black-and-white, converter]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: image-grayscale-converter
faq:
  - q: "What does the Image Grayscale Converter do?"
    a: "It turns a colour picture into a grey picture. You pick an image, and the tool shows a grey preview you can download as a PNG file."
  - q: "Does my picture leave my browser?"
    a: "No. The picture never leaves your browser. The change happens on your own device, and nothing is sent to a server."
  - q: "How does the tool pick the grey shade for each pixel?"
    a: "It uses the standard luminance rule. Each pixel becomes grey with the value 0.299 times red plus 0.587 times green plus 0.114 times blue, because the human eye sees green as brighter than blue."
  - q: "What happens if I pick a file that is not an image?"
    a: "The tool shows a plain message that the file is not an image and asks you to pick an image file. It does not crash and it does not show a broken result."
  - q: "What file do I get when I download the result?"
    a: "You get a PNG file. The file name keeps the picture name and adds grayscale at the end, for example photo-grayscale.png."
---

A colour picture can look clean and classic in grey. This tool turns it grey in your browser, shows a preview, and lets you save the result as a PNG file. Your picture never leaves your browser.

## Try next

- {{link:TLS-0278}}
- {{link:TLS-0274}}

## How to use

Pick an image file with the file button. The tool turns it grey at once and shows a preview, with the picture size and the output file size below it. Press Try an example to see a sample picture turned grey. Press Copy result to copy the result summary, or Download result to save the grey picture. Press Clear to start again, or press Escape on your keyboard to clear. If you pick a file that is not an image, the tool shows a plain message and asks you to pick an image file.

## The logic

Every pixel has a red, green and blue amount. The tool works out one grey value for each pixel with the standard luminance rule: grey equals 0.299 times red plus 0.587 times green plus 0.114 times blue. Green counts the most because the human eye is most sensitive to green light, and blue counts the least. Then the red, green and blue of that pixel are all set to the same grey value, so the colour is gone but the light and shade stay.

## Worked example

A pure red pixel (255, 0, 0) becomes grey 76, because 0.299 times 255 is 76.245. A pure green pixel (0, 255, 0) becomes grey 150, because 0.587 times 255 is 149.685. A pure blue pixel (0, 0, 255) becomes grey 29, because 0.114 times 255 is 29.07. So green looks the brightest in grey, red is in the middle, and blue looks the darkest.

## What the result means

The preview is the grey picture, exactly as it will be saved. The sizes under it tell you the width and height in pixels, plus the output file size in kilobytes. Bright parts of the picture stay bright and dark parts stay dark, only the colour is gone. If the grey picture looks too flat, the picture itself may have low contrast, and a brightness and contrast editor can help.
