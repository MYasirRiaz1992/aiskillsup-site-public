---
id: TLS-0376
title: Free Subtitle Format Converter
slug: subtitle-format-converter
description: "Convert subtitle files between SRT and VTT formats with this free online subtitle converter. Paste your subtitles and download the converted file."
category: image-and-design-utilities
topics: [subtitle converter, SRT, VTT, subtitles, captions]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: subtitle-format-converter
faq:
  - q: "What is the difference between SRT and VTT subtitles?"
    a: "SRT is the simple subtitle format used by many video players, and VTT is the format used on the web. The main visible difference is the timestamp: SRT uses a comma and VTT uses a period."
  - q: "How do I convert SRT to VTT?"
    a: "Paste your SRT subtitles, pick SRT to VTT, and press Convert subtitles. The tool adds the WEBVTT header and changes every timestamp comma to a period."
  - q: "How do I convert VTT to SRT?"
    a: "Paste your VTT subtitles, pick VTT to SRT, and press Convert subtitles. The tool removes the WEBVTT header, renumbers the cues, and changes every timestamp period to a comma."
  - q: "Does the converter change my subtitle text?"
    a: "No. The words and the timing stay the same. Only the format changes, so the same words show at the same times in the new file."
  - q: "Can I download the converted subtitles?"
    a: "Yes. Press Download result after converting and the tool saves the converted subtitles as a VTT or SRT file you can use with your video."
---

Video players and web players do not all use the same subtitle format. This free subtitle format converter changes your subtitles between SRT and VTT in your browser, so the same subtitles work where you need them.

## Try next

- {{link:TLS-0001}}
- {{link:TLS-0271}}

## How to use

Paste your subtitles in the box. Pick SRT to VTT or VTT to SRT from the list. Press Convert subtitles to see the converted text and a chart of cue lengths. Press Try an example to check the tool with one short SRT cue. Press Clear to start again, Copy result to copy the converted subtitles, or Download result to save them as a VTT or SRT file.

## The logic

The tool splits your subtitles into blocks, one block per cue. Each block has a number, a timestamp line, and the text. For SRT to VTT it adds the WEBVTT header at the top and changes the comma in each timestamp to a period, so 00:00:01,000 becomes 00:00:01.000. For VTT to SRT it removes the WEBVTT header, renumbers the cues from 1, and changes the period in each timestamp to a comma, so 00:00:01.000 becomes 00:00:01,000. The chart under the result shows each cue as a bar by its length in seconds.

## Worked example

Use the example: one SRT cue numbered 1, with the timestamp 00:00:01,000 to 00:00:04,000 and the text Hello and welcome. Converted to VTT it starts with the WEBVTT header, then the timestamp 00:00:01.000 to 00:00:04.000 and the same text. Converted back to SRT it returns to the number 1 and the timestamp 00:00:01,000 to 00:00:04,000. The cue lasts 3 seconds in both formats.

## What the result means

The result is your subtitles in the new format, ready to copy or download. If the tool shows an error, check that every block has a number, a timestamp line with an arrow, and text, and that the timestamps use the right mark for the format you pasted. If a timestamp is wrong, fix that line and convert again.
