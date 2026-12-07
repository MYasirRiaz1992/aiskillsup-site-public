---
id: TLS-0103
title: PX to REM Converter
slug: px-to-rem-converter
description: Convert pixels to rem and rem back to pixels in one click. Set your base font size, usually 16, and get clean values for your CSS.
category: developer-and-web-utilities
subcategory: ""
topics: [web, css, px, rem, units]
entities: []
priority: P1
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
toolType: browser
toolFolder: px-to-rem-converter
faq:
  - q: "What is a rem?"
    a: "A rem is a size unit equal to the root font size of the page, usually 16 pixels. It grows when the reader raises their font size."
  - q: "Why use rem instead of pixels?"
    a: "Rem sizes respect the reader's font size setting, so text stays readable for people who need larger text."
  - q: "What base font size should I use?"
    a: "Use 16 unless your site sets a different root font size. The base is the font size set on the html element."
  - q: "Does the tool save anything?"
    a: "No. The conversion runs in your browser only, and nothing leaves your device."
---

Web designers often size text and spacing in rem units instead of pixels, because rem sizes grow and shrink with the reader's font size setting. But most design tools give sizes in pixels, so you need to convert. This tool converts pixels to rem and rem back to pixels, with your base font size.

## How to use

Type your base font size in the first box. The usual base is 16 pixels, which is the default size in most browsers. To convert pixels to rem, type the pixel value and press Convert to rem. The rem value appears in the rem box. To go the other way, type a rem value and press Convert to px. The pixel value appears in the pixel box.

## Formula or logic

One rem equals the base font size in pixels. To turn pixels into rem, divide the pixel value by the base: rem equals px divided by base. To turn rem into pixels, multiply the rem value by the base: px equals rem times base. With the usual base of 16, 16 pixels is 1 rem, 24 pixels is 1.5 rem, and 32 pixels is 2 rem. The tool rounds the result to four decimal places, so 10 pixels with a base of 16 shows as 0.625 rem.

## Worked example

Leave the base at 16 and type 24 in the pixel box. Press Convert to rem and the tool shows 1.5 in the rem box, because 24 divided by 16 is 1.5. Now type 2 in the rem box and press Convert to px, and the tool shows 32 in the pixel box, because 2 times 16 is 32.

## What the result means

The result tells you the size to write in your CSS so text scales with the reader's font size setting. A larger rem value means larger text, and a smaller one means smaller text. If you change the base font size, the same pixel value gives a different rem value, so keep the base the same across your site. Check the converted value in your page before you publish, to make sure the text looks the way you want.

