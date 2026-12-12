---
id: AIT-2087
title: MediaInfo
slug: mediainfo
description: "MediaInfo is a free tool that shows technical details inside video and audio files, including codecs, bitrates, tracks, subtitles and chapters."
category: ai-video-tools
subcategory: Media Analysis Tools
topics: [media analysis, video inspection, audio inspection, metadata]
entities: [mediainfo, mediaarea, media analysis tools]
priority: P1
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: "What is MediaInfo used for?"
    a: "MediaInfo shows technical and tag information inside video and audio files. It reports the container, codecs, duration, bitrates, tracks, subtitles and chapters in one clear view."
  - q: "Is MediaInfo free?"
    a: "Yes. The core MediaInfo software is free and open source under a BSD style licence. Some store versions and extra features cost money, and professional services are priced by quote."
  - q: "How much does MediaInfo cost on Mac?"
    a: "On 13 December 2026 the readings listed the Mac App Store version at 0.99 US dollars. Extra features were listed at 2.99 US dollars per year or 7.99 US dollars paid once."
  - q: "Which platforms does MediaInfo run on?"
    a: "MediaInfo is listed for Windows, macOS, Linux, iOS and Android. MediaArea also offers MediaInfoOnline, a browser version described as a technology preview."
  - q: "Can MediaInfo edit or convert a video?"
    a: "No. MediaInfo inspects a file and reports what it finds. It does not edit, convert, repair or reencode media, so use a converter or editor when the file itself must change."
  - q: "What details can MediaInfo show for video?"
    a: "It can show the video codec, aspect ratio, frame rate, bitrate, colour space, chroma, bit depth and scan type. It also shows general facts such as format, profile, duration and writing application."
  - q: "What details can MediaInfo show for audio?"
    a: "It can show the audio codec, sample rate, channel count, bit depth, bitrate and language. That helps you tell stereo from surround sound and spot a track in the wrong language."
  - q: "Can I export a MediaInfo report?"
    a: "Yes. Reports can be exported in formats that include text, XML, JSON, EBUCore and CSV. Exports make it easier to share findings or feed them into another system."
  - q: "Does MediaInfoOnline upload my file?"
    a: "MediaArea says files stay on your machine when you use MediaInfoOnline. It is still a technology preview, so read the official page and test it with care before you rely on it."
  - q: "Is MediaInfo an AI tool?"
    a: "No. MediaInfo is a media inspection tool, not an AI system. It reads file headers, tags and stream facts and presents them clearly, which is useful before editing, archiving or delivery."
vendor: MediaArea
officialUrl: https://mediaarea.net/en/MediaInfo
pricing:
  free: true
  from: 0.99
  currency: USD
platforms: [windows, macos, linux, ios, android, web]
factsCheckedOn: 2026-12-13
alternatives: [ffmpeg, handbrake, shutter-encoder]
kind: tool
---

## Summary

MediaInfo is a free inspection tool from MediaArea that shows what is really inside a video or audio file. It presents technical and tag information in one unified display: container format and profile, duration, overall bitrate, writing application, and title or author tags. Video facts include codec, aspect ratio, frame rate, bitrate, colour space, chroma, bit depth and scan type. Audio facts include codec, sample rate, channels, bit depth, bitrate and language. Text tracks and chapters are listed too. Views include text, tree, sheet and HTML, with exports as text, XML, JSON, EBUCore or CSV. The core is free and open source under a BSD style licence.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Shows technical and tag data inside media files |
| Vendor | MediaArea |
| Free plan | Core software free and open source |
| Paid options | Mac App Store 0.99 US dollars, extra features from 2.99 US dollars per year |
| Platforms | Windows, macOS, Linux, iOS, Android and web |
| Views | Text, tree, sheet and HTML |
| Exports | Text, XML, JSON, EBUCore and CSV |
| Official site | https://mediaarea.net/en/MediaInfo |
| Facts checked on | 13 December 2026 |

## What is MediaInfo?

A media file is more than its name. Two files with the same extension can hold very different streams. One may use a modern codec at a high bitrate. The other may use an old codec, the wrong frame rate or a stereo track where surround sound was expected. A normal player hides those facts, because its job is to play the file rather than explain it.

MediaInfo reads the container and each stream inside it, then lays the facts out in a consistent order. The general section covers format, profile, duration, overall bitrate, writing application and tags such as title and author. Video sections cover codec, aspect ratio, frame rate, bitrate, colour space, chroma, bit depth and scan type. Audio sections cover codec, sample rate, channels, bit depth, bitrate and language. Text sections and chapter lists show subtitles and chapter marks.

That unified view is the main value. Instead of guessing why a file looks soft, sounds wrong or fails a delivery check, you read the facts and compare them with what you expected. An editor confirms a clip matches the project. An archivist records what was received. A support worker asks for a report rather than a long problem description.

Most people use the graphical interface, with drag and drop and context menu support. Technical users can use the command line tool in scripts, and developers can use the library in their own software. MediaInfoOnline runs in the browser as a technology preview, and MediaArea says files stay on your machine there.

Be clear about the limit. MediaInfo inspects only. It does not edit, convert, repair or fix a file, and it is not an AI tool. When the file must change, you still need an editor or a converter.

## Features

1. **Unified technical and tag display.** General, video, audio, text and chapter information appears in one place with consistent labels.
2. **Deep video stream facts.** MediaInfo reports the video codec, aspect ratio, frame rate, bitrate, colour space, chroma, bit depth and scan type. Those facts explain quality and delivery problems.
3. **Clear audio stream facts.** Each audio track shows its codec, sample rate, channels, bit depth, bitrate and language. You can spot a missing surround track or a wrong language label at a glance.
4. **Wide format reading.** The tool reads many containers and codecs, including MPEG 4, Matroska, AVI and MXF, video such as H.264 and H.265, audio such as MP3, AAC and FLAC, and subtitle formats such as SRT and ASS.
5. **Several views for several readers.** Text suits copying, tree suits exploring streams, sheet suits comparison, and HTML suits sharing.
6. **Exports plus three ways to run it.** Reports can be exported as text, XML, JSON, EBUCore or CSV. Use the graphical interface, command line tool or library, with drag and drop and context menu access.

## Use cases

1. **Checking a clip before editing.** An editor confirms codec, frame rate, aspect ratio and audio layout match the project before work begins.
2. **Finding why a file looks wrong.** A soft picture may come from a low bitrate, and judder from an odd frame rate.
3. **Verifying a delivery file.** Check container, profile, duration, bitrate and tracks against the delivery specification before sending a master.
4. **Sorting an archive.** An archivist records container, codec, duration and tags, then exports reports for the catalogue.
5. **Comparing two versions.** Sheet view helps you see which export kept the higher bitrate, right colour space or extra audio track.
6. **Checking subtitles and chapters.** Confirm text tracks and chapter marks exist, and read their language labels before sharing.
7. **Helping with a support problem.** Ask for a MediaInfo report instead of a description. It shows writing application, streams and bitrates.
8. **Feeding other software.** Use the library or a JSON or XML export in a catalogue, quality check or automated workflow.

## Best for

1. **Video editors and creators.** Quick codec, frame rate, colour and audio checks prevent mismatched timelines and failed exports.
2. **Archivists and librarians.** Consistent reports and structured exports make large collections easier to catalogue and audit.
3. **Support and quality teams.** A shared report format turns vague complaints into concrete, checkable facts.
4. **Developers and technical users.** The command line tool and library fit scripts that need media facts at scale.

## How to use MediaInfo

1. **Get it from the official source.** Download MediaInfo from MediaArea, or open MediaInfoOnline for a quick preview check.
2. **Open your file.** Drag the file onto the window, use the context menu, or open it through the menu.
3. **Read the general section first.** Note format, profile, duration, overall bitrate, writing application and title or author tags.
4. **Check each stream.** Read video facts, each audio track, then text tracks and chapters. Look for the codec, frame rate, channels and language you expected.
5. **Export when you need to share.** Save as text for a person, or XML, JSON, EBUCore or CSV for another system.

## How to get the best results

1. **Compare against a known good file.** Keep a report from a file that delivers correctly, then compare new files against it.
2. **Check every track, not just the first.** A correct first track can hide a missing language or wrong channel layout further down the list.
3. **Treat headers with healthy doubt.** If a header or tag is wrong, the report can repeat that error. Confirm important findings with playback or a second check.
4. **Use the right view for the reader.** Send text or HTML to a person. Send JSON, XML or CSV to a system processing many reports.
5. **Remember it does not fix files.** When a report shows the wrong codec or track layout, plan a separate edit or conversion step.

## Prompts to try

MediaInfo has no prompt box, so treat these as practice exercises.

1. **Know your clip.** "Open one video and write down its container, video codec, frame rate and audio channels." This teaches the main sections.
2. **Spot the difference.** "Export reports for two versions of the same video and list three facts that differ." This teaches evidence based comparison.
3. **Subtitle audit.** "Open a film with subtitles and note each text track and its language." This teaches the text and chapter sections.
4. **Delivery check.** "Write a short delivery specification, then check one file against every line of it." This teaches quality control.

## Pros and cons

**Pros:** The core is free and open source under a BSD style licence. The unified display puts container, video, audio, text and chapter facts in one place. Format reading covers MPEG 4, Matroska, AVI and MXF, H.264 and H.265, MP3, AAC and FLAC, and SRT and ASS subtitles. Text, tree, sheet and HTML views suit different readers, and exports in text, XML, JSON, EBUCore and CSV fit people and systems. Graphical, command line and library forms cover casual checks, scripts and development across desktop, mobile and a browser preview.

**Cons:** MediaInfo only inspects. It does not edit, convert or repair a file. A report can be wrong when a header or tag is wrong, because it reports what the file declares. The December 2026 readings showed no real time analysis, so it suits file checks rather than live monitoring. MediaInfoOnline is a technology preview, not the main route for critical work. Some store versions and extra features cost money, and professional services are priced by quote. It is not an AI tool, so it will not judge picture quality or content.

## Pricing

The core is free and open source. Money enters through store versions, extra features and professional services. Prices were checked on 13 December 2026.

| Plan | Price | Notes |
| --- | --- | --- |
| Core software | Free | Open source under a BSD style licence |
| Mac App Store | 0.99 US dollars | Store version for macOS |
| Extra features yearly | 2.99 US dollars per year | Extra features in the readings |
| Extra features once | 7.99 US dollars | Paid once in the readings |
| MediaInfoOnline | Free preview | Browser technology preview, files stay on your machine per MediaArea |
| Professional services | By quote | Ask MediaArea for a price for your needs |

Start with the free core. Pay for a store version or extra features only when they add weekly convenience. Confirm current prices on the official site or in your app store before you pay.

## Responsible use

Reports may hold private facts. Title and author tags, file paths and writing application details can reveal more than you intend. Read an export before sending it and remove lines the reader does not need.

Knowing a codec and bitrate does not grant permission to copy, publish or sell the work inside a file. Keep client and archive material under its access rules.

Use official downloads from MediaArea or your platform store, keep the tool updated, and test the browser preview with a harmless file first.

## MediaInfo vs alternatives

**FFmpeg** suits work where a file must be converted, trimmed or processed. Choose MediaInfo when you need a clear report or structured export. Check the official site for current pricing.

**HandBrake** focuses on converting video into smaller or more compatible copies. Use MediaInfo first to learn what the source contains. Check the official site for current pricing.

**Shutter Encoder** is a conversion focused option for everyday encoding jobs. Choose MediaInfo when inspection and reporting are the main task. Check the official site for current pricing.

### Compare at a glance

| Feature | MediaInfo | FFmpeg | HandBrake | Shutter Encoder |
| --- | --- | --- | --- | --- |
| Main strength | Clear technical reports | Check official site | Check official site | Check official site |
| Price | Free core, extras from 0.99 US dollars | Check official site | Check official site | Check official site |
| Edits or converts | No, inspection only | Check official site | Check official site | Check official site |
| Exports | Text, XML, JSON, EBUCore, CSV | Check official site | Check official site | Check official site |

Prices and terms checked 13 December 2026 for MediaInfo only. Check each official site before you commit, because plans and terms change.

## Watch: MediaInfo in action

We have not verified a specific video for this page, so we do not list one. Start from the official MediaInfo page, where the current downloads and details are presented: https://mediaarea.net/en/MediaInfo

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering what MediaInfo shows, free and paid options, platforms, editing limits, video and audio facts, exports, the browser preview and its place outside AI.

## Source

Facts checked 13 December 2026 against the official MediaArea MediaInfo page and the December 2026 readings, including the unified technical and tag display, container and stream facts, format reading, views, exports, graphical interface, command line tool and library, free open source core, store and extra feature prices, the MediaInfoOnline technology preview and professional services by quote: https://mediaarea.net/en/MediaInfo
