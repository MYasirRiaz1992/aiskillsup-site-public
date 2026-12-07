---
id: TLS-0306
title: "Image DPI Converter"
slug: image-dpi-converter
description: "Turn pixels and DPI into a real print size in inches and centimetres. Enter the width, height and DPI to see how big your picture will print."
category: image-and-design-utilities
subcategory: ""
topics: [image, dpi, print, size, inches]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: image-dpi-converter
faq:
  - q: "What does the Image DPI Converter do?"
    a: "It turns a width and height in pixels and a DPI value into a print size in inches and centimetres, so you can see how big a picture will print on paper."
  - q: "Do my numbers leave my browser?"
    a: "No. The numbers stay in the browser. All the maths happens on your own device, and nothing is sent to a server."
  - q: "How does DPI change the print size?"
    a: "DPI means dots per inch. More dots per inch packs the pixels tighter, so the print gets smaller. Fewer dots per inch spreads the pixels out, so the print gets bigger."
  - q: "What is a good DPI value for printing?"
    a: "300 DPI is the usual value for sharp prints, and 150 DPI is often fine for a large poster seen from far away. A screen picture at 72 DPI prints much bigger and looks soft."
  - q: "What happens if I enter zero or a negative number?"
    a: "The tool shows a plain message that all three numbers must be more than zero. It does not crash and it does not show a wrong print size."
---

Pixels on a screen say nothing about print size until you know the DPI. This converter turns pixels and DPI into a print size in inches and centimetres, so you can see how big a picture will print. The numbers stay in the browser.

## Try next

- {{link:TLS-0278}}
- {{link:TLS-0279}}

## How to use

Enter the width in pixels, the height in pixels and the DPI value, then press Calculate. The tool shows the print size in inches and in centimetres. Press Try an example to fill in 1920 by 1080 pixels at 300 DPI. Press Copy result to copy the result, or Download result to save it as a text file. Press Clear to start again, or press Escape on your keyboard to clear. If a number is empty, zero or negative, the tool shows a plain message.

## The logic

The rule is simple. Inches equal pixels divided by DPI, and centimetres equal inches times 2.54. For a width of 1920 pixels at 300 DPI, 1920 divided by 300 is 6.4 inches, and 6.4 times 2.54 is 16.256 centimetres. The same rule is used for the height, so both sides of the print size come from the same DPI value.

## Worked example

Press Try an example. The picture is 1920 by 1080 pixels at 300 DPI. The width prints at 6.4 inches, which is 16.256 centimetres, and the height prints at 3.6 inches, which is 9.144 centimetres. Another case is 300 pixels at 300 DPI, which prints at exactly 1 inch, or 2.54 centimetres.

## What the result means

The result is the size the picture will print at, in inches and in centimetres. If the print size is smaller than you need, raise the pixel size or lower the DPI. If the print size is bigger than you need, lower the pixel size or raise the DPI. The pixel size of the picture never changes, only the print size changes.
