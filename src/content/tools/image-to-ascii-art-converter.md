---
id: TLS-1456
title: Image to ASCII Art Converter
slug: image-to-ascii-art-converter
description: "Turn any image into ASCII art in your browser, free and private. Your image never leaves your device, and the text art is ready to copy."
category: image-and-design-utilities
topics: [ascii art, image converter, text art, image to text, fun image tool]
entities: [ASCII]
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: image-to-ascii-art-converter
faq:
  - q: "What is ASCII art?"
    a: "ASCII art is a picture made from plain text characters. Dark parts use heavy characters like @ and #, and light parts use light characters like dots and spaces."
  - q: "Does my image leave my device?"
    a: "No. The image is read and changed in your browser only. It is never sent to a server, and it is never stored anywhere else."
  - q: "What does the width setting do?"
    a: "Width sets how many characters each line has. A bigger width keeps more detail, and a smaller width makes a shorter piece of art that fits in a chat message."
  - q: "What does the invert box do?"
    a: "Invert swaps light and dark, so dark parts become light and light parts become dark. It is useful when the art will sit on a dark background."
  - q: "Where can I use the ASCII art?"
    a: "You can paste it into a plain text note, a code comment, a chat message or a forum post. Use a fixed width font, so the lines stay lined up."
---

ASCII art turns a picture into text. Each small block of the image becomes one character, and the character is picked by how bright that block is. Dark blocks become heavy characters like @ and #, and light blocks become light characters like dots and spaces. Seen from a little distance, the characters blend into the shape of the picture. It is a fun way to share an image where only plain text is allowed.

## Try next

- {{link:TLS-1440}}
- {{link:TLS-1441}}

## How to use

Press Choose an image and pick a picture from your device. Set the art width in characters, 80 is a good start, and tick Invert light and dark only if you need it. Press Convert to ASCII art and read the art under the buttons. Press Try an example to change a small gradient pattern, or press Clear to start again. Press Copy result to copy the art, or Download result to save it as a text file. Your image never leaves your browser.

## The logic

The tool draws your image on a small canvas at the width you picked, with the height set to keep the shape right. Text characters are taller than they are wide, so the height is halved to stop the art looking stretched. Each pixel is turned into a brightness number from 0 for black to 255 for white, using the red, green and blue parts of the pixel. That number picks a character from the ramp @%#*+=-:. and a space, with @ for the darkest and a space for the lightest.

## Worked example

Press Try an example. The tool loads a small gradient that runs from black on the left to white on the right. Press Convert to ASCII art with the width set to 80. The art starts with @ characters on the left, changes through % and # and + in the middle, and ends with dots and spaces on the right. You can check the answer: the darkest end uses @, the lightest end uses a space, and the middle uses the characters between them.

## What the result means

The result is your picture written as plain text, line by line. It keeps the shape and the light and dark areas of the picture, but it loses fine detail and colour. View it in a fixed width font, such as the font used in a code editor, so the lines stay lined up. If the art looks too wide, use a smaller width and make it again.
