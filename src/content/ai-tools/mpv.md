---
id: AIT-2113
title: mpv
slug: mpv
description: "mpv is a free command line media player with high quality video output, wide format support through FFmpeg, scripting and keyboard control."
category: ai-video-tools
subcategory: Media Player Software
topics: [media player, video playback, command line player, subtitle playback]
entities: [mpv, ffmpeg, libmpv, media player software]
priority: P1
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: "What is mpv used for?"
    a: "mpv plays video and audio files and streams. It is a command line media player with a minimal on screen controller, keyboard control, wide format support through FFmpeg and options for high quality video output."
  - q: "Is mpv free?"
    a: "Yes. mpv is free as in freedom software. The project readings describe a GPL version 2 or later default build, with an LGPL option when it is built that way. There is no paid plan."
  - q: "Which computers does mpv run on?"
    a: "mpv runs on Windows, macOS and Linux. The project readings checked for this page mention Windows 10 version 1607 or later and macOS 10.15 or later for the current builds described there."
  - q: "Does mpv have a normal app window and library?"
    a: "No. mpv has a minimal on screen controller and no real graphical interface in the usual sense. It also has no media library or catalogue for browsing a collection."
  - q: "Which formats can mpv play?"
    a: "mpv supports a wide range of media formats, audio and video codecs and subtitle types through FFmpeg. Exact support can vary by build, because packages differ in what they include."
  - q: "Can mpv improve picture quality?"
    a: "It can help with careful scaling, colour management, frame timing, interpolation and HDR handling through its video output options. Results depend on your screen, graphics hardware, settings and the quality of the source file."
  - q: "Is hardware decoding on by default?"
    a: "In the project readings checked for this page, GPU hardware decoding can be enabled at runtime and is not on by default. You turn it on yourself and test whether it behaves well with your files and hardware."
  - q: "Can other programs use mpv inside them?"
    a: "Yes. libmpv provides a C API, so other programs can embed mpv playback instead of building a player from nothing. That is a developer feature rather than something most viewers touch."
  - q: "Are mpv scripts safe to install?"
    a: "Treat scripts with care. mpv supports Lua and JavaScript scripting, and scripts from other people run on your computer. Only use scripts from sources you trust, and read what they do before you rely on them."
  - q: "Is mpv an AI tool or a video editor?"
    a: "No. mpv is a media player. It does not generate video, understand a scene with AI or edit a timeline. Its strength is playback quality, format support, control and scripting."
vendor: mpv project
officialUrl: https://mpv.io/
pricing:
  free: true
platforms: [windows, macos, linux]
factsCheckedOn: 2026-12-13
alternatives: [vlc, plex, ffmpeg]
kind: tool
---

## Summary

mpv is a free as in freedom media player for people who care about playback quality and control more than a friendly library screen. It is a command line player with a minimal on screen controller, keyboard control and a configuration file. Through FFmpeg it handles wide media formats, codecs and subtitle types. Video output can use OpenGL, Vulkan or D3D11, with scaling, colour management, frame timing, interpolation and HDR options. Lua and JavaScript scripting extend it, and libmpv lets other programs embed its playback. The trade off is a learning curve, no real graphical interface, no catalogue and builds that vary by source.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Plays video and audio files and streams |
| Vendor | mpv project |
| Form | Command line player with a minimal on screen controller |
| Format support | Wide media formats, codecs and subtitle types through FFmpeg |
| Video output | OpenGL, Vulkan and D3D11 options in the project readings |
| Scripting | Lua and JavaScript |
| Developer use | libmpv C API for embedding playback in other programs |
| Price | Free as in freedom, no paid plan |
| Platforms | Windows, macOS and Linux |
| Version in readings | 0.42.0, November 2026 |
| Official site | https://mpv.io/ |
| Facts checked on | 13 December 2026 |

## What is mpv?

Most media players try to be a library and a remote control at the same time. mpv takes the opposite path. You point it at a file or stream, it plays it well, and control happens through the keyboard, the command line and a configuration file. A small on screen controller appears for basic actions, but there is no real graphical interface.

mpv uses FFmpeg, so it supports a wide range of media formats, audio and video codecs and subtitle types. The readings also mention network streams and discs. For many viewers the draw is picture quality. Video output through OpenGL, Vulkan or D3D11 can apply careful scaling, colour management, frame timing, interpolation and HDR handling.

GPU hardware decoding can be enabled at runtime, and in the readings it is not on by default. It can lower processor load, yet behaviour varies by graphics hardware and driver, so test it with your own files.

Lua and JavaScript scripting let users add features and automate small jobs. Separately, libmpv provides a C API so developers can embed mpv playback inside their own programs.

The readings describe mpv as free as in freedom, with GPL version 2 or later as the default and an LGPL option when built that way. Packages are semi official or third party builds, so downloads can differ by platform and source. The version in the readings was 0.42.0 from November 2026, with Windows 10 version 1607 or later and macOS 10.15 or later mentioned.

mpv is not AI software and not a video editor. It plays media with care and gives you the controls to tune that playback.

## Features

1. **Wide format support through FFmpeg.** A broad range of media formats, audio and video codecs and subtitle types plays without hunting for extra codec packs in most cases.
2. **High quality video output.** OpenGL, Vulkan and D3D11 output options support scaling, colour management, frame timing, interpolation and HDR handling for suitable files and screens.
3. **Keyboard and configuration control.** Playback, audio tracks, subtitles, speed and display choices are handled from the keyboard, the command line and a configuration file you can keep and reuse.
4. **Optional GPU hardware decoding.** Hardware decoding can be enabled at runtime when your graphics hardware handles it well, which can reduce processor load on demanding files.
5. **Lua and JavaScript scripting.** Scripts can add features and automate behaviour, so the player can grow around your habits instead of forcing one fixed design.
6. **libmpv for embedding.** The libmpv C API lets other programs use mpv playback inside their own interface, which spreads its strengths beyond the player itself.

## Use cases

1. **Watching films at best quality.** A film fan uses careful scaling, colour management and HDR handling so a good file looks as close to its intent as the screen allows.
2. **Playing odd files without fuss.** A student opens a lecture recording in an unusual format and relies on FFmpeg based support instead of converting it first.
3. **Studying with subtitles.** A language learner switches subtitle tracks, adjusts timing and repeats short sections with keyboard control while keeping eyes on the screen.
4. **Playing network streams.** A home user opens a stream address directly and watches without a browser tab or a heavy library program.
5. **Checking a video export.** An editor plays a finished export in mpv to inspect motion, colour and subtitle rendering outside the editing program.
6. **Listening to audio with control.** A listener plays music files with precise seeking, speed control and track switching, accepting a plain screen in exchange for speed.
7. **Building a custom playback setup.** A power user writes a configuration file and small scripts so every viewing session starts with preferred language, volume and display settings.
8. **Embedding playback in an app.** A developer uses libmpv to add serious media playback to a program instead of building codec and timing support from nothing.

## Best for

1. **Viewers who care about picture quality.** Scaling, colour management, frame timing and HDR options reward people who notice these details and own a decent screen.
2. **Keyboard first users.** If your hands already live on the keyboard, mpv feels fast and direct rather than bare.
3. **People with mixed file collections.** Wide format and subtitle support through FFmpeg suits folders gathered from many cameras, recorders and downloads.
4. **Tinkerers and developers.** Scripting, configuration files and the libmpv C API make mpv a base to build on, not only a player to open.

## How to use mpv

1. **Get a build from the installation page.** Start at https://mpv.io/ and follow the installation page for your system. Note that packages are semi official or third party, so choose the source with care.
2. **Play one familiar file.** Open a terminal and run `mpv film.mkv`, or open the file with mpv from your file manager. Confirm picture, sound and subtitles before changing settings.
3. **Learn the basic keys.** Pause, seek, change volume, switch audio and subtitle tracks and toggle full screen from the keyboard. A short practice session removes most early friction.
4. **Write a small configuration file.** Save your preferred subtitle language, volume and window behaviour so each session starts the way you like. Change one setting at a time.
5. **Test quality options on your hardware.** Try hardware decoding and higher quality scaling with a demanding file. Keep the settings your graphics hardware can sustain without dropped frames.

## How to get the best results

1. **Change one setting at a time.** Picture quality options interact. Adjust, watch a known scene, then decide before touching the next option.
2. **Match settings to your graphics hardware.** A weak GPU may struggle with high quality scaling and interpolation. Smooth playback beats fancy settings that stutter.
3. **Test hardware decoding with real files.** Enable it, play several formats you actually watch and watch for glitches, wrong colours or subtitle problems before keeping it.
4. **Keep your configuration file safe.** Your settings and key choices are work you have done. Back the file up before reinstalling or moving to a new computer.
5. **Vet scripts before you run them.** Scripts are third party code on your machine. Prefer known sources, read the description and remove anything you no longer use.

## Prompts to try

mpv has no prompt box. These example commands teach the same skills in its own language. Run them with your own files.

1. **Plain playback.** `mpv film.mkv` plays one file with your saved settings. This teaches the basic shape of every mpv session.
2. **A folder in order.** `mpv *.mkv` plays matching files one after another. This teaches simple queue building without a library screen.
3. **Hardware decoding test.** `mpv --hwdec=auto film.mkv` asks mpv to use GPU hardware decoding for this run. This teaches runtime options and lets you compare smoothness and processor load.
4. **Subtitle choice.** `mpv --slang=en film.mkv` prefers English subtitles when a file offers several tracks. This teaches language preferences you can later save in your configuration file.

## Pros and cons

**Pros:** mpv is free as in freedom with no paid tier. Format, codec and subtitle support through FFmpeg is wide, so odd files usually just play. Video output quality is the headline strength, with scaling, colour management, frame timing, interpolation and HDR options. Keyboard control is fast once learned, and a configuration file makes your setup repeatable. Scripting extends the player, while libmpv lets developers embed its playback. It runs on Windows, macOS and Linux.

**Cons:** The learning curve is real. Keyboard control and configuration files take time, and there is no real graphical interface to lean on. There is no library or catalogue, so browsing means using your file manager or another program. Builds vary because packages are semi official or third party. A weak GPU may struggle with high quality settings. Scripts raise a trust question because they are third party code. Hardware decoding is a runtime choice to test. It is not an editor and not AI software.

## Pricing

mpv is free as in freedom. There is no paid plan, no account and no feature locked behind a payment. The readings describe GPL version 2 or later as the default licence, with an LGPL option when built that way. Prices below were checked against the project readings on 13 December 2026.

| Plan | Price | Notes |
| --- | --- | --- |
| mpv player | Free | Free as in freedom, no paid tier |
| Windows package | Free | Semi official or third party builds via the installation page |
| macOS package | Free | Semi official or third party builds via the installation page |
| Linux package | Free | Usually through your distribution or the installation page |
| libmpv | Free | C API for embedding playback in other programs |

If a website asks you to pay for mpv itself, go back to the official site and follow its installation page instead.

## Responsible use

Download from sources the official installation page points to, and be careful with random download sites that bundle extra software. Note where your copy came from so you can update it from the same place.

Treat scripts as software. A script runs on your computer with your permissions. Use scripts from sources you trust and remove them when they stop earning their place.

Respect the media you play. Owning a powerful player does not grant rights to copy or share material you do not hold rights to.

## mpv vs alternatives

**VLC** is a media player with a familiar graphical interface. Choose it when menus, buttons and a gentle first run matter most. Choose mpv when playback quality options, keyboard control and scripting matter more than a friendly window. Check official site for current pricing.

**Plex** centres on organising and streaming a personal media library. Choose it when browsing a collection across devices is the main job. Choose mpv when you simply want to play a file or stream with fine control and no catalogue. Check official site for current pricing.

**FFmpeg** is the media toolkit that sits under mpv format support. Choose it when converting, inspecting or processing media files is the job. Choose mpv when watching and listening well is the job. Check official site for current pricing.

### Compare at a glance

| Feature | mpv | VLC | Plex | FFmpeg |
| --- | --- | --- | --- | --- |
| Main strength | Playback quality and control | Check official site | Check official site | Check official site |
| Price | Free as in freedom | Check official site | Check official site | Check official site |
| Platforms | Windows, macOS and Linux | Check official site | Check official site | Check official site |
| Interface | Command line, minimal controller | Check official site | Check official site | Check official site |

Prices and terms checked 13 December 2026 for mpv only. Check each official site before you commit, because plans and terms change.

## Watch: mpv in action

We have not verified a specific video for this page, so we do not list one. Start from the official mpv site, where the installation page and documentation are presented: https://mpv.io/

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering what mpv does, its free licence, supported systems, the missing library and graphical interface, format support, picture quality options, hardware decoding, libmpv embedding, script safety and why mpv is not an AI tool or editor.

## Source

Facts checked 13 December 2026 against the official mpv site and project readings, including the free as in freedom licence, command line form, minimal on screen controller, FFmpeg based format and subtitle support, OpenGL, Vulkan and D3D11 video output, scaling, colour management, frame timing, interpolation and HDR handling, runtime hardware decoding, Lua and JavaScript scripting, the libmpv C API, semi official and third party packages, version 0.42.0 from November 2026 and the Windows and macOS versions mentioned in the readings: https://mpv.io/
