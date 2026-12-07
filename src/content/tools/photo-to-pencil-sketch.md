---
id: TLS-0312
title: Photo to Pencil Sketch
slug: photo-to-pencil-sketch
description: "Turn a photo into a pencil sketch look in your browser. Pick a picture, the tool draws it in grey tones with a sketch effect, and you save a PNG."
category: image-and-design-utilities
subcategory: ""
topics: [photo, sketch, pencil, drawing, art]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: photo-to-pencil-sketch
faq:
  - q: "What does the Photo to Pencil Sketch tool do?"
    a: "It turns a photo into a pencil sketch look. It changes the photo to grey tones, inverts it, blurs it and blends the two pictures, so the result looks like a sketch drawn with a pencil."
  - q: "Does my photo leave my browser?"
    a: "No. Your photo never leaves your browser. The sketch is made on your own device with the built in canvas tool, and nothing is sent to a server."
  - q: "Is the result a real drawing?"
    a: "No. The result is a sketch look made by a simple picture rule, not a real drawing. It looks like a pencil sketch, but no person drew it."
  - q: "Which photos work best?"
    a: "Photos with clear shapes and good light work best, such as a face, a building or an object against a plain background. Very dark photos or very busy photos come out less clear."
  - q: "What happens if I pick a file that is not an image?"
    a: "The tool shows a plain message that the file is not an image and asks you to pick an image file. It does not crash and it does not show a broken result."
---

A pencil sketch has a charm that a plain photo does not. This tool turns your photo into a sketch look in your browser, with grey tones and soft lines, and lets you save it as a PNG file. Your photo never leaves your browser. The result is a sketch look, not a real drawing.

## Try next

- {{link:TLS-0294}}
- {{link:TLS-0292}}

## How to use

Pick an image file with the file button. The preview updates at once, with the sketch values shown below it. Press Try an example to see a sample picture turned into a sketch. Press Copy result to copy the result summary, or Download result to save the sketch as a PNG file. Press Clear to start again, or press Escape on your keyboard to clear. If you pick a file that is not an image, the tool shows a plain message and asks you to pick an image file.

## The logic

The tool reads the picture with the built in canvas tool in your browser, then works on every dot of colour in four steps. First it turns each dot grey with the usual rule: grey equals 0.299 times red plus 0.587 times green plus 0.114 times blue. Then it makes a second copy, turns it into a negative, and blurs it a little. Then it blends the grey picture with the blurred negative using the colour dodge rule: the result is the grey value times 255 divided by 255 minus the blurred value, capped at 255. Bright areas stay white and edges turn dark, which gives the sketch look.

## Worked example

Press Try an example. The sample picture is 200 by 100 pixels. A pure red dot in the sample has a grey value of 76, because 0.299 times 255 is about 76. A pure green dot has a grey value of 150, and a pure blue dot has a grey value of 29. The dodge step turns a grey value of 100 blended with 100 into 165, because 100 times 255 divided by 155 is about 165. The file you download is sample-sketch.png.

## What the result means

The preview is the sketch, exactly as it will be saved. The bars under it show the grey values of pure red, pure green and pure blue, plus one dodge example, so you can see how the rule works. If the sketch looks too faint, try a photo with stronger light and clearer shapes. If the file will not open, try another image file, because the first file may not be a valid picture.
