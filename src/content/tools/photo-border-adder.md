---
id: TLS-0302
title: Photo Border Adder
slug: photo-border-adder
description: "Add a border around any picture in your browser. Pick a border width from 1 to 50 pixels and a colour, see a preview and save the bordered picture."
category: image-and-design-utilities
subcategory: ""
topics: [image, border, frame, photo]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: photo-border-adder
faq:
  - q: "What does the Photo Border Adder do?"
    a: "It adds a border around a picture. You pick the picture, the border width and the border colour, and the tool shows a preview and lets you save the bordered picture as a PNG file."
  - q: "Does my picture leave my browser?"
    a: "No. Your picture never leaves your browser. The border is added on your own device with the built in canvas tool, and nothing is sent to a server."
  - q: "How wide can the border be?"
    a: "The border width can be from 1 to 50 pixels. If you type a number below 1 it becomes 1, and above 50 it becomes 50. The default width is 10 pixels."
  - q: "How big is the picture after the border is added?"
    a: "The border goes on all four sides, so the width grows by twice the border width and the height grows by twice the border width. A 200 by 100 picture with a 10 pixel border becomes 220 by 120 pixels."
  - q: "What file do I get when I download the result?"
    a: "You get a PNG file of the bordered picture. The file name keeps the picture name and adds border at the end, for example photo-border.png."
---

A plain picture can look better with a frame around it. This tool adds a border around any picture in your browser, shows a preview, and lets you save the result. Your picture never leaves your browser and the border is added in the browser.

## Try next

- {{link:TLS-0273}}
- {{link:TLS-0280}}

## How to use

Pick an image file with the file button. Pick a border width from 1 to 50 pixels and a border colour with the colour picker. The tool adds the border at once and shows a preview, with the new size below it. Press Try an example to see a sample picture with a border. Press Copy result to copy the result summary, or Download result to save the bordered picture. Press Clear to start again, or press Escape on your keyboard to clear. If you pick a file that is not an image, the tool shows a plain message and asks you to pick an image file.

## The logic

The tool makes a new canvas that is bigger than the picture by twice the border width on each side. It fills the whole canvas with the border colour, then draws the picture in the middle, so the colour shows as a frame around the picture. A 200 by 100 picture with a 10 pixel border becomes 220 by 120 pixels. The picture itself is not changed, only the frame is added around it. The finished canvas is saved as a PNG file.

## Worked example

Press Try an example. The sample picture is 200 by 100 pixels and the default border is 10 pixels wide and black. The bordered picture is 220 by 120 pixels. Change the border width to 20 pixels and the bordered picture becomes 240 by 140 pixels. The downloaded file is sample-border.png.

## What the result means

The preview is the bordered picture, exactly as it will be saved. The bars under it tell you the original width and height, the border width, the new width and height, and the output file size. If the border looks too thick, pick a smaller width. If the border colour clashes with the picture, pick a colour that matches the picture, such as white for a bright picture or black for a light picture.
