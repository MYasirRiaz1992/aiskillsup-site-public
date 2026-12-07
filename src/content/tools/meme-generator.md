---
id: TLS-0301
title: Meme Generator
slug: meme-generator
description: "Turn any picture into a meme in your browser. Add top text and bottom text, pick the text size and colour, see a preview and save the meme as a PNG file."
category: image-and-design-utilities
subcategory: ""
topics: [image, meme, text, funny]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: meme-generator
faq:
  - q: "What does the Meme Generator do?"
    a: "It adds top text and bottom text to a picture to make a meme. You pick the picture, type the text, pick the size and colour, and save the meme as a PNG file."
  - q: "Does my picture leave my browser?"
    a: "No. Your picture never leaves your browser. The meme is made on your own device with the built in canvas tool, and nothing is sent to a server."
  - q: "Where does the text go on the picture?"
    a: "The top text sits near the top edge and the bottom text sits near the bottom edge, both centred. The top text baseline is the font size plus 10 pixels from the top, and the bottom text baseline is 10 pixels up from the bottom."
  - q: "What text size can I pick?"
    a: "You can pick a text size from 10 to 100 pixels. If you type a number below 10 it becomes 10, and above 100 it becomes 100. The default size is 40 pixels."
  - q: "What file do I get when I download the result?"
    a: "You get a PNG file of the meme. The file name keeps the picture name and adds meme at the end, for example photo-meme.png."
---

A picture with a funny line at the top and bottom is a meme. This tool adds top text and bottom text to any picture in your browser, shows a preview, and lets you save the meme. Your picture never leaves your browser and the meme is made in the browser.

## Try next

- {{link:TLS-0273}}
- {{link:TLS-0279}}

## How to use

Pick an image file with the file button. Type your top text and bottom text in the two text boxes. Pick a text size from 10 to 100 pixels and a text colour with the colour picker. The tool draws the meme at once and shows a preview, with the meme size below it. Press Try an example to see a sample meme. Press Copy result to copy the result summary, or Download result to save the meme. Press Clear to start again, or press Escape on your keyboard to clear. If you pick a file that is not an image, the tool shows a plain message and asks you to pick an image file.

## The logic

The tool draws the picture on a canvas at its own width and height, then draws the text on top of it. The top text baseline sits the font size plus 10 pixels below the top edge, and the bottom text baseline sits 10 pixels above the bottom edge. Both lines are centred and drawn in bold, with a black outline so the words stay easy to read on any picture. The text size is kept between 10 and 100 pixels. The finished canvas is saved as a PNG file.

## Worked example

Press Try an example. The sample picture is 200 by 100 pixels and the default text size is 40 pixels. The top text baseline is at 50 pixels from the top, and the bottom text baseline is at 90 pixels from the top. The downloaded file is sample-meme.png.

## What the result means

The preview is the finished meme, exactly as it will be saved. The bars under it tell you the picture width and height, the text size, and the output file size. If the text is too big for the picture, pick a smaller size. If the text is hard to read, pick a colour that stands out against the picture, such as white text on a dark picture.
