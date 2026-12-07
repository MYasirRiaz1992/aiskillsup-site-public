---
id: TLS-1397
title: Aspect Ratio Converter
slug: aspect-ratio-converter
description: "Turn an aspect ratio such as 16:9 into exact pixel sizes. Enter the ratio and one side, and get the matching other side, free in your browser."
category: converter-tools
topics: [aspect ratio, image size, pixels, video, design]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: aspect-ratio-converter
faq:
  - q: "How do I find the height for a 16:9 image at a certain width?"
    a: "Type 16 as the ratio width and 9 as the ratio height, then type the width in pixels and press Calculate size. The tool shows the matching height."
  - q: "Can I start from the height instead of the width?"
    a: "Yes. Leave the width box empty and type the height in the height box, and the tool works out the matching width for the same ratio."
  - q: "What is an aspect ratio?"
    a: "An aspect ratio is the shape of an image or screen, written as width to height. A 16:9 ratio means the width is 16 parts and the height is 9 parts."
  - q: "Does the tool change the shape of my image?"
    a: "No. It only works out the size that keeps the same shape, so the image is not stretched or squeezed."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

An image or a video keeps its shape only when its width and height follow the same ratio. A 16:9 video at a width of 1920 pixels needs a height of 1080 pixels, and any other height would stretch or squeeze the picture. This converter takes a ratio such as 16:9 and a width or a height you already know, and works out the matching other side so the shape stays the same.

## Try next

- {{link:TLS-0057}}
- {{link:TLS-0492}}

## How to use

Type the ratio width in the first box and the ratio height in the second box, for example 16 and 9. Then type the width you know in the third box, or type the height you know in the fourth box. Press Calculate size and read the answer under the buttons. The answer reads the full size in pixels, and the bars below it compare the width and the height. Press Try an example to find the height of a 16:9 image at a width of 1920 pixels, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

The ratio is a pair of numbers, the ratio width and the ratio height, and the shape stays the same when the real width divided by the real height equals the ratio width divided by the ratio height. To find the height from a known width, the tool multiplies the width by the ratio height and divides by the ratio width. To find the width from a known height, the tool multiplies the height by the ratio width and divides by the ratio height. The answer is rounded to two decimal places, so a whole number of pixels stays a whole number.

## Worked example

Enter a ratio width of 16, a ratio height of 9, and a known width of 1920 pixels, then press Calculate size. The tool shows a 16:9 ratio at a width of 1920 pixels gives a height of 1080 pixels. You can check the answer: 1920 times 9 is 17,280, and 17,280 divided by 16 is 1080, so the height is 1080 pixels, which matches the tool.

## What the result means

The result is the size that keeps the same shape as the ratio you entered. If you resize an image to the width and height the tool gives, the picture keeps its proportions and nothing looks stretched. If you pick a different height for the same width, the shape changes, and the picture would look taller or wider than it should. Use the result as the exact pixel size when you export, resize or crop an image or a video frame.
