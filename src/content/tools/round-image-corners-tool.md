---
id: TLS-0303
title: "Round Image Corners Tool"
slug: round-image-corners-tool
description: "Round the corners of a picture in your browser. Pick an image, choose a radius from 0 to 100, see a preview and save the result as a PNG file."
category: image-and-design-utilities
subcategory: ""
topics: [image, corners, rounded, png, editor]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: round-image-corners-tool
faq:
  - q: "What does the Round Image Corners Tool do?"
    a: "It rounds the corners of a picture. You pick an image and a corner radius, and the tool shows a preview and lets you save the rounded picture as a PNG file."
  - q: "Does my picture leave my browser?"
    a: "No. The picture never leaves your browser. All the work happens on your own device, and nothing is sent to a server."
  - q: "What does the corner radius change?"
    a: "The radius sets how round each corner looks. A radius of 0 keeps square corners, and a bigger radius makes the corners more round, up to half the smaller side of the picture."
  - q: "What file do I get when I download the result?"
    a: "You get a PNG file, because PNG keeps the clear corners outside the rounded shape. The file name keeps the picture name and adds rounded corners at the end."
  - q: "What happens if I pick a file that is not an image?"
    a: "The tool shows a plain message that the file is not an image and asks you to pick an image file. It does not crash and it does not show a broken result."
---

Sharp corners can look hard on a page. This tool rounds the corners of any picture in your browser, shows a preview, and lets you save the result as a PNG file. Your picture never leaves your browser.

## Try next

- {{link:TLS-0273}}
- {{link:TLS-0274}}

## How to use

Pick an image file with the file button, then set the corner radius with the number box. The radius can be any whole number from 0 to 100, and the tool starts with 20. The preview updates at once. Press Try an example to see a sample picture with rounded corners. Press Copy result to copy the result summary, or Download result to save the rounded picture. Press Clear to start again, or press Escape on your keyboard to clear. If you pick a file that is not an image, the tool shows a plain message and asks you to pick an image file.

## The logic

The tool draws the picture on a canvas in your browser and cuts it with a rounded rectangle shape. The radius you pick sets the curve of each corner, and the tool never lets the radius go past half the smaller side of the picture, so the shape stays correct. The picture is saved as a PNG file, because PNG keeps the clear area outside the rounded corners.

## Worked example

Press Try an example. The sample picture is 200 by 100 pixels, and the starting radius is 20. Half the smaller side is 50, so a radius of 20 fits well. The result is a 200 by 100 PNG picture with softly rounded corners, saved as sample-rounded-corners.png. If you set the radius to 50, the two short sides become full half circles.

## What the result means

The preview is the rounded picture, exactly as it will be saved. The sizes under it tell you the width and height in pixels, plus the corner radius that was used. If the corners look too sharp, raise the radius. If the picture looks too round, lower it. The width and height of the picture never change, only the corners change.
