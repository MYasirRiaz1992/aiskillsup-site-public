---
id: TLS-0353
title: Video Resizer
slug: video-resizer
description: "Resize a video in your browser to a new width and height. The tool draws each frame to a canvas and saves the resized result as a WebM file."
category: image-and-design-utilities
topics: [video resizer, resize video, video size, WebM, video editing]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: video-resizer
faq:
  - q: "What does the Video Resizer do?"
    a: "It changes a video to a new width and height. You choose a video file, type the new size, and the tool makes a smaller or larger version of the video for you."
  - q: "What format is the resized video?"
    a: "The output is a WebM file, not the original format. The tool draws each frame to a canvas and records the canvas, and the browser saves that recording as WebM."
  - q: "Will the video keep its sound?"
    a: "Yes, the resized video keeps its sound when the source video has sound, because the tool records the video with its audio track."
  - q: "What size should I choose?"
    a: "Choose the size that fits where the video will play. A common choice is 320 by 240 for a small preview, or 1280 by 720 for a clear video on a web page."
  - q: "Can I download the resized video?"
    a: "Yes. After the tool finishes, the WebM file downloads at once. You can also press Download result to save a text summary of the old size and the new size."
---

A video that is too large can be slow to share and slow to play on a web page. This free video resizer changes a video to the size you need, right in your browser. Choose a video file, type the new width and height, and the tool makes a resized copy you can download and use.

## Try next

- {{link:TLS-0271}}
- {{link:TLS-0270}}

## How to use

Choose a video file with the file picker. Type the new width in pixels, for example 320, and the new height in pixels, for example 240. Press Resize video and the tool shows the old size and the new size with a bar chart, and it starts to resize your video. When it finishes, the resized video downloads as a WebM file. Press Try an example to check the tool with a 640 by 480 video resized to 320 by 240. Press Clear to start again, Copy result to copy the sizes, or Download result to save a text summary.

## The logic

The tool reads the new width and height you type and checks that each one is a whole number above zero. It opens your video, draws each frame to a canvas at the new size, and records the canvas with MediaRecorder. The recording is saved as a WebM file, because that is the format the browser recorder makes. The chart under the result shows bars for the old width, the new width, the old height and the new height, so you can compare the sizes at a glance.

## Worked example

Take a video that is 640 by 480. Type 320 for the new width and 240 for the new height. The tool draws each frame at 320 by 240 and records it. The output size is 320 by 240, which is half the width and half the height of the original. The output is a WebM file. If you resize the same video to 1280 by 960 instead, the output is larger, with twice the width and twice the height, and the file will be larger too.

## What the result means

The new size tells you how the video will look when it plays. A smaller size means a smaller file that loads faster and is easier to share, but the picture will be less sharp. A larger size means a sharper picture, but the file will be larger and slower to load. Remember that the output is always a WebM file, so check that the place where you will use the video can play WebM before you share it.
