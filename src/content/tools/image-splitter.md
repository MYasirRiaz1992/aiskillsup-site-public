---
id: TLS-0299
title: Image Splitter
slug: image-splitter
description: "Split one picture into 2 or 4 equal parts in your browser. Pick left and right, top and bottom, or 4 quarters, then save each part as its own PNG file."
category: image-and-design-utilities
subcategory: ""
topics: [image, split, crop, parts]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: image-splitter
faq:
  - q: "What does the Image Splitter do?"
    a: "It splits one picture into 2 or 4 equal parts. You pick the split mode, and the tool shows the first part and lets you save any part as its own PNG file."
  - q: "Does my picture leave my browser?"
    a: "No. Your picture never leaves your browser. The split happens on your own device with the built in canvas tool, and nothing is sent to a server."
  - q: "Which split modes can I pick?"
    a: "You can pick left and right, top and bottom, or 4 quarters. Left and right gives two side by side parts, top and bottom gives two stacked parts, and 4 quarters gives four parts."
  - q: "How do I save a part?"
    a: "Pick the part number in the part to download list, then press Download result. Each part is saved as its own PNG file, for example photo-part-1-of-2.png."
  - q: "Does splitting change the picture quality?"
    a: "No. Each part is a straight cut of the original picture at full size. A 200 by 100 picture split left and right gives two parts of 100 by 100 pixels each."
---

A big picture can be cut into smaller pieces. This tool splits one picture into 2 or 4 equal parts in your browser and lets you save each part as its own file. Your picture never leaves your browser and the split happens in the browser.

## Try next

- {{link:TLS-0274}}
- {{link:TLS-0278}}

## How to use

Pick an image file with the file button. Then pick a split mode: left and right, top and bottom, or 4 quarters. The tool splits the picture at once and shows a preview of the first part, with the part sizes below it. Pick the part you want in the part to download list, then press Download result to save that part. Press Try an example to see a sample picture split. Press Copy result to copy the result summary. Press Clear to start again, or press Escape on your keyboard to clear. If you pick a file that is not an image, the tool shows a plain message and asks you to pick an image file.

## The logic

The tool cuts the picture by its width and height. For the left and right split, it cuts the width in half, so a 200 by 100 picture gives two parts of 100 by 100 pixels. For the top and bottom split, it cuts the height in half. For 4 quarters, it cuts both the width and the height in half, so a 200 by 100 picture gives four parts of 100 by 50 pixels each. Each part is drawn on its own canvas and saved as a PNG file.

## Worked example

Press Try an example. The sample picture is 200 by 100 pixels. With the left and right split, it gives two parts of 100 by 100 pixels each. Switch to 4 quarters and it gives four parts of 100 by 50 pixels each. Download part 1 and you get sample-part-1-of-4.png.

## What the result means

The preview shows the first part of the split picture. The bars under it tell you the full width and height, how many parts there are, and the width and height of each part. If a part looks too small, pick a different split mode, because fewer parts means bigger parts. The parts are exact cuts, so putting them back together gives the original picture.
