---
id: TLS-1398
title: Aspect Ratio Calculator from Width and Height
slug: aspect-ratio-calculator-from-width-and-height
description: Find the aspect ratio of any image or screen from its width and height in pixels, simplified to the smallest whole numbers, free in your browser.
category: image-and-design-utilities
topics: [aspect ratio, image size, pixels, screen, design]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: aspect-ratio-calculator-from-width-and-height
faq:
  - q: "How do I find the aspect ratio of an image?"
    a: "Type the width in pixels in the first box and the height in pixels in the second box, then press Calculate ratio. The tool shows the ratio in its simplest form."
  - q: "Why is 1920 by 1080 the same as 16:9?"
    a: "Both numbers divide by 120. 1920 divided by 120 is 16, and 1080 divided by 120 is 9, so the simplest form of the ratio is 16:9."
  - q: "What does a ratio of 1:1 mean?"
    a: "It means the width and the height are equal, so the image is a square."
  - q: "Can I use this for a phone screen or a video?"
    a: "Yes. Any width and height in pixels works, whether it is a photo, a phone screen, a monitor or a video frame."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

Every image, screen and video frame has a shape, and that shape is its aspect ratio. A wide video is 16:9, a square photo is 1:1, and a tall phone screen is 9:16. When you know the width and the height in pixels, you can work out the ratio and use it to resize, crop or match the image to a screen. This calculator takes the width and height you enter and gives back the ratio in its simplest form.

## Try next

- {{link:TLS-0406}}
- {{link:TLS-0438}}

## How to use

Type the width in pixels in the first box and the height in pixels in the second box. Press Calculate ratio and read the answer under the buttons. The answer reads the aspect ratio in its simplest form, and the bars below it compare the width and the height and the two parts of the ratio. Press Try an example to find the ratio of a 1920 by 1080 image, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

The tool takes the width and the height and finds the largest whole number that divides both of them, which is called the greatest common divisor. It divides the width by that number and divides the height by that number, and the two answers are the simplest form of the ratio. For 1920 by 1080, the largest number that divides both is 120, so 1920 divided by 120 is 16 and 1080 divided by 120 is 9, which gives 16:9. If the width and height have no common divisor except 1, the ratio is already in its simplest form.

## Worked example

Enter a width of 1920 pixels and a height of 1080 pixels, then press Calculate ratio. The tool shows an image of 1920 by 1080 pixels has an aspect ratio of 16:9. You can check the answer: the largest whole number that divides both 1920 and 1080 is 120, and 1920 divided by 120 is 16 while 1080 divided by 120 is 9, so the ratio is 16:9, which matches the tool.

## What the result means

The ratio tells you the shape of the image in its simplest form, and it tells you how the width relates to the height. A 16:9 result means the image is wide, with 16 parts of width for every 9 parts of height. A 1:1 result means the image is square. Use the ratio when you resize or crop an image, because keeping the same ratio keeps the picture looking right, while changing it stretches or squeezes the picture.
