---
id: TLS-0295
title: Image Brightness and Contrast Editor
slug: image-brightness-and-contrast-editor
description: "Change the brightness and contrast of a picture in your browser with two sliders. Upload an image, see the preview, and download the result as a PNG file."
category: image-and-design-utilities
subcategory: ""
topics: [image, brightness, contrast, editor]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: image-brightness-and-contrast-editor
faq:
  - q: "What does the Image Brightness and Contrast Editor do?"
    a: "It makes a picture brighter or darker and changes how strong the difference is between light and dark parts. You move two sliders from minus 100 to 100 and see the preview change at once."
  - q: "Does my picture leave my browser?"
    a: "No. The picture never leaves your browser. The change happens on your own device, and nothing is sent to a server."
  - q: "What does brightness do?"
    a: "Brightness adds the same amount to every pixel. A positive amount makes the picture lighter, a negative amount makes it darker, and the result is kept between 0 and 255."
  - q: "What does contrast do?"
    a: "Contrast pushes light pixels lighter and dark pixels darker around the middle value 128. A positive amount makes the picture punchier, a negative amount makes it flatter and softer."
  - q: "What file do I get when I download the result?"
    a: "You get a PNG file. The file name keeps the picture name and adds edited at the end, for example photo-edited.png."
---

A dark or flat picture can often be fixed with brightness and contrast. This tool lets you change both with two sliders in your browser, shows a preview, and lets you save the result as a PNG file. Your picture never leaves your browser.

## Try next

- {{link:TLS-0273}}
- {{link:TLS-0279}}

## How to use

Pick an image file with the file button. Move the brightness slider from minus 100 to 100 to make the picture lighter or darker, and move the contrast slider the same way to make light and dark parts stand out more or less. The preview changes as you move the sliders. Press Try an example to see a sample picture edited. Press Copy result to copy the result summary, or Download result to save the edited picture. Press Clear to start again, or press Escape on your keyboard to clear.

## The logic

Brightness is simple: the tool adds your amount to the red, green and blue of every pixel, then keeps each result between 0 and 255. So brightness plus 10 on a pixel of 100 gives 110, and a very low amount stops at 0 instead of going below it. Contrast uses the standard factor rule: factor equals 259 times (amount plus 255) divided by 255 times (259 minus amount). Each pixel becomes factor times (pixel minus 128) plus 128. With contrast 0 the factor is 1, so nothing changes. A positive amount makes the factor bigger than 1, so bright pixels get brighter and dark pixels get darker.

## Worked example

Take a pixel with the value 100. With brightness plus 10 it becomes 110. With brightness minus 200 it would fall to minus 100, so it is kept at 0 instead. With contrast 0 the pixel stays at 100, because the factor is exactly 1. With contrast plus 50 the factor is about 1.48, so the pixel becomes about 86, which is darker, because 100 is below the middle value 128 and contrast pushes it further down.

## What the result means

The preview is the edited picture, exactly as it will be saved. The bars under it show the width, the height, the brightness and the contrast you picked. If the picture looks washed out, lower the brightness or raise the contrast a little. If the dark parts lose all detail, lower the contrast or raise the brightness a little, then download again.
