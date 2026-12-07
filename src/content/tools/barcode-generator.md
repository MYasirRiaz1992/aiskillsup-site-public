---
id: TLS-0672
title: Barcode Generator
slug: barcode-generator
description: "Make a Code 39 style barcode from any code you type. The tool draws the barcode on screen and lets you save it as a PNG image file."
category: finance-and-everyday-calculators
topics: [barcode, code, label, product, generator]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: barcode-generator
faq:
  - q: "What kind of barcode does the tool make?"
    a: "The tool draws a Code 39 style barcode. Each letter or digit is drawn as a set of wide and narrow bars and spaces, with a start mark and a stop mark at the ends."
  - q: "What codes can I type?"
    a: "You can type capital and small letters, digits, a space, a dash, a dot, a dollar sign, a slash, a plus sign or a percent sign. Small letters change to capital letters."
  - q: "What if my code has a character the tool cannot draw?"
    a: "The tool shows a clear error that names the character. Remove that character or type a code that uses only the letters and marks listed above."
  - q: "Does the tool check if my code is a real barcode?"
    a: "No. The tool only draws the bars for the code you type. It does not check whether the code is a valid registered barcode."
  - q: "Can I save the barcode?"
    a: "Yes. Press Download result after you make a barcode and the tool saves the barcode drawing as a PNG image file."
---

Make a Code 39 style barcode from any code you type. The tool draws the barcode on screen with the code shown below the bars, and you can save it as a PNG image file. It does not check whether the code is a valid registered barcode.

## Try next

- {{link:TLS-0659}}
- {{link:TLS-0638}}

## How to use

Type a code, then press Generate barcode. The tool draws the barcode on the page with the code shown below the bars, and shows the code length and the bar count in a bar chart. Press Try an example to make a barcode for the code SAVE10. Press Clear to start again, Copy result to copy the result text, or Download result to save the barcode as a PNG image file.

## The logic

The tool uses the Code 39 pattern table. Each character has a pattern of 9 parts, bars and spaces in turn, with exactly 3 wide parts and 6 narrow parts. Characters sit side by side with one narrow space between them. The barcode starts and ends with the star character, which marks the start and the stop. Small letters change to capital letters before the tool draws the bars. A character that is not in the table gives a clear error.

## Worked example

Use the example: the code is SAVE10. The tool changes it to capitals, which it already is, and draws the bars for the star mark, then S, A, V, E, 1, 0, then the star mark again. The code SAVE10 has 6 characters, and the full barcode has 8 characters with the start and stop marks, which gives 40 bars. The code SAVE10 shows below the bars in plain text.

## What the result means

The result is a barcode drawing for the code you typed, ready to print or save. Check that the code shown below the bars matches the code you typed. If the tool shows an error, the code has a character that Code 39 cannot draw, so change the code and try again. The drawing alone does not make the code a real registered barcode.
