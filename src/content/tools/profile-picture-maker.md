---
id: TLS-0308
title: Profile Picture Maker
slug: profile-picture-maker
description: "Crop any photo into a neat square profile picture in your browser. Pick a file, choose a square or circle shape, preview it and save a 512 by 512 PNG."
category: image-and-design-utilities
subcategory: ""
topics: [profile, picture, photo, avatar, crop]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: profile-picture-maker
faq:
  - q: "What does the Profile Picture Maker do?"
    a: "It crops a photo into a square and resizes it to 512 by 512 pixels, so it works as a profile picture. You can also pick a circle shape, which cuts the corners away."
  - q: "Does my photo leave my browser?"
    a: "No. Your photo never leaves your browser. The crop and resize happen on your own device, and nothing is sent to a server."
  - q: "Which part of the photo is kept?"
    a: "The tool keeps the middle square of the photo. If the photo is wider than it is tall, it cuts the same amount from the left and the right. If it is taller than it is wide, it cuts the same amount from the top and the bottom."
  - q: "What happens if I pick a file that is not an image?"
    a: "The tool shows a plain message that the file is not an image and asks you to pick an image file. It does not crash and it does not show a broken result."
  - q: "What file type do I get when I download the result?"
    a: "You always get a PNG file, whatever type the photo started as. The file name adds profile to the end, for example photo-profile.png."
---

A good profile picture is a square picture that shows your face clearly. This tool crops any photo into a square, resizes it to 512 by 512 pixels, and lets you save it as a PNG file, with a circle shape if you want one. Your photo never leaves your browser.

## Try next

- {{link:TLS-0273}}
- {{link:TLS-0307}}

## How to use

Pick an image file with the file button. Pick Square or Circle from the shape list. The preview updates at once, with the original size and the crop shown below it. Press Try an example to see a sample picture made into a profile picture. Press Copy result to copy the result summary, or Download result to save the profile picture as a PNG file. Press Clear to start again, or press Escape on your keyboard to clear. If you pick a file that is not an image, the tool shows a plain message and asks you to pick an image file.

## The logic

The tool reads the picture with the built in canvas tool in your browser. It finds the shorter side of the picture and uses that as the size of the square. Then it works out where the square starts, so the square sits in the middle of the picture: for a wide picture it starts part way across, and for a tall picture it starts part way down. It draws that middle square on a canvas that is 512 by 512 pixels. For the circle shape it cuts the drawing into a round shape first, so the corners stay clear.

## Worked example

Press Try an example. The sample picture is 200 by 100 pixels. The shorter side is 100, so the square crop is 100 by 100 pixels and starts at 50 pixels from the left and 0 pixels from the top. The tool draws that square on a 512 by 512 canvas. The file you download is sample-profile.png. With the circle shape picked instead, the same picture comes out round, with clear corners.

## What the result means

The preview is the profile picture, exactly as it will be saved. The sizes under it tell you the original width and height, the size of the square crop, and the output size of 512 by 512 pixels. If the crop cuts off part of a face, try a photo where the face sits nearer the middle, because the tool always keeps the middle square. If the file will not open, try another image file, because the first file may not be a valid picture.
