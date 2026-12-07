---
id: TLS-0377
title: Subtitle Time Shifter
slug: subtitle-time-shifter
description: "Shift every timestamp in a subtitle file by a chosen number of seconds. Paste your SRT text, pick the shift, and download the fixed file."
category: image-and-design-utilities
topics: [subtitles, SRT, timestamps, captions, video]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: subtitle-time-shifter
faq:
  - q: "What is an SRT file?"
    a: "An SRT file is a plain text subtitle file. It holds numbered blocks, each with a start and end timestamp and the words to show on screen."
  - q: "Can I shift subtitles earlier as well as later?"
    a: "Yes. Type a negative number of seconds to move every timestamp earlier, or a positive number to move every timestamp later."
  - q: "What happens if a shift moves a timestamp before zero?"
    a: "The tool stops that timestamp at 00:00:00,000, which is the start of the video, so no timestamp goes below zero."
  - q: "Does the tool change my subtitle words?"
    a: "No. Only the timestamps change. The subtitle numbers and the words stay exactly as you pasted them."
  - q: "Can I download the shifted subtitles?"
    a: "Yes. Press Download result after the shift and the tool saves the fixed subtitle text as a plain text file you can rename with an srt ending."
---

Subtitles that appear a second too early or too late spoil a video. This free subtitle time shifter fixes that in your browser. Paste your SRT subtitle text, choose how many seconds to shift it, and every timestamp moves by that amount while the words stay the same.

## Try next

- {{link:TLS-0012}}
- {{link:TLS-0027}}

## How to use

Paste your subtitle text in the first box. Type the shift in seconds in the second box. Use a positive number to move subtitles later and a negative number to move them earlier, for example 1 to move later or -1 to move earlier. Press Shift subtitles and the tool shows the fixed subtitle text with a count of the timestamps it moved. Press Try an example to check the tool with a short subtitle. Press Clear to start again, Copy result to copy the fixed text, or Download result to save it as a text file.

## The logic

The tool reads every timestamp in the form hours, minutes, seconds and milliseconds, for example 00:00:01,000. It turns each timestamp into a total count of milliseconds, adds the shift, and turns the new total back into the same form. A shift that would move a timestamp before the start of the video stops at 00:00:00,000, so no timestamp goes below zero. The subtitle numbers and the words are left alone.

## Worked example

Take a subtitle that starts at 00:00:01,000 and ends at 00:00:04,000. Shift it by plus 1 second and it starts at 00:00:02,000 and ends at 00:00:05,000. Shift the same subtitle by minus 1 second and it starts at 00:00:00,000 and ends at 00:00:03,000. A shift of 2.5 seconds moves each timestamp by two and a half seconds.

## What the result means

The result is your subtitle text with every timestamp moved by the same amount, ready to save and use with your video. If the subtitles were late, a negative shift brings them earlier. If they were early, a positive shift pushes them later. Check the first and last subtitles after the shift, because a shift that is too large can push a subtitle past the end of the video or pile subtitles on top of each other.
