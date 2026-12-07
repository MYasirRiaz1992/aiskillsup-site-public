---
id: TLS-0488
title: Typography Unit Converter
slug: typography-unit-converter
description: Convert typography units between points, pixels, inches, centimetres, millimetres, picas and em, free in your browser, at 96 pixels per inch.
category: converter-tools
subcategory: ""
topics: [typography, font size, points, pixels, conversion]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: typography-unit-converter
faq:
  - q: "How many pixels are in one point?"
    a: "One point is about 1.3333 pixels at 96 pixels per inch, so 12 points is 16 pixels."
  - q: "How many points are in one inch?"
    a: "One inch is 72 points. One inch is also 96 pixels at the web standard of 96 pixels per inch."
  - q: "How many pixels are in one em?"
    a: "One em is 16 pixels when the base font size is 16 pixels, which is the usual browser default. If the base size changes, one em changes with it."
  - q: "How many points are in one pica?"
    a: "One pica is 12 points, which is 16 pixels. Picas are used in print layout, mostly for measuring columns."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the conversion runs in your browser only."
---

Print designers talk about points and picas, web designers talk about pixels and em, and the same font size can be written in several different units. A heading set at 12 points is 16 pixels on the web, a body size of 1 em is also 16 pixels, and one inch of type is 72 points. This converter changes a typography size from one unit to another in one step, so you can match a print design to a web page or check a font size without working out the numbers by hand. The conversion uses 96 pixels per inch, which is the web standard.

## Try next

- {{link:TLS-0103}}
- {{link:TLS-0467}}

## How to use

Type the size value in the first box. Then choose the unit you are starting from in the From list, and the unit you want in the To list. There are seven units to pick from, point, pixel, inch, centimetre, millimetre, pica and em. Press Convert and read the answer under the buttons. If the two units are the same, the answer is the same number. Press Swap units if you want to turn the conversion round without typing the number again. If the box is empty, the tool asks you to enter a value first.

## The logic

Every unit in the tool is stored as a fixed number of pixels, using 96 pixels per inch, the web standard. A pixel is 1 pixel, a point is about 1.3333 pixels, an inch is 96 pixels, a centimetre is about 37.7953 pixels, a millimetre is about 3.7795 pixels, a pica is 16 pixels, and an em is 16 pixels at the usual base size of 16 pixels. The point numbers come from print, where one inch is 72 points, so 96 divided by 72 gives about 1.3333 pixels per point. To convert, the tool first changes your number into pixels, then changes those pixels into the unit you asked for.

## Worked example

A print guide sets body text at 12 points. How many pixels is that on the web? Enter 12, choose Point as the first unit and Pixel as the second, and press Convert. The tool shows 12 points is 16 pixels. You can check this by hand, since 12 times 96 divided by 72 is 16, which matches the tool. Going the other way, 96 pixels is 72 points, and 1 em is 16 pixels at the usual base size.

## What the result means

The answer tells you the same type size in a unit your design tool uses. If a print file says 12 points and your web page needs pixels, the converted number lets you set the same size in CSS. Use the result to keep headings and body text the same size when you move a design from print to web. Remember that the em answer holds only at the usual base size of 16 pixels, so if your page sets a different base size, one em will be different. If the answer looks far too big or too small, check that you picked the right units in the two lists.
