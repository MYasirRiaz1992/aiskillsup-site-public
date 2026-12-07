---
id: TLS-0486
title: Pixel Density (PPI) Calculator
slug: pixel-density-ppi-calculator
description: Work out the pixel density of any screen from its width and height in pixels and its diagonal size in inches, free in your browser.
category: converter-tools
subcategory: ""
topics: [pixel density, ppi, screen, resolution, display]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: pixel-density-ppi-calculator
faq:
  - q: "What is pixel density?"
    a: "Pixel density is the number of pixels packed into one inch of screen, written as PPI. A higher number means a sharper picture."
  - q: "What is a good pixel density for a phone?"
    a: "Most modern phones are between 300 and 500 pixels per inch. At that level, single pixels are hard to see with the naked eye."
  - q: "What is a good pixel density for a monitor?"
    a: "Most desktop monitors are between 90 and 160 pixels per inch. A 24 inch full HD monitor is about 92 pixels per inch."
  - q: "Do I need the diagonal size in inches?"
    a: "Yes. The tool works out the diagonal in pixels first, then divides it by the diagonal in inches, so it needs all three numbers."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

Two screens can have the same resolution and still look very different, because one may be much bigger than the other. A 1920 by 1080 picture on a 24 inch monitor looks sharp, but the same picture stretched over a 50 inch television looks soft. Pixel density, measured in pixels per inch, tells you how tightly the pixels are packed. This calculator works it out from the screen resolution and the diagonal size, and also shows the total pixel count and the aspect ratio.

## Try next

- {{link:TLS-0103}}
- {{link:TLS-0467}}

## How to use

Type the screen width in pixels in the first box, the screen height in pixels in the second box, and the diagonal size in inches in the third box. You can find the resolution in the display settings of your phone, laptop or monitor, and the diagonal size is the size sellers list, such as 24 inches or 5.5 inches. Press Calculate and read the answer under the buttons. If a box is empty, the tool asks you to enter the missing number first.

## The logic

The tool first works out the diagonal of the screen in pixels with the Pythagorean rule, by squaring the width, squaring the height, adding the two squares together and taking the square root. Then it divides that diagonal in pixels by the diagonal size in inches. The answer is the pixels per inch. The total pixel count is the width times the height, and the aspect ratio is the width and height divided by their largest shared number, so 1920 by 1080 becomes 16 to 9.

## Worked example

A monitor is 1920 pixels wide and 1080 pixels high, with a 24 inch diagonal. What is its pixel density? Enter 1920, 1080 and 24, then press Calculate. The tool shows about 91.79 pixels per inch. You can check this by hand. The square root of 1920 squared plus 1080 squared is about 2202.91, and 2202.91 divided by 24 is 91.79, which matches the tool. The same resolution on a 5.5 inch phone screen gives about 400.53 pixels per inch, because 2202.91 divided by 5.5 is 400.53.

## What the result means

The answer tells you how sharp the screen looks. A higher number means smaller, tighter pixels and smoother text and pictures. A phone near 400 pixels per inch looks very sharp up close, while a monitor near 92 pixels per inch looks fine from a normal desk distance. Use the result to compare screens before you buy, or to check whether a picture will look crisp on a given display. The bar under the result compares your screen with a 300 pixels per inch reference, which is a common phone level.
