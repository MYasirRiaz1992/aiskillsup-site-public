---
id: TLS-0181
title: Placeholder Image Generator
slug: placeholder-image-generator
description: "Make a simple SVG placeholder image in your browser, with the size and colours you pick. Copy the SVG code or download the file."
category: web-development-tools
subcategory: ""
topics: [placeholder image, SVG, image, design, web]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: placeholder-image-generator
faq:
  - q: "What is a placeholder image?"
    a: "It is a simple coloured rectangle that stands in for a real image while you build a page. It shows the size on it, so you can see how much space the image will take."
  - q: "What is an SVG file?"
    a: "SVG is a text based image format that the browser draws from code. It stays sharp at any size, and you can open it in a text editor to see the code."
  - q: "What sizes can I make?"
    a: "Any whole number width and height from 1 to 2000 pixels. If you type 0 or more than 2000, the tool shows a plain error and makes nothing."
  - q: "How do I use the SVG on my page?"
    a: "Copy the SVG code and paste it into your page, or download the SVG file and use it as an image file. The size text is drawn in the middle of the rectangle."
  - q: "Does the tool send my image anywhere?"
    a: "No. The SVG is made in your browser and never sent anywhere. Nothing is uploaded, and the file is made on your own device."
---

When you build a page, the real images are often not ready yet, but you still need to see how the layout looks. A placeholder image fills that space. This tool builds a simple SVG placeholder in the browser: a coloured rectangle with the size written on it. You pick the width, the height, the background colour and the text colour, then copy the SVG code or download the SVG file.

## Try next

- {{link:TLS-0092}}
- {{link:TLS-0094}}

## How to use

Type the width and height in pixels, from 1 to 2000, then pick a background colour and a text colour. Press Make placeholder and the SVG code appears below. Press Try an example to make a 600 by 400 placeholder. Press Copy result to copy the SVG code, or Download result to save it as an SVG file. Press Clear to start again. The SVG is made in the browser and never sent anywhere.

## The logic

The tool builds the SVG as text. It writes the width and height you typed, draws a rectangle that fills the whole size in your background colour, and writes the size as text in the middle in your text colour. The text size grows with the smaller side of the image, but stays between 16 and 64 pixels so it stays easy to read. The visual shows two bars: one for the width out of 2000, and one for the height out of 2000.

## Worked example

Press Try an example. The tool makes a 600 by 400 placeholder with a blue background and white text. The SVG code starts with the size 600 by 400, draws a rectangle with the fill colour #2563eb, and writes the text 600 x 400 in the middle. Copy that code into a page and the browser draws a blue rectangle with 600 x 400 written on it.

## What the result means

The result is SVG code you can use right away as a stand in image. If the code shows an error instead, check that the width and height are whole numbers from 1 to 2000. A wide image gives a wide rectangle, a tall image gives a tall one, and the text always shows the size you picked, so you can check the space it will take on your page.
