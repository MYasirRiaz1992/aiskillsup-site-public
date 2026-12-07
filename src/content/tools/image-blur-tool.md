---
id: TLS-0292
title: Image Blur Tool
slug: image-blur-tool
description: "Blur a picture in your browser with a radius you pick from 1 to 20. See the softened preview at once and save the blurred picture as a PNG file."
category: image-and-design-utilities
subcategory: ""
topics: [image, blur, editor, png]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: image-blur-tool
faq:
  - q: "What does the Image Blur Tool do?"
    a: "It blurs a picture with a radius you pick from 1 to 20. A small radius gives a soft blur, and a large radius gives a strong blur."
  - q: "Does my picture leave my browser?"
    a: "No. The picture never leaves your browser. The blur is added on your own device, and nothing is sent to a server."
  - q: "What does the blur radius mean?"
    a: "The radius is the blur size in pixels. Radius 1 blurs only a little, radius 5 gives a clear soft blur, and radius 20 blurs the picture strongly."
  - q: "Does the picture change size when it is blurred?"
    a: "No. The width and height stay the same. A 200 by 100 picture stays 200 by 100 pixels, only the sharpness changes."
  - q: "What file do I get when I download the result?"
    a: "You get a PNG file with blurred added to the name, for example photo-blurred.png. The picture size stays the same as the picture you picked."
---

A blur can soften a picture or hide a detail in it. This tool blurs a picture in your browser with a radius you pick from 1 to 20, shows the softened preview at once, and lets you save the blurred picture as a PNG file. Your picture never leaves your browser.

## Try next

- {{link:TLS-0278}}
- {{link:TLS-0279}}

## How to use

Pick an image file with the file button. Move the blur radius slider from 1 to 20 and watch the preview change at once. Press Try an example to see a sample picture blurred with radius 5. Press Copy result to copy the result summary, or Download result to save the blurred picture. Press Clear to start again, or press Escape on your keyboard to clear. If you pick a file that is not an image, the tool shows a plain message.

## The logic

The tool draws the picture on a canvas at the same width and height, with a blur filter set to the radius you picked. The filter spreads each pixel into its neighbours, so sharp edges turn soft. A larger radius spreads each pixel further, so the blur looks stronger. The canvas is then saved as a PNG file.

## Worked example

Press Try an example. The sample picture is 200 by 100 pixels, with a blue half, an orange half, a white block and the word Sample on it. The default blur radius is 5, so the edges between the colours turn soft and the word Sample is hard to read. Move the slider to 1 to see the picture nearly sharp again, or to 20 to see it strongly blurred.

## What the result means

The preview is the blurred picture, exactly as it will be saved. The sizes under it tell you the width and height in pixels, plus the blur radius. If the picture looks too blurred, lower the radius. If a detail is still clear, raise the radius until it is hidden.
