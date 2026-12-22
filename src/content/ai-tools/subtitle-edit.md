---
id: AIT-2313
title: Subtitle Edit
slug: subtitle-edit
description: "Subtitle Edit is a free open source subtitle editor for Windows, macOS and Linux, with timing, conversion, OCR, translation and speech to text tools."
category: ai-video-tools
subcategory: Subtitle Editing Software
topics: [subtitles, transcription, translation]
entities: [subtitle-edit, nikolaj-lynge-olsson]
priority: P1
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: "Is Subtitle Edit free?"
    a: "Yes. The official docs call it a free open source subtitle editor. Optional cloud speech or translation services may charge separately."
  - q: "Which systems does Subtitle Edit 5 support?"
    a: "Windows, Linux and macOS. The docs list Windows 10 version 22H2 or newer, macOS 13 or newer on Apple Silicon and macOS 12 or newer on Intel."
  - q: "How many subtitle formats does it support?"
    a: "The official documentation says 380 plus formats. Other readings give 250 plus or 300 plus, so this page uses the docs figure."
  - q: "Is format support complete for every style?"
    a: "No. Styling may not carry across in full, including in WebVTT. Test the exported file in the target player or platform."
  - q: "Can Subtitle Edit transcribe speech?"
    a: "Yes, with optional speech to text engines such as Whisper, Qwen3 ASR and Crisp ASR. Transcription is an added engine, not the core editor."
  - q: "Can Subtitle Edit translate subtitles?"
    a: "Yes, with supported translation engines. A person who knows both languages should check meaning, names, tone and line breaks before publishing."
  - q: "What does it need for video and waveforms?"
    a: "FFmpeg for audio and video work such as waveforms, and libmpv for playback. Windows offers downloads, the Linux Flatpak bundles them and native Linux builds use system copies."
  - q: "Can it read image based subtitles?"
    a: "Yes. OCR can convert image based subtitles from Blu ray, DVD and similar sources to text. It can also export image based subtitles."
  - q: "Who makes Subtitle Edit?"
    a: "Nikolaj Lynge Olsson is named as the developer in readings checked for this page. Confirm current project details on the official pages."
  - q: "What licence does Subtitle Edit use?"
    a: "Wording needs care. Repository readings point to MIT, while one reading notes GPL and LGPL wording on nikse.dk. Check the exact release before reuse."
vendor: Nikolaj Lynge Olsson
officialUrl: https://subtitleedit.github.io/subtitleedit/overview.html
pricing:
  free: true
  currency: USD
platforms: [windows, macos, linux]
factsCheckedOn: 2026-12-13
alternatives: [aegisub, captions, descript]
kind: tool
---

## Summary

Subtitle Edit is a free open source editor for video subtitles. You can create subtitles, fix timing, convert formats, translate lines and check them against video and sound.

Version 5 is the current generation in the official documentation. It is built with Avalonia and runs on Windows, Linux and macOS. Optional speech to text engines can draft subtitles from audio, but careful editing by a person is the heart of the tool.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Creates, edits, adjusts, converts and translates subtitles |
| Vendor | Nikolaj Lynge Olsson |
| Price | Free, with possible separate charges for cloud engines |
| Generation | Subtitle Edit 5, built with Avalonia |
| Platforms | Windows, Linux and macOS |
| Formats | 380 plus in the official documentation |
| Timing | Waveform and spectrogram views |
| Speech to text | Optional Whisper, Qwen3 ASR, Crisp ASR and other engines |
| Image subtitles | OCR in, image based export out |
| Needed parts | FFmpeg and libmpv |
| Licence | Wording conflict in readings, check the exact release |
| Official site | https://subtitleedit.github.io/subtitleedit/overview.html |
| Facts checked on | 13 December 2026 |

## What is Subtitle Edit?

Subtitle Edit is a desktop program for subtitle files. Each file holds lines of text with start and end times. The editor shows those lines beside the video, so you can check that each line appears with the spoken words and leaves at the right moment.

The docs describe version 5 as a cross platform generation built with Avalonia UI. The same broad workflow is offered on Windows, Linux and macOS, although system versions and setup steps differ. The docs list Windows 10 version 22H2 or newer, macOS 13 or newer on Apple Silicon and macOS 12 or newer on Intel, with a newer macOS release recommended.

The docs say it can create and edit subtitles in 380 plus formats. Other readings give lower counts, such as 250 plus or 300 plus. Counts change as formats are added and as variants are counted. This page states the docs figure as a guide to breadth, not as a promise that every feature survives every conversion.

That warning matters. One format may store colour, position, fonts or effects in a way another cannot hold. WebVTT is common on the web, but styling support is not complete in every case. Open the exported file in the target player or service and inspect styled lines before sharing it.

Beyond text, Subtitle Edit shows a waveform and spectrogram for timing. It can translate subtitles, use OCR on image based subtitles and export image based subtitles. Speech to text comes through optional engines, so a rough transcript is a starting draft, not a finished product.

Setup needs care. FFmpeg handles audio and video processing and waveforms. libmpv handles video playback. On Windows, Subtitle Edit offers to download them when first needed. On Linux, the Flatpak bundles mpv and FFmpeg, while native builds use system libraries from the package manager.

## Features

1. **Many formats.** The official docs list 380 plus subtitle formats, useful when a client, player or archive asks for an unusual file type.
2. **Precise timing.** Waveform and spectrogram views show where speech starts and stops, so line edges can be placed against sound.
3. **Optional speech to text.** Whisper, Qwen3 ASR, Crisp ASR and other local or cloud engines can transcribe audio into a draft.
4. **Automatic translation.** Supported engines can translate subtitle lines, with human review for meaning, tone and line breaks.
5. **OCR for image based subtitles.** Subtitles stored as pictures, such as Blu ray and DVD sources, can be converted to text.
6. **Image based export.** The docs list export to Blu ray SUP, BDN xml, VobSub and similar formats for disc style workflows.

## Use cases

1. **Fixing drift.** Lines arrive late near the end of a film, so an editor aligns key lines on the waveform.
2. **Converting for a player.** A creator converts a subtitle file to the format an upload service accepts, then tests it.
3. **Drafting captions.** A teacher transcribes a lesson with a local engine, then corrects terms and line breaks.
4. **Translating a short video.** A business translates product subtitles, and a bilingual colleague checks the result.
5. **Reading disc subtitles.** An archivist uses OCR to turn image based subtitles into searchable text.
6. **Preparing image based output.** A producer exports image based subtitles for a disc style delivery.
7. **Checking readability.** An editor splits crowded lines and merges lines that flash by too fast.
8. **Repairing a received file.** A film club cleans broken characters and uneven timing before a screening.

## Best for

1. **Subtitle editors and translators.** Format breadth, timing views and translation tools match daily subtitle work.
2. **Creators who need control.** They can draft with speech to text, then fix every line by hand.
3. **Archivists and media teams.** OCR, conversion and image based export help with mixed collections.
4. **Fans of free desktop software.** The editor is free, and local engines allow local work.

## How to use Subtitle Edit

1. **Install the right build.** Download Subtitle Edit 5 for your system from the official project route and check your system version first.
2. **Add FFmpeg and libmpv if asked.** Accept the Windows downloads when needed. On Linux, use the Flatpak bundle or install system copies.
3. **Open video and subtitles.** Load the media, then open a subtitle file or start a new one with matching language settings.
4. **Edit text and timing together.** Play short sections, read each line and adjust times on the waveform.
5. **Save, convert and test.** Keep a working copy, export the delivery format and test styling and characters in the target player.

## How to get the best results

1. **Start with clean audio.** Speech engines cope better with clear voices and low music. Still check names, numbers and quiet speech by ear.
2. **Choose local or cloud with open eyes.** Local engines keep audio on your computer but may need large models. Cloud engines may send audio or text away and may cost money.
3. **Time to speech.** Place line edges near real starts and stops on the waveform, with a small gap between lines where style allows.
4. **Protect styling in conversion.** Note coloured or positioned lines before converting, then inspect those lines first after export.
5. **Run a final human check.** Watch with subtitles on. Fix spelling, punctuation, line breaks and translation that reads well word by word but wrong in context.

## Prompts to try

Subtitle Edit is an editor first, and transcription is an optional engine. Use these workflow prompts as checking briefs, or paste them into a trusted assistant with a small sample. Replace the bracketed parts with your details.

1. **Check a transcript draft.** "Review these [language] subtitle lines. List likely errors in names, numbers and terms, and suggest shorter breaks: [paste lines]." Confirm each change against the audio.
2. **Prepare a translation brief.** "Translate these subtitles from [source language] to [target language] for [audience]. Keep lines short, keep names unchanged and flag idioms: [paste lines]."
3. **Audit timing.** "Flag lines in this timed list that may be too short to read, overlap or leave odd gaps: [paste timed lines]." Inspect flagged lines on the waveform.
4. **Plan a conversion.** "I am converting from [source format] to [target format] for [player]. List styling, character and timing checks for after export."

## Pros and cons

**Pros:** Subtitle Edit is free and open source, and version 5 runs on Windows, Linux and macOS. The docs list 380 plus formats, waveform and spectrogram timing, translation, OCR and image based export. Local speech engines can keep transcription on your computer.

**Cons:** Setup can take extra steps because FFmpeg and libmpv are needed, and the route differs by platform. Format support is broad but not complete for every style. Transcription, OCR and translation can make confident errors. Licence wording conflicts in readings, so check the exact release.

## Pricing

Subtitle Edit itself is free, with no paid editor tier in the docs checked. Money can enter through optional cloud speech or translation services, which may need an account, a key or payment to that provider. Local engines avoid a cloud bill but need model downloads, disk space and processing time.

| Option | Price | What you get |
| --- | --- | --- |
| Subtitle Edit 5 editor | Free | Editing, timing, conversion, OCR, translation tools and export |
| Local engines | Free from Subtitle Edit | Work on your computer, within hardware limits |
| Cloud engines | Provider pricing | Remote processing that may send audio or text |
| Paid editor plan | None listed | No paid plan in the docs checked |

Checked on 13 December 2026. Check the official site and engine provider before a large job.

## Responsible use

Only subtitle, translate or convert material you have the right to use. A free editor does not grant rights to a film, song lyric or another person translation.

Protect private recordings. Local engines are the safer default for interviews, classes and client work. With a cloud engine, read what leaves the computer, how long it is kept and what it costs.

Never publish automatic output without review. Speech recognition mishears names and numbers, OCR swaps similar letters and translation can change meaning. Human checking matters most for education, health, legal and safety content.

## Subtitle Edit vs alternatives

**Aegisub** is another editor for detailed subtitle work. Subtitle Edit stands out for 380 plus formats in its docs, OCR, image based export and optional speech engines. Check official site for Aegisub platforms and pricing.

**Captions** is aimed at caption creation for video content. Subtitle Edit is a desktop editor for subtitle files, timing repair, conversion and disc style formats. Check official site for Captions pricing.

**Descript** is a broader audio and video editor built around transcription. Subtitle Edit is narrower and deeper on subtitle formats and timing. Check official site for Descript pricing and limits.

### Compare at a glance

| Feature | Subtitle Edit | Aegisub | Captions | Descript |
| --- | --- | --- | --- | --- |
| Main job | Subtitle editing and conversion | Subtitle editing | Caption creation | Media editing with transcription |
| Best for | Format breadth and timing | Detailed subtitle work | Creator captions | Editing through a transcript |
| Price | Free editor | Check official site | Check official site | Check official site |
| Platforms | Windows, macOS, Linux | Check official site | Check official site | Check official site |
| Speech to text | Optional engines | Check official site | Check official site | Check official site |
| Image subtitle OCR | Yes | Check official site | Check official site | Check official site |

Check official site for rival prices, platforms and features before you choose.

## Watch: Subtitle Edit in action

No video is embedded here. Check the official site and documentation first, because version 5 setup, engines and format notes can change. The overview explains the editor, the FAQ covers formats and speech engines, and the components page explains FFmpeg and libmpv.

[Read the official Subtitle Edit overview](https://subtitleedit.github.io/subtitleedit/overview.html)

[Read the official Subtitle Edit FAQ](https://subtitleedit.github.io/subtitleedit/faq.html)

[Read the official third party components page](https://subtitleedit.github.io/subtitleedit/third-party-components.html)

## Frequently asked questions

### Is Subtitle Edit free?

Yes. The official docs call it a free open source subtitle editor. Optional cloud speech or translation services may charge separately.

### Which systems does Subtitle Edit 5 support?

Windows, Linux and macOS. The docs list Windows 10 version 22H2 or newer, macOS 13 or newer on Apple Silicon and macOS 12 or newer on Intel.

### How many subtitle formats does it support?

The official documentation says 380 plus formats. Other readings give 250 plus or 300 plus, so this page uses the docs figure.

### Is format support complete for every style?

No. Styling may not carry across in full, including in WebVTT. Test the exported file in the target player or platform.

### Can Subtitle Edit transcribe speech?

Yes, with optional speech to text engines such as Whisper, Qwen3 ASR and Crisp ASR. Transcription is an added engine, not the core editor.

### Can Subtitle Edit translate subtitles?

Yes, with supported translation engines. A person who knows both languages should check meaning, names, tone and line breaks before publishing.

### What does it need for video and waveforms?

FFmpeg for audio and video work such as waveforms, and libmpv for playback. Windows offers downloads, the Linux Flatpak bundles them and native Linux builds use system copies.

### Can it read image based subtitles?

Yes. OCR can convert image based subtitles from Blu ray, DVD and similar sources to text. It can also export image based subtitles.

### Who makes Subtitle Edit?

Nikolaj Lynge Olsson is named as the developer in readings checked for this page. Confirm current project details on the official pages.

### What licence does Subtitle Edit use?

Wording needs care. Repository readings point to MIT, while one reading notes GPL and LGPL wording on nikse.dk. Check the exact release before reuse.

## Source

Facts checked on 13 December 2026 against the official Subtitle Edit overview, FAQ and third party components pages. Developer and licence readings are flagged as caveats where they conflict: https://subtitleedit.github.io/subtitleedit/overview.html , https://subtitleedit.github.io/subtitleedit/faq.html and https://subtitleedit.github.io/subtitleedit/third-party-components.html
