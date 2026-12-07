---
id: TLS-0354
title: Video Rotator
slug: video-rotator
description: "Rotate a video in your browser by 90, 180 or 270 degrees. The tool draws each frame to a canvas at the new angle and saves it as a WebM file."
category: image-and-design-utilities
topics: [video rotator, rotate video, video angle, WebM, video editing]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: video-rotator
faq:
  - q: "What does the Video Rotator do?"
    a: "It turns a video by 90, 180 or 270 degrees. You choose a video file and an angle, and the tool makes a rotated copy you can download and use."
  - q: "What format is the rotated video?"
    a: "The output is a WebM file, not the original format. The tool draws each frame to a canvas at the new angle and records the canvas, and the browser saves that recording as WebM."
  - q: "What happens to the video size when I rotate by 90 degrees?"
    a: "The width and height swap. A video that is 640 by 480 becomes 480 by 640, so a wide video becomes a tall video."
  - q: "What happens when I rotate by 180 degrees?"
    a: "The size stays the same, because a 180 degree turn keeps the width and height in place. The picture is upside down compared with the original."
  - q: "Will the rotated video keep its sound?"
    a: "Yes, the rotated video keeps its sound when the source video has sound, because the tool records the video with its audio track."
---

A video filmed sideways is hard to watch. This free video rotator turns it the right way up, right in your browser. Choose a video file, pick a rotation angle, and the tool makes a rotated copy you can download and use.

## Try next

- {{link:TLS-0271}}
- {{link:TLS-1464}}

## How to use

Choose a video file with the file picker. Pick a rotation angle from the list, for example 90 degrees. Press Rotate video and the tool shows the old size, the angle and the new size with a bar chart, and it starts to rotate your video. When it finishes, the rotated video downloads as a WebM file. Press Try an example to check the tool with a 640 by 480 video rotated by 90 degrees. Press Clear to start again, Copy result to copy the sizes, or Download result to save a text summary.

## The logic

The tool checks that the angle is 0, 90, 180 or 270 degrees. It opens your video, draws each frame to a canvas turned by that angle, and records the canvas with MediaRecorder. A turn of 90 or 270 degrees swaps the width and height, because the long side of the picture now runs the other way. A turn of 0 or 180 degrees keeps the width and height the same. The recording is saved as a WebM file, because that is the format the browser recorder makes. The chart under the result shows bars for the old width, the new width, the old height and the new height, so you can compare the sizes at a glance.

## Worked example

Take a video that is 640 by 480. Rotate it by 90 degrees. The width and height swap, so the output size is 480 by 640. The output is a WebM file. Rotate the same video by 180 degrees instead and the output size stays 640 by 480, but the picture is upside down. Rotate it by 270 degrees and the output size is 480 by 640 again, turned the other way from the 90 degree turn.

## What the result means

The new size tells you how the video will look when it plays. A 90 or 270 degree turn makes a wide video tall, which fits a phone screen held upright. A 180 degree turn keeps the size the same and only flips the picture. Remember that the output is always a WebM file, so check that the place where you will use the video can play WebM before you share it.
