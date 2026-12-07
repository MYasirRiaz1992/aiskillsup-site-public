---
id: TLS-0291
title: Image Watermark Adder
slug: image-watermark-adder
description: "Add a text watermark to a picture in your browser. Pick the words, the corner or centre spot, and the opacity, then save the marked picture as a PNG."
category: image-and-design-utilities
subcategory: ""
topics: [image, watermark, text, png]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: image-watermark-adder
faq:
  - q: "What does the Image Watermark Adder do?"
    a: "It adds text as a watermark on a picture. You pick the words, the position and the opacity, and the tool draws the text on the picture."
  - q: "Does my picture leave my browser?"
    a: "No. The picture never leaves your browser. The watermark is added on your own device, and nothing is sent to a server."
  - q: "Where can I put the watermark?"
    a: "You can put it at the top left, top right, bottom left, bottom right or centre of the picture. Pick the spot from the list."
  - q: "What does opacity change?"
    a: "Opacity changes how see through the watermark text is. A low opacity makes faint text, and an opacity of 1 makes solid white text."
  - q: "What file do I get when I download the result?"
    a: "You get a PNG file with watermarked added to the name, for example photo-watermarked.png. The picture size stays the same."
---

A watermark marks a picture as yours. This tool adds your text on a picture in your browser, at the spot and opacity you pick, and lets you save the marked picture as a PNG file. Your picture never leaves your browser.

## Try next

- {{link:TLS-0273}}
- {{link:TLS-0274}}

## How to use

Pick an image file with the file button. Type the watermark words, pick a position from the list, and move the opacity slider. The preview updates at once. Press Try an example to see a sample picture with a watermark. Press Copy result to copy the result summary, or Download result to save the marked picture. Press Clear to start again, or press Escape on your keyboard to clear. If you pick a file that is not an image, the tool shows a plain message.

## The logic

The tool draws the picture on a canvas at the same width and height, then draws the watermark text on top of it. The text position is worked out from the picture size, the text size and a small gap from the edge. Opacity sets how see through the text is, from 0.1 for faint text to 1 for solid text. The canvas is then saved as a PNG file.

## Worked example

Press Try an example. The sample picture is 200 by 100 pixels, with a blue half, an orange half, a white block and the word Sample on it. The default watermark text is AISkillsUp, at the bottom right with opacity 0.5. The text sits 10 pixels from the right edge and 10 pixels from the bottom edge, half see through.

## What the result means

The preview is the marked picture, exactly as it will be saved. The sizes under it tell you the width and height in pixels, plus the opacity as a percent. If the text is hard to read, move it to a plainer part of the picture or raise the opacity. If the text runs off the edge, shorten the words or pick a smaller picture.
