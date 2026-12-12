---
id: AIT-1437
title: FFmpeg
slug: ffmpeg
description: "FFmpeg is a free open source command line tool to record, convert and stream audio and video on Windows, macOS and Linux. It is not generative AI."
category: ai-video-tools
subcategory: Video Converters
topics: [video conversion, audio conversion, streaming]
entities: [ffmpeg]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is FFmpeg free?"
    a: "Yes. FFmpeg is free open source software. There is no paid tier from the project and no account to create."
  - q: "Is FFmpeg generative AI?"
    a: "No. FFmpeg is a command line multimedia tool. It records, converts and streams audio and video. It does not create new scenes from a text prompt."
  - q: "Does FFmpeg have a prompt box?"
    a: "No. You type commands in a terminal. There is no chat box and no prompt box in FFmpeg itself."
  - q: "What is the current FFmpeg release?"
    a: "The official site listed FFmpeg 9.1 Gauss on 20 November 2026. Check the official site for the newest release before you download."
  - q: "What tools come with FFmpeg?"
    a: "The main tools are ffmpeg for converting and processing, ffplay for simple playback and ffprobe for reading details about a media file."
  - q: "Which systems does FFmpeg run on?"
    a: "FFmpeg works on Windows, macOS and Linux. The official download page points to builds and packages for each system."
  - q: "What licence does FFmpeg use?"
    a: "FFmpeg is mainly under the GNU Lesser General Public License version 2.1 or later. Some optional parts use the GNU General Public License version 2 or later, and then the GPL applies to all of FFmpeg."
  - q: "Can FFmpeg convert MP4 to another format?"
    a: "Yes. Converting between video and audio formats is a core job. A simple command names the input file and the output file."
  - q: "Is FFmpeg hard for beginners?"
    a: "It can feel hard at first because there are no buttons. Start with one simple conversion, then learn one new option at a time."
  - q: "Should I use FFmpeg or HandBrake?"
    a: "Use HandBrake if you want buttons and presets. Use FFmpeg if you want full control, scripts and repeatable batch work."
vendor: FFmpeg project
officialUrl: https://ffmpeg.org
pricing:
  free: true
  currency: USD
platforms: [windows, macos, linux]
factsCheckedOn: 2026-12-12
alternatives: [handbrake, shutter-encoder, avidemux]
kind: tool
---

## Summary

FFmpeg is a free open source tool for audio and video work. It records, converts and streams media files. You run it from the command line in a terminal. You type a command, name your files, and FFmpeg does the work.

FFmpeg is not generative AI. It does not invent new video from words. It has no prompt box and no chat window. It is listed here because many video workflows depend on it, and many other tools use it under the surface.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Records, converts and streams audio and video |
| Type | Command line multimedia framework |
| Generative AI | No, and there is no prompt box |
| Vendor | FFmpeg project |
| Price | Free, with no paid tier from the project |
| Current release | FFmpeg 9.1 Gauss, listed 20 November 2026 |
| Main tools | ffmpeg, ffplay and ffprobe |
| Platforms | Windows, macOS and Linux |
| Licence | Mainly LGPL version 2.1 or later, with optional GPL parts |
| Official site | https://ffmpeg.org |
| Facts checked on | 12 December 2026 |

## What is FFmpeg?

FFmpeg is a complete solution to record, convert and stream audio and video. That is how the official site describes it. In plain words, it reads a media file, changes it in the way your command asks, and writes a new file or a stream.

The project gives you three main tools. The ffmpeg tool does the converting and processing. The ffplay tool is a simple media player for quick checks. The ffprobe tool reads a file and reports details such as streams and format. Together they cover most daily media jobs.

FFmpeg works on Windows, macOS and Linux. The official site shares the source code and points users to builds for each system. The newest release on the official site at the time of checking was FFmpeg 9.1 Gauss, listed on 20 November 2026.

FFmpeg is old in a good way. It has been built and tested by a large open source community for many years. That is why so many apps, websites and video services rely on it. When a tool converts video quietly in the background, FFmpeg is often the engine.

The limit is clear. There are no buttons, no timeline and no visual editor. If you want to drag clips on a timeline, use a video editor. If you want precise and repeatable control over files, FFmpeg is the right kind of tool.

## Features

1. **Format conversion.** Convert video and audio between common formats. A basic command names an input file and an output file, and FFmpeg handles the rest.
2. **Recording and capture.** Record from supported inputs and devices, subject to your system and build. This helps with capture and archive work.
3. **Streaming.** Send audio and video as a stream and read streams as input. Teams use this for live and on demand delivery.
4. **Filters.** Change size, crop, rotate, adjust audio and apply many other effects through filter options. Filters can be chained in one command.
5. **File inspection.** Use ffprobe to read stream and format details before you convert. This helps you choose the right settings and spot problems early.
6. **Script friendly work.** Run the same command on many files with a script. This makes batch jobs repeatable and easy to share with a team.

## Use cases

1. **Convert a video for sharing.** A creator converts a large recording into a smaller file that is easier to upload and send.
2. **Extract audio from video.** A student pulls the audio track from a lecture recording to listen on a phone.
3. **Make a smaller copy.** A teacher reduces file size so a lesson video fits a course page or a slow connection.
4. **Trim a clip.** An editor cuts a short section from a long recording for a preview or a social post.
5. **Change video size.** A marketer makes versions of one video in the sizes that different platforms ask for.
6. **Prepare files for a website.** A developer converts uploads into one standard format so playback works the same for every visitor.
7. **Check a broken file.** A support worker uses ffprobe to see what streams a file holds and why a player refuses it.
8. **Batch convert a folder.** A small team converts a whole archive with one script instead of opening each file by hand.

## Best for

1. **Developers and technical teams.** FFmpeg fits scripts, servers and automated pipelines where the same job runs again and again.
2. **Creators who repeat tasks.** If you convert, trim or resize video every week, saved commands save real time.
3. **Archivists and media managers.** Careful conversion and file checks help keep large collections in order.
4. **Learners who want control.** FFmpeg teaches how formats, streams and codecs fit together, in a direct and honest way.

## How to use FFmpeg

1. **Install it from a trusted source.** Start at the official site and follow the download page for Windows, macOS or Linux. Avoid random download sites.
2. **Open a terminal.** Open Command Prompt or PowerShell on Windows, or Terminal on macOS and Linux. Type `ffmpeg -version` to confirm the install works.
3. **Check your file first.** Run `ffprobe` with your file name to see its streams and format. This short check prevents many failed conversions.
4. **Run a simple conversion.** A basic pattern is `ffmpeg -i input.mp4 output.avi`. The part after `-i` is the input file, and the last part is the output file.
5. **Play and verify the result.** Open the new file in your normal player or with ffplay. Check picture, sound and length before you delete or share anything.

## How to get the best results

1. **Keep the original file.** Always convert to a new file name. Never overwrite your only copy until the new file is checked and backed up.
2. **Change one thing at a time.** Learn conversion first, then size, then quality settings. Small steps make errors easy to find and fix.
3. **Read the terminal output.** FFmpeg prints useful details while it works. The last lines often explain a failure in plain terms.
4. **Save commands that work.** Keep a small notes file of commands you trust, with a short note on what each one does and when to use it.
5. **Test on a short clip.** Try new settings on a few seconds of video first. A short test saves time and avoids a long failed run.

## Prompts to try

FFmpeg itself has no prompt box. These prompts are for a separate chatbot. Use them to plan a command, then read the command with care before you run it in your terminal.

1. **Plan a conversion.** "I use FFmpeg on Windows. Write a command to convert input.mp4 to a smaller MP4 file, and explain each part in simple words." Good for a first safe step.
2. **Extract audio.** "Write an FFmpeg command to extract audio from lecture.mp4 as an MP3 file. Explain what to change if the file name has spaces." Good for study and podcast work.
3. **Trim a clip.** "Write an FFmpeg command to cut from 30 seconds to 90 seconds of video.mp4 into clip.mp4. Explain the time options." Good for short previews.
4. **Understand an error.** "FFmpeg printed this error when I ran my command. Explain the likely cause and the smallest fix: [paste error]." Good when a conversion fails.

## Pros and cons

**Pros:** FFmpeg is free, with no account and no paid tier from the project. It runs on Windows, macOS and Linux. It handles conversion, recording and streaming in one tool set. Commands can be saved, shared and run on many files at once. The open source licence lets teams study and reuse the code under the licence terms.

**Cons:** There is no visual interface, so the first steps can feel hard. Long commands are easy to mistype, and small errors stop the job. Some builds differ in the parts they include, so a command from a guide may not work on every install. The licence also needs care if you build FFmpeg into a product you share or sell.

## Pricing

FFmpeg is free. The project offers no paid tier, no subscription and no account. You download it, install it and use it.

The licence is the part to read with care. FFmpeg is mainly under the GNU Lesser General Public License version 2.1 or later. Some optional parts are under the GNU General Public License version 2 or later. If those parts are used, the GPL applies to all of FFmpeg. The official site also states that FFmpeg is not offered under other licence terms, including paid proprietary terms.

For personal use and ordinary work, the cost is zero. If you plan to ship a product that includes FFmpeg, read the official licence page and get proper advice for your case. Prices and terms were checked on 12 December 2026.

## Responsible use

Only convert, record or stream media that you own or have the right to use. A tool that can copy a file does not give you the right to share that file. Respect copyright, privacy and the rules of any platform you publish on.

Take care with commands you copy from the web or from a chatbot. Read each command before you run it, check the file names, and keep a backup of your originals. A wrong output name can replace a file you still need.

If you distribute software that includes FFmpeg, follow the licence terms and credit the project in the way the licence asks. When in doubt, read the official licence page first.

## FFmpeg vs alternatives

**HandBrake** is the friendly option. It gives you buttons, presets and a clear window for common conversion jobs. Many beginners should start there. FFmpeg wins when you need scripts, batch work or fine control that a preset cannot give.

**Shutter Encoder** suits creators who want a visual tool with many ready made functions for common media tasks. It is easier to learn than a terminal. FFmpeg wins on automation, server use and exact repeatable commands.

**Avidemux** is a simple editor for basic cutting and conversion with a visual interface. It fits quick manual jobs. FFmpeg wins when the job must run on many files or inside another system.

Choose by the way you work. Pick a visual tool for occasional jobs. Pick FFmpeg when the same job returns every week, or when a script or server must do the work without you.

### Compare at a glance

| Feature | FFmpeg | HandBrake | Shutter Encoder | Avidemux |
| --- | --- | --- | --- | --- |
| Interface | Command line | Visual window | Visual window | Visual window |
| Prompt box | No | No | No | No |
| Price | Free | Check official site | Check official site | Check official site |
| Best for | Scripts and batch work | Easy conversion | Creator media tasks | Basic cutting |
| Platforms | Windows, macOS, Linux | Check official site | Check official site | Check official site |

Check the official site of each rival before you download, because features and terms can change.

## Watch: FFmpeg in action

No verified video is listed here. For current releases, downloads and documentation, use the official site at https://ffmpeg.org and follow the links from there.

## Frequently asked questions

Rendered from the frontmatter by the template.

## Source

Facts checked on 12 December 2026 against the official FFmpeg site, including the home page release news and the licence page: https://ffmpeg.org
