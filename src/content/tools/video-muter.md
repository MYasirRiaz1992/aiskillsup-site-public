---
id: TLS-0356
title: Video Muter
slug: video-muter
description: "Remove the sound from a video in your browser. Record only the video track and save a silent copy as a WebM file with no audio track."
category: image-and-design-utilities
topics: [video muter, mute video, remove audio, silent video, video editing]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: video-muter
faq:
  - q: "What does the Video Muter do?"
    a: "It removes the sound from a video. You choose a video file and the tool makes a silent copy of it, with the picture unchanged."
  - q: "What format is the muted video?"
    a: "The output is a WebM file with no audio track. The tool records only the video track, so the result has no sound at all."
  - q: "Does muting change the picture?"
    a: "No. The picture stays the same size and the same length. Only the sound is gone, so the video plays in silence."
  - q: "Why would I mute a video?"
    a: "You may want silence for a quiet place, or you may want to add your own music later. A muted video is also a good base for a voice over."
  - q: "Can I get the sound back after muting?"
    a: "No. The muted file has no audio track, so the sound is gone for good in that copy. Keep the original file if you may need the sound later."
---

A video with the wrong sound can spoil a good picture. This free video muter removes the sound, right in your browser. Choose a video file and the tool makes a silent copy you can download and use, with the picture unchanged.

## Try next

- {{link:TLS-1465}}
- {{link:TLS-0001}}

## How to use

Choose a video file with the file picker. Press Mute video and the tool shows that the input has sound and the output has no sound, with a bar chart of the audio tracks, and it starts to mute your video. When it finishes, the muted video downloads as a WebM file with no audio track. Press Try an example to check the tool with a video that has sound. Press Clear to start again, Copy result to copy the result, or Download result to save a text summary.

## The logic

The tool opens your video and records only its video track with MediaRecorder. It draws each frame to a canvas and records the canvas, without adding any sound. Because only the video track is recorded, the output has no audio track at all. The chart under the result shows one bar for the input audio tracks and one bar for the output audio tracks, and the output bar is empty, because the output has zero audio tracks.

## Worked example

Take a video that has sound. The tool records only the video track. The output is a WebM file with no audio track. The picture is the same size and the same length as the original, but it plays in silence. Take a video that is already silent and the result is the same: a WebM file with no audio track, because there was no sound to remove in the first place.

## What the result means

A muted video is safe to play anywhere, because no sound will start by surprise. It is ready for you to add your own music or voice over, or to share as a silent clip. Remember that the output is always a WebM file with no audio track, so keep the original file if you may need the sound again later.
