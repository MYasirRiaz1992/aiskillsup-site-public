---
id: TLS-1459
title: Image Histogram Viewer
slug: image-histogram-viewer
description: "See the brightness histogram of any picture in your browser. Find how many pixels are dark, mid tone or bright, free and private."
category: image-and-design-utilities
topics: [image histogram, brightness chart, photo analysis, image tool, pixel brightness]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: image-histogram-viewer
faq:
  - q: "What is an image histogram?"
    a: "A histogram is a chart that counts how many pixels sit at each brightness level, from 0 for black to 255 for white. It shows at a glance if a picture is dark, bright or balanced."
  - q: "Does my image leave my browser?"
    a: "No. The tool reads your picture and counts the pixels on your own device, and the image is never sent to a server."
  - q: "What does a peak on the left of the chart mean?"
    a: "A peak on the left means many pixels are dark. The picture may be underexposed, or it may simply have large dark areas such as a night sky."
  - q: "What does a peak on the right of the chart mean?"
    a: "A peak on the right means many pixels are bright. A solid white picture has all its pixels at brightness 255, at the far right of the chart."
  - q: "What image files can I use?"
    a: "Any common image file works, such as PNG, JPG and WebP. Pick a file from your device and the tool reads it in your browser."
---

The Image Histogram Viewer shows a brightness chart for any picture. The chart counts how many pixels sit at each brightness level, from 0 for black to 255 for white. Photographers use this chart to check if a picture is too dark, too bright, or well balanced, and designers use it to see how light and shade are spread across an image. The whole check runs in your browser, so your picture stays on your own device and is never sent to a server.

## Try next

- {{link:TLS-1392}}
- {{link:TLS-0001}}

## How to use

Pick an image file from your device with the file box. Press Show histogram and read the summary under the buttons. The chart shows the counts for all 256 brightness levels, with dark on the left and bright on the right. Press Try an example to see the histogram of a test picture with black, grey and white thirds, or press Clear to start again. Press Copy result to copy the summary, or Download result to save it as a text file.

## The logic

Each pixel has a red, a green and a blue value, and each value runs from 0 to 255. The tool works out the brightness of each pixel with the plain formula 0.299 times red, plus 0.587 times green, plus 0.114 times blue, and rounds the answer to a whole number. Green counts most, because the human eye is most open to green light. The tool then counts how many pixels sit at each level from 0 to 255 and draws one bar per level. A solid white picture has every pixel at brightness 255, so its chart is one tall bar at the far right.

## Worked example

Take a test picture that is one third black, one third grey and one third white. Press Try an example and the tool builds that picture for you. The black third sits at brightness 0, the grey third sits at brightness 128, and the white third sits at brightness 255. The chart shows three tall bars at those levels, and the summary says the dark, mid and bright counts are equal, because each third has the same number of pixels.

## What the result means

The result tells you how light is spread across your picture. A chart bunched on the left means a dark picture, a chart bunched on the right means a bright picture, and a chart spread across the middle means a balanced picture. A tall bar at 0 means many pure black pixels, and a tall bar at 255 means many pure white pixels. Use the chart to decide if a photo needs more light, less light, or no change at all.
