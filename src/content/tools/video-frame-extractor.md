---
id: TLS-0357
title: Video Frame Extractor
slug: video-frame-extractor
description: "Pull still frames out of a video in your browser. Choose the times in seconds and download each frame as a PNG image you can keep and share."
category: image-and-design-utilities
topics: [video frame extractor, extract frames, video to image, PNG frames, video editing]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: video-frame-extractor
faq:
  - q: "What does the Video Frame Extractor do?"
    a: "It pulls still pictures out of a video at the times you choose. You type the times in seconds, and the tool saves one picture for each time."
  - q: "What format are the frames?"
    a: "Each frame downloads as a PNG image. PNG keeps the picture sharp, so it is good for a thumbnail, a cover image or a still to share."
  - q: "How do I choose the frame times?"
    a: "Type one time per line, in seconds. For a 3 second video you can type 0, 1 and 2 on three lines, and the tool gives you 3 frames."
  - q: "Can I pull a frame from the very start of the video?"
    a: "Yes. Type 0 for the first frame. The tool can also pull a frame from any time up to the full length of the video."
  - q: "What if I type a time past the end of the video?"
    a: "The tool shows a plain message and pulls no frames. Check the video length and type times between 0 and that length."
---

A single still from a video can make a great thumbnail or a clear picture to share. This free video frame extractor pulls those stills out for you, right in your browser. Choose a video file, type the times you want, and download each frame as a PNG image.

## Try next

- {{link:TLS-0270}}
- {{link:TLS-0001}}

## How to use

Choose a video file with the file picker. Type the frame times in seconds in the box, one per line, for example 0 on the first line, 1 on the next line and 2 on the next line. Type the video length in seconds if you know it, for example 3, or leave it blank to use the example length. Press Extract frames and the tool shows the video length and the frame list with a bar chart, and it starts to pull your frames. Each frame downloads as a PNG image. Press Try an example to check the tool with a 3 second video and frames at 0, 1 and 2 seconds. Press Clear to start again, Copy result to copy the frame list, or Download result to save a text summary.

## The logic

The tool reads each time you type and checks that it is a number between 0 and the video length. It opens your video, moves to each time in turn, draws that frame to a canvas and saves the canvas as a PNG image. One time gives one frame, so three times give three frames. The chart under the result shows a bar for each frame at its time in seconds, so you can see where in the video each frame comes from.

## Worked example

Take a video that is 3 seconds long. Ask for frames at 0, 1 and 2 seconds. The tool pulls 3 frames: one at the very start, one after 1 second and one after 2 seconds. Each frame downloads as a PNG image. Ask for frames at 0 and 2 seconds only and the tool pulls 2 frames. Ask for a frame at 5 seconds from the same 3 second video and the tool shows a message, because 5 seconds is past the end of the video.

## What the result means

Each frame is a still picture from that exact moment in the video. The first frame shows how the video starts, and later frames show how the scene changes. Use the sharpest frame as a thumbnail or a cover image, or share it as a picture on its own. If a frame looks blurry, try a time a little earlier or later, because a fast movement can blur a single frame.
