---
id: TLS-0358
title: Video Thumbnail Generator
slug: video-thumbnail-generator
description: "Make a thumbnail image from any video in your browser. Pick a moment in the video and download that frame as a PNG image."
category: image-and-design-utilities
topics: [video thumbnail, video frame, PNG image, video tools, image maker]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: video-thumbnail-generator
faq:
  - q: "What is a video thumbnail?"
    a: "A video thumbnail is a still image taken from one frame of a video. It is the small picture people see before they press play, and it helps them decide whether to watch the video."
  - q: "Which video files can I use?"
    a: "You can use any video file your browser can play, such as MP4 or WebM. The file stays on your own device and is never sent anywhere."
  - q: "How do I pick the moment for the thumbnail?"
    a: "Type the time in seconds in the capture time box, for example 5 for five seconds into the video. The tool takes the frame at that exact moment."
  - q: "What size is the thumbnail?"
    a: "The thumbnail keeps the same size as the video itself. A video that is 320 by 180 gives a thumbnail that is 320 by 180."
  - q: "How do I save the thumbnail?"
    a: "Press Make thumbnail first, then press Download result. The tool saves the frame as a PNG image you can use anywhere."
---

A good thumbnail helps people notice your video before they press play. This free video thumbnail generator takes a still frame from any video in your browser and saves it as a PNG image you can use anywhere.

## Try next

- {{link:TLS-0271}}
- {{link:TLS-0270}}

## How to use

Choose a video file from your device, then type the capture time in seconds, for example 5 for five seconds into the video. Press Make thumbnail and the tool draws that frame onto a canvas and shows the size of the image. Press Try an example to see a sample thumbnail taken at 5 seconds from a 10 second video at 320 by 180. Press Clear to start again, Copy result to copy the result text, or Download result to save the thumbnail as a PNG image.

## The logic

The tool loads your video in the browser and moves to the time you picked. It then draws that one frame onto a canvas at the full size of the video, so nothing is cropped or stretched. A canvas can save its picture as a PNG image, and the tool offers that PNG as a download. The capture time is kept inside the length of the video, so a time past the end of the video simply takes the last frame. The chart under the result shows the capture time against the full length of the video.

## Worked example

Take a video that is 10 seconds long and 320 by 180 in size. Set the capture time to 5 seconds and press Make thumbnail. The tool takes the frame at 5 seconds and gives a PNG image that is 320 by 180. If you set the capture time to 12 seconds, past the end of the video, the tool takes the last frame instead, at 10 seconds.

## What the result means

The result tells you the exact time the frame came from and the size of the PNG image. A thumbnail at 320 by 180 is small and light, good for a list of videos or a preview. A thumbnail from a larger video keeps the larger size, so it looks sharp on a big screen. Pick a moment that shows the clearest part of the video, such as a face, a title, or the main action, so people understand what the video is about before they watch it.
